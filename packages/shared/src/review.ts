import { isTopicSlug } from "./domain.ts";

// Remember: a question from a finished wonder comes back after longer and
// longer gaps. A wrong answer brings it back tomorrow. Nothing is ever lost.
export const REVIEW_GAPS_DAYS = [1, 3, 7, 21, 60] as const;
export type ReviewCard = { readonly slug: string; readonly box: number; readonly dueDay: number };

export const dayNumber = (date: Date) => Math.floor((date.getTime() - date.getTimezoneOffset() * 60_000) / 86_400_000);
const gap = (box: number) => REVIEW_GAPS_DAYS[Math.min(box, REVIEW_GAPS_DAYS.length - 1)] ?? 1;

export function startReview(cards: readonly ReviewCard[], slug: string, today: number): readonly ReviewCard[] {
  return cards.some((card) => card.slug === slug) ? cards : [...cards, { slug, box: 0, dueDay: today + gap(0) }];
}
export function answerReview(cards: readonly ReviewCard[], slug: string, right: boolean, today: number): readonly ReviewCard[] {
  return cards.map((card) => {
    if (card.slug !== slug) return card;
    const box = right ? Math.min(card.box + 1, REVIEW_GAPS_DAYS.length - 1) : 0;
    return { slug, box, dueDay: today + gap(box) };
  });
}
export function dueReviews(cards: readonly ReviewCard[], today: number, limit = 5): readonly ReviewCard[] {
  return cards.filter((card) => card.dueDay <= today).sort((a, b) => a.dueDay - b.dueDay).slice(0, limit);
}
// Stored cards are external data: keep the valid ones and drop the rest.
export function parseReviews(value: unknown): readonly ReviewCard[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter((card: unknown): card is ReviewCard => {
    if (typeof card !== "object" || card === null) return false;
    const { slug, box, dueDay } = card as Record<string, unknown>;
    if (!isTopicSlug(slug) || seen.has(slug)) return false;
    if (!Number.isInteger(box) || (box as number) < 0 || (box as number) >= REVIEW_GAPS_DAYS.length) return false;
    if (!Number.isInteger(dueDay)) return false;
    seen.add(slug);
    return true;
  });
}
