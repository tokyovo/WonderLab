import { describe, expect, it } from "vitest";
import { parseTopicSlug, type Topic } from "./domain.ts";
import {
  dailyTopicIndex,
  filterTopics,
  pickDailyTopic,
  summarizeTopic,
} from "./query.ts";

const level = {
  title: "Octopus color",
  dek: "Skin that thinks.",
  body: "Octopuses change color with chromatophores.",
  keyTakeaways: ["Skin cells expand", "RNA can be edited", "Camouflage is fast"] as const,
  didYouKnow: "Two-thirds of an octopus neurons sit in its arms.",
  quiz: {
    question: "What lets an octopus change color?",
    choices: ["Fur", "Chromatophores", "Scales"] as const,
    correctIndex: 1 as const,
    explanation: "Chromatophores expand and shrink pigment sacs.",
  },
};

function topic(slug: string, category: Topic["category"], title: string): Topic {
  const variant = { ...level, title };
  const levels = {
    kids: variant,
    explorer: variant,
    adult: variant,
    deep_dive: variant,
  };
  return {
    slug: parseTopicSlug(slug),
    category,
    illustrationSvg: "<svg></svg>",
    content: { en: levels, vi: { ...levels, adult: { ...variant, title: `${title} VI` } } },
  };
}

const catalog = [
  topic("octopus-color", "nature", "Octopus color"),
  topic("why-the-sky-is-blue", "science", "Why the sky is blue"),
];

describe("filterTopics", () => {
  it("filters by category", () => {
    const result = filterTopics(catalog, { locale: "en", category: "science" });
    expect(result.map((item) => item.slug)).toEqual(["why-the-sky-is-blue"]);
  });

  it("searches localized titles", () => {
    const result = filterTopics(catalog, { locale: "vi", q: "VI" });
    expect(result).toHaveLength(2);
  });
});

describe("daily topic", () => {
  it("is stable for a UTC calendar day", () => {
    const morning = new Date("2026-12-20T01:00:00Z");
    const evening = new Date("2026-12-20T23:00:00Z");
    expect(dailyTopicIndex(morning, 12)).toBe(dailyTopicIndex(evening, 12));
  });

  it("picks a topic from the catalog", () => {
    const picked = pickDailyTopic(catalog, new Date("2026-12-20T00:00:00Z"));
    expect(catalog).toContain(picked);
  });
});

describe("summarizeTopic", () => {
  it("returns the requested locale and level", () => {
    const summary = summarizeTopic(catalog[0]!, "vi", "adult");
    expect(summary.title).toBe("Octopus color VI");
    expect(summary.locale).toBe("vi");
    expect(summary.level).toBe("adult");
  });
});
