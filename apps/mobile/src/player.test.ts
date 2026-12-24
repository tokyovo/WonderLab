import { describe, expect, it } from "vitest";
import { START, advance, guessResult, parseAttempt, starsFor, type Attempt, type Move } from "./player.ts";
import { getWonder } from "./wonders.ts";

const next: Move = { type: "next", storyCards: 4, questions: 2 };
const play = (moves: readonly Move[], from: Attempt = START) => moves.reduce(advance, from);

describe("player", () => {
  it("plays a wonder from guess to reward", () => {
    const lab = play([{ type: "pick", choice: 1 }, next]);
    expect(lab).toEqual({ step: "play", guess: 1, missions: [false, false, false] });
    const cards = play([{ type: "mission", index: 0 }, { type: "mission", index: 2 }, next], lab);
    expect(cards).toMatchObject({ step: "discover", card: 0 });
    const prove = play([next, next, next, next, next], cards);
    expect(prove).toMatchObject({ step: "prove", question: 0, answer: null });
    const reward = play([{ type: "pick", choice: 0 }, next, { type: "pick", choice: 2 }, next], prove);
    expect(reward).toEqual({ step: "reward", guess: 1, missions: [true, false, true] });
    expect(advance(reward, { type: "lab" })).toEqual({ step: "play", guess: 1, missions: [true, false, true] });
  });

  it("asks a third question when there is one", () => {
    const more: Move = { ...next, questions: 3 };
    const pick: Move = { type: "pick", choice: 0 };
    const second: Attempt = { step: "prove", guess: 0, missions: [true, false, false], question: 1, answer: null };
    expect(play([pick, more], second)).toMatchObject({ step: "prove", question: 2, answer: null });
    expect(play([pick, more, pick, more], second).step).toBe("reward");
  });

  it("waits for a guess, and for each answer", () => {
    expect(advance(START, next)).toBe(START);
    const prove: Attempt = { step: "prove", guess: 0, missions: [true, false, false], question: 0, answer: null };
    expect(advance(prove, next)).toBe(prove);
    const answered = advance(prove, { type: "pick", choice: 2 });
    expect(advance(answered, { type: "pick", choice: 1 })).toBe(answered);
  });

  it("lets a child answer again after a wrong answer, and only then", () => {
    const prove: Attempt = { step: "prove", guess: 0, missions: [true, false, false], question: 1, answer: null };
    expect(advance(prove, { type: "retry" })).toBe(prove);
    const again = play([{ type: "pick", choice: 2 }, { type: "retry" }], prove);
    expect(again).toEqual(prove);
    expect(play([{ type: "pick", choice: 0 }, next], again).step).toBe("reward");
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
    const saved: Attempt = { step: "prove", guess: 2, missions: [true, true, false], question: 1, answer: null };
    expect(parseAttempt(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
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
});
