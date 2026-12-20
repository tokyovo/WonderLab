import { describe, expect, it } from "vitest";
import { parsePrediction, parseTopic, parseTopicQuery, parseTopicSummary } from "./validate.ts";
import { summarizeTopic } from "./query.ts";
import { isDepthLevel, isLocale, isReadingMode, isTopicSlug } from "./domain.ts";
import { TOPICS } from "./catalog.ts";

describe("closed sets", () => {
  it("accepts only the two locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("vi")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("accepts the three reading modes", () => {
    expect(isReadingMode("en")).toBe(true);
    expect(isReadingMode("vi")).toBe(true);
    expect(isReadingMode("parallel")).toBe(true);
    expect(isReadingMode("both")).toBe(false);
  });

  it("accepts only the four depth levels", () => {
    expect(isDepthLevel("kids")).toBe(true);
    expect(isDepthLevel("deep_dive")).toBe(true);
    expect(isDepthLevel("teen")).toBe(false);
  });

  it("accepts kebab-case slugs", () => {
    expect(isTopicSlug("why-the-sky-is-blue")).toBe(true);
    expect(isTopicSlug("Why Sky")).toBe(false);
  });
});

describe("parseTopic", () => {
  it("accepts a complete catalog topic", () => {
    const result = parseTopic(TOPICS[0]);
    expect(result.ok).toBe(true);
  });

  it("rejects a topic missing Vietnamese content", () => {
    const topic = TOPICS[0]!;
    const broken = { ...topic, content: { en: topic.content.en } };
    const result = parseTopic(broken);
    expect(result.ok).toBe(false);
  });

  it("rejects a topic missing a depth level", () => {
    const topic = TOPICS[0]!;
    const { deep_dive: _removed, ...withoutDeepDive } = topic.content.en;
    void _removed;
    const broken = {
      ...topic,
      content: { ...topic.content, en: withoutDeepDive },
    };
    const result = parseTopic(broken);
    expect(result.ok).toBe(false);
  });

  it("rejects a kids level without try-at-home", () => {
    const topic = structuredClone(TOPICS[0]!);
    const { tryAtHome: _removed, ...kids } = topic.content.en.kids;
    void _removed;
    const broken = {
      ...topic,
      content: {
        ...topic.content,
        en: { ...topic.content.en, kids },
      },
    };
    const result = parseTopic(broken);
    expect(result.ok).toBe(false);
  });

  it("rejects fewer than three vocabulary terms", () => {
    const topic = TOPICS[0]!;
    const result = parseTopic({ ...topic, vocabulary: topic.vocabulary.slice(0, 2) });
    expect(result.ok).toBe(false);
  });
});

describe("parseTopicSummary", () => {
  const summary = summarizeTopic(TOPICS[0]!, "vi", "deep_dive");

  it("accepts a summary built from the catalog", () => {
    expect(parseTopicSummary(summary)).toEqual({ ok: true, value: summary });
  });

  it("accepts a summary that went through JSON", () => {
    expect(parseTopicSummary(JSON.parse(JSON.stringify(summary)))).toEqual({
      ok: true,
      value: summary,
    });
  });

  it.each([
    ["slug", { slug: "Not A Slug" }],
    ["category", { category: "cooking" }],
    ["locale", { locale: "fr" }],
    ["level", { level: "teen" }],
    ["illustrationSvg", { illustrationSvg: "<img>" }],
    ["title", { title: "" }],
    ["dek", { dek: 4 }],
  ])("rejects a bad %s with its path", (field, patch) => {
    const result = parseTopicSummary({ ...summary, ...patch }, "topics[2]");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors[0]?.path).toBe(`topics[2].${field}`);
  });

  it("rejects non-objects", () => {
    for (const value of [null, [], "topic", 3]) {
      expect(parseTopicSummary(value).ok).toBe(false);
    }
  });
});

describe("parsePrediction", () => {
  it("accepts a catalog prediction and rejects one missing Vietnamese", () => {
    const prediction = TOPICS[0]!.prediction;
    expect(parsePrediction(prediction)).toEqual({ ok: true, value: prediction });
    expect(parsePrediction({ en: prediction.en }).ok).toBe(false);
  });
});

describe("parseTopicQuery", () => {
  it("defaults locale and level", () => {
    const result = parseTopicQuery(new URLSearchParams());
    expect(result).toEqual({
      ok: true,
      value: { locale: "en", level: "adult" },
    });
  });

  it("rejects an unknown locale", () => {
    const result = parseTopicQuery(new URLSearchParams("locale=fr"));
    expect(result.ok).toBe(false);
  });

  it("rejects an unknown level", () => {
    const result = parseTopicQuery(new URLSearchParams("level=teen"));
    expect(result.ok).toBe(false);
  });
});
