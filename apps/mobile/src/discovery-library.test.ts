import { discoveryCard, type Discovery } from "@wonderlab/shared";
import { beforeEach, describe, expect, it } from "vitest";
import { createDiscoveryLibrary, type DiscoveryFiles, type OpenedDiscovery } from "./discovery-library.ts";
import { sampleDiscovery } from "./discovery-sample.ts";

type Published = { version: string; discovery: Discovery };

const PICTURE = new Uint8Array([0xff, 0xd8, 1, 2, 3, 4]);
const SIZE = 100;

// The phone's folder. It outlives a library, as files outlive the app.
let disk: Map<string, string | Uint8Array>;
let full: boolean;
const files: DiscoveryFiles = {
  all: async () => [...disk].map(([name, data]) => ({ name, size: data.length })),
  size: async (name) => disk.get(name)?.length ?? null,
  read: async (name) => {
    const data = disk.get(name);
    return typeof data === "string" ? data : null;
  },
  write: async (name, data) => {
    if (full) throw new Error("No space left");
    disk.set(name, data);
  },
  remove: async (name) => void disk.delete(name),
  address: async (name) => `file:///${name}`,
};

let published: Published[];
let online: boolean;
let pictures: Uint8Array | null;
let asked: string[];
let time: number;

const server = {
  baseUrl: "https://api.test/api",
  fetch: (async (input: unknown, init?: RequestInit) => {
    const path = String(input).replace("https://api.test/api/discoveries", "");
    asked.push(path || "list");
    if (!online) throw new TypeError("offline");
    if (path === "") {
      const tag = `"${published.map(({ version }) => version).join("-")}"`;
      if (new Headers(init?.headers).get("if-none-match") === tag) return new Response(null, { status: 304 });
      return Response.json({ discoveries: published.map(({ version, discovery }) => ({ version, card: discoveryCard(discovery) })) }, { headers: { etag: tag } });
    }
    if (path.includes("/picture")) return new Response(pictures as BodyInit | null, { status: pictures ? 200 : 500 });
    const found = published.find(({ discovery }) => `/${discovery.slug}` === path);
    return found ? Response.json(found) : Response.json({ error: {} }, { status: 404 });
  }) as typeof fetch,
};

const item = (slug: string, version = "v1"): Published => ({ version, discovery: sampleDiscovery(slug) });
// A library as it is right after the app starts.
const start = (maxBytes?: number) => createDiscoveryLibrary({ files, server, now: () => time, ...(maxBytes ? { maxBytes } : {}) });

async function open(slug: string, library = start()): Promise<OpenedDiscovery[]> {
  const shown: OpenedDiscovery[] = [];
  await library.open(slug, (opened) => shown.push(opened));
  return shown;
}
const brief = (shown: readonly OpenedDiscovery[]) => shown.map((each) => (each.kind === "ready" ? [each.version, each.picture] : each.kind));

beforeEach(() => {
  disk = new Map();
  full = false;
  published = [item("ball-lightning"), item("ice-circles")];
  online = true;
  pictures = PICTURE;
  asked = [];
  time = 0;
});

