import { rightAnswerStandsOut } from "./answer-length.ts";
import { DEPTH_LEVELS, LOCALES, isCategory, isTopicSlug, type Category, type DepthLevel, type Locale, type Localized, type TopicSlug } from "./domain.ts";
import type { Text } from "./labs/index.ts";
import type { ParseError, ParseResult } from "./validate.ts";
import { americanIssues } from "./american.ts";
import { typesetIssues } from "./typeset.ts";
import { vietnameseIssues } from "./vietnamese.ts";
import { WONDER_COLORS, type PlayQuestion, type Source, type WonderColor } from "./wonder.ts";

// A Discovery is a short illustrated read with a guess and a quiz. Unlike a
// wonder it is pure data: it lives in content/discoveries, the API serves it,
// and the app loads it when opened. Never import one into the app bundle.
export const PICTURE_LICENSES = ["Public domain", "CC0 1.0", "CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY 4.0"] as const;
export type PictureLicense = (typeof PICTURE_LICENSES)[number];

export type DiscoveryPicture =
  | { readonly kind: "photo"; readonly alt: Text; readonly credit: string; readonly license: PictureLicense; readonly sourceUrl: string }
  | { readonly kind: "drawing"; readonly alt: Text };

export type DiscoveryWord = { readonly term: Text; readonly meaning: Text };

type DiscoveryFace = {
  readonly slug: TopicSlug;
  readonly category: Category;
  readonly color: WonderColor;
  readonly icon: string;
  readonly title: Text;
  readonly hook: Text;
  // What a reader might type to find this, beyond the title. Nobody sees these
  // words, and none may give the guess away. Not every item has them yet.
  readonly search?: SearchWords;
};

export type SearchWords = Localized<readonly string[]>;

// What a list needs. The phone holds one of these for every Discovery. `cover`
// says that our server has a small picture for the card. Only photos get one:
// a drawing shows how the thing works, which gives the guess away.
export type DiscoveryCard = DiscoveryFace & { readonly cover: boolean };

export type Discovery = DiscoveryFace & {
  readonly picture: DiscoveryPicture;
  readonly guess: PlayQuestion;
  // Paragraphs are separated by a blank line.
  readonly body: Localized<Readonly<Record<DepthLevel, string>>>;
  readonly didYouKnow: Text;
  readonly words: readonly DiscoveryWord[];
  readonly quiz: readonly [PlayQuestion, PlayQuestion];
  // Slugs of other Discoveries or of wonders.
  readonly related: readonly TopicSlug[];
  readonly sources: readonly Source[];
};

type Fields = Record<string, unknown>;
const isRecord = (value: unknown): value is Fields => typeof value === "object" && value !== null && !Array.isArray(value);
const isWords = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";
const isHttps = (value: unknown): value is string => typeof value === "string" && /^https:\/\/\S+$/.test(value);

// Reads fields one by one and remembers every problem, so an author or a log
// sees all of them at once. The result is used only when there are none.
class Reader {
  readonly errors: ParseError[] = [];
  bad(path: string, message: string) {
    this.errors.push({ path, message });
  }
  is<T>(value: unknown, test: (value: unknown) => value is T, path: string, expected: string): T {
    if (!test(value)) this.bad(path, `expected ${expected}`);
    return value as T;
  }
  record(value: unknown, path: string): Fields {
    if (isRecord(value)) return value;
    this.bad(path, "expected an object");
    return {};
  }
  list(value: unknown, path: string, min: number, max: number): readonly unknown[] {
    if (Array.isArray(value) && value.length >= min && value.length <= max) return value;
    this.bad(path, min === max ? `expected exactly ${min}` : `expected ${min} to ${max}`);
    return [];
  }
  text(value: unknown, path: string): Text {
    const { en, vi } = this.record(value, path);
    return { en: this.is(en, isWords, `${path}.en`, "text"), vi: this.is(vi, isWords, `${path}.vi`, "text") };
  }
  question(value: unknown, path: string): PlayQuestion {
    const { question, choices, correct, why } = this.record(value, path);
    return {
      question: this.text(question, `${path}.question`),
      choices: this.list(choices, `${path}.choices`, 3, 3).map((choice, i) => this.text(choice, `${path}.choices.${i}`)) as unknown as PlayQuestion["choices"],
      correct: this.is(correct, (value): value is 0 | 1 | 2 => value === 0 || value === 1 || value === 2, `${path}.correct`, "0, 1 or 2"),
      why: this.text(why, `${path}.why`),
    };
  }
  searchWords(value: unknown, path: string): SearchWords {
    const words = this.record(value, path);
    const read = (locale: Locale) => {
      const list = this.list(words[locale], `${path}.${locale}`, 4, 8).map((word, i) => this.is(word, isSearchWord, `${path}.${locale}.${i}`, `1 to ${MAX_SEARCH_WORD} characters with no space around them`));
      if (new Set(list.map((word) => String(word).normalize("NFC").toLowerCase())).size < list.length) this.bad(`${path}.${locale}`, "repeats a word");
      return list;
    };
    return { en: read("en"), vi: read("vi") };
  }
  face(value: Fields, path: string): DiscoveryFace {
    return {
      slug: this.is(value.slug, isTopicSlug, `${path}.slug`, "a kebab-case slug"),
      category: this.is(value.category, isCategory, `${path}.category`, "a category"),
      color: this.is(value.color, isColor, `${path}.color`, "a wonder color"),
      icon: this.is(value.icon, isWords, `${path}.icon`, "an emoji"),
      title: this.text(value.title, `${path}.title`),
      hook: this.text(value.hook, `${path}.hook`),
    };
  }
  picture(value: unknown, path: string): DiscoveryPicture {
    const { kind, alt, credit, license, sourceUrl } = this.record(value, path);
    if (kind === "drawing") return { kind, alt: this.text(alt, `${path}.alt`) };
    if (kind !== "photo") this.bad(`${path}.kind`, "expected photo or drawing");
    return {
      kind: "photo",
      alt: this.text(alt, `${path}.alt`),
      credit: this.is(credit, isWords, `${path}.credit`, "who made the picture"),
      license: this.is(license, isLicense, `${path}.license`, `one of ${PICTURE_LICENSES.join(", ")}`),
      sourceUrl: this.is(sourceUrl, isHttps, `${path}.sourceUrl`, "an https address"),
    };
  }
  done<T>(value: T): ParseResult<T> {
    return this.errors.length ? { ok: false, errors: this.errors } : { ok: true, value };
  }
}

