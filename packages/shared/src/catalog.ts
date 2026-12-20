import { CATEGORIES, DEPTH_LEVELS, LOCALES, type Category, type Topic } from "./domain.ts";
import { parseTopic } from "./validate.ts";
import { auroraLights } from "./topics/aurora-lights.ts";
import { glowingOceans } from "./topics/glowing-oceans.ts";
import { greatPyramid } from "./topics/great-pyramid.ts";
import { howAirplanesStayUp } from "./topics/how-airplanes-stay-up.ts";
import { octopusRnaAndColor } from "./topics/octopus-rna-and-color.ts";
import { romanConcrete } from "./topics/roman-concrete.ts";
import { tardigradesInSpace } from "./topics/tardigrades-in-space.ts";
import { theMoonKeepsOneFace } from "./topics/the-moon-keeps-one-face.ts";
import { timeNearBlackHoles } from "./topics/time-near-black-holes.ts";
import { vaccinesTrainImmunity } from "./topics/vaccines-train-immunity.ts";
import { whyTheSkyIsBlue } from "./topics/why-the-sky-is-blue.ts";
import { whyWeDream } from "./topics/why-we-dream.ts";

const RAW_TOPICS: readonly Topic[] = [
  whyTheSkyIsBlue,
  howAirplanesStayUp,
  timeNearBlackHoles,
  theMoonKeepsOneFace,
  octopusRnaAndColor,
  tardigradesInSpace,
  glowingOceans,
  auroraLights,
  greatPyramid,
  romanConcrete,
  whyWeDream,
  vaccinesTrainImmunity,
];

export const TOPICS: readonly Topic[] = RAW_TOPICS.map((topic) => {
  const parsed = parseTopic(topic);
  if (!parsed.ok) {
    throw new Error(`Catalog topic failed validation: ${topic.slug}`);
  }
  return parsed.value;
});

export function getTopicBySlug(slug: string): Topic | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}

export function catalogCategories(): readonly Category[] {
  return CATEGORIES;
}

export function assertCatalogComplete(topics: readonly Topic[] = TOPICS): void {
  if (topics.length < 12) {
    throw new Error(`Expected at least 12 topics, found ${topics.length}`);
  }
  const slugs = new Set<string>();
  const categories = new Set<Category>();
  for (const topic of topics) {
    if (slugs.has(topic.slug)) {
      throw new Error(`Duplicate slug ${topic.slug}`);
    }
    slugs.add(topic.slug);
    categories.add(topic.category);
    for (const locale of LOCALES) {
      for (const level of DEPTH_LEVELS) {
        const variant = topic.content[locale][level];
        if (variant.body.length < 80) {
          throw new Error(`${topic.slug} ${locale} ${level} body is too short`);
        }
      }
      const kids = topic.content[locale].kids.body;
      const deep = topic.content[locale].deep_dive.body;
      if (kids === deep) {
        throw new Error(`${topic.slug} ${locale} reuses kids copy for deep dive`);
      }
    }
    if (topic.content.en.adult.title === topic.content.vi.adult.title) {
      throw new Error(`${topic.slug} uses the same adult title in en and vi`);
    }
  }
  for (const category of CATEGORIES) {
    if (!categories.has(category)) {
      throw new Error(`Catalog missing category ${category}`);
    }
  }
}
