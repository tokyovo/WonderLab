// Discover search and filters, as pure functions over the loaded topic list.
// No React here: the screen keeps the state, these decide what it shows.
//
// Search is bilingual and diacritic-insensitive. A summary only carries the
// current locale's title and dek, so each slug is matched against an index
// built from the bundled catalog in BOTH locales. "ha long" finds "Hạ Long"
// from the English UI, and "cats" finds "mèo" topics from the Vietnamese UI.
import {
  CATEGORY_LABELS,
  LOCALES,
  TOPICS,
  WONDERS,
  type Category,
  type Locale,
  type Topic,
  type TopicSummary,
  type Wonder,
} from "@wonderlab/shared";

export type CategoryFilter = Category | "all";

export type DiscoverFilters = {
  readonly query: string;
  readonly category: CategoryFilter;
  readonly locale: Locale;
};

// Lowercase, strip combining marks (NFD), fold đ to d, collapse whitespace.
// "  Sơn  Đoòng " -> "son doong".
export function normalizeForSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}+/gu, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

// Normalized words separated by single spaces, punctuation dropped, padded
// so " " + token finds a token at the start of any word.
function wordText(text: string): string {
  return padded(normalizeForSearch(text));
}

// The same with accents kept, so "tim" (heart) is not "tìm" (find).
function accentedText(text: string): string {
  return padded(text.normalize("NFC").toLowerCase());
}

function padded(text: string): string {
  const words = text.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  return words === "" ? "" : ` ${words} `;
}

export function searchTokens(query: string): string[] {
  const words = wordText(query).trim();
  return words === "" ? [] : words.split(" ");
}

type SearchIndex = {
  // Titles with their accents.
  readonly accented: string;
  // Article and wonder titles in both locales, and the slug.
  readonly headline: string;
  // Everything searchable: titles, deks, bodies, vocabulary, category names.
  readonly full: string;
};

function indexTopic(topic: Topic): SearchIndex {
  const headline: string[] = [topic.slug.replace(/-/g, " ")];
  const full: string[] = [];
  for (const locale of LOCALES) {
    full.push(CATEGORY_LABELS[locale][topic.category]);
    const wonder = wonderTitles.get(topic.slug);
    if (wonder) headline.push(wonder[locale]);
    for (const level of Object.values(topic.content[locale])) {
      headline.push(level.title);
      full.push(level.dek, level.body, level.didYouKnow, level.previewQuestion);
    }
  }
  for (const term of topic.vocabulary) {
    full.push(term.term.en, term.term.vi, term.explanation.en, term.explanation.vi);
  }
  const titles = headline.join("\n");
  const head = wordText(titles);
  return { accented: accentedText(titles), headline: head, full: head + wordText(full.join("\n")) };
}

const wonderTitles = new Map<string, Wonder["title"]>(WONDERS.map((wonder) => [wonder.slug, wonder.title]));
const catalog = new Map<string, Topic>(TOPICS.map((topic) => [topic.slug, topic]));
const catalogIndex = new Map<string, SearchIndex>();

function indexFor(topic: Pick<TopicSummary, "slug" | "title" | "dek">): SearchIndex {
  const indexed = catalogIndex.get(topic.slug);
  if (indexed) return indexed;
  const known = catalog.get(topic.slug);
  if (known) {
    const index = indexTopic(known);
    catalogIndex.set(topic.slug, index);
    return index;
  }
  // A topic the bundled catalog does not have yet (newer server): match what
  // the summary itself carries.
  const titles = `${topic.slug.replace(/-/g, " ")}\n${topic.title}`;
  const head = wordText(titles);
  return { accented: accentedText(titles), headline: head, full: head + wordText(topic.dek) };
}

// Indexing every article at once makes the first search stutter. A screen calls
// this with one topic at a time while nobody is typing.
export function prepareSearch(topic: TopicSummary): void {
  indexFor(topic);
}

// Every token must start a word somewhere in the haystack, so "ha" matches
// "Hạ Long" but not "that", and a half-typed "doo" still finds "Đoòng".
const containsAll = (haystack: string, tokens: readonly string[]) =>
  tokens.every((token) => haystack.includes(` ${token}`));

// Returns the topics that match the category and every query token, best
// first: the phrase as typed in a title, then without accents, then as the
// start of words, then every token in a title, then every token anywhere. Within a tier the loaded order is kept.
export function applyDiscoverFilters(
  topics: readonly TopicSummary[],
  filters: DiscoverFilters,
): TopicSummary[] {
  const inCategory =
    filters.category === "all" ? [...topics] : topics.filter((topic) => topic.category === filters.category);
  const tokens = searchTokens(filters.query);
  if (tokens.length === 0) return inCategory;
  const phrase = ` ${tokens.join(" ")}`;
  const typed = accentedText(filters.query);
  const tiers: [TopicSummary[], TopicSummary[], TopicSummary[], TopicSummary[], TopicSummary[]] = [[], [], [], [], []];
  for (const topic of inCategory) {
    const index = indexFor(topic);
    if (index.accented.includes(typed)) tiers[0].push(topic);
    else if (index.headline.includes(`${phrase} `)) tiers[1].push(topic);
    else if (index.headline.includes(phrase)) tiers[2].push(topic);
    else if (containsAll(index.headline, tokens)) tiers[3].push(topic);
    else if (containsAll(index.full, tokens)) tiers[4].push(topic);
  }
  return tiers.flat();
}

// The app can hold topics that the server does not know yet. They follow the
// server's own, whose copy may be newer.
export function withBundled(served: readonly TopicSummary[], bundled: readonly TopicSummary[]): readonly TopicSummary[] {
  const known = new Set(served.map((topic) => topic.slug));
  return [...served, ...bundled.filter((topic) => !known.has(topic.slug))];
}

export type CategoryCounts = Readonly<Record<CategoryFilter, number>>;

export function countTopicsByCategory(topics: readonly TopicSummary[]): CategoryCounts {
  const count = (category: Category) => topics.filter((topic) => topic.category === category).length;
  return {
    all: topics.length,
    science: count("science"),
    space: count("space"),
    nature: count("nature"),
    strange: count("strange"),
    history: count("history"),
    human_body: count("human_body"),
  };
}

export function countResults(topics: readonly TopicSummary[], filters: DiscoverFilters): number {
  return applyDiscoverFilters(topics, filters).length;
}

export function hasActiveFilters(filters: Pick<DiscoverFilters, "query" | "category">): boolean {
  return filters.category !== "all" || searchTokens(filters.query).length > 0;
}

// Where Surprise me picks from: the open topics on screen, then any open
// topic. A locked topic comes up only when nothing is open.
export function surprisePool<T>(
  visible: readonly T[],
  all: readonly T[],
  isOpen: (topic: T) => boolean,
): readonly T[] {
  const openVisible = visible.filter(isOpen);
  if (openVisible.length > 0) return openVisible;
  const openAll = all.filter(isOpen);
  return openAll.length > 0 ? openAll : all;
}

// Prefers a topic the reader has not opened yet; once everything is explored,
// any topic will do. `random` returns [0, 1) like Math.random.
export function pickSurpriseTopic<T extends { readonly slug: string }>(
  topics: readonly T[],
  exploredSlugs: readonly string[],
  random: () => number = Math.random,
): T | null {
  if (topics.length === 0) return null;
  const explored = new Set(exploredSlugs);
  const fresh = topics.filter((topic) => !explored.has(topic.slug));
  const pool = fresh.length > 0 ? fresh : topics;
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor(random() * pool.length)));
  return pool[index] ?? null;
}
