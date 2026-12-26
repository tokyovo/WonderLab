import { expect, it } from "vitest";
import { discoveryCard, discoveryIssues, parseDiscovery, parseDiscoveryCard } from "./discovery.ts";

const text = (en: string) => ({ en, vi: `${en} vi` });
const question = (correct: number) => ({ question: text("Why?"), choices: [text("a"), text("b"), text("c")], correct, why: text("Because.") });
const words = (count: number) => Array.from({ length: count }, () => "word").join(" ");
const levels = { kids: words(70), explorer: words(130), adult: words(200), deep_dive: words(300) };
const good = {
  slug: "why-tests-pass",
  category: "science",
  color: "ocean",
  icon: "🔬",
  title: text("Why tests pass"),
  hook: text("Guess first."),
  picture: { kind: "photo", alt: text("A test"), credit: "Someone", license: "CC BY 4.0", sourceUrl: "https://example.org/photo" },
  guess: question(0),
  body: { en: levels, vi: levels },
  didYouKnow: text("A fact."),
  words: [{ term: text("a"), meaning: text("b") }, { term: text("c"), meaning: text("d") }],
  quiz: [question(1), question(2)],
  related: ["why-ice-floats", "how-soap-works"],
  sources: ["https://a.org/1", "https://b.org/2", "https://b.org/3"].map((url) => ({ title: "Page", url })),
};
const parse = (change: object) => parseDiscovery({ ...good, ...change });

it("reads a Discovery and finds nothing wrong with it", () => {
  const parsed = parse({});
  if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
  expect(parsed.value).toEqual(good);
  expect(discoveryIssues(parsed.value)).toEqual([]);
  expect(parseDiscoveryCard(discoveryCard(parsed.value)).ok).toBe(true);
});

it("gives a card a cover for a photo, never for a drawing", () => {
  const card = (change: object) => {
    const parsed = parse(change);
    if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
    return discoveryCard(parsed.value);
  };
  expect(card({}).cover).toBe(true);
  expect(card({ picture: { kind: "drawing", alt: text("A test") } }).cover).toBe(false);
});

it("reads a card from before there were covers", () => {
  const { slug, category, color, icon, title, hook } = good;
  const old = { slug, category, color, icon, title, hook };
  expect(parseDiscoveryCard(old)).toEqual({ ok: true, value: { ...old, cover: false } });
  expect(parseDiscoveryCard({ ...old, cover: "yes" })).toMatchObject({ value: { cover: false } });
});

const search = { en: ["blood", "cheeks", "shy", "red face"], vi: ["máu", "má", "xấu hổ", "Việt Nam"] };

it("carries search words to the card, and does without them", () => {
  const parsed = parse({ search });
  if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
  const card = discoveryCard(parsed.value);
  expect(card.search).toEqual(search);
  expect(parseDiscoveryCard(JSON.parse(JSON.stringify(card)))).toEqual({ ok: true, value: card });
});

it("still shows a card whose search words make no sense", () => {
  const { slug, category, color, icon, title, hook } = good;
  const old = { slug, category, color, icon, title, hook };
  for (const words of [undefined, null, "blood", { en: search.en }, { en: ["one"], vi: ["một"] }]) expect(parseDiscoveryCard({ ...old, search: words })).toEqual({ ok: true, value: { ...old, cover: false } });
});

it.each([
  ["only one language", { en: search.en }, "discovery.search.vi"],
  ["too few", { ...search, en: ["blood", "shy", "face"] }, "discovery.search.en"],
  ["too many", { ...search, en: ["1", "2", "3", "4", "5", "6", "7", "8", "9"] }, "discovery.search.en"],
  ["an empty one", { ...search, vi: ["máu", "má", "xấu hổ", " "] }, "discovery.search.vi.3"],
  ["one with a space around it", { ...search, vi: ["máu", "má", "xấu hổ", "mặt "] }, "discovery.search.vi.3"],
  ["a long one", { ...search, en: ["blood", "cheeks", "shy", "w".repeat(31)] }, "discovery.search.en.3"],
  ["the same one twice", { ...search, vi: ["máu", "má", "Máu", "xấu hổ"] }, "discovery.search.vi"],
  ["nothing", null, "discovery.search"],
])("refuses search words with %s", (_, words, path) => {
  const parsed = parse({ search: words });
  expect(parsed.ok ? [] : parsed.errors.map((error) => error.path)).toContain(path);
});

