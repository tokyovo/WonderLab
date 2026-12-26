// The seed step, the tables and the routes together: rows made from files, put
// in a real SQLite database by the repo's own migrations, and read back by HTTP.
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { URL } from "node:url";
import { TOPICS, parseDiscovery, type Category } from "@wonderlab/shared";
import { beforeEach, describe, expect, it } from "vitest";
import { cloudDiscoveries } from "../src/cloud-discoveries.ts";
import { d1Store } from "../src/d1-store.ts";
import { coverKey, pictureKey } from "../src/discoveries.ts";
import { handleRequest } from "../src/handler.ts";
import { bestFit, makeCovers } from "./covers.ts";
import { discoveryList, discoverySql, inTurns, readDiscovery, uploads, type SeedItem } from "./discovery-rows.ts";

const both = (en: string) => ({ en, vi: `${en} (vi)` });
const question = (correct: number) => ({ question: both("Why?"), choices: [both("a"), both("b"), both("c")], correct, why: both("Because.") });
const levels = { kids: "k", explorer: "e", adult: "a", deep_dive: "d" };
const PHOTO = { kind: "photo", alt: both("alt"), credit: "NASA", license: "Public domain", sourceUrl: "https://example.org/photo" };
const DRAWING = { kind: "drawing", alt: both("alt") };
const file = (slug: string, category: Category, title = slug, picture: object = DRAWING) =>
  Buffer.from(
    JSON.stringify({
      slug, category, color: "ocean", icon: "🐟", title: both(title), hook: both("It's a hook"),
      picture, guess: question(0), body: { en: levels, vi: levels }, didYouKnow: both("yes"),
      words: [{ term: both("t"), meaning: both("m") }, { term: both("u"), meaning: both("n") }], quiz: [question(1), question(2)],
      related: ["one", "two"], sources: [1, 2, 3].map((n) => ({ title: "s", url: `https://example.org/${n}` })),
    }),
  );
const JPEG = Buffer.from([0xff, 0xd8, 1, 2, 3]);
const COVER = Buffer.from([0xff, 0xd8, 9]);
const PNG = Buffer.from([0x89, 0x50, 1, 2, 3]);

let db: DatabaseSync;
let asked: string[];

// The part of D1 the stores use, over SQLite, remembering what was asked.
function d1(): D1Database {
  const prepare = (sql: string, values: SQLInputValue[] = []) => ({
    bind: (...next: SQLInputValue[]) => prepare(sql, next),
    all: async () => (asked.push(sql), { results: db.prepare(sql).all(...values) }),
    first: async () => (asked.push(sql), db.prepare(sql).get(...values) ?? null),
  });
  return { prepare } as unknown as D1Database;
}

let files: Map<string, Uint8Array>;
const bucket = () => ({ get: async (key: string) => (files.has(key) ? { body: files.get(key) } : null) }) as unknown as R2Bucket;

function seed(items: readonly SeedItem[]) {
  db.exec(discoverySql(items));
  const made = uploads(items, () => "picture", () => "cover");
  for (const { key, file } of [...made.pictures, ...made.covers]) files.set(key, file === "cover" ? COVER : JPEG);
  const list = discoveryList(items);
  files.set(list.key, Buffer.from(list.json));
}

const get = (path: string, headers: Record<string, string> = {}) =>
  handleRequest(new Request(`http://wonderlab.test${path}`, { headers }), d1Store(d1()), cloudDiscoveries(d1(), bucket()));

const fish = readDiscovery("fish-rain", file("fish-rain", "nature"), JPEG);
// A photo, and the other is a drawing.
const moon = readDiscovery("moon-made", file("moon-made", "space", "moon-made", PHOTO), JPEG);

beforeEach(() => {
  db = new DatabaseSync(":memory:");
  const dir = new URL("../migrations/", import.meta.url);
  for (const name of readdirSync(dir).sort()) db.exec(readFileSync(new URL(name, dir), "utf8"));
  asked = [];
  files = new Map();
  seed([fish, moon]);
});

