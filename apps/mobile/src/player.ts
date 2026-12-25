// The player's five steps as data: Guess, Play, Discover, Prove, reward.
// Pure, so tests can play a whole wonder and a saved attempt can come back.
import type { PlayQuestion } from "@wonderlab/shared";
import { asRecord } from "./json.ts";

export type Choice = 0 | 1 | 2;
export type Stars = 1 | 2 | 3;
export type Missions = readonly [boolean, boolean, boolean];

// Up to two picks on one question. A wrong first pick is `missed`, and the right
// answer stays hidden. `answer` is the pick that brings it out: a right first
// one, or the second. A choice already missed can't be picked again.
export type Tries =
  | { readonly missed: null; readonly answer: Choice | null }
  | { [C in Choice]: { readonly missed: C; readonly answer: Exclude<Choice, C> | null } }[Choice];
type QuestionIndex = 0 | 1 | 2;

export type Attempt =
  | { readonly step: "guess"; readonly guess: Choice | null }
  | { readonly step: "play"; readonly guess: Choice; readonly missions: Missions }
  // card 0 shows how the guess turned out. Story cards follow it.
  | { readonly step: "discover"; readonly guess: Choice; readonly missions: Missions; readonly card: number }
  // prove.ts decides how many questions there are.
  | ({ readonly step: "prove"; readonly guess: Choice; readonly missions: Missions; readonly question: QuestionIndex } & Tries)
  // Back in the lab to think about a missed question, which waits here.
  | { readonly step: "visit"; readonly guess: Choice; readonly missions: Missions; readonly question: QuestionIndex; readonly missed: Choice }
  | { readonly step: "reward"; readonly guess: Choice; readonly missions: Missions };

export type Move =
  | { readonly type: "pick"; readonly choice: Choice }
  | { readonly type: "answer"; readonly choice: Choice; readonly correct: Choice }
  | { readonly type: "mission"; readonly index: Choice }
  | { readonly type: "next"; readonly storyCards: number; readonly questions: number }
  | { readonly type: "back" }
  // Another go at a question once its answer is told.
  | { readonly type: "retry" }
  // Back to the lab: from the reward for the missing stars or for fun, and from
  // a missed question to look again.
  | { readonly type: "lab" };

export const START: Attempt = { step: "guess", guess: null };
export const NO_MISSIONS: Missions = [false, false, false];

export const NO_TRIES: Tries = { missed: null, answer: null };

function isTries(tries: { readonly missed: Choice | null; readonly answer: Choice | null }): tries is Tries {
  return tries.missed === null || tries.missed !== tries.answer;
}

// The question behind a saved miss can change with the depth level. A miss that
// is right now belonged to the old question.
export function missedOn(missed: Choice | null, correct: Choice): Choice | null {
  return missed === correct ? null : missed;
}

// A pick that can't be made now returns the same tries.
export function pickAnswer(tries: Tries, choice: Choice, correct: Choice): Tries {
  if (tries.answer !== null) return tries;
  const missed = missedOn(tries.missed, correct);
  if (missed === null && choice !== correct) return { missed: choice, answer: null };
  const told = { missed, answer: choice };
  return isTries(told) ? told : tries;
}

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
    case "visit":
      if (move.type === "mission" && !attempt.missions[move.index]) {
        const [a, b, c] = attempt.missions;
        return { ...attempt, missions: [a || move.index === 0, b || move.index === 1, c || move.index === 2] };
      }
      if (move.type === "next") {
        const { guess, missions } = attempt;
        return attempt.step === "visit"
          ? { step: "prove", guess, missions, question: attempt.question, missed: attempt.missed, answer: null }
          : { step: "discover", guess, missions, card: 0 };
      }
      return attempt;
    case "discover": {
      const { guess, missions, card } = attempt;
      if (move.type === "next")
        return card < move.storyCards
          ? { ...attempt, card: card + 1 }
          : { step: "prove", guess, missions, question: 0, ...NO_TRIES };
      if (move.type === "back") return card > 0 ? { ...attempt, card: card - 1 } : { step: "play", guess, missions };
      return attempt;
    }
    case "prove": {
      const { guess, missions, question } = attempt;
      if (move.type === "answer") {
        const tries = pickAnswer(attempt, move.choice, move.correct);
        return tries === attempt ? attempt : { step: "prove", guess, missions, question, ...tries };
      }
      if (attempt.answer === null)
        return move.type === "lab" && attempt.missed !== null ? { step: "visit", guess, missions, question, missed: attempt.missed } : attempt;
      if (move.type === "retry") return { step: "prove", guess, missions, question, ...NO_TRIES };
      if (move.type === "next")
        return question < 2 && question + 1 < move.questions
          ? { step: "prove", guess, missions, question: question === 0 ? 1 : 2, ...NO_TRIES }
          : { step: "reward", guess, missions };
      return attempt;
    }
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
  const { step, guess, missions, card, question, missed, answer } = asRecord(value);
  if (!isChoice(guess)) return null;
  const done = parseMissions(missions);
  switch (step) {
    case "guess":
      return { step, guess };
    case "play":
      return { step, guess, missions: done };
    case "discover":
      return { step, guess, missions: done, card: typeof card === "number" && Number.isInteger(card) && card > 0 ? card : 0 };
    case "prove": {
      // 1.0 saved no miss. An answer it saved was told already.
      const tries = { missed: isChoice(missed) ? missed : null, answer: isChoice(answer) ? answer : null };
      return { step, guess, missions: done, question: isChoice(question) ? question : 0, ...(isTries(tries) ? tries : NO_TRIES) };
    }
    case "visit":
      return isChoice(question) && isChoice(missed)
        ? { step, guess, missions: done, question, missed }
        : { step: "play", guess, missions: done };
    default:
      return null;
  }
}
