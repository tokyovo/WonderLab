import { isDepthLevel, isLocale, type DepthLevel, type Locale } from "@wonderlab/shared";

const LOCALE_KEY = "wonderlab.locale";
const LEVEL_KEY = "wonderlab.level";
const SAVED_KEY = "wonderlab.saved";

export function readLocale(): Locale {
  const value = localStorage.getItem(LOCALE_KEY);
  return isLocale(value) ? value : "en";
}

export function writeLocale(locale: Locale): void {
  localStorage.setItem(LOCALE_KEY, locale);
}

export function readLevel(): DepthLevel {
  const value = localStorage.getItem(LEVEL_KEY);
  return isDepthLevel(value) ? value : "adult";
}

export function writeLevel(level: DepthLevel): void {
  localStorage.setItem(LEVEL_KEY, level);
}

export function readSaved(): string[] {
  const raw = localStorage.getItem(SAVED_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function writeSaved(slugs: readonly string[]): void {
  localStorage.setItem(SAVED_KEY, JSON.stringify(slugs));
}