const MAX_SEARCH_WORD = 30;
const isSearchWord = (value: unknown): value is string => isWords(value) && value === value.trim() && value.length <= MAX_SEARCH_WORD;
const isColor = (value: unknown): value is WonderColor => (WONDER_COLORS as readonly unknown[]).includes(value);
const isLicense = (value: unknown): value is PictureLicense => (PICTURE_LICENSES as readonly unknown[]).includes(value);

export function parseDiscoveryCard(value: unknown, path = "card"): ParseResult<DiscoveryCard> {
  const read = new Reader();
  const fields = read.record(value, path);
  // Lists saved before there were covers do not say, and have none. Search words
  // that make no sense are left out: the card is still good without them.
  const words = new Reader();
  const search = words.searchWords(fields.search, `${path}.search`);
  return read.done({ ...read.face(fields, path), ...(words.errors.length ? {} : { search }), cover: fields.cover === true });
}

export function parseDiscovery(value: unknown, path = "discovery"): ParseResult<Discovery> {
  const read = new Reader();
  const fields = read.record(value, path);
  const levels = read.record(fields.body, `${path}.body`);
  const body = Object.fromEntries(
    LOCALES.map((locale) => {
      const texts = read.record(levels[locale], `${path}.body.${locale}`);
      return [locale, Object.fromEntries(DEPTH_LEVELS.map((level) => [level, read.is(texts[level], isWords, `${path}.body.${locale}.${level}`, "text")]))];
    }),
  ) as Discovery["body"];
  return read.done({
    ...read.face(fields, path),
    ...(fields.search === undefined ? {} : { search: read.searchWords(fields.search, `${path}.search`) }),
    picture: read.picture(fields.picture, `${path}.picture`),
    guess: read.question(fields.guess, `${path}.guess`),
    body,
    didYouKnow: read.text(fields.didYouKnow, `${path}.didYouKnow`),
    words: read.list(fields.words, `${path}.words`, 2, 4).map((word, i) => {
      const { term, meaning } = read.record(word, `${path}.words.${i}`);
      return { term: read.text(term, `${path}.words.${i}.term`), meaning: read.text(meaning, `${path}.words.${i}.meaning`) };
    }),
    quiz: read.list(fields.quiz, `${path}.quiz`, 2, 2).map((item, i) => read.question(item, `${path}.quiz.${i}`)) as unknown as Discovery["quiz"],
    related: read.list(fields.related, `${path}.related`, 2, 4).map((slug, i) => read.is(slug, isTopicSlug, `${path}.related.${i}`, "a kebab-case slug")),
    sources: read.list(fields.sources, `${path}.sources`, 3, 8).map((source, i) => {
      const { title, url } = read.record(source, `${path}.sources.${i}`);
      return { title: read.is(title, isWords, `${path}.sources.${i}.title`, "text"), url: read.is(url, isHttps, `${path}.sources.${i}.url`, "an https address") };
    }),
  });
}

