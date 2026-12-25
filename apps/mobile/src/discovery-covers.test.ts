import { beforeEach, describe, expect, it } from "vitest";
import { coverBroke, coverCame, createDiscoveryCovers, stillLooking, type CoverCard, type Shown } from "./discovery-covers.ts";
import { parseTopicSlug } from "@wonderlab/shared";

const JPEG = new Uint8Array([0xff, 0xd8, 1, 2, 3, 4, 5, 6, 0xff, 0xd9]);
const card = (slug: string, version = "v1", cover = true): CoverCard => ({ slug: parseTopicSlug(slug)!, version, cover });

// The phone's folder. It outlives the covers, as files outlive the app.
let disk: Map<string, Uint8Array>;
let full: boolean;
const files = {
  all: async () => [...disk].map(([name, data]) => ({ name, size: data.length })),
  write: async (name: string, data: string | Uint8Array<ArrayBuffer>) => {
    if (full) throw new Error("No space left");
    disk.set(name, data as Uint8Array);
  },
  remove: async (name: string) => void disk.delete(name),
  address: async (name: string) => `file:///${name}`,
};

let asked: string[];
let answers: (() => void)[];
let reply: (slug: string) => Response;
let held: boolean;
const server = {
  baseUrl: "https://api.test/api",
  fetch: (async (input: unknown) => {
    const path = String(input).replace("https://api.test/api/discoveries/", "");
    asked.push(path);
    if (held) await new Promise<void>((go) => answers.push(go));
    return reply(path.split("/")[0]!);
  }) as typeof fetch,
};
// The covers as they are right after the app starts.
const start = (maxBytes?: number) => createDiscoveryCovers({ files, server, ...(maxBytes ? { maxBytes } : {}) });
const settle = () => new Promise((done) => setTimeout(done, 5));

async function get(which: CoverCard, covers = start()): Promise<string[]> {
  const shown: string[] = [];
  covers.ask(which, (address) => shown.push(address));
  await settle();
  return shown;
}

beforeEach(() => {
  disk = new Map();
  full = false;
  asked = [];
  answers = [];
  held = false;
  reply = () => new Response(JPEG);
});

describe("a cover", () => {
  it("comes from the server once, then from the phone, also after a restart", async () => {
    const covers = start();
    expect(await covers.saved(card("moon"))).toBeNull();
    expect(asked).toEqual([]);
    expect(await get(card("moon"), covers)).toEqual(["file:///moon.v1.10.jpg"]);
    expect(await covers.saved(card("moon"))).toBe("file:///moon.v1.10.jpg");
    expect(await start().saved(card("moon"))).toBe("file:///moon.v1.10.jpg");
    expect(asked).toEqual(["moon/cover?v=v1"]);
  });

  it("is never asked for when the list names none, as for a drawing", async () => {
    expect(await get(card("rain", "v1", false))).toEqual([]);
    disk.set("rain.v1.10.jpg", JPEG);
    expect(await start().saved(card("rain", "v1", false))).toBeNull();
    expect(asked).toEqual([]);
  });

  it("of an older version is not shown, and goes when the new one is here", async () => {
    await get(card("moon"));
    await get(card("moonlight"));
    const covers = start();
    expect(await covers.saved(card("moon", "v2"))).toBeNull();
    await get(card("moon", "v2"), covers);
    expect([...disk.keys()]).toEqual(["moonlight.v1.10.jpg", "moon.v2.10.jpg"]);
  });

  it("that was cut short on the phone counts as not there", async () => {
    await get(card("moon"));
    disk.set("moon.v1.10.jpg", JPEG.slice(0, 4));
    expect(await start().saved(card("moon"))).toBeNull();
    expect(disk.size).toBe(0);
  });

  it("that can't be drawn is forgotten and can be asked for again", async () => {
    const covers = start();
    await get(card("moon"), covers);
    await covers.forget(card("moon"));
    expect(await covers.saved(card("moon"))).toBeNull();
    expect(await get(card("moon"), covers)).toHaveLength(1);
  });
});

