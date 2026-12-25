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
