// A made-up Discovery for tests. Real ones never go into the app.
import { parseDiscovery, type Discovery } from "@wonderlab/shared";

const both = (en: string) => ({ en, vi: `${en} (vi)` });
const question = (correct: number) => ({ question: both("Why?"), choices: [both("a"), both("b"), both("c")], correct, why: both("Because.") });
const levels = { kids: "Short.", explorer: "Longer.", adult: "Longer still.", deep_dive: "One.\n\nTwo." };

export function sampleDiscovery(slug: string, change: Partial<Record<"category" | "title" | "hook" | "search" | "picture", unknown>> = {}): Discovery {
  const parsed = parseDiscovery({
    slug,
    category: "strange",
    color: "sky",
    icon: "⚡",
    title: both(slug),
    hook: both("A hook."),
    picture: { kind: "drawing", alt: both("A drawing") },
    guess: question(0),
    body: { en: levels, vi: levels },
    didYouKnow: both("Yes."),
    words: [{ term: both("term"), meaning: both("meaning") }, { term: both("other"), meaning: both("meaning") }],
    quiz: [question(1), question(2)],
    related: ["one", "two"],
    sources: [1, 2, 3].map((n) => ({ title: `Source ${n}`, url: `https://example.org/${n}` })),
    ...change,
  });
  if (!parsed.ok) throw new Error(JSON.stringify(parsed.errors));
  return parsed.value;
}
