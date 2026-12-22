// What one player has done: finished wonders, stars, reviews, days played, and
// a wonder left half way. Counts only grow. Nothing here can be lost or missed.
import { answerReview, isTopicSlug, parseReviews, startReview, type ReviewCard, type TopicSlug } from "@wonderlab/shared";
import { asRecord } from "./json.ts";
import { START, isChoice, parseAttempt, parseMissions, starsFor, type Attempt, type Choice, type Missions, type Stars } from "./player.ts";

// Always with at least one mission won. guess is null only for a wonder an early
// test build finished, which kept a number of stars and nothing else.
export type Finished = { readonly slug: TopicSlug; readonly guess: Choice | null; readonly missions: Missions };

export type Progress = {
  // In the order they were first finished.
  readonly finished: readonly Finished[];
  readonly reviews: readonly ReviewCard[];
  readonly days: { readonly count: number; readonly last: number | null };
  readonly unfinished: { readonly slug: TopicSlug; readonly attempt: Attempt } | null;
};

export const EMPTY_PROGRESS: Progress = {
  finished: [],
  reviews: [],
  days: { count: 0, last: null },
  unfinished: null,
};

export function starsOf(progress: Progress, slug: string): 0 | Stars {
  const item = progress.finished.find((finished) => finished.slug === slug);
  return item ? starsFor(item.missions) : 0;
}

export function totalStars(progress: Progress): number {
  return progress.finished.reduce((sum, item) => sum + starsFor(item.missions), 0);
}

function countDay(progress: Progress, day: number): Progress {
  return progress.days.last === day
    ? progress
    : { ...progress, days: { count: progress.days.count + 1, last: day } };
}

// Where the player opens: a wonder left half way goes on, a finished one opens
// in its lab with the missions already won, and a new one starts with the guess.
export function openWonder(progress: Progress, slug: string): Attempt {
  if (progress.unfinished?.slug === slug) return progress.unfinished.attempt;
  const item = progress.finished.find((finished) => finished.slug === slug);
  return item && item.guess !== null ? { step: "play", guess: item.guess, missions: item.missions } : START;
}

// Opening a wonder and leaving before guessing keeps the older one to continue.
// In a finished wonder a new star counts at once, and there is nothing to continue.
export function saveAttempt(progress: Progress, slug: TopicSlug, attempt: Attempt, day: number): Progress {
  if (attempt.step === "reward") return finishWonder(progress, slug, attempt, day);
  if (attempt.step === "guess") return progress;
  if (starsOf(progress, slug) > 0) return countDay({ ...progress, finished: addMissions(progress.finished, slug, attempt) }, day);
  return countDay({ ...progress, unfinished: { slug, attempt } }, day);
}

type Won = { readonly guess: Choice; readonly missions: Missions };

function addMissions(finished: readonly Finished[], slug: TopicSlug, { guess, missions }: Won): readonly Finished[] {
  return finished.map((item) => {
    if (item.slug !== slug) return item;
    const [a, b, c] = item.missions;
    return { slug, guess: item.guess ?? guess, missions: [a || missions[0], b || missions[1], c || missions[2]] };
  });
}

// Playing again only adds missions, and leaves the review schedule alone. With
// no mission won there is no badge yet, and the wonder stays one to find.
export function finishWonder(progress: Progress, slug: TopicSlug, won: Won, day: number): Progress {
  const unfinished = progress.unfinished?.slug === slug ? null : progress.unfinished;
  if (starsOf(progress, slug) > 0) return countDay({ ...progress, unfinished, finished: addMissions(progress.finished, slug, won) }, day);
  if (starsFor(won.missions) === 0) return countDay({ ...progress, unfinished }, day);
  return countDay(
    {
      ...progress,
      unfinished,
      finished: [...progress.finished, { slug, guess: won.guess, missions: won.missions }],
      reviews: startReview(progress.reviews, slug, day),
    },
    day,
  );
}

export function recordReview(progress: Progress, slug: string, right: boolean, day: number): Progress {
  return countDay({ ...progress, reviews: answerReview(progress.reviews, slug, right, day) }, day);
}

export function parseProgress(value: unknown): Progress {
  const record = asRecord(value);
  const seen = new Set<string>();
  const finished = (Array.isArray(record.finished) ? record.finished : []).flatMap((item: unknown): Finished[] => {
    const { slug, guess, missions, stars } = asRecord(item);
    if (!isTopicSlug(slug) || seen.has(slug)) return [];
    const won: Missions = typeof stars === "number" ? [stars >= 1, stars >= 2, stars >= 3] : parseMissions(missions);
    if (starsFor(won) === 0) return [];
    seen.add(slug);
    return [{ slug, guess: isChoice(guess) ? guess : null, missions: won }];
  });
  const days = asRecord(record.days);
  const unfinished = asRecord(record.unfinished);
  const attempt = parseAttempt(unfinished.attempt);
  return {
    finished,
    reviews: parseReviews(record.reviews),
    days: {
      count: isCount(days.count) ? days.count : 0,
      last: Number.isInteger(days.last) ? (days.last as number) : null,
    },
    unfinished: isTopicSlug(unfinished.slug) && attempt ? { slug: unfinished.slug, attempt } : null,
  };
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}
