import { FREE_TOPIC_SLUGS, TOPICS, WONDERS } from "@wonderlab/shared";
import { expect, it } from "vitest";
import { DEAL, countDeal } from "./deal.ts";

it("counts what is free and what Plus adds", () => {
  const some = WONDERS.slice(0, 3);
  const free = some.slice(0, 1).map((wonder) => wonder.slug);
  expect(countDeal(some, free)).toEqual({ total: 3, free: 1, more: 2, missions: 6 });
});

// The Plus page and the first screen say every wonder has a lab.
it("covers every topic in the app", () => {
  expect(DEAL.total).toBe(TOPICS.length);
  expect(DEAL.free).toBe(FREE_TOPIC_SLUGS.length);
});
