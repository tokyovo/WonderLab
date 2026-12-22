// The one thing Home suggests, best first.
import type { Wonder } from "@wonderlab/shared";
import { starsOf, type Progress } from "./progress.ts";

export type NextStep =
  | { readonly kind: "continue" | "today" | "new" | "stars"; readonly wonder: Wonder }
  // Nothing left to play, so read Today's Wonder.
  | { readonly kind: "read"; readonly slug: string };

export function nextStep({
  progress,
  dailySlug,
  wonders,
  isOpen,
}: {
  readonly progress: Progress;
  readonly dailySlug: string;
  readonly wonders: readonly Wonder[];
  readonly isOpen: (slug: string) => boolean;
}): NextStep {
  const open = wonders.filter((wonder) => isOpen(wonder.slug));
  const unfinished = open.find((wonder) => wonder.slug === progress.unfinished?.slug);
  if (unfinished) return { kind: "continue", wonder: unfinished };
  const fresh = open.filter((wonder) => starsOf(progress, wonder.slug) === 0);
  const today = fresh.find((wonder) => wonder.slug === dailySlug);
  if (today) return { kind: "today", wonder: today };
  if (fresh[0]) return { kind: "new", wonder: fresh[0] };
  const more = open.find((wonder) => starsOf(progress, wonder.slug) < 3);
  if (more) return { kind: "stars", wonder: more };
  return { kind: "read", slug: dailySlug };
}
