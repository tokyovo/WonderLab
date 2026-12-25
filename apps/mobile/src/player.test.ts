import { describe, expect, it } from "vitest";
import { START, advance, guessResult, missedOn, parseAttempt, starsFor, type Attempt, type Choice, type Move } from "./player.ts";
import { getWonder } from "./wonders.ts";

// In these wonders choice 0 is always the right answer.
const answer = (choice: Choice): Move => ({ type: "answer", choice, correct: 0 });
const next: Move = { type: "next", storyCards: 4, questions: 2 };
const play = (moves: readonly Move[], from: Attempt = START) => moves.reduce(advance, from);

describe("player", () => {
  it("plays a wonder from guess to reward", () => {
    const lab = play([{ type: "pick", choice: 1 }, next]);
    expect(lab).toEqual({ step: "play", guess: 1, missions: [false, false, false] });
    const cards = play([{ type: "mission", index: 0 }, { type: "mission", index: 2 }, next], lab);
    expect(cards).toMatchObject({ step: "discover", card: 0 });
    const prove = play([next, next, next, next, next], cards);
    expect(prove).toMatchObject({ step: "prove", question: 0, missed: null, answer: null });
    const reward = play([answer(0), next, answer(2), answer(1), next], prove);
    expect(reward).toEqual({ step: "reward", guess: 1, missions: [true, false, true] });
    expect(advance(reward, { type: "lab" })).toEqual({ step: "play", guess: 1, missions: [true, false, true] });
  });

  it("asks a third question when there is one", () => {
    const more: Move = { ...next, questions: 3 };
    const second: Attempt = { step: "prove", guess: 0, missions: [true, false, false], question: 1, missed: null, answer: null };
    expect(play([answer(0), more], second)).toMatchObject({ step: "prove", question: 2, answer: null });
    expect(play([answer(0), more, answer(0), more], second).step).toBe("reward");
  });

  const prove: Attempt = { step: "prove", guess: 0, missions: [true, false, false], question: 1, missed: null, answer: null };

  it("waits for a guess, and for each answer", () => {
    expect(advance(START, next)).toBe(START);
    expect(advance(prove, next)).toBe(prove);
    const answered = advance(prove, answer(0));
    expect(answered).toMatchObject({ missed: null, answer: 0 });
    expect(advance(answered, answer(1))).toBe(answered);
  });

  it("gives a second pick after a miss, and keeps the answer back until then", () => {
    const missed = advance(prove, answer(2));
    expect(missed).toEqual({ ...prove, missed: 2, answer: null });
    // The marked choice is out, and the way on stays shut.
    expect(advance(missed, answer(2))).toBe(missed);
    expect(advance(missed, next)).toBe(missed);
    for (const second of [0, 1] as const) {
      const told = advance(missed, answer(second));
      expect(told).toEqual({ ...prove, missed: 2, answer: second });
      expect(advance(told, next).step).toBe("reward");
    }
  });

  it("starts the next question with two fresh picks", () => {
    const first: Attempt = { ...prove, question: 0 };
    expect(play([answer(2), answer(1), next], first)).toEqual(prove);
  });

  it("lets a child take a told question again", () => {
    expect(advance(prove, { type: "retry" })).toBe(prove);
    expect(play([answer(2), answer(1), { type: "retry" }], prove)).toEqual(prove);
  });

  it("looks in the lab after a miss and comes back to the same question", () => {
    expect(advance(prove, { type: "lab" })).toBe(prove);
    const missed = advance(prove, answer(2));
    const visit = advance(missed, { type: "lab" });
    expect(visit).toEqual({ step: "visit", guess: 0, missions: [true, false, false], question: 1, missed: 2 });
    expect(advance(visit, next)).toEqual(missed);
    // A star won on the way counts.
    expect(play([{ type: "mission", index: 1 }, next], visit)).toEqual({ ...missed, missions: [true, true, false] });
    // Once the answer is told there is nothing left to look for.
    const told = advance(missed, answer(0));
    expect(advance(told, { type: "lab" })).toBe(told);
  });

  it("forgets a miss when the question behind it has changed", () => {
    // Another depth level can put another question in the same place.
    const missed: Attempt = { ...prove, missed: 0, answer: null };
    expect(missedOn(missed.missed, 0)).toBeNull();
    expect(missedOn(missed.missed, 2)).toBe(0);
    expect(advance(missed, answer(0))).toEqual({ ...prove, missed: null, answer: 0 });
    expect(advance(missed, answer(1))).toEqual({ ...prove, missed: 1, answer: null });
  });

  it("goes back from the cards to the lab and keeps the stars", () => {
    const cards: Attempt = { step: "discover", guess: 0, missions: [true, false, false], card: 1 };
    expect(play([{ type: "back" }, { type: "back" }], cards)).toEqual({ step: "play", guess: 0, missions: [true, false, false] });
  });

  it("gives one star for each mission", () => {
    expect(starsFor([false, false, false])).toBe(0);
    expect(starsFor([true, false, false])).toBe(1);
    expect(starsFor([true, false, true])).toBe(2);
    expect(starsFor([true, true, true])).toBe(3);
  });

  it("says how the guess turned out", () => {
    const ice = getWonder("why-ice-floats");
    if (!ice) throw new Error("the ice wonder is missing");
    expect(guessResult(ice.guess, 0)).toMatchObject({ right: false, guessed: { en: "Only a little" }, answer: { en: "Nearly all of it" } });
    expect(guessResult(ice.guess, 2).right).toBe(true);
  });

  it("restores a saved attempt and refuses a broken one", () => {
    const base = { guess: 2, missions: [true, true, false] } as const;
    const all: readonly Attempt[] = [
      { ...base, step: "play" },
      { ...base, step: "prove", question: 1, missed: null, answer: null },
      { ...base, step: "prove", question: 1, missed: 0, answer: null },
      { ...base, step: "prove", question: 2, missed: 0, answer: 1 },
      { ...base, step: "visit", question: 1, missed: 0 },
    ];
    for (const saved of all) expect(parseAttempt(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
    expect(parseAttempt({ step: "discover", guess: 1, missions: "x", card: -4 })).toEqual({
      step: "discover",
      guess: 1,
      missions: [false, false, false],
      card: 0,
    });
    expect(parseAttempt({ step: "play" })).toBeNull();
    expect(parseAttempt({ step: "reward", guess: 1, missions: [true, true, true] })).toBeNull();
    expect(parseAttempt(null)).toBeNull();
  });

  it("restores a question saved by 1.0, which knew no second pick", () => {
    const old = { step: "prove", guess: 1, missions: [true, false, false], question: 1 };
    expect(parseAttempt({ ...old, answer: null })).toEqual({ ...old, missed: null, answer: null });
    // 1.0 had already told the answer, so the way on stays open.
    expect(parseAttempt({ ...old, answer: 2 })).toEqual({ ...old, missed: null, answer: 2 });
  });

  it("drops nonsense about a question but keeps the stars", () => {
    const base = { guess: 1, missions: [true, false, false] };
    const fresh = { ...base, step: "prove", question: 0, missed: null, answer: null };
    expect(parseAttempt({ ...base, step: "prove", question: 9, missed: 7, answer: "x" })).toEqual(fresh);
    // One choice can't be both picks.
    expect(parseAttempt({ ...fresh, missed: 2, answer: 2 })).toEqual(fresh);
    // A visit that lost its question is a plain day in the lab.
    for (const lost of [{ question: 1 }, { missed: 1 }, { question: 3, missed: 1 }, { question: 1, missed: null }])
      expect(parseAttempt({ ...base, step: "visit", ...lost })).toEqual({ ...base, step: "play" });
    expect(parseAttempt({ step: "visit", question: 1, missed: 1 })).toBeNull();
  });
});
