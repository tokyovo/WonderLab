import { describe, expect, it } from "vitest";
import { parseTopic, parseTopicQuery } from "./validate.ts";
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
