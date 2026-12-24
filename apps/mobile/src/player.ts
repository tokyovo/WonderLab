// The player's five steps as data: Guess, Play, Discover, Prove, reward.
// Pure, so tests can play a whole wonder and a saved attempt can come back.
import type { PlayQuestion } from "@wonderlab/shared";
import { asRecord } from "./json.ts";

export type Choice = 0 | 1 | 2;
export type Stars = 1 | 2 | 3;
export type Missions = readonly [boolean, boolean, boolean];

export type Attempt =
  | { readonly step: "guess"; readonly guess: Choice | null }
  | { readonly step: "play"; readonly guess: Choice; readonly missions: Missions }
  // card 0 shows how the guess turned out. Story cards follow it.
  | { readonly step: "discover"; readonly guess: Choice; readonly missions: Missions; readonly card: number }
  | {
      readonly step: "prove";
      readonly guess: Choice;
      readonly missions: Missions;
      // prove.ts decides how many there are.
      readonly question: 0 | 1 | 2;
      readonly answer: Choice | null;
    }
  | { readonly step: "reward"; readonly guess: Choice; readonly missions: Missions };

export type Move =
  | { readonly type: "pick"; readonly choice: Choice }
  | { readonly type: "mission"; readonly index: Choice }
  | { readonly type: "next"; readonly storyCards: number; readonly questions: number }
  | { readonly type: "back" }
  // Another go at a question after a wrong answer.
  | { readonly type: "retry" }
  // From the reward straight back to the lab, for the missing stars or for fun.
  | { readonly type: "lab" };

export const START: Attempt = { step: "guess", guess: null };
export const NO_MISSIONS: Missions = [false, false, false];

// One star per mission, and a badge needs at least one.
export function starsFor(missions: Missions): 0 | Stars {
  const done = missions.filter(Boolean).length;
  return done >= 3 ? 3 : done === 2 ? 2 : done === 1 ? 1 : 0;
}

export function missionsOf(attempt: Attempt): Missions {
  return attempt.step === "guess" ? NO_MISSIONS : attempt.missions;
}

// A move that makes no sense now returns the same attempt.
export function advance(attempt: Attempt, move: Move): Attempt {
  switch (attempt.step) {
    case "guess":
      if (move.type === "pick") return { step: "guess", guess: move.choice };
      if (move.type === "next" && attempt.guess !== null)
        return { step: "play", guess: attempt.guess, missions: NO_MISSIONS };
      return attempt;
    case "play":
      if (move.type === "mission" && !attempt.missions[move.index]) {
        const [a, b, c] = attempt.missions;
        return { ...attempt, missions: [a || move.index === 0, b || move.index === 1, c || move.index === 2] };
      }
      if (move.type === "next") return { ...attempt, step: "discover", card: 0 };
      return attempt;
    case "discover": {
      const { guess, missions, card } = attempt;
      if (move.type === "next")
        return card < move.storyCards
          ? { ...attempt, card: card + 1 }
          : { step: "prove", guess, missions, question: 0, answer: null };
      if (move.type === "back") return card > 0 ? { ...attempt, card: card - 1 } : { step: "play", guess, missions };
      return attempt;
    }
    case "prove":
      if (move.type === "pick" && attempt.answer === null) return { ...attempt, answer: move.choice };
      if (move.type === "retry" && attempt.answer !== null) return { ...attempt, answer: null };
      if (move.type === "next" && attempt.answer !== null)
        return attempt.question < 2 && attempt.question + 1 < move.questions
          ? { ...attempt, question: attempt.question === 0 ? 1 : 2, answer: null }
          : { step: "reward", guess: attempt.guess, missions: attempt.missions };
      return attempt;
    case "reward":
      if (move.type === "lab") return { ...attempt, step: "play" };
      return attempt;
    default: {
      const exhaustive: never = attempt;
      return exhaustive;
    }
  }
}

export type GuessResult = { readonly right: boolean; readonly guessed: PlayQuestion["question"]; readonly answer: PlayQuestion["question"] };

export function guessResult(question: PlayQuestion, guess: Choice): GuessResult {
  return { right: guess === question.correct, guessed: question.choices[guess], answer: question.choices[question.correct] };
}

export function isChoice(value: unknown): value is Choice {
  return value === 0 || value === 1 || value === 2;
}

export function parseMissions(value: unknown): Missions {
  return Array.isArray(value) ? [value[0] === true, value[1] === true, value[2] === true] : NO_MISSIONS;
}

// Reads a saved attempt. Anything unclear means there is nothing to continue.
// A reward is never saved, because finishing clears the attempt.
export function parseAttempt(value: unknown): Attempt | null {
  const { step, guess, missions, card, question, answer } = asRecord(value);
  if (!isChoice(guess)) return null;
  const done = parseMissions(missions);
  switch (step) {
    case "guess":
      return { step, guess };
    case "play":
      return { step, guess, missions: done };
    case "discover":
      return { step, guess, missions: done, card: typeof card === "number" && Number.isInteger(card) && card > 0 ? card : 0 };
    case "prove":
      return { step, guess, missions: done, question: isChoice(question) ? question : 0, answer: isChoice(answer) ? answer : null };
    default:
      return null;
  }
}
