// Search over the cards of the Discoveries, in both languages. The phone holds
// a card for every one of them. The texts themselves are on the server.
import { CATEGORY_LABELS, LOCALES, toAmerican, toOneSpelling, type DiscoveryCard, type Locale } from "@wonderlab/shared";
import { accentedText, withoutAccents, type DiscoverFilters } from "./discover-filters.ts";

// "Thế nào", "vì sao" and "how" are in hundreds of titles and say nothing about
// any of them. In the index each of their words has a mark in front, so "nao"
// finds the brain ("não") and not every "thế nào".
const MARK = "¿";
const QUESTIONS = "làm thế nào|như thế nào|thế nào|khi nào|nào|vì sao|tại sao|làm sao|cái gì|là gì|gì|bao nhiêu|bao lâu|bao xa|ở đâu";
// Typed without accents. Alone, "nao" and "gi" can be other words too.
const PLAIN_QUESTIONS = withoutAccents(QUESTIONS).split("|").filter((words) => words.includes(" "));
const QUESTION = new RegExp(` (${[QUESTIONS, ...PLAIN_QUESTIONS, "how|why|what|whats|when|where|who|which"].join("|")})(?= )`, "g");
const markQuestions = (text: string) => text.replace(QUESTION, (words) => words.replaceAll(" ", ` ${MARK}`));

// Small words that people type around the one they mean: "why do we sleep".
const SMALL_VI = "ta|chúng|mình|bạn|tôi|em|có|là|thì|mà|và|của|cho|được|bị|lại|hay|những|các|một|con|cái|chiếc|thế|vậy|nhỉ|về|khi";
const SMALL_EN = "a|an|the|is|are|am|was|were|be|do|does|did|can|could|will|would|we|you|i|my|our|your|me|it|its|they|their|of|in|on|to|for|with|about|from|and|have|has|get|s|t|re";
// "Không" also closes a question ("cá có ngủ không"), and elsewhere it is "not" or "air".
// What follows "con" or "cái" is a thing, so "con cho" is a dog (chó) and not "for".
const COUNTED = "con|cái|cai|chiếc|chiec";
const SMALL = new RegExp(`(?<! (?:${COUNTED})(?= [a-z]+ )) (?:${MARK}[^ ]+|không(?= $)|khong(?= $)|${SMALL_VI}|${withoutAccents(SMALL_VI)}|${SMALL_EN})(?= )`, "g");
// Small words that have no accent of their own. Typed alone, "cho" can be "chó" too.
const BARE = SMALL_VI.split("|").filter((word) => withoutAccents(word) === word);
const COUNTS_BARE = new RegExp(`^ (?:${COUNTED}) (?:${BARE.join("|")}) $`);
// An animal or a thing with its small word. "Con người" (people) and the others
// are words of their own.
const COUNTS_ONE = new RegExp(`^ (?:${COUNTED}) (?!(?:người|đường|số|trai|gái) )[^ ]+ $`);
const BARE_WORD = new RegExp(` (${BARE.join("|")})(?= )`, "g");

// Some write "hoả" and others "hỏa", and the cards have both. Here the mark is
// always on the last vowel, in the cards and in what is typed.
function searchText(text: string): string {
  return accentedText(text)
    .normalize("NFD")
    .replace(/(o)(\p{M})([ae])(?= )|(u)(\p{M})(y)(?= )/gu, (_, o, oTone, ae, u, uTone, y) => (o ? o + ae + oTone : u + y + uTone))
    .normalize("NFC");
}

// Words that people type and the cards do not have, and the ones they have.
const OTHER_WORDS = ([
  ["kính viễn vọng", "kính thiên văn"],
  ["xe hơi", "ô tô"],
  ["xe lửa", "tàu hỏa"],
  ["phi cơ", "máy bay"],
  ["phi thuyền", "tàu vũ trụ"],
  ["nhà du hành vũ trụ", "phi hành gia"],
  ["nhà du hành", "phi hành gia"],
] as const).map((words) => words.map(searchText) as [string, string]);

// The query as the cards would say it. The texts write "color", "DNA" and "ô tô".
function inOurWords(query: string): string {
  const spelled = searchText(toAmerican(toOneSpelling(query.toLowerCase())));
  const same = withoutAccents(spelled) === spelled ? withoutAccents : (text: string) => text;
  return OTHER_WORDS.reduce((text, [other, ours]) => text.replace(same(other), same(ours)), spelled);
}

// Each text has a space around every word. Search words have a bar between
// them, so no match runs from one into the next.
type Fields = { readonly title: string; readonly words: string; readonly hook: string; readonly label: string };
type CardText = { readonly locale: Locale; readonly exact: Fields; readonly folded: Fields };
// Languages stay apart, so a word in one and a word in the other is no match.
type CardIndex = readonly CardText[];

const changed = ({ title, words, hook, label }: Fields, change: (text: string) => string): Fields => ({ title: change(title), words: change(words), hook: change(hook), label: change(label) });
const index = new WeakMap<DiscoveryCard, CardIndex>();

