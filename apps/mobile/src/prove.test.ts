import { TOPICS, WONDERS, getTopicBySlug } from "@wonderlab/shared";
import { expect, it } from "vitest";
import { proveQuestions } from "./prove.ts";
import { getWonder } from "./wonders.ts";

it("adds the player's own level from Explorer up", () => {
  const ice = getWonder("why-ice-floats")!;
  const topic = getTopicBySlug("why-ice-floats")!;
  expect(proveQuestions(ice, "kids")).toBe(ice.prove);
  for (const level of ["explorer", "adult", "deep_dive"] as const) {
    const questions = proveQuestions(ice, level);
    expect(questions).toHaveLength(3);
    expect(questions[2]?.question).toEqual({ en: topic.content.en[level].quiz.question, vi: topic.content.vi[level].quiz.question });
  }
  expect(WONDERS.every((wonder) => proveQuestions(wonder, "adult").length === 3)).toBe(true);
});

// One correct answer serves both languages, so the choices must be in one order.
it("has the same right answer in both languages", () => {
  const apart = TOPICS.flatMap((topic) =>
    (["explorer", "adult", "deep_dive"] as const)
      .filter((level) => topic.content.en[level].quiz.correctIndex !== topic.content.vi[level].quiz.correctIndex)
      .map((level) => `${topic.slug} ${level}`),
  );
  expect(apart).toEqual([]);
});
