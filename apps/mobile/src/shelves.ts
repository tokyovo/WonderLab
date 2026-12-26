import { CATEGORIES, type Category } from "@wonderlab/shared";

// The front of the Discoveries: a short row from each category, with other ones
// in it every day. `total` counts the whole category.
export type Shelf<T> = { readonly category: Category; readonly total: number; readonly cards: readonly T[] };

export const SHELF_SIZE = 10;

// The list has its slugs in alphabetical order, which puts ten "how" titles
// side by side. This gives each slug a place that has nothing to do with its name.
function place(slug: string): number {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i++) hash = Math.imul(hash ^ slug.charCodeAt(i), 16777619);
  return hash >>> 0;
}

// Each day goes on where the day before stopped, so every card has its turn
// before one comes back. The ones that `waits` is true for stand behind the others.
export function shelvesFor<T extends { readonly slug: string; readonly category: Category }>(
  cards: readonly T[],
  { day, waits, without }: { day: number; waits: (card: T) => boolean; without?: T | null },
): Shelf<T>[] {
  return CATEGORIES.flatMap((category) => {
    const all = cards.filter((card) => card.category === category);
    if (all.length === 0) return [];
    const mixed = all.sort((a, b) => place(a.slug) - place(b.slug));
    // A shelf that shows all it has still starts with another one each day.
    const from = (day * (all.length > SHELF_SIZE ? SHELF_SIZE : 1)) % all.length;
    const turned = [...mixed.slice(from), ...mixed.slice(0, from)].filter((card) => card !== without);
    const shelf = [...turned.filter((card) => !waits(card)), ...turned.filter(waits)].slice(0, SHELF_SIZE);
    return shelf.length > 0 ? [{ category, total: all.length, cards: shelf }] : [];
  });
}
