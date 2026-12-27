import { WONDERS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { isSumRight, makeSum } from "./grown-up.ts";
import { NO_TRIES, pickAnswer } from "./player.ts";
import { QUIZ_START, advanceQuiz, firstAnswer, missedWonders, quizRound, quizScore, rememberRound, type QuizMove } from "./rounds.ts";
import { getWonder } from "./wonders.ts";

const finished = WONDERS.slice(0, 3).map((wonder) => ({ slug: wonder.slug, guess: 0, missions: [true, false, false] }) as const);

describe("Remember", () => {
  it("asks only about due wonders the app still has", () => {
    const round = rememberRound(
      [
        { slug: "a-wonder-that-left", box: 0, dueDay: 1 },
        { slug: "why-ice-floats", box: 1, dueDay: 5 },
        { slug: "how-do-rockets-launch", box: 0, dueDay: 9 },
      ],
      5,
      getWonder,
    );
    expect(round.map((item) => item.wonder.slug)).toEqual(["why-ice-floats"]);
    // A card in its second box asks the other question.
    expect(round[0]?.question).toBe(getWonder("why-ice-floats")?.prove[1]);
  });

  it("counts the first answer only, whatever the second pick is", () => {
    expect(firstAnswer(NO_TRIES, 1, 1)).toBe(true);
    expect(firstAnswer(NO_TRIES, 0, 1)).toBe(false);
    const missed = pickAnswer(NO_TRIES, 0, 1);
    expect(firstAnswer(missed, 1, 1)).toBeNull();
    expect(firstAnswer(pickAnswer(missed, 1, 1), 1, 1)).toBeNull();
  });
});

describe("family quiz", () => {
  it("gives both players the same number of questions, with no repeats", () => {
    for (const count of [1, 2, 3]) {
      const round = quizRound(finished.slice(0, count), getWonder, () => 0.4);
      expect(round).toHaveLength(count * 2);
      expect(new Set(round.map((item) => item.question)).size).toBe(count * 2);
    }
    expect(quizRound([], getWonder, Math.random)).toEqual([]);
  });

  it("passes the phone between turns and scores each player", () => {
    const round = quizRound(finished.slice(0, 1), getWonder, () => 0.9);
    const right = round[0]?.question.correct ?? 0;
    const wrong = round[1]?.question.correct === 0 ? 1 : 0;
    const moves: QuizMove[] = [
      { type: "ready" },
      { type: "next" }, // Nothing happens before an answer.
      { type: "pick", choice: right },
      { type: "pick", choice: right }, // A second tap does not score twice.
      { type: "next" },
      { type: "ready" },
      { type: "pick", choice: wrong },
      { type: "next" },
    ];
    const end = moves.reduce((turn, move) => advanceQuiz(turn, move, round), QUIZ_START);
    expect(end).toEqual({ phase: "done", right: [true, false] });
    expect([quizScore(end.right, "child"), quizScore(end.right, "grownUp")]).toEqual([1, 0]);
    expect(missedWonders(end.right, round)).toEqual([round[1]?.wonder]);
  });

  it("names a missed wonder once", () => {
    const round = quizRound(finished.slice(0, 1), getWonder, () => 0.9);
    expect(missedWonders([false, false], round)).toHaveLength(1);
    expect(missedWonders([true, true], round)).toEqual([]);
  });
});

describe("grown-up check", () => {
  it("accepts only the right product", () => {
    const sum = makeSum(() => 0.999);
    expect(sum).toEqual({ a: 9, b: 19 });
    expect(isSumRight(sum, " 171 ")).toBe(true);
    for (const typed of ["", "170", "171.0", "abc"]) expect(isSumRight(sum, typed)).toBe(false);
  });
});
