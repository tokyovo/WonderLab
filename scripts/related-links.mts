// Looks at the "related" links of the Discoveries and changes nothing:
//   npx tsx scripts/related-links.mts [<slug> ...]
// It lists links that lead nowhere, Discoveries no other one links to, and, for
// an item with a weak link, a Discovery that has more words in common with it.
// Shared words are only a hint: a person decides whether the link is better.
import { readFileSync, readdirSync } from "node:fs";
import { DEPTH_LEVELS, WONDERS, parseDiscovery, type Discovery } from "../packages/shared/src/index.ts";

const dir = new URL("../content/discoveries/", import.meta.url);
const named = process.argv.slice(2);
// A proposal is this many times as close as the weakest link, and close at all.
const CLOSER = 3;
const CLOSE = 0.2;

const items = readdirSync(dir)
  .filter((file) => file.endsWith(".json"))
  .map((file): Discovery => {
    const parsed = parseDiscovery(JSON.parse(readFileSync(new URL(file, dir), "utf8")));
    if (!parsed.ok) throw new Error(`${file} is no Discovery. Run check-discovery.mts.`);
    return parsed.value;
  });
const bySlug = new Map<string, Discovery>(items.map((item) => [item.slug, item]));
const wonders = new Set<string>(WONDERS.map((wonder) => wonder.slug));

const words = (text: string) => (text.toLowerCase().match(/[a-z]{3,}/g) ?? []).map((word) => word.replace(/(?<=..[^s])s$/, ""));

// English words, with those of the title and the search words counted more often.
function countWords({ title, hook, search, words: terms, body }: Discovery): Map<string, number> {
  const counts = new Map<string, number>();
  const add = (text: string, weight: number) => words(text).forEach((word) => counts.set(word, (counts.get(word) ?? 0) + weight));
  add(title.en, 6);
  add(hook.en, 2);
  add((search?.en ?? []).join(" "), 6);
  add(terms.map(({ term }) => term.en).join(" "), 4);
  DEPTH_LEVELS.forEach((level) => add(body.en[level], 1));
  return counts;
}

const counted = items.map((item) => ({ item, counts: countWords(item) }));
const spread = new Map<string, number>();
for (const { counts } of counted) for (const word of counts.keys()) spread.set(word, (spread.get(word) ?? 0) + 1);

// A word in few items says more than one in hundreds.
const vectors = new Map<string, Map<string, number>>(
  counted.map(({ item, counts }) => {
    const weights = [...counts].map(([word, count]): [string, number] => [word, (1 + Math.log(count)) * Math.log(items.length / (spread.get(word) ?? 1))]);
    const length = Math.hypot(...weights.map(([, weight]) => weight)) || 1;
    return [item.slug, new Map(weights.map(([word, weight]) => [word, weight / length]))];
  }),
);

function closeness(a: string, b: string): number {
  const other = vectors.get(b);
  let sum = 0;
  for (const [word, weight] of vectors.get(a) ?? []) sum += weight * (other?.get(word) ?? 0);
  return sum;
}

const chosen = named.length ? items.filter((item) => named.includes(item.slug)) : items;

const missing = chosen.flatMap((item) => item.related.filter((slug) => !bySlug.has(slug) && !wonders.has(slug)).map((slug) => `${item.slug} -> ${slug}`));
console.log(`${missing.length} links that lead nowhere`);
missing.forEach((line) => console.log(`  ${line}`));

const linked = new Set<string>(items.flatMap((item) => item.related));
const alone = chosen.filter((item) => !linked.has(item.slug));
console.log(`\n${alone.length} Discoveries that no other one links to`);
alone.forEach((item) => console.log(`  ${item.slug}`));

const proposals = chosen.flatMap((item) => {
  // How close a wonder is cannot be told from its slug, so those links stay.
  const links = item.related.filter((slug) => bySlug.has(slug)).map((slug) => ({ slug, near: closeness(item.slug, slug) }));
  const weakest = links.sort((a, b) => a.near - b.near)[0];
  const best = items
    .filter((other) => other !== item && !item.related.includes(other.slug))
    .map((other) => ({ slug: other.slug, near: closeness(item.slug, other.slug) }))
    .sort((a, b) => b.near - a.near)[0];
  if (!weakest || !best || best.near < CLOSE || best.near < weakest.near * CLOSER) return [];
  return [{ item: item.slug, weakest, best }];
});
console.log(`\n${proposals.length} Discoveries with a weak link and a closer item`);
proposals
  .sort((a, b) => b.best.near - b.weakest.near - (a.best.near - a.weakest.near))
  .forEach(({ item, weakest, best }) => console.log(`  ${item}: ${best.slug} (${best.near.toFixed(2)}) instead of ${weakest.slug} (${weakest.near.toFixed(2)})`));
