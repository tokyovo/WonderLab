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

const VIETNAMESE_LETTERS = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;

// The ten topics that took the catalog from 20 to 30.
const EXPANSION_SLUGS = [
  "ha-long-bay-karst-towers",
  "son-doong-cave-jungle",
  "why-ice-floats",
  "how-soap-works",
  "why-mars-is-red",
  "blood-falls-antarctica",
  "singing-sand-dunes",
  "dong-son-bronze-drums",
  "why-we-get-goosebumps",
  "how-cuts-heal",
] as const;

// The ten topics that took the catalog from 30 to 40.
const WAVE_40_SLUGS = [
  "why-popcorn-pops",
  "why-saturn-has-flat-rings",
  "what-are-shooting-stars",
  "why-we-get-deja-vu",
  "why-did-lake-nyos-explode",
  "polynesian-wayfinding",
  "vietnamese-water-puppetry",
  "mu-cang-chai-rice-terraces",
  "why-coffee-wakes-you-up",
  "why-do-knuckles-crack",
] as const;

// The ten topics that took the catalog from 40 to 50.
const WAVE_50_SLUGS = [
  "how-lightning-forms",
  "why-magnets-stick",
  "why-the-sun-shines",
  "why-venus-is-so-hot",
  "con-dao-sea-turtles",
  "namibia-fairy-circles",
  "death-valley-sailing-stones",
  "my-son-cham-towers",
  "why-we-hiccup",
  "how-eyes-see-color",
] as const;

// The ten topics that took the catalog from 50 to 60, ten per category.
const WAVE_60_SLUGS = [
  "how-rainbows-form",
  "why-bread-rises",
  "how-eclipses-happen",
  "great-barrier-reef-corals",
  "lake-hillier-pink-lake",
  "boiling-river-amazon",
  "hoi-an-japanese-bridge",
  "antikythera-mechanism",
  "why-fingers-wrinkle-in-water",
  "why-we-yawn",
] as const;

describe("catalog", () => {
  it("ships 60 complete bilingual topics and keeps the original 12", () => {
    expect(TOPICS).toHaveLength(60);
    expect(PHASE1_SLUGS).toHaveLength(12);
    for (const slug of PHASE1_SLUGS) {
      expect(getTopicBySlug(slug)?.content.en.adult.title).toBeTruthy();
    }
    for (const slug of [...NEW_SLUGS, ...EXPANSION_SLUGS, ...WAVE_40_SLUGS, ...WAVE_50_SLUGS, ...WAVE_60_SLUGS]) {
      expect(getTopicBySlug(slug)).toBeTruthy();
    }
    expect(() => assertCatalogComplete()).not.toThrow();
  });

  it("covers every category", () => {
    const present = new Set(TOPICS.map((topic) => topic.category));
    expect([...present].sort()).toEqual([...CATEGORIES].sort());
  });

  it("balances the 60 topics across categories", () => {
    const counts = Object.fromEntries(
      CATEGORIES.map((category) => [
        category,
        TOPICS.filter((topic) => topic.category === category).length,
      ]),
    );
    expect(counts).toEqual({
      science: 10,
      space: 10,
      nature: 10,
      strange: 10,
      history: 10,
      human_body: 10,
    });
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

  it("ships 60 distinct slugs with related links that stay inside the catalog", () => {
    const slugs = TOPICS.map((topic) => topic.slug);
    expect(slugs).toHaveLength(60);
    expect(new Set(slugs).size).toBe(60);
    expect(slugs).toContain("why-the-sky-is-blue");
    expect(slugs).toContain("how-airplanes-stay-up");
    expect(slugs).toContain("why-do-cats-purr");
    expect(slugs).not.toContain("how-airplanes-fly");
    expect(slugs).not.toContain("why-is-the-sky-blue");

    const titles = TOPICS.map((topic) => topic.content.en.adult.title.toLowerCase());
    expect(new Set(titles).size).toBe(60);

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

  it("ships why-do-cats-purr as a nature topic with its kids titles", () => {
    const topic = getTopicBySlug("why-do-cats-purr");
    expect(topic?.category).toBe("nature");
    expect(topic?.content.en.kids.title).toBe("Why do cats purr?");
    expect(topic?.content.vi.kids.title).toBe("Tại sao mèo gừ gừ?");
  });

  it.each(["why-do-cats-purr", ...EXPANSION_SLUGS, ...WAVE_40_SLUGS, ...WAVE_50_SLUGS, ...WAVE_60_SLUGS])("ships %s as a complete bilingual topic", (slug) => {
    const topic = getTopicBySlug(slug);
    expect(topic).toBeDefined();
    if (!topic) return;

    expect(topic.widgetId).toBeNull();
    expect(topic.content.en.adult.title).not.toBe(topic.content.vi.adult.title);
    for (const level of DEPTH_LEVELS) {
      // Vietnamese copy is written in Vietnamese, not English left in place.
      expect(topic.content.vi[level].body).toMatch(VIETNAMESE_LETTERS);
      expect(topic.content.vi[level].title).toMatch(VIETNAMESE_LETTERS);
    }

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
