import {
  isDepthLevel,
  isFontScale,
  isLocale,
  isReadingMode,
  type DepthLevel,
  type FontScale,
  type Locale,
  type ReadingMode,
} from "@wonderlab/shared";
import { isNarrationRate, type NarrationRate } from "./narration.ts";

const LOCALE_KEY = "wonderlab.locale";
const LEVEL_KEY = "wonderlab.level";
const SAVED_KEY = "wonderlab.saved";
const WORDS_KEY = "wonderlab.words";
const MODE_KEY = "wonderlab.readingMode";
const FONT_KEY = "wonderlab.fontScale";
const CONTRAST_KEY = "wonderlab.highContrast";
const OFFLINE_KEY = "wonderlab.offline";
const NARRATION_RATE_KEY = "wonderlab.narrationRate";

export type SavedWord = {
  readonly id: string;
  readonly slug: string;
  readonly termEn: string;
  readonly termVi: string;
};

export function readLocale(): Locale {
  const value = localStorage.getItem(LOCALE_KEY);
  return isLocale(value) ? value : "en";
}

export function writeLocale(locale: Locale): void {
  localStorage.setItem(LOCALE_KEY, locale);
}

export function readReadingMode(): ReadingMode {
  const value = localStorage.getItem(MODE_KEY);
  if (isReadingMode(value)) return value;
  return readLocale();
}

export function writeReadingMode(mode: ReadingMode): void {
  localStorage.setItem(MODE_KEY, mode);
}

export function readLevel(): DepthLevel {
  const value = localStorage.getItem(LEVEL_KEY);
  return isDepthLevel(value) ? value : "adult";
}

export function writeLevel(level: DepthLevel): void {
  localStorage.setItem(LEVEL_KEY, level);
}

export function readFontScale(): FontScale {
  const value = localStorage.getItem(FONT_KEY);
  return isFontScale(value) ? value : "a";
}

export function writeFontScale(scale: FontScale): void {
  localStorage.setItem(FONT_KEY, scale);
}

export function readHighContrast(): boolean {
  return localStorage.getItem(CONTRAST_KEY) === "1";
}

export function writeHighContrast(on: boolean): void {
  localStorage.setItem(CONTRAST_KEY, on ? "1" : "0");
}

export function readSaved(): string[] {
  return readStringList(SAVED_KEY);
}

export function writeSaved(slugs: readonly string[]): void {
  localStorage.setItem(SAVED_KEY, JSON.stringify(slugs));
}

export function readSavedWords(): SavedWord[] {
  const raw = localStorage.getItem(WORDS_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSavedWord);
  } catch {
    return [];
  }
}

export function writeSavedWords(words: readonly SavedWord[]): void {
  localStorage.setItem(WORDS_KEY, JSON.stringify(words));
}

export function readOfflineSlugs(): string[] {
  return readStringList(OFFLINE_KEY);
}

export function writeOfflineSlugs(slugs: readonly string[]): void {
  localStorage.setItem(OFFLINE_KEY, JSON.stringify(slugs));
}

export function readNarrationRate(): NarrationRate {
  const value = Number(localStorage.getItem(NARRATION_RATE_KEY));
  return isNarrationRate(value) ? value : 1;
}

export function writeNarrationRate(rate: NarrationRate): void {
  localStorage.setItem(NARRATION_RATE_KEY, String(rate));
}

function readStringList(key: string): string[] {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function isSavedWord(value: unknown): value is SavedWord {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.slug === "string" &&
    typeof record.termEn === "string" &&
    typeof record.termVi === "string"
  );
}
