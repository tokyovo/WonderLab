import { FREE_TOPIC_SLUGS, WONDERS, type Wonder } from "@wonderlab/shared";

// What a family gets for free and what one payment adds. A wonder has one lab,
// so `more` is also the number of labs Plus adds. `missions` counts theirs.
export type Deal = {
  readonly total: number;
  readonly free: number;
  readonly more: number;
  readonly missions: number;
};

export function countDeal(wonders: readonly Wonder[], freeSlugs: readonly string[]): Deal {
  const added = wonders.filter((wonder) => !freeSlugs.includes(wonder.slug));
  return {
    total: wonders.length,
    free: wonders.length - added.length,
    more: added.length,
    missions: added.reduce((sum, wonder) => sum + wonder.lab.missions.length, 0),
  };
}

export const DEAL = countDeal(WONDERS, FREE_TOPIC_SLUGS);
