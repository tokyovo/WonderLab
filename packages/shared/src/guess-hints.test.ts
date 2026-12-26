import { expect, it } from "vitest";
import type { Discovery } from "./discovery.ts";
import { guessHints } from "./guess-hints.ts";

const same = (text: string) => ({ en: text, vi: "" });
const guess = { question: same("What is in the hump?"), choices: [{ en: "A lump of fat", vi: "Một cục mỡ béo" }, { en: "Drops of water", vi: "Những giọt nước" }, { en: "Bones", vi: "Xương" }], correct: 0, why: same("") };
const hints = (change: object) => guessHints({ title: same("Camels"), hook: same(""), picture: { kind: "drawing", alt: same("") }, guess, ...change } as unknown as Discovery);

it("finds the right answer in the title, the hook and the text of a photo", () => {
  expect(hints({ title: same("The Fat Hump") })).toEqual([{ locale: "en", place: "title", words: ["fat"] }]);
  expect(hints({ hook: { en: "Two lumps on a back.", vi: "Trên lưng có cục mỡ." } })).toEqual([
    { locale: "en", place: "hook", words: ["lump"] },
    { locale: "vi", place: "hook", words: ["cục mỡ"] },
  ]);
  expect(hints({ picture: { kind: "photo", alt: same("Fat on a plate") } })).toEqual([{ locale: "en", place: "picture text", words: ["fat"] }]);
});

it.each([
  ["a drawing, which is covered before the guess", { picture: { kind: "drawing", alt: same("Fat in a hump") } }],
  ["a common word", { hook: same("A piece of a story") }],
  ["one Vietnamese syllable", { hook: { en: "", vi: "Lạc đà thích mỡ" } }],
  ["a word of a wrong answer", { hook: same("It carries no water") }],
  ["a word that the question says too", { hook: same("A fat hump"), guess: { ...guess, question: same("How fat is the hump?") } }],
])("says nothing about %s", (_, change) => {
  expect(hints(change)).toEqual([]);
});

it("knows a word in its other forms", () => {
  const spin = { ...guess, choices: [same("Spinning magnets"), same("A box"), same("A wheel")] };
  expect(hints({ guess: spin, title: same("How a Magnet Spins") })).toEqual([{ locale: "en", place: "title", words: ["spinning", "magnets"] }]);
});
