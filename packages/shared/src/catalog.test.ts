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
  "why-do-cats-purr",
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

  it("keeps one canonical sky topic and one canonical airplane topic", () => {
    expect(getTopicBySlug("why-the-sky-is-blue")?.content.en.kids.title).toBe(
      "Why is the sky blue?",
    );
    expect(getTopicBySlug("why-is-the-sky-blue")).toBeUndefined();
    expect(getTopicBySlug("how-airplanes-stay-up")).toBeDefined();
    expect(getTopicBySlug("how-airplanes-fly")).toBeUndefined();
  });

  it("ships 20 distinct slugs with related links that stay inside the catalog", () => {
    const slugs = TOPICS.map((topic) => topic.slug);
    expect(slugs).toHaveLength(20);
    expect(new Set(slugs).size).toBe(20);
    expect(slugs).toContain("why-the-sky-is-blue");
    expect(slugs).toContain("how-airplanes-stay-up");
    expect(slugs).toContain("why-do-cats-purr");
    expect(slugs).not.toContain("how-airplanes-fly");
    expect(slugs).not.toContain("why-is-the-sky-blue");

    const titles = TOPICS.map((topic) => topic.content.en.adult.title.toLowerCase());
    expect(new Set(titles).size).toBe(20);

    for (const topic of TOPICS) {
      expect(topic.relatedSlugs).toHaveLength(3);
      expect(new Set(topic.relatedSlugs).size).toBe(3);
      for (const related of topic.relatedSlugs) {
        expect(related).not.toBe(topic.slug);
        expect(slugs).toContain(related);
        expect(related).not.toBe("why-is-the-sky-blue");
        expect(related).not.toBe("how-airplanes-fly");
      }
    }
  });

  it("ships why-do-cats-purr as a complete bilingual nature topic", () => {
    const topic = getTopicBySlug("why-do-cats-purr");
    expect(topic).toBeDefined();
    if (!topic) return;

    expect(topic.category).toBe("nature");
    expect(topic.widgetId).toBeNull();
    expect(topic.content.en.kids.title).toBe("Why do cats purr?");
    expect(topic.content.vi.kids.title).toBe("Tại sao mèo gừ gừ?");
    expect(topic.content.en.adult.title).not.toBe(topic.content.vi.adult.title);

    for (const level of DEPTH_LEVELS) {
      expect(topic.content.en[level].body).not.toBe(topic.content.vi[level].body);
      for (const locale of LOCALES) {
        const variant = topic.content[locale][level];
        expect(variant.body.split("\n\n").length).toBeGreaterThanOrEqual(2);
        expect(variant.previewQuestion.trim()).not.toBe("");
        expect(variant.keyTakeaways).toHaveLength(3);
      }
    }
    for (const locale of LOCALES) {
      const levels = topic.content[locale];
      expect(levels.kids.tryAtHome.steps.length).toBeGreaterThanOrEqual(2);
      expect(levels.explorer.tryAtHome.steps.length).toBeGreaterThanOrEqual(2);
      expect(levels.deep_dive.openQuestions).toHaveLength(3);
      expect(topic.mythReality[locale].myth.trim()).not.toBe("");
      expect(topic.mythReality[locale].reality.trim()).not.toBe("");
      expect(topic.prediction[locale].choices).toHaveLength(3);
      expect(topic.coReadPrompts[locale].length).toBeGreaterThanOrEqual(2);
    }

    expect(topic.vocabulary.length).toBeGreaterThanOrEqual(3);
    expect(topic.vocabulary.length).toBeLessThanOrEqual(6);
    expect(new Set(topic.relatedSlugs).size).toBe(3);
    expect(relatedTopics(topic).map((related) => related.slug)).toEqual([
      ...topic.relatedSlugs,
    ]);

    expect(topic.illustrationSvg).toMatch(/^<svg /);
    expect(topic.illustrationSvg).toContain('viewBox="0 0 320 200"');
    expect(topic.illustrationSvg).toContain('preserveAspectRatio="xMidYMid slice"');
    expect(topic.illustrationSvg).toContain('<rect width="320" height="200"');
  });
});