describe("a card whose cover can't be drawn", () => {
  // What the card does for as long as it is on the screen.
  async function look(draws: () => boolean): Promise<Shown> {
    const covers = start();
    let shown: Shown = null;
    for (let turn = 0; turn < 10 && stillLooking(shown, "v1"); turn++) {
      for (const address of await get(card("moon"), covers)) shown = coverCame(shown, "v1", address);
      if (draws()) continue;
      await covers.forget(card("moon"));
      shown = coverBroke(shown, "v1");
    }
    return shown;
  }

  it("asks once more, and shows the one that comes", async () => {
    let drawn = 0;
    expect(await look(() => ++drawn > 1)).toMatchObject({ address: "file:///moon.v1.10.jpg" });
    expect(asked).toHaveLength(2);
  });

  it("keeps its icon after the second bad file, until there is a new version", async () => {
    const shown = await look(() => false);
    expect(shown?.address).toBeNull();
    expect(asked).toHaveLength(2);
    expect(stillLooking(shown, "v2")).toBe(true);
    expect(coverCame(shown, "v2", "x")).toEqual({ version: "v2", address: "x", broke: 0 });
  });
});

describe("the line", () => {
  it("asks for three at a time, and skips a card that left the screen", async () => {
    held = true;
    const covers = start();
    const shown: string[] = [];
    const stops = ["a", "b", "c", "d", "e"].map((slug) => covers.ask(card(slug), () => shown.push(slug)));
    await settle();
    expect(asked.map((path) => path[0])).toEqual(["a", "b", "c"]);
    stops[3]!();
    answers[0]!();
    await settle();
    expect(asked.map((path) => path[0])).toEqual(["a", "b", "c", "e"]);
    answers.forEach((go) => go());
    await settle();
    expect(shown.sort()).toEqual(["a", "b", "c", "e"]);
  });

  it("asks once for a card that leaves and comes back while its cover is on the way", async () => {
    held = true;
    const covers = start();
    const shown: string[] = [];
    covers.ask(card("a"), () => shown.push("first"))();
    covers.ask(card("a"), () => shown.push("second"));
    await settle();
    answers[0]!();
    await settle();
    expect(shown).toEqual(["second"]);
    expect(asked).toHaveLength(1);
  });
});

describe("when it fails", () => {
  it("tries once more, lets the others through, and tries again when the card comes back", async () => {
    reply = (slug) => (slug === "a" ? new Response(null, { status: 500 }) : new Response(JPEG));
    const covers = start();
    const shown: string[] = [];
    for (const slug of ["a", "b"]) covers.ask(card(slug), () => shown.push(slug));
    await settle();
    expect(shown).toEqual(["b"]);
    expect(asked.filter((path) => path.startsWith("a/"))).toHaveLength(2);
    reply = () => new Response(JPEG);
    expect(await get(card("a"), covers)).toHaveLength(1);
  });

  it("does not ask again for one the server does not have", async () => {
    reply = () => new Response(null, { status: 404 });
    const covers = start();
    await get(card("a"), covers);
    await get(card("a"), covers);
    expect(asked).toHaveLength(1);
  });

  it("keeps nothing that is not a whole picture", async () => {
    for (const body of ["<html>Welcome</html>", JPEG.slice(0, 5)]) {
      reply = () => new Response(body as BodyInit);
      expect(await get(card("a"))).toEqual([]);
    }
    expect(disk.size).toBe(0);
  });

  it("still shows the server's own when the phone is full", async () => {
    full = true;
    expect(await get(card("a"))).toEqual(["https://api.test/api/discoveries/a/cover?v=v1"]);
  });

  it("works when the folder can't be read", async () => {
    const covers = createDiscoveryCovers({ server, files: { ...files, all: () => Promise.reject(new Error("no")) } });
    expect(await covers.saved(card("a"))).toBeNull();
    expect(await get(card("a"), covers)).toHaveLength(1);
  });
});

it("stays inside its limit, and lets go of the one shown longest ago", async () => {
  const covers = start(30);
  for (const slug of ["a", "b", "c"]) await get(card(slug), covers);
  await covers.saved(card("a"));
  await get(card("d"), covers);
  expect([...disk.keys()]).toEqual(["a.v1.10.jpg", "c.v1.10.jpg", "d.v1.10.jpg"]);
});

it("deletes no more than it has to when three come at once", async () => {
  const slow = { ...files, remove: (name: string) => new Promise<void>((done) => setTimeout(() => done(void disk.delete(name)), 1)) };
  const covers = createDiscoveryCovers({ files: slow, server, maxBytes: 90 });
  for (const slug of ["a", "b", "c", "d", "e", "f"]) await get(card(slug), covers);
  // Three times the size, so each has to push out several.
  reply = () => new Response(new Uint8Array([0xff, 0xd8, ...Array<number>(26).fill(1), 0xff, 0xd9]));
  for (const slug of ["x", "y", "z"]) covers.ask(card(slug), () => undefined);
  await new Promise((done) => setTimeout(done, 40));
  expect([...disk.keys()].map((name) => name[0])).toEqual(["x", "y", "z"]);
});
