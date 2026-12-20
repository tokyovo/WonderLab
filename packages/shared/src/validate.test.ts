import { describe, expect, it } from "vitest";
import { parseTopic, parseTopicQuery } from "./validate.ts";
import { isDepthLevel, isLocale, isTopicSlug } from "./domain.ts";

const validLevel = {
  title: "Why the sky is blue",
  dek: "Sunlight meets air.",
  body: "Blue light scatters more than red light.",
  keyTakeaways: ["Air scatters light", "Blue scatters more", "Sunsets look red"],
  didYouKnow: "Violet scatters even more, but our eyes favor blue.",
  quiz: {
    question: "Why does the sky look blue?",
    choices: ["Oceans reflect", "Air scatters blue light", "The sun is blue"],
    correctIndex: 1,
    explanation: "Air molecules scatter shorter blue wavelengths more strongly.",
  },
};

function validTopic() {
  const levels = {
    kids: validLevel,
    explorer: { ...validLevel, title: "Sky color for explorers" },
    adult: { ...validLevel, title: "Sky color for adults" },
    deep_dive: { ...validLevel, title: "Sky color deep dive" },
  };
  return {
    slug: "why-the-sky-is-blue",
    category: "science",
    illustrationSvg: "<svg xmlns='http://www.w3.org/2000/svg'></svg>",
    content: { en: levels, vi: levels },
  };
}

describe("closed sets", () => {
  it("accepts only the two locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("vi")).toBe(true);
    expect(isLocale("fr")).toBe(false);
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
  it("accepts a complete bilingual four-level topic", () => {
    const result = parseTopic(validTopic());
    expect(result.ok).toBe(true);
  });

  it("rejects a topic missing Vietnamese content", () => {
    const topic = validTopic();
    const broken = { ...topic, content: { en: topic.content.en } };
    const result = parseTopic(broken);
    expect(result.ok).toBe(false);
  });

  it("rejects a topic missing a depth level", () => {
    const topic = validTopic();
    const { deep_dive: _removed, ...withoutDeepDive } = topic.content.en;
    void _removed;
    const broken = {
      ...topic,
      content: { ...topic.content, en: withoutDeepDive },
    };
    const result = parseTopic(broken);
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
