import { describe, expect, it } from "vitest";
import { CATEGORIES, DEPTH_LEVELS, LOCALES } from "./domain.ts";
import {
  PHASE1_SLUGS,
  TOPICS,
  assertCatalogComplete,
  getTopicBySlug,
  relatedTopics,
} from "./catalog.ts";

const NEW_SLUGS = [
  "how-airplanes-fly",
  "why-is-the-ocean-blue",
  "why-do-earthquakes-happen",
  "how-do-rockets-launch",
  "tet-lunar-calendar",
  "mid-autumn-moon-tides",
  "mekong-delta-floods",
  "pho-broth-chemistry",
] as const;

describe("catalog", () => {
  it("ships 20 complete bilingual topics and keeps the original 12", () => {
    expect(TOPICS).toHaveLength(20);
    expect(PHASE1_SLUGS).toHaveLength(12);
    for (const slug of PHASE1_SLUGS) {
      expect(getTopicBySlug(slug)?.content.en.adult.title).toBeTruthy();
    }
    for (const slug of NEW_SLUGS) {
      expect(getTopicBySlug(slug)).toBeTruthy();
    }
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

  it("attaches vocabulary, myths, related topics, and level enrichments", () => {
    for (const topic of TOPICS) {
      expect(topic.vocabulary.length).toBeGreaterThanOrEqual(3);
      expect(topic.vocabulary.length).toBeLessThanOrEqual(6);
      expect(relatedTopics(topic)).toHaveLength(3);
      expect(topic.content.en.kids.tryAtHome.steps.length).toBeGreaterThanOrEqual(2);
      expect(topic.content.vi.deep_dive.openQuestions).toHaveLength(3);
    }
  });

  it("wires interactive widgets to the matching topics", () => {
    expect(getTopicBySlug("why-the-sky-is-blue")?.widgetId).toBe("sky-scattering");
    expect(getTopicBySlug("how-do-rockets-launch")?.widgetId).toBe("rocket-thrust");
    expect(getTopicBySlug("mid-autumn-moon-tides")?.widgetId).toBe("moon-tides");
    expect(getTopicBySlug("why-do-earthquakes-happen")?.widgetId).toBe("plate-stress");
  });

  it("keeps one canonical sky topic and the new airplane wonder", () => {
    expect(getTopicBySlug("why-the-sky-is-blue")?.content.en.kids.title).toBe(
      "Why is the sky blue?",
    );
    expect(getTopicBySlug("why-is-the-sky-blue")).toBeUndefined();
    expect(getTopicBySlug("how-airplanes-fly")?.content.en.adult.title).toBe(
      "How do airplanes stay in the air?",
    );
    expect(getTopicBySlug("how-airplanes-fly")?.content.vi.adult.title).toBe(
      "Tại sao máy bay nặng hàng trăm tấn vẫn bay được?",
    );
  });

  it("ships 20 distinct slugs with related links that stay inside the catalog", () => {
    const slugs = TOPICS.map((topic) => topic.slug);
    expect(slugs).toHaveLength(20);
    expect(new Set(slugs).size).toBe(20);
    expect(slugs).toContain("why-the-sky-is-blue");
    expect(slugs).toContain("how-airplanes-fly");
    expect(slugs).not.toContain("why-is-the-sky-blue");

    const titles = TOPICS.map((topic) => topic.content.en.adult.title.toLowerCase());
    expect(new Set(titles).size).toBe(20);

    for (const topic of TOPICS) {
      expect(topic.relatedSlugs).toHaveLength(3);
      expect(new Set(topic.relatedSlugs).size).toBe(3);
      for (const related of topic.relatedSlugs) {
        expect(related).not.toBe(topic.slug);
        expect(getTopicBySlug(related)?.slug).toBe(related);
        expect(related).not.toBe("why-is-the-sky-blue");
      }
    }
  });
});
