/// <reference types="node" />
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { rightAnswerStandsOut } from "./answer-length.ts";
import type { Discovery } from "./discovery.ts";
import { LOCALES } from "./domain.ts";
import type { PlayQuestion } from "./wonder.ts";
import { WONDERS } from "./wonders/index.ts";

const inBoth = (slug: string, questions: readonly PlayQuestion[]) =>
  questions.flatMap(({ choices, correct }, i) => LOCALES.map((locale) => ({ name: `${slug} ${i} ${locale}`, locale, correct, choices: choices.map((choice) => choice[locale]) })));

const folder = new URL("../../../content/discoveries/", import.meta.url);
const discoveries = readdirSync(folder)
  .filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(readFileSync(new URL(name, folder), "utf8")) as Discovery);

const plays = WONDERS.flatMap(({ slug, guess, prove }) => inBoth(slug, [guess, ...prove]));
const quizzes = discoveries.flatMap(({ slug, guess, quiz }) => inBoth(slug, [guess, ...quiz]));

describe.each([["wonders", plays], ["Discoveries", quizzes]] as const)("the questions of the %s", (_, questions) => {
  it("never give the right answer away by its length", () => {
    expect(questions.length).toBeGreaterThan(0);
    expect(questions.filter(({ choices, correct }) => rightAnswerStandsOut(choices, correct)).map(({ name }) => name)).toEqual([]);
  });

  it.each(LOCALES)("have the right answer as the longest in at most one of three (%s)", (wanted) => {
    const mine = questions.filter(({ locale }) => locale === wanted);
    const longest = mine.filter(({ choices, correct }) => choices.every((choice, i) => i === correct || choice.length < choices[correct]!.length));
    expect(longest.length).toBeLessThanOrEqual(mine.length / 3);
  });
});
