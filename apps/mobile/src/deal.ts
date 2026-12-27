import { DEPTH_LEVELS, FREE_TOPIC_SLUGS, LOCALES, TOPICS, WONDERS, type Topic, type Wonder } from "@wonderlab/shared";

// What a family gets for free and what one payment adds. A wonder has one lab,
// so `more` is also the number of labs Plus adds. The rest is counted in those
// wonders, because the Plus page promises each number.
export type Deal = {
  readonly total: number;
  readonly free: number;
  readonly more: number;
  readonly missions: number;
  readonly badges: number;
  // Every card of a story has words in both languages.
  readonly stories: number;
  // An article counts when all four levels are there in both languages.
  readonly articles: number;
};

const inBoth = (has: (locale: (typeof LOCALES)[number]) => unknown) => LOCALES.every(has);

export function countDeal(wonders: readonly Wonder[], topics: readonly Topic[], freeSlugs: readonly string[]): Deal {
  const added = wonders.filter((wonder) => !freeSlugs.includes(wonder.slug));
  const slugs = new Set(added.map((wonder) => wonder.slug));
  return {
    total: wonders.length,
    free: wonders.length - added.length,
    more: added.length,
    missions: added.reduce((sum, wonder) => sum + wonder.lab.missions.length, 0),
    badges: new Set(added.flatMap(({ badge }) => (inBoth((locale) => badge[locale]) ? [badge.en] : []))).size,
    stories: added.filter(({ story }) => story.every((card) => inBoth((locale) => card.title[locale] && card.body[locale]))).length,
    articles: topics.filter(({ slug, content }) => slugs.has(slug) && inBoth((locale) => DEPTH_LEVELS.every((level) => content[locale][level]?.body))).length,
  };
}

export const DEAL = countDeal(WONDERS, TOPICS, FREE_TOPIC_SLUGS);
