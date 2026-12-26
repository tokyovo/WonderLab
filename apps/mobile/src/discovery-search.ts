// Search over the cards of the Discoveries, in both languages. The phone holds
// a card for every one of them. The texts themselves are on the server.
import { CATEGORY_LABELS, LOCALES, type DiscoveryCard, type Locale } from "@wonderlab/shared";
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
const SMALL_VI = "ta|chúng|mình|bạn|tôi|em|có|là|thì|mà|và|của|cho|được|bị|lại|hay|những|các|một|con|cái|chiếc|thế|vậy|nhỉ|về";
const SMALL_EN = "a|an|the|is|are|am|was|were|be|do|does|did|can|could|will|would|we|you|i|my|our|your|me|it|its|they|their|of|in|on|to|for|with|about|from|and|have|has|get|s|t|re";
// "Không" also closes a question ("cá có ngủ không"), and elsewhere it is "not" or "air".
const SMALL = new RegExp(` (?:${MARK}[^ ]+|không(?= $)|khong(?= $)|${SMALL_VI}|${withoutAccents(SMALL_VI)}|${SMALL_EN})(?= )`, "g");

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
      title: markQuestions(accentedText(card.title[locale])),
      words: (card.search?.[locale] ?? []).map(accentedText).join("|"),
      hook: markQuestions(accentedText(card.hook[locale])),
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
};

const MIN_WORD_START = 3;

function askedFor(text: string): Asked {
  const words = text.trim().split(" ");
  const last = words.at(-1) ?? "";
  // "Bong bóng" (balloon) is not in every text with one "bóng".
  const repeats = new Set(words).size < words.length;
  const whole = (form: (word: string) => string): Finder => {
    const all = new RegExp(` ${words.map(form).join(" ")}(?= )`);
    const apart = words.map((word) => new RegExp(` ${form(word)}(?= )`));
    const together = (text: string) => all.test(text);
    return { together, each: repeats ? together : (text) => apart.every((word) => word.test(text)) };
  };
  const starts = words.map((word, i) => (i === words.length - 1 || word.length >= MIN_WORD_START ? ` ${word}` : ` ${word} `));
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  return {
    whole: { en: whole(englishForms), vi: whole((word) => word) },
    start: { together: (inside) => inside.includes(` ${words.join(" ")}`), each: (inside) => starts.every((word) => inside.includes(word)) },
    // Without the letters that englishForms may take away.
    needle: `${withoutAccents(longest).replace(/(.{2}.*?)(?:ies|es|s|y)$/, "$1")}`,
    short: last.length < MIN_WORD_START,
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
// So the words count only next to each other, or all in the title or in one
// search word.
function placeInOne({ title, words, hook, label }: Fields, { together, each }: Finder): number | null {
  if (together(title)) return 0;
  if (each(title)) return 1;
  if (together(words) || words.split("|").some(each)) return 2;
  if (together(hook)) return 4;
  return together(label) ? 5 : null;
}

// "Any" is for a query without accents. "Wrong" leaves out the ones it has.
type Accents = "as typed" | "any" | "wrong";

const NOWHERE: Finder["each"] = () => false;

// A whole word comes before the beginning of a longer one, and within each of
// these the accents as typed before other ones. Then the place decides.
const STEP = 10;

function scoreText({ locale, exact, folded }: CardText, asked: Asked, accents: Accents): number | null {
  const tries: readonly (() => number | null)[] = [
    () => (accents === "wrong" ? null : placeOf(exact, asked.whole[locale])),
    () => (accents === "as typed" ? null : placeInOne(folded, asked.whole[locale])),
    () => (accents === "wrong" ? null : placeOf(exact, asked.start)),
    () => (accents === "any" ? placeInOne(folded, { ...asked.start, each: NOWHERE }) : null),
  ];
  for (const [step, place] of tries.entries()) {
    const found = place();
    if (found !== null) return step * STEP + found;
  }
  return null;
}

const FIRST_START = 2 * STEP;

type Found<T> = readonly { readonly card: T; readonly score: number }[];

function find<T extends DiscoveryCard>(cards: readonly T[], text: string, accents: Accents, marks: boolean): Found<T> {
  const asked = askedFor(text);
  const needles = marks ? [` ${asked.needle}`] : [` ${asked.needle}`, ` ${MARK}${asked.needle}`];
  const found = cards.flatMap((card) => {
    let best: number | null = null;
    for (const each of indexCard(card)) {
      const { title, words, hook, label } = each.folded;
      if (!needles.some((needle) => title.includes(needle) || words.includes(needle) || hook.includes(needle) || label.includes(needle))) continue;
      const score = scoreText(marks ? each : withoutMarks(each), asked, accents);
      if (score !== null && (best === null || score < best)) best = score;
    }
    return best === null ? [] : [{ card, score: best }];
  });
  return asked.short && found.some(({ score }) => score < FIRST_START) ? found.filter(({ score }) => score < FIRST_START) : found;
}

// Some write "hoả" and others "hỏa". This turns either into the other.
function otherTonePlace(text: string): string {
  return text
    .normalize("NFD")
    .replace(/(o)(\p{M}?)([ae])(\p{M}?)(?= )|(u)(\p{M}?)(y)(\p{M}?)(?= )/gu, (_, o, oTone, ae, aeTone, u, uTone, y, yTone) => (o ? o + aeTone + ae + oTone : u + yTone + y + uTone))
    .normalize("NFC");
}

// The first way to read the query that finds anything wins. Accents that were
// typed count, so "máu" (blood) is not "màu" (color). Only when nothing has them
// are they left out, for a reader who typed a wrong one.
function findBest<T extends DiscoveryCard>(cards: readonly T[], query: string): Found<T> {
  const typed = accentedText(query);
  const other = otherTonePlace(typed);
  const read = (text: string, accents: Accents): Found<T> => {
    // Before the accents go, or "đỏ" (red) would be the small word "do".
    const bare = accents === "wrong" ? withoutAccents : (same: string) => same;
    const marked = bare(markQuestions(text));
    const rest = bare(markQuestions(text).replace(SMALL, ""));
    const more = rest.trim() !== "" && rest !== marked ? () => find(cards, rest, accents, true) : () => [];
    const found = find(cards, marked, accents, true);
    // A question also shows what its own words find, after what has all of it.
    if (marked.includes(MARK)) {
      const known = new Set(found.map(({ card }) => card));
      return [...found, ...more().filter(({ card }) => !known.has(card)).map(({ card, score }) => ({ card, score: score + 4 * STEP }))];
    }
    if (found.length > 0) return found;
    const unmarked = find(cards, bare(text), accents, false);
    return unmarked.length > 0 ? unmarked : more();
  };
  if (withoutAccents(typed) === typed) return read(typed, "any");
  const found = read(typed, "as typed");
  if (found.length > 0) return found;
  const moved = other === typed ? [] : read(other, "as typed");
  return moved.length > 0 ? moved : read(typed, "wrong");
}

// The cards that match the category and the query, best first. Equal matches
// keep the order of the list.
export function filterDiscoveries<T extends DiscoveryCard>(cards: readonly T[], { query, category }: Pick<DiscoverFilters, "query" | "category">): T[] {
  // Chosen after the search, so an empty category never loosens it.
  const inCategory = (card: T) => category === "all" || card.category === category;
  if (accentedText(query) === "") return cards.filter(inCategory);
  return [...findBest(cards, query)]
    .sort((a, b) => a.score - b.score)
    .map(({ card }) => card)
    .filter(inCategory);
}
