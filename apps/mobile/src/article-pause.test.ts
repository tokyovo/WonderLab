import { DEPTH_LEVELS, LOCALES, TOPICS, type DepthLevel, type Topic } from "@wonderlab/shared";
import { expect, it } from "vitest";
import { articlePause, breakNearMiddle } from "./article-pause.ts";
import { getWonder } from "./wonders.ts";

const paragraphs = (topic: Topic, locale: "en" | "vi", level: DepthLevel) => topic.content[locale][level].body.split("\n\n");
const pages = TOPICS.flatMap((topic) =>
  DEPTH_LEVELS.map((level) => ({ topic, level, name: `${topic.slug} ${level}`, pause: articlePause(topic, level, getWonder(topic.slug)) })),
);
const paused = pages.flatMap((page) => (page.pause ? [{ ...page, pause: page.pause }] : []));
const pageOf = (slug: string, level: DepthLevel) => pages.find((page) => page.name === `${slug} ${level}`)!;

it("breaks after the paragraph that ends nearest the middle of the text", () => {
  const p = (...lengths: number[]) => lengths.map((length) => "x".repeat(length));
  expect(breakNearMiddle(p(10, 10, 10, 10), p(10, 10, 10, 10))).toBe(2);
  expect(breakNearMiddle(p(60, 10, 10, 10, 10), p(60, 10, 10, 10, 10))).toBe(1);
  expect(breakNearMiddle(p(10, 10, 10, 60), p(10, 10, 10, 60))).toBe(3);
});

it("leaves a short article alone, in either language", () => {
  const long = ["a", "b", "c", "d"];
  expect(breakNearMiddle([], [])).toBeNull();
  expect(breakNearMiddle(["a", "b", "c"], ["a", "b", "c"])).toBeNull();
  expect(breakNearMiddle(long, ["a", "b", "c"])).toBeNull();
  // The break exists in both languages even when one has more paragraphs.
  expect(breakNearMiddle(long, [...long, "e", "f", "g", "h", "i".repeat(99)])).toBeLessThan(4);
});

it("pauses 81 Everyday Adult and 88 Deep Dive articles out of 100 each", () => {
  const count = (level: DepthLevel) => paused.filter((page) => page.level === level).length;
  expect(TOPICS).toHaveLength(100);
  expect(DEPTH_LEVELS.map(count)).toEqual([0, 0, 81, 88]);
});

it("sits about halfway at every topic, level and language", () => {
  const off = paused.flatMap(({ topic, level, name, pause }) =>
    LOCALES.flatMap((locale) => {
      const all = paragraphs(topic, locale, level);
      const before = all.slice(0, pause.after).join("").length / all.join("").length;
      return pause.after < all.length && before > 0.34 && before < 0.66 ? [] : [`${name} ${locale} ${before.toFixed(2)}`];
    }),
  );
  expect(off).toEqual([]);
});

it("needs a wonder", () => {
  expect(articlePause(TOPICS[0]!, "adult", null)).toBeNull();
});

it("never asks the quiz of the same page", () => {
  const same = paused.filter(({ topic, level, pause }) => LOCALES.some((locale) => topic.content[locale][level].quiz.question === pause.question.question[locale]));
  expect(same).toEqual([]);
});

// The adult quiz asks why an athlete's slow heart is enough, which is the first
// Prove question again. The Deep Dive quiz asks something else.
it("takes the second Prove question where the page already asks the first", () => {
  const { prove } = getWonder("how-your-heart-works")!;
  expect(pageOf("how-your-heart-works", "adult").pause?.question).toBe(prove[1]);
  expect(pageOf("how-your-heart-works", "deep_dive").pause?.question).toBe(prove[0]);
});

it("has a picture of the lab, but none that is an empty board or tells the answer", () => {
  const bare = new Set(paused.filter(({ pause }) => pause.picture === null).map(({ topic }) => topic.slug as string));
  expect([...bare].sort()).toEqual(["how-birds-migrate", "how-you-taste-food", "why-pluto-is-a-dwarf-planet"]);
  // At the start this lab says "100 years", which is the answer.
  expect(pageOf("how-telescopes-see-the-past", "adult").pause?.picture).toBe(getWonder("how-telescopes-see-the-past")!.lab.shots![1]);
});
