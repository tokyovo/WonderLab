import type { Discovery } from "./discovery.ts";
import { LOCALES, type Locale } from "./domain.ts";

// Words of the right answer that a reader has met before the guess: in the
// title, the hook or the text of a photo. A drawing is covered until then.
// Only a hint to look: the word may be harmless, and a hook can tell the answer
// in other words. Words that also stand in the question or in a wrong answer
// help nobody to choose, so they do not count.
export type GuessHint = { readonly locale: Locale; readonly place: "title" | "hook" | "picture text"; readonly words: readonly string[] };

const EN_COMMON = new Set(
  "a an the of in on at to for from with by and or but not no nor its it he she they his her their them you your we our is are was were be been do does did done has have had can could will would may might that this these those than then so as if what which who how why when where very too more most much many some any all only just about up down out into over under off away back there here one two both each every other another own through until while still like inside go goes".split(" "),
);
const VI_COMMON = new Set(
  "và của là có một những các cho được bị ở trong trên dưới với từ để khi thì mà nó ông bà chúng họ bạn ta người không chẳng vẫn cũng rất thật như này ấy đó kia ra vào lên xuống lại đi đến về theo bằng vì nên hay hoặc còn đã đang sẽ rồi mỗi nào gì sao thế nhiều ít hơn nhất cả mọi chỉ hai ba khoảng chừng".split(" "),
);

const split = (text: string): string[] => text.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+(?:[.,]\p{N}+)*/gu) ?? [];

// "drops" and "drop", "spinning" and "spin", "make" and "making" are one word.
function stem(word: string): string {
  const ending = word.endsWith("ss") ? undefined : ["ing", "ed", "es", "s"].find((end) => word.endsWith(end) && word.length - end.length >= 3);
  const short = ending ? word.slice(0, -ending.length) : word;
  if (short.length <= 3) return short;
  return short.at(-1) === short.at(-2) ? short.slice(0, -1) : short.replace(/e$/, "");
}

// From what is compared to what is shown. One Vietnamese syllable says too
// little ("con", "nước"), so there it takes two in a row.
function keys(text: string, locale: Locale): Map<string, string> {
  const words = split(text);
  if (locale === "en") return new Map(words.filter((word) => !EN_COMMON.has(word)).map((word) => [stem(word), word]));
  const pairs = words.slice(1).map((word, i) => [words[i] ?? "", word] as const);
  return new Map(pairs.filter((pair) => !pair.some((word) => VI_COMMON.has(word))).map((pair) => [pair.join(" "), pair.join(" ")]));
}

export function guessHints({ title, hook, picture, guess }: Discovery): GuessHint[] {
  return LOCALES.flatMap((locale) => {
    const right = keys(guess.choices[guess.correct][locale], locale);
    for (const text of [guess.question, ...guess.choices.filter((_, i) => i !== guess.correct)]) for (const key of keys(text[locale], locale).keys()) right.delete(key);
    const places = [["title", title], ["hook", hook], ...(picture.kind === "photo" ? [["picture text", picture.alt] as const] : [])] as const;
    return places.flatMap(([place, text]) => {
      const seen = keys(text[locale], locale);
      const words = [...right].filter(([key]) => seen.has(key)).map(([, word]) => word);
      return words.length ? [{ locale, place, words }] : [];
    });
  });
}