describe("reading a Discovery from its files", () => {
  it("gives a new version when the text or the picture changes, and only then", () => {
    expect(readDiscovery("fish-rain", file("fish-rain", "nature"), JPEG).version).toBe(fish.version);
    expect(readDiscovery("fish-rain", file("fish-rain", "nature", "New"), JPEG).version).not.toBe(fish.version);
    expect(readDiscovery("fish-rain", file("fish-rain", "nature"), Buffer.concat([JPEG, JPEG])).version).not.toBe(fish.version);
  });

  it("refuses a broken item, a wrong name and a picture that is not a JPEG", () => {
    expect(() => readDiscovery("fish-rain", Buffer.from('{"slug":"fish-rain"}'), JPEG)).toThrow("fish-rain.title");
    expect(() => readDiscovery("other", file("fish-rain", "nature"), JPEG)).toThrow("holds fish-rain");
    expect(() => readDiscovery("fish-rain", file("fish-rain", "nature"), PNG)).toThrow("not a JPEG");
  });

  it("takes one from each category in turn", () => {
    const items = ([["a", "nature"], ["b", "nature"], ["c", "space"], ["d", "nature"], ["e", "space"]] as const).map(([slug, category]) => readDiscovery(slug, file(slug, category), JPEG));
    expect(inTurns(items).map(({ item }) => item.slug)).toEqual(["a", "c", "b", "e", "d"]);
  });
});

describe("covers", () => {
  it("are made for photos and never for a drawing", () => {
    const { pictures: whole, covers } = uploads([fish, moon], (slug) => `from/${slug}.jpg`, (slug) => `made/${slug}.jpg`);
    expect(whole.map(({ key }) => key)).toEqual([pictureKey("fish-rain", fish.version), pictureKey("moon-made", moon.version)]);
    expect(covers).toEqual([{ key: coverKey("moon-made", moon.version), file: "made/moon-made.jpg" }]);
  });

  it("take the best quality that fits, or else the smallest", () => {
    expect(bestFit([30, 20, 12, 5], 12)).toBe(2);
    expect(bestFit([30, 20, 19], 12)).toBe(2);
  });

  it("stop the seed with a clear message when the tool is missing", async () => {
    await expect(makeCovers([{ photo: "a.jpg", cover: "b.jpg" }], "no-such-ffmpeg")).rejects.toThrow("need no-such-ffmpeg, and it is not on this computer");
  });
});

describe("discoverySql", () => {
  it("refuses an item D1 could not take", () => {
    expect(() => discoverySql([readDiscovery("long", file("long", "nature", "x".repeat(60_000)), JPEG)])).toThrow("long is too long");
  });
});

