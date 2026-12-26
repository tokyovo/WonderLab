import { WONDERS, getTopicBySlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { GIVEAWAYS, showsPicture } from "./guess-picture.ts";

describe("the picture before a guess", () => {
  it.each(Object.entries(GIVEAWAYS))("%s still has the guess its picture gives away", (slug, { answer }) => {
    const guess = WONDERS.find((wonder) => wonder.slug === slug)?.guess;
    expect(guess?.choices[guess.correct].en).toBe(answer);
  });

  it("is there for every other wonder", () => {
    const shown = WONDERS.filter(({ slug }) => showsPicture(slug));
    expect(shown).toHaveLength(WONDERS.length - Object.keys(GIVEAWAYS).length);
    expect(shown.filter(({ slug }) => !getTopicBySlug(slug)?.illustrationSvg)).toEqual([]);
  });
});
