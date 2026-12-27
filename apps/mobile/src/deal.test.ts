import { FREE_TOPIC_SLUGS, TOPICS, WONDERS } from "@wonderlab/shared";
import { expect, it } from "vitest";
import { DEAL, countDeal } from "./deal.ts";
import { PROFILE_IDS } from "./family.ts";

const some = WONDERS.slice(0, 3);
const free = some.slice(0, 1).map((wonder) => wonder.slug);

it("counts what is free and what Plus adds", () => {
  expect(countDeal(some, TOPICS, free)).toEqual({ total: 3, free: 1, more: 2, missions: 6, badges: 2, stories: 2, articles: 2 });
});

it("leaves out a badge, a story or an article that is not there", () => {
  const [first, second, third] = some;
  if (!first || !second || !third) throw new Error("needs three wonders");
  const [one, two, three] = third.story;
  const wonders = [first, { ...second, badge: third.badge }, { ...third, story: [one, two, { ...three, body: { ...three.body, vi: "" } }] as const }];
  const topics = TOPICS.filter((topic) => topic.slug !== second.slug);
  expect(countDeal(wonders, topics, free)).toMatchObject({ more: 2, badges: 1, stories: 1, articles: 1 });
});

// The Plus page and the first screen say every wonder has a lab, a badge, a
// story and an article.
it("covers every topic in the app", () => {
  expect(DEAL.total).toBe(TOPICS.length);
  expect(DEAL.free).toBe(FREE_TOPIC_SLUGS.length);
  expect(DEAL).toMatchObject({ badges: DEAL.more, stories: DEAL.more, articles: DEAL.more });
});

it("has as many players as the Plus page says", () => {
  expect(PROFILE_IDS).toHaveLength(4);
});
