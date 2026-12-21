import { describe, expect, it } from "vitest";
import { TOPICS } from "./catalog.ts";
import type { Category } from "./domain.ts";
import { getRelatedTopics, type RelatableTopic } from "./related.ts";

function t(slug: string, category: Category, relatedSlugs: readonly string[] = []): RelatableTopic {
  return { slug, category, relatedSlugs };
}

const TOPICS_FIXTURE = [
  t("cats", "nature", ["octopus"]),
  t("sky", "science"),
  t("octopus", "nature"),
  t("whale", "nature"),
  t("moon", "space"),
  t("ice", "science"),
  t("frog", "nature"),
];

const slugs = (list: readonly RelatableTopic[]) => list.map((topic) => topic.slug);

describe("getRelatedTopics", () => {
  it("prefers unexplored topics in the same category, hand-picked ones first", () => {
    expect(slugs(getRelatedTopics("cats", TOPICS_FIXTURE, []))).toEqual(["octopus", "whale", "frog"]);
  });

  it("puts explored same-category topics after unexplored ones", () => {
    expect(slugs(getRelatedTopics("cats", TOPICS_FIXTURE, ["octopus"]))).toEqual([
      "whale",
      "frog",
      "octopus",
    ]);
  });

  it("then unexplored other categories, then explored ones", () => {
    const all = getRelatedTopics("cats", TOPICS_FIXTURE, ["octopus", "whale", "frog", "sky"], 6);
    expect(slugs(all)).toEqual(["octopus", "whale", "frog", "moon", "ice", "sky"]);
  });

  it("fills from other categories when the category runs out", () => {
    expect(slugs(getRelatedTopics("moon", TOPICS_FIXTURE, ["cats"]))).toEqual(["sky", "octopus", "whale"]);
  });

  it("never includes the current topic and respects the limit", () => {
    for (const limit of [0, 1, 3, 10]) {
      const result = getRelatedTopics("sky", TOPICS_FIXTURE, [], limit);
      expect(slugs(result)).not.toContain("sky");
      expect(result).toHaveLength(Math.min(limit, TOPICS_FIXTURE.length - 1));
    }
  });

  it("is deterministic and does not mutate its input", () => {
    const before = slugs(TOPICS_FIXTURE);
    const a = getRelatedTopics("ice", TOPICS_FIXTURE, ["moon"]);
    const b = getRelatedTopics("ice", TOPICS_FIXTURE, ["moon"]);
    expect(a).toEqual(b);
    expect(slugs(TOPICS_FIXTURE)).toEqual(before);
  });

  it("handles an unknown current slug and an empty list", () => {
    expect(slugs(getRelatedTopics("nope", TOPICS_FIXTURE, ["cats"], 2))).toEqual(["sky", "octopus"]);
    expect(getRelatedTopics("cats", [], [])).toEqual([]);
  });

  it("returns three distinct catalog topics for every real topic", () => {
    for (const topic of TOPICS) {
      const related = getRelatedTopics(topic.slug, TOPICS, []);
      expect(related).toHaveLength(3);
      expect(new Set(related.map((item) => item.slug)).size).toBe(3);
      expect(related.every((item) => item.slug !== topic.slug)).toBe(true);
      expect(related[0]?.category).toBe(topic.category);
    }
  });
});