export function discoveryCard({ slug, category, color, icon, title, hook, search, picture }: Discovery): DiscoveryCard {
  return { slug, category, color, icon, title, hook, ...(search ? { search } : {}), cover: picture.kind === "photo" };
}

// English words at each level, the same lengths as the articles.
const WORDS: Record<DepthLevel, readonly [number, number]> = { kids: [55, 95], explorer: [110, 165], adult: [170, 245], deep_dive: [250, 360] };
const LIMITS = { title: 40, hook: 90, choice: 80, why: 220, didYouKnow: 260 } as const;
export const countWords = (text: string): number => text.split(/\s+/).filter(Boolean).length;

// Search words that are in the right answer of the guess, and that a reader has
// not met yet in the title, the hook, the question or a wrong answer.
function giveaways({ title, hook, guess, search }: Discovery, locale: Locale): string[] {
  const padded = (text: string) => ` ${text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
  const right = padded(guess.choices[guess.correct][locale]);
  const known = [title, hook, guess.question, ...guess.choices.filter((_, i) => i !== guess.correct)].map((text) => padded(text[locale]));
  return (search?.[locale] ?? []).filter((word) => right.includes(padded(word)) && !known.some((text) => text.includes(padded(word))));
}

// Every text a reader sees in one language, with its place in the item. Search
// words are left out: there another spelling helps, because people type it.
function textsIn(locale: Locale, value: unknown, path = "", inside = false): [string, string][] {
  if (typeof value === "string") return inside ? [[path, value]] : [];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, part]) => (key === "search" ? [] : textsIn(locale, part, path ? `${path}.${key}` : key, inside || key === locale)));
}

// Writing rules a machine can check. The API does not enforce them.
export function discoveryIssues(item: Discovery): string[] {
  const issues: string[] = [];
  const long = (name: string, text: Text, limit: number) => {
    for (const locale of LOCALES) if (text[locale].length > limit) issues.push(`${name} ${locale} is ${text[locale].length} characters, limit ${limit}`);
  };
  long("title", item.title, LIMITS.title);
  long("hook", item.hook, LIMITS.hook);
  long("didYouKnow", item.didYouKnow, LIMITS.didYouKnow);
  for (const locale of LOCALES) for (const word of giveaways(item, locale)) issues.push(`search ${locale} "${word}" gives the guess away`);
  const questions = [item.guess, ...item.quiz];
  questions.forEach((question, i) => {
    const name = i === 0 ? "guess" : `quiz ${i}`;
    question.choices.forEach((choice) => long(`${name} choice`, choice, LIMITS.choice));
    long(`${name} why`, question.why, LIMITS.why);
    for (const locale of LOCALES) if (new Set(question.choices.map((choice) => choice[locale])).size < 3) issues.push(`${name} ${locale} choices repeat`);
    for (const locale of LOCALES)
      if (rightAnswerStandsOut(question.choices.map((choice) => choice[locale]), question.correct)) issues.push(`${name} ${locale} right answer is much longer than the others`);
  });
  if (new Set(questions.map((question) => question.correct)).size < 2) issues.push("the right answer is always in the same place");
  for (const locale of LOCALES) {
    const counts = DEPTH_LEVELS.map((level) => countWords(item.body[locale][level]));
    if (counts.some((count, i) => i > 0 && count <= (counts[i - 1] ?? 0))) issues.push(`${locale} bodies must grow with depth, got ${counts.join(", ")} words`);
  }
  for (const level of DEPTH_LEVELS) {
    const count = countWords(item.body.en[level]);
    const [min, max] = WORDS[level];
    if (count < min || count > max) issues.push(`en ${level} is ${count} words, expected ${min} to ${max}`);
  }
  const hosts = new Set(item.sources.map((source) => new URL(source.url).hostname.replace(/^www\./, "")));
  if (hosts.size < 2) issues.push("sources must come from at least two sites");
  if (![...hosts].some((host) => !host.endsWith("wikipedia.org"))) issues.push("at least one source must not be Wikipedia");
  if (new Set(item.sources.map((source) => source.url)).size < item.sources.length) issues.push("sources repeat");
  if (item.related.includes(item.slug) || new Set(item.related).size < item.related.length) issues.push("related repeats a slug or names itself");
  for (const [path, text] of textsIn("vi", item)) for (const issue of [...vietnameseIssues(text), ...typesetIssues(text)]) issues.push(`${path}: ${issue}`);
  for (const [path, text] of textsIn("en", item)) for (const issue of [...americanIssues(text), ...typesetIssues(text)]) issues.push(`${path}: ${issue}`);
  if (JSON.stringify(item).includes("—")) issues.push("no long dashes");
  return issues;
}
