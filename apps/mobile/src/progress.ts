// What one player has done: finished wonders, stars, reviews, days played, and
// a wonder left half way. Counts only grow. Nothing here can be lost or missed.
import { answerReview, isTopicSlug, parseReviews, startReview, type ReviewCard, type TopicSlug } from "@wonderlab/shared";
import { asRecord } from "./json.ts";
import { parseAttempt, type Attempt, type Stars } from "./player.ts";

export type Finished = { readonly slug: TopicSlug; readonly stars: Stars };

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
  return progress.finished.find((item) => item.slug === slug)?.stars ?? 0;
}

export function totalStars(progress: Progress): number {
  return progress.finished.reduce((sum, item) => sum + item.stars, 0);
}

function countDay(progress: Progress, day: number): Progress {
  return progress.days.last === day
    ? progress
    : { ...progress, days: { count: progress.days.count + 1, last: day } };
}

// Opening a wonder and leaving before guessing keeps the older one to continue.
export function saveAttempt(progress: Progress, slug: TopicSlug, attempt: Attempt, day: number): Progress {
  if (attempt.step === "reward") return finishWonder(progress, slug, attempt.stars, day);
  if (attempt.step === "guess") return progress;
  return countDay({ ...progress, unfinished: { slug, attempt } }, day);
}

// Playing again keeps the best stars and leaves the review schedule alone.
export function finishWonder(progress: Progress, slug: TopicSlug, stars: Stars, day: number): Progress {
  const known = progress.finished.some((item) => item.slug === slug);
  return countDay(
    {
      ...progress,
      finished: known
        ? progress.finished.map((item) => (item.slug === slug && stars > item.stars ? { slug, stars } : item))
        : [...progress.finished, { slug, stars }],
      reviews: startReview(progress.reviews, slug, day),
      unfinished: progress.unfinished?.slug === slug ? null : progress.unfinished,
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
    const { slug, stars } = asRecord(item);
    if (!isTopicSlug(slug) || seen.has(slug)) return [];
    if (stars !== 1 && stars !== 2 && stars !== 3) return [];
    seen.add(slug);
    return [{ slug, stars }];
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
