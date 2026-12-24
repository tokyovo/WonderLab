import {
  EMPTY_PASSPORT,
  isDepthLevel,
  isFontScale,
  isLocale,
  isNarrationRate,
  isReadingMode,
  isSavedWord,
  isTopicSlug,
  localeFromReadingMode,
  parsePassportValue,
  recordVisit,
  type DepthLevel,
  type FontScale,
  type Locale,
  type NarrationRate,
  type Passport,
  type ReadingMode,
  type SavedWord,
  type TopicSlug,
} from "@wonderlab/shared";

export type Prefs = {
  readonly readingMode: ReadingMode;
  // The single language last picked. Interface copy uses it while the reader
  // shows EN + VI side by side; read it through uiLocale().
  readonly locale: Locale;
  readonly level: DepthLevel;
  readonly fontScale: FontScale;
  readonly highContrast: boolean;
  readonly narrationRate: NarrationRate;
  // Co-read mode (child + grown-up side by side). Off by default. A null
  // language means "not picked yet": it follows the interface language, see
  // resolveCoReadLocales in co-read.ts.
  readonly coRead: boolean;
  readonly coReadChildLocale: Locale | null;
  readonly coReadAdultLocale: Locale | null;
};

export type AppState = {
  readonly prefs: Prefs;
  readonly savedSlugs: readonly TopicSlug[];
  readonly savedWords: readonly SavedWord[];
  readonly passport: Passport;
};

export type Action =
  | { readonly type: "setReadingMode"; readonly mode: ReadingMode }
  | { readonly type: "setLevel"; readonly level: DepthLevel }
  | { readonly type: "setFontScale"; readonly fontScale: FontScale }
  | { readonly type: "setHighContrast"; readonly on: boolean }
  | { readonly type: "setNarrationRate"; readonly rate: NarrationRate }
  | { readonly type: "setCoRead"; readonly on: boolean }
  | { readonly type: "setCoReadChildLocale"; readonly locale: Locale }
  | { readonly type: "setCoReadAdultLocale"; readonly locale: Locale }
  | { readonly type: "toggleSaved"; readonly slug: TopicSlug }
  | { readonly type: "saveWord"; readonly word: SavedWord }
  | { readonly type: "removeWord"; readonly word: SavedWord }
  | { readonly type: "recordVisit"; readonly slug: TopicSlug; readonly level: DepthLevel }
  | { readonly type: "hydrate"; readonly state: AppState };

export const STATE_KEY = "wonderlab.state.v1";

export const DEFAULT_PREFS: Prefs = {
  readingMode: "en",
  locale: "en",
  level: "adult",
  fontScale: "a",
  highContrast: false,
  narrationRate: 1,
  coRead: false,
  coReadChildLocale: null,
  coReadAdultLocale: null,
};

export const DEFAULT_STATE: AppState = {
  prefs: DEFAULT_PREFS,
  savedSlugs: [],
  savedWords: [],
  passport: EMPTY_PASSPORT,
};

export function uiLocale(prefs: Prefs): Locale {
  return localeFromReadingMode(prefs.readingMode, prefs.locale);
}

export function isWordSaved(words: readonly SavedWord[], word: Pick<SavedWord, "id" | "slug">): boolean {
  return words.some((item) => sameWord(item, word));
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "setReadingMode":
      return withPrefs(state, {
        readingMode: action.mode,
        locale: action.mode === "parallel" ? state.prefs.locale : action.mode,
      });
    case "setLevel":
      return withPrefs(state, { level: action.level });
    case "setFontScale":
      return withPrefs(state, { fontScale: action.fontScale });
    case "setHighContrast":
      return withPrefs(state, { highContrast: action.on });
    case "setNarrationRate":
      return withPrefs(state, { narrationRate: action.rate });
    case "setCoRead":
      return withPrefs(state, { coRead: action.on });
    case "setCoReadChildLocale":
      return withPrefs(state, { coReadChildLocale: action.locale });
    case "setCoReadAdultLocale":
      return withPrefs(state, { coReadAdultLocale: action.locale });
    case "toggleSaved":
      return {
        ...state,
        savedSlugs: state.savedSlugs.includes(action.slug)
          ? state.savedSlugs.filter((slug) => slug !== action.slug)
          : [...state.savedSlugs, action.slug],
      };
    case "saveWord":
      return isWordSaved(state.savedWords, action.word)
        ? state
        : { ...state, savedWords: [...state.savedWords, action.word] };
    case "removeWord":
      return {
        ...state,
        savedWords: state.savedWords.filter((word) => !sameWord(word, action.word)),
      };
    case "recordVisit": {
      const passport = recordVisit(state.passport, action.slug, action.level);
      return passport === state.passport ? state : { ...state, passport };
    }
    case "hydrate":
      return action.state;
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}

export function serializeState(state: AppState): string {
  return JSON.stringify(state);
}

// Stored state is external data. Each field parses on its own, so one corrupt
// or retired value falls back to its default without wiping the rest.
export function parseState(raw: string | null): AppState {
  let value: unknown;
  try {
    value = raw === null ? null : JSON.parse(raw);
  } catch {
    return DEFAULT_STATE;
  }
  const record = asRecord(value);
  const prefs = asRecord(record.prefs);
  const readingMode = isReadingMode(prefs.readingMode) ? prefs.readingMode : DEFAULT_PREFS.readingMode;
  return {
    prefs: {
      readingMode,
      locale: isLocale(prefs.locale) ? prefs.locale : localeFromReadingMode(readingMode, DEFAULT_PREFS.locale),
      level: isDepthLevel(prefs.level) ? prefs.level : DEFAULT_PREFS.level,
      fontScale: isFontScale(prefs.fontScale) ? prefs.fontScale : DEFAULT_PREFS.fontScale,
      highContrast:
        typeof prefs.highContrast === "boolean" ? prefs.highContrast : DEFAULT_PREFS.highContrast,
      narrationRate: isNarrationRate(prefs.narrationRate)
        ? prefs.narrationRate
        : DEFAULT_PREFS.narrationRate,
      // State saved before co-read existed has none of these keys, so it
      // loads with co-read off and both languages following the UI.
      coRead: typeof prefs.coRead === "boolean" ? prefs.coRead : DEFAULT_PREFS.coRead,
      coReadChildLocale: isLocale(prefs.coReadChildLocale) ? prefs.coReadChildLocale : null,
      coReadAdultLocale: isLocale(prefs.coReadAdultLocale) ? prefs.coReadAdultLocale : null,
    },
    savedSlugs: Array.isArray(record.savedSlugs)
      ? [...new Set(record.savedSlugs.filter(isTopicSlug))]
      : [],
    savedWords: Array.isArray(record.savedWords)
      ? record.savedWords
          .filter(isSavedWord)
          .filter((word, index, all) => all.findIndex((item) => sameWord(item, word)) === index)
      : [],
    passport: parsePassportValue(record.passport),
  };
}

function withPrefs(state: AppState, patch: Partial<Prefs>): AppState {
  return { ...state, prefs: { ...state.prefs, ...patch } };
}

function sameWord(a: Pick<SavedWord, "id" | "slug">, b: Pick<SavedWord, "id" | "slug">): boolean {
  return a.id === b.id && a.slug === b.slug;
}

function asRecord(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}
