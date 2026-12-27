// Two question rounds built from finished wonders: Remember, for one player,
// and the family quiz, where a child and a grown-up pass the phone.
import { dueReviews, type PlayQuestion, type ReviewCard, type Wonder } from "@wonderlab/shared";
import type { Choice, Tries } from "./player.ts";
import type { Finished } from "./progress.ts";

export type RoundQuestion = { readonly wonder: Wonder; readonly question: PlayQuestion };
type FindWonder = (slug: string) => Wonder | null;

// The two Prove questions take turns as a card moves up its boxes.
export function rememberRound(reviews: readonly ReviewCard[], day: number, find: FindWonder): readonly RoundQuestion[] {
  const playable = reviews.filter((card) => find(card.slug) !== null);
  return dueReviews(playable, day).flatMap((card) => {
    const wonder = find(card.slug);
    return wonder ? [{ wonder, question: wonder.prove[card.box % 2 === 0 ? 0 : 1] }] : [];
  });
}

// Remember gives a second pick, but only the first shows what was remembered:
// was it right, or null when this is not the first.
export function firstAnswer(tries: Tries, choice: Choice, correct: Choice): boolean | null {
  return tries.missed === null && tries.answer === null ? choice === correct : null;
}

export const QUIZ_PLAYERS = ["child", "grownUp"] as const;
export type QuizPlayer = (typeof QUIZ_PLAYERS)[number];
const QUIZ_LIMIT = 6;

// Always an even number of questions, so both players get the same number.
export function quizRound(finished: readonly Finished[], find: FindWonder, random: () => number): readonly RoundQuestion[] {
  const pool = finished.flatMap(({ slug }) => {
    const wonder = find(slug);
    return wonder ? wonder.prove.map((question) => ({ wonder, question })) : [];
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(random() * (i + 1)));
    const [a, b] = [pool[i], pool[j]];
    if (a && b) [pool[i], pool[j]] = [b, a];
  }
  return pool.slice(0, Math.min(QUIZ_LIMIT, pool.length));
}

// `right` has one entry for each question already played, so its length is the
// number of the question that comes now.
export type QuizTurn =
  | { readonly phase: "pass"; readonly right: readonly boolean[] }
  | { readonly phase: "ask"; readonly right: readonly boolean[]; readonly answer: Choice | null }
  | { readonly phase: "done"; readonly right: readonly boolean[] };
export type QuizMove =
  | { readonly type: "ready" }
  | { readonly type: "pick"; readonly choice: Choice }
  | { readonly type: "next" };

export const QUIZ_START: QuizTurn = { phase: "pass", right: [] };

export const quizPlayer = (index: number): QuizPlayer => (index % 2 === 0 ? "child" : "grownUp");

export function advanceQuiz(turn: QuizTurn, move: QuizMove, round: readonly RoundQuestion[]): QuizTurn {
  if (turn.phase === "pass" && move.type === "ready") return { phase: "ask", right: turn.right, answer: null };
  if (turn.phase !== "ask") return turn;
  if (move.type === "pick" && turn.answer === null) return { ...turn, answer: move.choice };
  if (move.type === "next" && turn.answer !== null) {
    const right = [...turn.right, turn.answer === round[turn.right.length]?.question.correct];
    return { phase: right.length < round.length ? "pass" : "done", right };
  }
  return turn;
}

export const quizScore = (right: readonly boolean[], player: QuizPlayer): number => right.filter((yes, index) => yes && quizPlayer(index) === player).length;

// The wonders behind the questions that were missed, each once.
export function missedWonders(right: readonly boolean[], round: readonly RoundQuestion[]): readonly Wonder[] {
  return [...new Set(round.flatMap(({ wonder }, index) => (right[index] === false ? [wonder] : [])))];
}