it("points out a search word that gives the guess away", () => {
  const guess = { ...question(0), question: text("What was squeezed?"), choices: [{ en: "A nerve", vi: "Một dây thần kinh" }, { en: "The skin", vi: "Lớp da" }, { en: "A toenail", vi: "Móng chân" }] };
  const parsed = parse({ guess, search: { en: ["Nerve", "skin", "numb", "nerves of steel"], vi: ["dây thần kinh", "da", "tê", "chân"] } });
  if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
  expect(discoveryIssues(parsed.value).filter((issue) => issue.startsWith("search"))).toEqual(['search en "Nerve" gives the guess away', 'search vi "dây thần kinh" gives the guess away']);
});

it.each([
  ["a missing Vietnamese title", { title: { en: "Only English" } }, "discovery.title.vi"],
  ["a missing level", { body: { en: levels, vi: { ...levels, kids: "" } } }, "discovery.body.vi.kids"],
  ["a picture we may not sell", { picture: { ...good.picture, license: "CC BY-NC 4.0" } }, "discovery.picture.license"],
  ["an answer that is not there", { guess: question(3) }, "discovery.guess.correct"],
  ["a source that is not https", { sources: [{ title: "x", url: "javascript:alert(1)" }, ...good.sources] }, "discovery.sources.0.url"],
  ["something that is not an object", { quiz: "no" }, "discovery.quiz"],
])("refuses %s", (_, change, path) => {
  const parsed = parse(change);
  expect(parsed.ok ? [] : parsed.errors.map((error) => error.path)).toContain(path);
});

it("points out writing problems", () => {
  const parsed = parse({ quiz: [question(0), question(0)], sources: good.sources.map((source, i) => ({ ...source, url: `https://en.wikipedia.org/${i}` })), body: { en: { ...levels, kids: words(20) }, vi: levels } });
  if (!parsed.ok) throw new Error("should parse");
  const issues = discoveryIssues(parsed.value).join("\n");
  for (const part of ["same place", "two sites", "not be Wikipedia", "en kids is 20 words"]) expect(issues).toContain(part);
});

it("points out a right answer that is easy to spot by its length", () => {
  const long = { ...question(0), choices: [text("A bubble popping deep inside your tummy"), text("A small door"), text("Your two lips")] };
  const even = { ...long, correct: 1 };
  const issues = (guess: object) => {
    const parsed = parse({ guess });
    if (!parsed.ok) throw new Error("should parse");
    return discoveryIssues(parsed.value).filter((issue) => issue.includes("much longer"));
  };
  expect(issues(long)).toHaveLength(2);
  expect(issues(even)).toEqual([]);
});

it("points out a replaced Vietnamese spelling and its place, but not in the search words", () => {
  const issues = (change: object) => {
    const parsed = parse(change);
    if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
    return discoveryIssues(parsed.value);
  };
  const vi = { ...search, vi: ["rô-bốt", "má", "xấu hổ", "giông bão"] };
  expect(issues({ search: vi })).toEqual([]);
  expect(issues({ title: { en: "A robot", vi: "Một con rô-bốt" } })).toEqual(['title.vi: write "robot", not "rô-bốt"']);
  expect(issues({ body: { en: levels, vi: { ...levels, kids: `${levels.kids} 3 tỷ` } } })).toEqual(['body.vi.kids: write "tỉ", not "tỷ"']);
  expect(issues({ quiz: [question(1), { ...question(2), why: { en: "You.", vi: "Vì em cười." } }] })).toEqual([expect.stringContaining('quiz.1.why.vi: the reader is "bạn"')]);
});

it("points out a British spelling and its place, but not in the search words", () => {
  const issues = (change: object) => {
    const parsed = parse(change);
    if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
    return discoveryIssues(parsed.value);
  };
  expect(issues({ search: { ...search, en: ["colour", "cheeks", "shy", "grey"] } })).toEqual([]);
  expect(issues({ title: { en: "A grey cat", vi: "Con mèo xám" } })).toEqual(['title.en: write "gray", not "grey"']);
});