describe("the list", () => {
  it("comes from the server once, then from the phone without the internet", async () => {
    const first = start();
    await first.refresh();
    expect(first.getState()).toMatchObject({ server: "reached", list: [{ slug: "ball-lightning", version: "v1" }, { slug: "ice-circles" }] });
    online = false;
    const later = start();
    await later.refresh();
    expect(later.getState().server).toBe("unreachable");
    expect(later.getState().list).toEqual(first.getState().list);
  });

  it("is not sent again while it is the same", async () => {
    await start().refresh();
    const before = disk.get("_list.json");
    disk.set("_list.json", `${String(before)} `);
    const later = start();
    await later.refresh();
    expect(later.getState()).toMatchObject({ server: "reached", list: [{}, {}] });
    expect(disk.get("_list.json")).toBe(`${String(before)} `);
  });

  it("still loads when it was saved before there were covers, and learns of them from the server", async () => {
    published.push({ version: "v1", discovery: sampleDiscovery("moon-made", { picture: { kind: "photo", alt: { en: "A photo", vi: "Ảnh" }, credit: "NASA", license: "Public domain", sourceUrl: "https://example.org/photo" } }) });
    await start().refresh();
    const stored = JSON.parse(String(disk.get("_list.json"))) as { discoveries: { card: { cover?: boolean } }[] };
    for (const { card } of stored.discoveries) delete card.cover;
    disk.set("_list.json", JSON.stringify({ ...stored, tag: '"old"' }));
    online = false;
    const later = start();
    await later.refresh();
    expect(later.getState().list?.map(({ slug, cover }) => [slug, cover])).toEqual([["ball-lightning", false], ["ice-circles", false], ["moon-made", false]]);
    online = true;
    await later.refresh();
    expect(later.getState().list?.map(({ cover }) => cover)).toEqual([false, false, true]);
  });

  it("keeps the search words, and still loads a list from before there were any", async () => {
    const search = { en: ["storm", "light", "ball", "fire"], vi: ["bão", "sáng", "quả cầu", "lửa"] };
    await start().refresh();
    online = false;
    const old = start();
    await old.refresh();
    expect(old.getState().list?.map((card) => card.search)).toEqual([undefined, undefined]);
    published = [{ version: "v2", discovery: sampleDiscovery("ball-lightning", { search }) }];
    online = true;
    await start().refresh();
    online = false;
    const later = start();
    await later.refresh();
    expect(later.getState().list).toMatchObject([{ slug: "ball-lightning", search }]);
  });

  it("is asked for once a minute at most, and again at once after a failure", async () => {
    const library = start();
    online = false;
    await library.refresh();
    online = true;
    await Promise.all([library.refresh(), library.refresh()]);
    await library.refresh();
    expect(asked).toEqual(["list", "list"]);
    time = 60_000;
    await library.refresh();
    expect(asked).toHaveLength(3);
  });

  it("skips a card this version can't read, and asks for the whole list after an update", async () => {
    const strange = { ...sampleDiscovery("new-kind"), category: "music" } as unknown as Discovery;
    published.push({ version: "v1", discovery: strange });
    const library = start();
    await library.refresh();
    expect(library.getState().list?.map((card) => card.slug)).toEqual(["ball-lightning", "ice-circles"]);
    expect(JSON.parse(String(disk.get("_list.json"))).tag).toBeNull();
  });

  it("is unreachable when something else answers, like the sign-in page of a café", async () => {
    const library = createDiscoveryLibrary({ files, server: { ...server, fetch: async () => new Response("<html>Welcome</html>") } });
    await library.refresh();
    expect(library.getState()).toMatchObject({ server: "unreachable", list: null });
  });
});

describe("opening a Discovery", () => {
  it("shows the text first and then the picture, and keeps both", async () => {
    expect(brief(await open("ball-lightning"))).toEqual([["v1", null], ["v1", "file:///ball-lightning.v1.jpg"]]);
    online = false;
    const later = start();
    expect(brief(await open("ball-lightning", later))).toEqual([["v1", "file:///ball-lightning.v1.jpg"]]);
    expect(later.getState().saved).toEqual(new Set(["ball-lightning"]));
  });

  it("asks for nothing but the list when the saved copy is the newest", async () => {
    await open("ball-lightning");
    asked = [];
    await open("ball-lightning");
    expect(asked).toEqual(["list"]);
  });

  it("shows the saved copy at once and replaces it when its version changed", async () => {
    await open("ball-lightning");
    published = [item("ball-lightning", "v2")];
    expect(brief(await open("ball-lightning"))).toEqual([["v1", "file:///ball-lightning.v1.jpg"], ["v2", null], ["v2", "file:///ball-lightning.v2.jpg"]]);
    expect([...disk.keys()].filter((name) => name.endsWith(".jpg"))).toEqual(["ball-lightning.v2.jpg"]);
  });

  it("tells one that can't be reached from one that does not exist", async () => {
    expect(await open("no-such-thing")).toEqual([{ kind: "missing" }]);
    online = false;
    expect(await open("ice-circles")).toEqual([{ kind: "unreachable" }]);
    online = true;
    expect(brief(await open("ice-circles"))).toHaveLength(2);
  });

  it("forgets one that was taken down, after the reader has it on screen", async () => {
    await open("ball-lightning");
    published = [item("ice-circles")];
    const library = start();
    expect(brief(await open("ball-lightning", library))).toEqual([["v1", "file:///ball-lightning.v1.jpg"]]);
    expect(library.getState().saved.size).toBe(0);
    expect([...disk.keys()].some((name) => name.startsWith("ball-lightning"))).toBe(false);
  });

  it("gets a picture that did not arrive the next time", async () => {
    pictures = null;
    expect(brief(await open("ball-lightning"))).toEqual([["v1", null]]);
    pictures = PICTURE;
    asked = [];
    expect(brief(await open("ball-lightning"))).toEqual([["v1", null], ["v1", "file:///ball-lightning.v1.jpg"]]);
    expect(asked).toEqual(["list", "/ball-lightning/picture?v=v1"]);
  });

  it("does not keep a page that came in place of a picture", async () => {
    pictures = new TextEncoder().encode("<html>");
    expect(brief(await open("ball-lightning"))).toEqual([["v1", null]]);
    expect([...disk.keys()].some((name) => name.endsWith(".jpg"))).toBe(false);
  });
});

