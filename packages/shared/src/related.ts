import type { Category } from "./domain.ts";

// The fields "Keep Exploring" needs. Full Topics satisfy it, and so do
// lighter shapes in tests. relatedSlugs is the editor's hand-picked list.
export type RelatableTopic = {
  readonly slug: string;
  readonly category: Category;
  readonly relatedSlugs?: readonly string[];
};

// Picks up to `limit` topics to read after `currentSlug`, best first:
//   1. unexplored, same category
//   2. explored, same category
//   3. unexplored, other categories
//   4. explored, other categories
// Within a tier, the current topic's hand-picked relatedSlugs come first in
// their listed order, then catalog order. Pure and deterministic: the same
// inputs always give the same list, and the current topic is never included.
export function getRelatedTopics<T extends RelatableTopic>(
  currentSlug: string,
  topics: readonly T[],
  exploredSlugs: readonly string[],
  limit = 3,
): T[] {
  if (limit <= 0) return [];
  const current = topics.find((topic) => topic.slug === currentSlug);
  const explored = new Set(exploredSlugs);
  const curated = current?.relatedSlugs ?? [];
  const curatedRank = (slug: string) => {
    const index = curated.indexOf(slug);
    return index === -1 ? curated.length : index;
  };
  const tier = (topic: T) => {
    const sameCategory = current !== undefined && topic.category === current.category;
    const seen = explored.has(topic.slug);
    return (sameCategory ? 0 : 2) + (seen ? 1 : 0);
  };
  return topics
    .map((topic, order) => ({ topic, order }))
    .filter(({ topic }) => topic.slug !== currentSlug)
    .sort(
      (a, b) =>
        tier(a.topic) - tier(b.topic) ||
        curatedRank(a.topic.slug) - curatedRank(b.topic.slug) ||
        a.order - b.order,
    )
    .slice(0, limit)
    .map(({ topic }) => topic);
}
