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
  type DiscoveryCard,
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

// One language's text about a topic, in the padded form above.
type SearchText = {
  readonly title: string;
  // Everything searchable: titles, deks, bodies, vocabulary, category name.
  readonly full: string;
};
type LocaleIndex = { readonly locale: Locale | null; readonly folded: SearchText; readonly accented: SearchText };
// Languages stay apart, so "ha" in one and "long" in the other is no match.
type SearchIndex = readonly LocaleIndex[];

function indexText(locale: Locale | null, titles: readonly string[], rest: readonly string[]): LocaleIndex {
  const text = (form: (text: string) => string): SearchText => {
    const title = form(titles.join("\n"));
    return { title, full: title + form(rest.join("\n")) };
  };
  return { locale, folded: text(wordText), accented: text(accentedText) };
}

function indexTopic(topic: Topic): SearchIndex {
  const wonder = wonders.get(topic.slug);
  return LOCALES.map((locale) => {
    const levels = Object.values(topic.content[locale]);
    const titles = levels.map((level) => level.title);
    if (wonder) titles.push(wonder.title[locale], wonder.badge[locale]);
    if (locale === "en") titles.push(topic.slug.replace(/-/g, " "));
    return indexText(locale, titles, [
      CATEGORY_LABELS[locale][topic.category],
      ...levels.flatMap((level) => [level.dek, level.body, level.didYouKnow, level.previewQuestion]),
      ...topic.vocabulary.flatMap((term) => [term.term[locale], term.explanation[locale]]),
    ]);
  });
}

const wonders = new Map<string, Wonder>(WONDERS.map((wonder) => [wonder.slug, wonder]));

// The query is the full name of this wonder or its badge.
function isNamed(slug: string, query: string): boolean {
  const wonder = wonders.get(slug);
  return wonder !== undefined && LOCALES.some((locale) => [wonder.title, wonder.badge].some((name) => wordText(name[locale]) === wordText(query)));
}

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
  return [indexText(null, [topic.slug.replace(/-/g, " "), topic.title], [topic.dek])];
}

// Indexing every article at once makes the first search stutter. A screen calls
// this with one topic at a time while nobody is typing.
export function prepareSearch(topic: TopicSummary): void {
  indexFor(topic);
}

// A word matches the start of a longer one, so "cat" finds "cats" and a
// half-typed "doo" finds "Đoòng". One or two letters must be the whole word
// unless still being typed, or "ha" would find every "has" and "have".
const MIN_WORD_START = 3;

function containsAll(text: string, words: readonly string[]): boolean {
  return words.every((word, i) =>
    text.includes(i === words.length - 1 || word.length >= MIN_WORD_START ? ` ${word}` : ` ${word} `),
  );
}

// How well one language's text matches, 0 best, or null for no match.
// `scattered` also accepts words that are far apart in the article.
function rankText({ title, full }: SearchText, words: readonly string[], scattered: boolean): number | null {
  const phrase = ` ${words.join(" ")}`;
  if (title.includes(`${phrase} `)) return 1;
  if (title.includes(phrase)) return 2;
  if (containsAll(title, words)) return 3;
  if (full.includes(phrase)) return 4;
  return scattered && containsAll(full, words) ? 5 : null;
}

type Match = (index: SearchIndex) => number | null;

function bestRank(index: SearchIndex, rank: (text: LocaleIndex) => number | null): number | null {
  const ranks = index.map(rank).filter((found) => found !== null);
  return ranks.length > 0 ? Math.min(...ranks) : null;
}

// The ways to read a query, strictest first. The first that finds anything wins.
function readings(query: string): readonly Match[] {
  const words = searchTokens(query);
  const typed = accentedText(query);
  const typedWords = typed.trim().split(" ");
  const loose: Match = (index) => bestRank(index, (text) => rankText(text.folded, words, true));
  // Without accents a Vietnamese syllable looks like many others, so in an
  // article the syllables must stand together. English words may be apart.
  const plain: Match = (index) =>
    bestRank(index, (text) =>
      text.accented.title.includes(typed) ? 0 : rankText(text.folded, words, text.locale !== "vi"),
    );
  if (typed.trim() === words.join(" ")) return [plain, loose];
  // Accents were typed, so "cá voi" (whale) is not "cả với" (all, with).
  return [(index) => bestRank(index, (text) => rankText(text.accented, typedWords, true)), plain, loose];
}

// Returns the items that match the category and every word, best first:
// the words together in a title, then apart in a title, then together in the
// article, then anywhere in it. Equal matches keep the loaded order.
function search<T extends { readonly slug: string; readonly category: Category }>(
  items: readonly T[],
  filters: Pick<DiscoverFilters, "query" | "category">,
  indexOf: (item: T) => SearchIndex,
): T[] {
  const inCategory = (item: T) => filters.category === "all" || item.category === filters.category;
  if (searchTokens(filters.query).length === 0) return items.filter(inCategory);
  for (const match of readings(filters.query)) {
    const found = items.flatMap((item) => {
      const rank = match(indexOf(item));
      return rank === null ? [] : [{ item, rank: isNamed(item.slug, filters.query) ? -1 : rank }];
    });
    // Chosen before the category, so an empty category never loosens the search.
    if (found.length > 0) {
      return found
        .sort((a, b) => a.rank - b.rank)
        .map(({ item }) => item)
        .filter(inCategory);
    }
  }
  return [];
}

export function applyDiscoverFilters(topics: readonly TopicSummary[], filters: DiscoverFilters): TopicSummary[] {
  return search(topics, filters, indexFor);
}

const cardIndex = new WeakMap<DiscoveryCard, SearchIndex>();

function indexCard(card: DiscoveryCard): SearchIndex {
  const indexed = cardIndex.get(card);
  if (indexed) return indexed;
  const index = LOCALES.map((locale) => indexText(locale, [card.title[locale]], [CATEGORY_LABELS[locale][card.category], card.hook[locale]]));
  cardIndex.set(card, index);
  return index;
}

// Reading one card for the search is quick, but all 900 at once are not. This
// readies the next few and says whether any are left.
export function prepareCards(cards: readonly DiscoveryCard[], many = 25): boolean {
  let left = many;
  for (const card of cards) {
    if (cardIndex.has(card)) continue;
    if (left-- === 0) return true;
    indexCard(card);
  }
  return false;
}

// The same search over what a Discovery's card says. Its text is on the server.
export function filterDiscoveries<T extends DiscoveryCard>(cards: readonly T[], filters: Pick<DiscoverFilters, "query" | "category">): T[] {
  return search(cards, filters, indexCard);
}

export type CategoryCounts = Readonly<Record<CategoryFilter, number>>;

export function countTopicsByCategory(topics: readonly Pick<TopicSummary, "category">[]): CategoryCounts {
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
