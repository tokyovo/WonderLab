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

export type QuizTurn =
  | { readonly phase: "pass"; readonly index: number; readonly score: QuizScore }
  | { readonly phase: "ask"; readonly index: number; readonly score: QuizScore; readonly answer: Choice | null }
  | { readonly phase: "done"; readonly score: QuizScore };
export type QuizScore = Readonly<Record<QuizPlayer, number>>;
export type QuizMove =
  | { readonly type: "ready" }
  | { readonly type: "pick"; readonly choice: Choice }
  | { readonly type: "next" };

export const QUIZ_START: QuizTurn = { phase: "pass", index: 0, score: { child: 0, grownUp: 0 } };

export const quizPlayer = (index: number): QuizPlayer => (index % 2 === 0 ? "child" : "grownUp");

export function advanceQuiz(turn: QuizTurn, move: QuizMove, round: readonly RoundQuestion[]): QuizTurn {
  if (turn.phase === "pass" && move.type === "ready") return { ...turn, phase: "ask", answer: null };
  if (turn.phase !== "ask") return turn;
  if (move.type === "pick" && turn.answer === null) {
    const player = quizPlayer(turn.index);
    const right = round[turn.index]?.question.correct === move.choice;
    return { ...turn, answer: move.choice, score: right ? { ...turn.score, [player]: turn.score[player] + 1 } : turn.score };
  }
  if (move.type === "next" && turn.answer !== null) {
    const index = turn.index + 1;
    return index < round.length ? { phase: "pass", index, score: turn.score } : { phase: "done", score: turn.score };
  }
  return turn;
}
