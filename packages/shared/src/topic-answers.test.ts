import { describe, expect, it } from "vitest";
import { DEPTH_LEVELS, LOCALES, rightAnswerStandsOut, TOPICS } from "./index.ts";

const questions = TOPICS.flatMap((topic) =>
  LOCALES.flatMap((locale) => [
    { name: `${topic.slug} ${locale} guess`, quiz: topic.prediction[locale] },
    ...DEPTH_LEVELS.map((level) => ({ name: `${topic.slug} ${locale} ${level}`, quiz: topic.content[locale][level].quiz })),
  ]),
);

describe("article quiz answers", () => {
  it("never give the right one away by its length", () => {
    const loud = questions.filter(({ quiz }) => rightAnswerStandsOut(quiz.choices, quiz.correctIndex));
    expect(loud.map(({ name }) => name)).toEqual([]);
  });

  it("have the right one as the single longest in at most one question of three", () => {
    const longest = questions.filter(({ quiz }) =>
      quiz.choices.every((choice, i) => i === quiz.correctIndex || choice.length < quiz.choices[quiz.correctIndex].length),
    );
    expect(longest.length).toBeLessThanOrEqual(questions.length / 3);
  });
});