describe("the photo on a card", () => {
  const PHOTO = { kind: "photo", alt: { en: "A photo", vi: "Ảnh" }, credit: "NASA", license: "Public domain", sourceUrl: "https://example.org/photo" };

  it("is the saved one, with no word to the server", async () => {
    published = [{ version: "v1", discovery: sampleDiscovery("ball-lightning", { picture: PHOTO }) }, item("ice-circles")];
    const library = start();
    expect(await library.photo("ball-lightning")).toBeNull();
    expect(asked).toEqual([]);
    await open("ball-lightning", library);
    online = false;
    expect(await start().photo("ball-lightning")).toBe("file:///ball-lightning.v1.jpg");
    disk.set("ball-lightning.v1.jpg", PICTURE.slice(0, 3));
    expect(await start().photo("ball-lightning")).toBeNull();
  });

  it("is never our own drawing, which gives the guess away", async () => {
    await open("ice-circles");
    expect(await start().photo("ice-circles")).toBeNull();
  });
});

describe("files that are cut short or make no sense", () => {
  it("count as not saved, and are replaced", async () => {
    await open("ball-lightning");
    const whole = String(disk.get("ball-lightning.json"));
    for (const broken of [whole.slice(0, SIZE), "", "null", '{"version":"v1","discovery":{}}']) {
      disk.set("ball-lightning.json", broken);
      online = false;
      const library = start();
      expect(await open("ball-lightning", library)).toEqual([{ kind: "unreachable" }]);
      expect(library.getState().saved.size).toBe(0);
      online = true;
      expect(brief(await open("ball-lightning"))[0]).toEqual(["v1", null]);
      expect(disk.get("ball-lightning.json")).toBe(whole);
    }
  });

  it("never show half a picture", async () => {
    await open("ball-lightning");
    disk.set("ball-lightning.v1.jpg", PICTURE.slice(0, 3));
    online = false;
    expect(brief(await open("ball-lightning"))).toEqual([["v1", null]]);
  });

  it("do not stop the list or the others", async () => {
    await open("ball-lightning");
    disk.set("_list.json", "{");
    disk.set("_opened.json", "[");
    const library = start();
    await library.refresh();
    expect(library.getState().list).toHaveLength(2);
    expect(brief(await open("ball-lightning", library))).toEqual([["v1", "file:///ball-lightning.v1.jpg"]]);
  });
});

describe("space on the phone", () => {
  it("lets go of the one opened longest ago", async () => {
    published.push(item("stone-tracks"));
    await open("ball-lightning");
    const one = [...disk].filter(([name]) => name.startsWith("ball-lightning")).reduce((sum, [, data]) => sum + data.length, 0);
    const room = one * 2 + SIZE;
    await open("ice-circles", start(room));
    // Opened again, so the other one is now the oldest.
    await open("ball-lightning", start(room));
    const library = start(room);
    await open("stone-tracks", library);
    expect(library.getState().saved).toEqual(new Set(["ball-lightning", "stone-tracks"]));
    expect([...disk.keys()].some((name) => name.startsWith("ice-circles"))).toBe(false);
    // It was still opened, now and the next time the app starts.
    const later = start(room);
    await later.refresh();
    for (const each of [library, later]) expect(each.getState().opened).toEqual(new Set(["ball-lightning", "ice-circles", "stone-tracks"]));
  });

  it("still shows everything when the phone is full", async () => {
    full = true;
    const library = start();
    expect(brief(await open("ball-lightning", library))).toEqual([["v1", null], ["v1", "https://api.test/api/discoveries/ball-lightning/picture?v=v1"]]);
    expect(library.getState()).toMatchObject({ saved: new Set() });
    await library.refresh();
    expect(library.getState().list).toHaveLength(2);
  });
});
