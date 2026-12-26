import { describe, expect, it } from "vitest";
import { SHELF_SIZE, shelvesFor } from "./shelves.ts";

const cards = (category: "space" | "history", count: number) => Array.from({ length: count }, (_, i) => ({ slug: `how-${category}-${i}`, category }));
const nobody = () => false;
const slugs = (list: readonly { readonly slug: string }[]) => list.map((card) => card.slug);

describe("shelvesFor", () => {
  it("gives each category that has cards one short shelf, and counts all of them", () => {
    const shelves = shelvesFor([...cards("history", 3), ...cards("space", 45)], { day: 1, waits: nobody });
    expect(shelves.map(({ category, total, cards }) => [category, total, cards.length])).toEqual([["space", 45, SHELF_SIZE], ["history", 3, 3]]);
  });

  it("shows other cards the next day, and every card before one comes back", () => {
    const space = cards("space", 40);
    const days = [20001, 20002, 20003, 20004].map((day) => slugs(shelvesFor(space, { day, waits: nobody })[0]!.cards));
    expect(new Set(days.flat()).size).toBe(40);
    expect(days[0]).toEqual(slugs(shelvesFor(space, { day: 20001, waits: nobody })[0]!.cards));
  });

  it("starts a small shelf with another card each day", () => {
    const first = (day: number) => shelvesFor(cards("history", SHELF_SIZE), { day, waits: nobody })[0]!.cards[0];
    expect(new Set(Array.from({ length: SHELF_SIZE }, (_, day) => first(day))).size).toBe(SHELF_SIZE);
  });

  it("puts the ones that wait last, and still fills the shelf with them", () => {
    const space = cards("space", 12);
    const fresh = new Set(["how-space-3", "how-space-8"]);
    const [shelf] = shelvesFor(space, { day: 5, waits: (card) => !fresh.has(card.slug) });
    expect(new Set(slugs(shelf!.cards.slice(0, 2)))).toEqual(fresh);
    expect(shelf!.cards).toHaveLength(SHELF_SIZE);
  });

  it("leaves out the card that stands above the shelves", () => {
    const [today, other] = cards("history", 2);
    expect(shelvesFor([today!, other!], { day: 0, waits: nobody, without: today! })).toEqual([{ category: "history", total: 2, cards: [other] }]);
    expect(shelvesFor([today!], { day: 0, waits: nobody, without: today! })).toEqual([]);
  });
});