function indexCard(card: DiscoveryCard): CardIndex {
  const indexed = index.get(card);
  if (indexed) return indexed;
  const made = LOCALES.map((locale): CardText => {
    const exact: Fields = {
      title: markQuestions(searchText(card.title[locale])),
      words: (card.search?.[locale] ?? []).map(searchText).join("|"),
      hook: markQuestions(searchText(card.hook[locale])),
      label: accentedText(CATEGORY_LABELS[locale][card.category]),
    };
    return { locale, exact, folded: changed(exact, withoutAccents) };
  });
  index.set(card, made);
  return made;
}

function withoutMarks({ locale, exact, folded }: CardText): CardText {
  const plain = (text: string) => text.replaceAll(MARK, "");
  return { locale, exact: changed(exact, plain), folded: changed(folded, plain) };
}

// Reading one card for the search is quick, but all 900 at once are not. This
// readies the next few and says whether any are left.
export function prepareCards(cards: readonly DiscoveryCard[], many = 25): boolean {
  let left = many;
  for (const card of cards) {
    if (index.has(card)) continue;
    if (left-- === 0) return true;
    indexCard(card);
  }
  return false;
}

// "Cat" is as good as "cats", in both directions.
function englishForms(word: string): string {
  // "Ha" is no English word to make "has" of.
  if (word.length < 3) return word;
  const forms = [word, `${word}s`, `${word}es`];
  if (word.endsWith("y")) forms.push(`${word.slice(0, -1)}ies`);
  if (word.length > 3 && word.endsWith("s")) forms.push(word.slice(0, -1));
  if (word.length > 4 && word.endsWith("es")) forms.push(word.slice(0, -2));
  if (word.length > 4 && word.endsWith("ies")) forms.push(`${word.slice(0, -3)}y`);
  return `(?:${forms.join("|")})`;
}

// Finds the words of a query in one text: next to each other, or anywhere.
type Finder = { readonly together: (text: string) => boolean; readonly each: (text: string) => boolean };
type Asked = {
  readonly whole: Readonly<Record<Locale, Finder>>;
  // The last word may be half typed, and a longer one may be a beginning.
  readonly start: Finder;
  // No text without this start of a word can match, which spares most the rest.
  readonly needle: string;
  // One or two letters begin far too many words.
  readonly short: boolean;
  readonly many: number;
  // The small Vietnamese word that this is, when it is nothing more.
  readonly bare: string | null;
};

const MIN_WORD_START = 3;

function askedFor(text: string): Asked {
  const words = text.trim().split(" ");
  const last = words.at(-1) ?? "";
  // "Bong bóng" (balloon) is not in every text with one "bóng".
  const different = [...new Set(words)];
  const doubled = words.length > 1 && different.length === 1;
  const whole = (form: (word: string) => string): Finder => {
    const all = new RegExp(` ${words.map(form).join(" ")}(?= )`);
    const apart = different.map((word) => new RegExp(` ${form(word)}(?= )`));
    const together = (text: string) => all.test(text);
    return { together, each: doubled ? together : (text) => apart.every((word) => word.test(text)) };
  };
  const starts = words.map((word, i) => (i === words.length - 1 || word.length >= MIN_WORD_START ? ` ${word}` : ` ${word} `));
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  return {
    whole: { en: whole(englishForms), vi: whole((word) => word) },
    start: { together: (inside) => inside.includes(` ${words.join(" ")}`), each: (inside) => starts.every((word) => inside.includes(word)) },
    // Without the letters that englishForms may take away.
    needle: `${withoutAccents(longest).replace(/(.{2}.*?)(?:ies|es|s|y)$/, "$1")}`,
    short: last.length < MIN_WORD_START,
    many: words.length,
    bare: words.length === 1 && BARE.includes(last) ? last : null,
  };
}

// Where the words are, 0 best: the title, then the search words, then the hook.
function placeOf({ title, words, hook, label }: Fields, { together, each }: Finder): number | null {
  if (together(title)) return 0;
  if (each(title)) return 1;
  if (together(words)) return 2;
  if (each(title + words)) return 3;
  if (together(hook)) return 4;
  return each(title + words + hook + label) ? 5 : null;
}

// The same without accents, where a Vietnamese syllable looks like many others.
// So words next to each other come first. Apart, they count in the title or in
// one search word, and anywhere on the card only when the query says enough.
function placeFolded({ title, words, hook, label }: Fields, { together, each }: Finder, anywhere: boolean): number | null {
  if (together(title)) return 0;
  if (together(words)) return 2;
  if (words.split("|").some(each)) return 3;
  if (together(hook)) return 4;
  if (each(title)) return 5;
  if (together(label)) return 6;
  return anywhere && each(title + words + hook + label) ? 7 : null;
}

// "Any" is for a query without accents. "Wrong" leaves out the ones it has.
type Accents = "as typed" | "any" | "wrong";

const NOWHERE: Finder["each"] = () => false;

// A whole word comes before the beginning of a longer one, and within each of
// these the accents as typed before other ones. Then the place decides.
const STEP = 10;

