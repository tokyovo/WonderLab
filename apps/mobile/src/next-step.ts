// The one thing Home suggests, best first.
import type { Wonder } from "@wonderlab/shared";
import { starsOf, type Progress } from "./progress.ts";

export type NextStep =
  | { readonly kind: "continue" | "today" | "new" | "stars"; readonly wonder: Wonder }
  // Every open wonder has all its stars, so read an article.
  | { readonly kind: "read"; readonly slug: string };

// The first three wonders lead everywhere: quick to win, fun, and free. After
// them comes Today's Wonder, which can be a hard or a sad one.
export const STARTERS: readonly string[] = ["how-do-rockets-launch", "why-popcorn-pops", "why-ice-floats"];

export function nextStep({
  progress,
  read,
  dailySlug,
  wonders,
  isOpen,
  after,
}: {
  readonly progress: Progress;
  // Articles this player has opened.
  readonly read: readonly string[];
  readonly dailySlug: string;
  readonly wonders: readonly Wonder[];
  readonly isOpen: (slug: string) => boolean;
  // The wonder just played, which is never the next one.
  readonly after?: string | undefined;
}): NextStep {
  const open = wonders.filter((wonder) => wonder.slug !== after && isOpen(wonder.slug));
  for (const { slug } of progress.unfinished) {
    const wonder = open.find((item) => item.slug === slug);
    if (wonder) return { kind: "continue", wonder };
  }
  const fresh = open.filter((wonder) => starsOf(progress, wonder.slug) === 0);
  for (const slug of STARTERS) {
    const starter = fresh.find((wonder) => wonder.slug === slug);
    if (starter) return { kind: "new", wonder: starter };
  }
  const today = fresh.find((wonder) => wonder.slug === dailySlug);
  if (today) return { kind: "today", wonder: today };
  if (fresh[0]) return { kind: "new", wonder: fresh[0] };
  const more = open.find((wonder) => starsOf(progress, wonder.slug) < 3);
  if (more) return { kind: "stars", wonder: more };
  const unread = [dailySlug, ...open.map((wonder) => wonder.slug)].find((slug) => !read.includes(slug));
  return { kind: "read", slug: unread ?? dailySlug };
}

// A few wonders to offer where a screen would be empty: open ones, first those
// without a star, and other ones each day.
export function pickIdeas({ progress, wonders, isOpen, day, count }: {
  readonly progress: Progress;
  readonly wonders: readonly Wonder[];
  readonly isOpen: (slug: string) => boolean;
  readonly day: number;
  readonly count: number;
}): readonly Wonder[] {
  const open = wonders.filter((wonder) => isOpen(wonder.slug));
  const fresh = open.filter((wonder) => starsOf(progress, wonder.slug) === 0);
  const pool = fresh.length >= count ? fresh : open;
  const start = pool.length ? (day * count) % pool.length : 0;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, count);
}
