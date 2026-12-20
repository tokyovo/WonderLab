import { describe, expect, it } from "vitest";
import { CATEGORIES, DEPTH_LEVELS, LOCALES } from "./domain.ts";
import { TOPICS, assertCatalogComplete, getTopicBySlug } from "./catalog.ts";

describe("catalog", () => {
  it("ships 12 complete bilingual topics", () => {
    expect(TOPICS).toHaveLength(12);
    expect(() => assertCatalogComplete()).not.toThrow();
  });

  it("covers every category", () => {
    const present = new Set(TOPICS.map((topic) => topic.category));
    expect([...present].sort()).toEqual([...CATEGORIES].sort());
  });

  it("gives every topic distinct copy across locales and levels", () => {
    for (const topic of TOPICS) {
      for (const locale of LOCALES) {
        const titles = DEPTH_LEVELS.map((level) => topic.content[locale][level].title);
        expect(new Set(titles).size).toBe(DEPTH_LEVELS.length);
      }
      expect(topic.content.en.kids.body).not.toBe(topic.content.vi.kids.body);
    }
  });

  it("finds a topic by slug", () => {
    expect(getTopicBySlug("why-the-sky-is-blue")?.category).toBe("science");
    expect(getTopicBySlug("missing-topic")).toBeUndefined();
  });
});