function scoreText({ locale, exact, folded }: CardText, asked: Asked, accents: Accents, anywhere: boolean): number | null {
  if (accents === "any" && asked.bare !== null && locale === "vi") {
    // "Chó" in a title or a search word comes before the small word "cho".
    const others = (text: string) => withoutAccents(text.replace(BARE_WORD, ` ${MARK}$1`));
    const { together } = asked.whole.vi;
    if (together(others(exact.title))) return -STEP;
    if (together(others(exact.words))) return -STEP + 2;
  }
  // Vietnamese typed without accents is not what the card has, so "con" and
  // "khi" (when) somewhere on a card are no "con khỉ" (monkey).
  const as = (finder: Finder): Finder => (accents === "any" && locale === "vi" && asked.many > 1 ? { ...finder, each: NOWHERE } : finder);
  const tries: readonly (() => number | null)[] = [
    () => (accents === "wrong" ? null : placeOf(exact, as(asked.whole[locale]))),
    () => (accents === "as typed" ? null : placeFolded(folded, asked.whole[locale], accents === "any" && anywhere)),
    () => (accents === "wrong" ? null : placeOf(exact, as(asked.start))),
    () => (accents === "any" ? placeFolded(folded, { ...asked.start, each: NOWHERE }, false) : null),
  ];
  for (const [step, place] of tries.entries()) {
    const found = place();
    if (found !== null) return step * STEP + found;
  }
  return null;
}

const FIRST_START = 2 * STEP;

type Found<T> = readonly { readonly card: T; readonly score: number }[];

function find<T extends DiscoveryCard>(cards: readonly T[], text: string, accents: Accents, { marks = true, anywhere = false } = {}): Found<T> {
  const asked = askedFor(text);
  const needles = marks ? [` ${asked.needle}`] : [` ${asked.needle}`, ` ${MARK}${asked.needle}`];
  const found = cards.flatMap((card) => {
    let best: number | null = null;
    for (const each of indexCard(card)) {
      const { title, words, hook, label } = each.folded;
      if (!needles.some((needle) => title.includes(needle) || words.includes(needle) || hook.includes(needle) || label.includes(needle))) continue;
      const score = scoreText(marks ? each : withoutMarks(each), asked, accents, anywhere);
      if (score !== null && (best === null || score < best)) best = score;
    }
    return best === null ? [] : [{ card, score: best }];
  });
  return asked.short && found.some(({ score }) => score < FIRST_START) ? found.filter(({ score }) => score < FIRST_START) : found;
}

// The first way to read the query that finds anything wins. Accents that were
// typed count, so "máu" (blood) is not "màu" (color). Only when nothing has them
// are they left out, for a reader who typed a wrong one.
function findBest<T extends DiscoveryCard>(cards: readonly T[], query: string): Found<T> {
  const typed = searchText(query);
  const read = (text: string, accents: Accents): Found<T> => {
    // Before the accents go, or "đỏ" (red) would be the small word "do".
    const bare = accents === "wrong" ? withoutAccents : (same: string) => same;
    const marked = bare(markQuestions(text));
    const rest = bare(markQuestions(text).replace(SMALL, ""));
    const more = rest.trim() !== "" && rest !== marked ? () => find(cards, rest, accents, { anywhere: true }) : () => [];
    // Without accents, two words alone are a phrase and must stand together, or
    // "ha long" finds the hair (lông) of a mammoth. A longer query says enough.
    const found = find(cards, marked, accents, { anywhere: rest === marked && marked.trim().split(" ").length > 2 });
    // A question also shows what its own words find, after what has all of it.
    // So does "con chó", where one card may say "con chó" and the next just "chó".
    if (marked.includes(MARK) || (accents === "as typed" && COUNTS_ONE.test(marked)) || (accents === "any" && COUNTS_BARE.test(marked))) {
      const known = new Set(found.map(({ card }) => card));
      return [...found, ...more().filter(({ card }) => !known.has(card)).map(({ card, score }) => ({ card, score: score + 4 * STEP }))];
    }
    if (found.length > 0) return found;
    const unmarked = find(cards, bare(text), accents, { marks: false });
    return unmarked.length > 0 ? unmarked : more();
  };
  if (withoutAccents(typed) === typed) return read(typed, "any");
  const found = read(typed, "as typed");
  return found.length > 0 ? found : read(typed, "wrong");
}

// The cards that match the category and the query, best first. Equal matches
// keep the order of the list.
export function filterDiscoveries<T extends DiscoveryCard>(cards: readonly T[], { query, category }: Pick<DiscoverFilters, "query" | "category">): T[] {
  // Chosen after the search, so an empty category never loosens it.
  const inCategory = (card: T) => category === "all" || card.category === category;
  if (accentedText(query) === "") return cards.filter(inCategory);
  const written = inOurWords(query);
  const queries = written === searchText(query) ? [query] : [written, query];
  const found = queries.flatMap((each) => [...findBest(cards, each)].sort((a, b) => a.score - b.score).map(({ card }) => card));
  return [...new Set(found)].filter(inCategory);
}