describe("GET /api/discoveries", () => {
  it("lists every card with its version, and costs the database one row", async () => {
    const response = await get("/api/discoveries");
    const body = (await response.json()) as { discoveries: { version: string; card: { slug: string; hook: { en: string }; cover: boolean } }[] };
    expect(body.discoveries.map(({ card, version }) => [card.slug, version])).toEqual([["fish-rain", fish.version], ["moon-made", moon.version]]);
    expect(body.discoveries[0]?.card.hook.en).toBe("It's a hook");
    expect(JSON.stringify(body)).not.toContain("body");
    expect(body.discoveries.map(({ card }) => card.cover)).toEqual([false, true]);
    expect(response.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(asked).toEqual(["SELECT tag FROM discovery_list"]);
  });

  it("answers 304 until something in the list changes", async () => {
    const tag = (await get("/api/discoveries")).headers.get("etag")!;
    for (const sent of [tag, `W/${tag}`, `"other", ${tag}`]) {
      const response = await get("/api/discoveries", { "if-none-match": sent });
      expect(response.status).toBe(304);
      expect(response.headers.get("etag")).toBe(tag);
      expect(await response.text()).toBe("");
    }
    // One small row each time, never the cards.
    expect(asked.slice(-3)).toEqual(Array(3).fill("SELECT tag FROM discovery_list"));
    seed([readDiscovery("fish-rain", file("fish-rain", "nature", "New"), JPEG), moon]);
    expect((await get("/api/discoveries", { "if-none-match": tag })).status).toBe(200);
  });

  it("is an error when the list's file is missing, so a phone keeps the list it has", async () => {
    files.delete(discoveryList([fish, moon]).key);
    expect((await get("/api/discoveries")).status).toBe(500);
  });

  it("has a new tag when only a card changes, so phones hear of a new field", () => {
    const tag = () => (db.prepare("SELECT tag FROM discovery_list").get() as { tag: string }).tag;
    const before = tag();
    seed([fish, moon]);
    expect(tag()).toBe(before);
    seed([fish, { ...moon, item: { ...moon.item, picture: { kind: "drawing", alt: both("alt") } } }]);
    expect(tag()).not.toBe(before);
  });

  it("is an empty list without a tag before the first seed", async () => {
    db.exec("DELETE FROM discoveries; DELETE FROM discovery_list");
    const response = await get("/api/discoveries", { "if-none-match": '""' });
    expect(response.headers.get("etag")).toBeNull();
    await expect(response.json()).resolves.toEqual({ discoveries: [] });
  });
});

describe("GET /api/discoveries/:slug", () => {
  it("returns the whole item and its version from one query", async () => {
    const body = (await (await get("/api/discoveries/moon-made")).json()) as { version: string; discovery: unknown };
    expect(body.version).toBe(moon.version);
    expect(parseDiscovery(body.discovery)).toEqual({ ok: true, value: moon.item });
    expect(asked).toHaveLength(1);
  });

  it("is 404 for one that does not exist", async () => {
    for (const path of ["nothing-here", "Not%20A%20Slug", "nothing-here/picture", "moon-made/other"]) expect((await get(`/api/discoveries/${path}`)).status).toBe(404);
  });
});

describe("GET /api/discoveries/:slug/picture", () => {
  it("can be kept forever under its version, without asking the database", async () => {
    const response = await get(`/api/discoveries/moon-made/picture?v=${moon.version}`);
    expect(response.headers.get("content-type")).toBe("image/jpeg");
    expect(response.headers.get("cache-control")).toContain("immutable");
    expect(Buffer.from(await response.arrayBuffer())).toEqual(JPEG);
    expect(asked).toEqual([]);
  });

  it("is 404 for a version that is not there, so a wrong picture is never kept", async () => {
    for (const v of ["0000000000000000", "../secret", ""]) expect((await get(`/api/discoveries/moon-made/picture?v=${v}`)).status).toBe(404);
  });

  it("gives the current picture without a version, not to be kept", async () => {
    const response = await get("/api/discoveries/moon-made/picture");
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-cache");
  });
});

describe("GET /api/discoveries/:slug/cover", () => {
  const cover = (slug: string, query: string, method = "GET") =>
    handleRequest(new Request(`http://wonderlab.test/api/discoveries/${slug}/cover${query}`, { method }), d1Store(d1()), cloudDiscoveries(d1(), bucket()));

  it("can be kept forever under its version, without asking the database", async () => {
    const response = await cover("moon-made", `?v=${moon.version}`);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/jpeg");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("cache-control")).toBe("public, max-age=31536000, immutable");
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(Buffer.from(await response.arrayBuffer())).toEqual(COVER);
    expect(asked).toEqual([]);
  });

  it("is 404 for a drawing, which would give the guess away", async () => {
    expect((await get(`/api/discoveries/fish-rain/picture?v=${fish.version}`)).status).toBe(200);
    expect((await cover("fish-rain", `?v=${fish.version}`)).status).toBe(404);
  });

  it("is 404 without a version or for anything unknown", async () => {
    for (const query of ["", "?v=", "?v=0000000000000000", "?v=../secret", `?v=${moon.version}-cover`]) expect((await cover("moon-made", query)).status).toBe(404);
    expect((await cover("nothing-here", `?v=${moon.version}`)).status).toBe(404);
  });

  it("is only for GET", async () => {
    for (const method of ["HEAD", "POST", "PUT", "DELETE"]) expect((await cover("moon-made", `?v=${moon.version}`, method)).status).toBe(405);
  });
});

describe("d1Store.get", () => {
  it("reads only the topic it was asked for", async () => {
    const [topic, other] = TOPICS;
    for (const [order, each] of [topic!, other!].entries()) {
      const { slug, category, illustrationSvg, content, ...extras } = each;
      db.prepare("INSERT INTO topics VALUES (?, ?, ?, ?, ?)").run(slug, category, illustrationSvg, order, JSON.stringify(extras));
      for (const [locale, all] of Object.entries(content))
        for (const [level, { title, dek, body, keyTakeaways, didYouKnow, quiz, ...rest }] of Object.entries(all))
          db.prepare("INSERT INTO topic_levels VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").run(slug, locale, level, title, dek, body, JSON.stringify(keyTakeaways), didYouKnow, JSON.stringify(quiz), JSON.stringify(rest));
    }
    const store = d1Store(d1());
    expect(await store.get(other!.slug)).toEqual((await store.list())[1]);
    expect(asked.slice(0, 2).every((sql) => sql.endsWith("WHERE slug = ?"))).toBe(true);
    expect(await store.get("nothing-here")).toBeUndefined();
  });
});
