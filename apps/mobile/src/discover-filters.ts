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
  return withoutAccents(text).toLowerCase().replace(/\s+/g, " ").trim();
}

function withoutAccents(text: string): string {
  return text.normalize("NFD").replace(/\p{M}+/gu, "").replace(/[đĐ]/g, "d");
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
  // The search words of a Discovery, with a bar between them so that no match
  // runs from one into the next. A topic has none.
  readonly words: string;
  // Everything searchable: titles, deks, bodies, vocabulary, category name.
  readonly full: string;
};
type LocaleIndex = { readonly locale: Locale | null; readonly folded: SearchText; readonly accented: SearchText };
// Languages stay apart, so "ha" in one and "long" in the other is no match.
type SearchIndex = readonly LocaleIndex[];

function indexText(locale: Locale | null, titles: readonly string[], rest: readonly string[]): LocaleIndex {
  const text = (form: (text: string) => string): SearchText => {
    const title = form(titles.join("\n"));
    return { title, words: "", full: title + form(rest.join("\n")) };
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
function rankText({ title, words: extra, full }: SearchText, words: readonly string[], scattered: boolean): number | null {
  const phrase = ` ${words.join(" ")}`;
  if (title.includes(`${phrase} `)) return 1;
  if (title.includes(phrase)) return 2;
  if (containsAll(title, words)) return 3;
  if (extra.includes(`${phrase} `)) return 4;
  if (extra.includes(phrase)) return 5;
  if (scattered && containsAll(title + extra, words)) return 6;
  if (full.includes(phrase)) return 7;
  return scattered && containsAll(full, words) ? 8 : null;
}

type Match = (index: SearchIndex) => number | null;

function bestRank(index: SearchIndex, rank: (text: LocaleIndex) => number | null): number | null {
  const ranks = index.map(rank).filter((found) => found !== null);
  return ranks.length > 0 ? Math.min(...ranks) : null;
}

type Readings = { readonly withAccents: Match | null; readonly plain: Match; readonly loose: Match };

// The ways to read a query, strictest first. `typed` and `folded` are its
// words with and without accents, in the padded form above.
function readings(typed: string, folded: string): Readings {
  const words = folded.trim().split(" ");
  const typedWords = typed.trim().split(" ");
  const loose: Match = (index) => bestRank(index, (text) => rankText(text.folded, words, true));
  // Without accents a Vietnamese syllable looks like many others, so in an
  // article the syllables must stand together. English words may be apart.
  const plain: Match = (index) =>
    bestRank(index, (text) =>
      text.accented.title.includes(typed) ? 0 : rankText(text.folded, words, text.locale !== "vi"),
    );
  // Accents were typed, so "cá voi" (whale) is not "cả với" (all, with).
  const withAccents: Match = (index) => bestRank(index, (text) => rankText(text.accented, typedWords, true));
  return { withAccents: typed === folded ? null : withAccents, plain, loose };
}

function readTopics(query: string): readonly Match[] {
  const { withAccents, plain, loose } = readings(accentedText(query), wordText(query));
  return withAccents ? [withAccents, plain, loose] : [plain, loose];
}

// Returns the items that match the category and every word, best first:
// the words together in a title, then apart in a title, then in the search
// words, then together in the article, then anywhere in it. Equal matches keep
// the loaded order. The first of the `ways` that finds anything wins.
function search<T extends { readonly slug: string; readonly category: Category }>(
  items: readonly T[],
  filters: Pick<DiscoverFilters, "query" | "category">,
  indexOf: (item: T) => SearchIndex,
  ways: (query: string) => readonly Match[],
): T[] {
  const inCategory = (item: T) => filters.category === "all" || item.category === filters.category;
  if (searchTokens(filters.query).length === 0) return items.filter(inCategory);
  for (const match of ways(filters.query)) {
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
  return search(topics, filters, indexFor, readTopics);
}

// "Thế nào", "vì sao" and "how" are in hundreds of titles and say nothing about
// any of them. In the index of the cards each of their words has a mark in front,
// so "nao" finds the brain ("não") and not every "thế nào".
const MARK = "¿";
const QUESTIONS = "làm thế nào|như thế nào|thế nào|khi nào|nào|vì sao|tại sao|làm sao|cái gì|là gì|gì|bao nhiêu|bao lâu|bao xa|ở đâu";
// Typed without accents. Alone, "nao" and "gi" can be other words too.
const PLAIN_QUESTIONS = withoutAccents(QUESTIONS).split("|").filter((words) => words.includes(" "));
const QUESTION = new RegExp(` (${[QUESTIONS, ...PLAIN_QUESTIONS, "how|why|what|when|where|who|which"].join("|")})(?= )`, "g");
const markQuestions = (text: string) => text.replace(QUESTION, (words) => words.replaceAll(" ", ` ${MARK}`));

// Small words that come with a question in English: "why is the sky blue".
const ASKING = new RegExp(` (?:${MARK}[^ ]+|is|are|do|does|did|can|the|a|an|of|in)(?= )`, "g");

function indexCardText(locale: Locale, card: DiscoveryCard): LocaleIndex {
  const title = markQuestions(accentedText(card.title[locale]));
  const words = (card.search?.[locale] ?? []).map(accentedText).join("|");
  const full = title + words + markQuestions(accentedText(`${CATEGORY_LABELS[locale][card.category]}\n${card.hook[locale]}`));
  return { locale, accented: { title, words, full }, folded: { title: withoutAccents(title), words: withoutAccents(words), full: withoutAccents(full) } };
}

const unmarked = (text: SearchText): SearchText => ({ ...text, title: text.title.replaceAll(MARK, ""), full: text.full.replaceAll(MARK, "") });
const withoutMarks = (index: SearchIndex): SearchIndex => index.map((text) => ({ ...text, accented: unmarked(text.accented), folded: unmarked(text.folded) }));

// Some write "hoả" and others "hỏa". This turns either into the other.
function otherTonePlace(text: string): string {
  return text
    .normalize("NFD")
    .replace(/(o)(\p{M}?)([ae])(\p{M}?)(?= )|(u)(\p{M}?)(y)(\p{M}?)(?= )/gu, (_, o, oTone, ae, aeTone, u, uTone, y, yTone) => (o ? o + aeTone + ae + oTone : u + yTone + y + uTone))
    .normalize("NFC");
}

// A question word makes a match by itself only when nothing better exists, and
// a query that finds nothing is tried again without them. Accents that were
// typed count, so "máu" (blood) is not "màu" (color). Only when nothing has
// them are they left out, for a reader who typed a wrong one.
function readCards(query: string): readonly Match[] {
  const read = (typed: string): readonly Match[] => {
    const { withAccents, plain, loose } = readings(typed, withoutAccents(typed));
    return withAccents ? [withAccents] : [plain, loose];
  };
  const tries = (typed: string): readonly Match[] => {
    const marked = markQuestions(typed);
    const rest = marked.replace(ASKING, "");
    return [
      ...[...new Set([typed, otherTonePlace(typed)])].flatMap((text) => [
        ...read(markQuestions(text)),
        ...read(text).map((match): Match => (index) => match(withoutMarks(index))),
      ]),
      ...(rest.trim() === "" || rest === marked ? [] : read(rest)),
    ];
  };
  const typed = accentedText(query);
  return [...new Set([typed, withoutAccents(typed)])].flatMap(tries);
}

const cardIndex = new WeakMap<DiscoveryCard, SearchIndex>();

function indexCard(card: DiscoveryCard): SearchIndex {
  const indexed = cardIndex.get(card);
  if (indexed) return indexed;
  const index = LOCALES.map((locale) => indexCardText(locale, card));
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

// The same search over what a Discovery's card says and its search words. Its
// text is on the server.
export function filterDiscoveries<T extends DiscoveryCard>(cards: readonly T[], filters: Pick<DiscoverFilters, "query" | "category">): T[] {
  return search(cards, filters, indexCard, readCards);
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
