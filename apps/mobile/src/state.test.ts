import { TOPICS, categoryStamps, parseTopicSlug, type SavedWord } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { DEFAULT_API_BASE_URL, resolveApiBaseUrl, topicDeepLink } from "./config.ts";
import {
  DEFAULT_STATE,
  STATE_KEY,
  parseState,
  reducer,
  serializeState,
  uiLocale,
  type Action,
  type AppState,
} from "./state.ts";
import { createMemoryStore } from "./storage.ts";

const cats = parseTopicSlug("why-do-cats-purr");
const sky = parseTopicSlug("why-the-sky-is-blue");
const purr: SavedWord = { id: "purr", slug: cats, termEn: "purr", termVi: "gừ gừ" };

function run(...actions: Action[]): AppState {
  return actions.reduce(reducer, DEFAULT_STATE);
}

describe("reducer", () => {
  it("keeps the last single language as the UI locale in EN + VI mode", () => {
    const state = run({ type: "setReadingMode", mode: "vi" }, { type: "setReadingMode", mode: "parallel" });
    expect(state.prefs.readingMode).toBe("parallel");
    expect(uiLocale(state.prefs)).toBe("vi");
  });

  it("toggles bookmarks", () => {
    const saved = run({ type: "toggleSaved", slug: cats });
    expect(saved.savedSlugs).toEqual([cats]);
    expect(reducer(saved, { type: "toggleSaved", slug: cats }).savedSlugs).toEqual([]);
  });

  it("saves a word once and removes it", () => {
    const state = run({ type: "saveWord", word: purr }, { type: "saveWord", word: purr });
    expect(state.savedWords).toEqual([purr]);
    expect(reducer(state, { type: "removeWord", word: purr }).savedWords).toEqual([]);
  });

  it("records passport visits idempotently and earns category stamps", () => {
    const once = run({ type: "recordVisit", slug: cats, level: "kids" });
    const again = reducer(once, { type: "recordVisit", slug: cats, level: "kids" });
    expect(again).toBe(once);

    const state = reducer(again, { type: "recordVisit", slug: cats, level: "deep_dive" });
    expect(state.passport.explored).toEqual([cats]);
    expect(state.passport.climbed).toHaveLength(2);

    const nature = categoryStamps(state.passport, TOPICS).find((stamp) => stamp.category === "nature");
    expect(nature).toMatchObject({ earned: true, explored: 1 });
    const space = categoryStamps(state.passport, TOPICS).find((stamp) => stamp.category === "space");
    expect(space).toMatchObject({ earned: false, explored: 0 });
  });

  it("updates comfort prefs", () => {
    const state = run(
      { type: "setFontScale", fontScale: "aplusplus" },
      { type: "setHighContrast", on: true },
      { type: "setLevel", level: "explorer" },
      { type: "setNarrationRate", rate: 1.25 },
    );
    expect(state.prefs).toMatchObject({
      fontScale: "aplusplus",
      highContrast: true,
      level: "explorer",
      narrationRate: 1.25,
    });
  });
});

describe("persistence", () => {
  it("round-trips through a key-value store", async () => {
    const store = createMemoryStore();
    const state = run(
      { type: "setReadingMode", mode: "vi" },
      { type: "toggleSaved", slug: sky },
      { type: "saveWord", word: purr },
      { type: "recordVisit", slug: cats, level: "adult" },
    );
    await store.setItem(STATE_KEY, serializeState(state));
    expect(parseState(await store.getItem(STATE_KEY))).toEqual(state);
  });

  it("returns defaults for missing or corrupt JSON", () => {
    expect(parseState(null)).toEqual(DEFAULT_STATE);
    expect(parseState("{oops")).toEqual(DEFAULT_STATE);
    expect(parseState("[]")).toEqual(DEFAULT_STATE);
  });

  it("drops invalid fields one at a time", () => {
    const parsed = parseState(
      JSON.stringify({
        prefs: { readingMode: "fr", level: "phd", fontScale: "aplus", highContrast: "yes", narrationRate: 3 },
        savedSlugs: [cats, cats, "Not A Slug", 7],
        savedWords: [purr, purr, { id: 1 }],
        passport: { explored: [cats, 3], climbed: [`${cats}:kids`, `${cats}:phd`] },
      }),
    );
    expect(parsed.prefs).toEqual({ ...DEFAULT_STATE.prefs, fontScale: "aplus" });
    expect(parsed.savedSlugs).toEqual([cats]);
    expect(parsed.savedWords).toEqual([purr]);
    expect(parsed.passport.explored).toEqual([cats]);
    expect(parsed.passport.climbed).toEqual([`${cats}:kids`]);
  });
});

describe("co-read prefs", () => {
  it("defaults to off with both languages unpicked", () => {
    expect(DEFAULT_STATE.prefs.coRead).toBe(false);
    expect(DEFAULT_STATE.prefs.coReadChildLocale).toBeNull();
    expect(DEFAULT_STATE.prefs.coReadAdultLocale).toBeNull();
  });

  it("toggles co-read and stores each side's language", () => {
    const state = run(
      { type: "setCoRead", on: true },
      { type: "setCoReadChildLocale", locale: "vi" },
      { type: "setCoReadAdultLocale", locale: "vi" },
    );
    expect(state.prefs).toMatchObject({ coRead: true, coReadChildLocale: "vi", coReadAdultLocale: "vi" });
    expect(reducer(state, { type: "setCoRead", on: false }).prefs.coRead).toBe(false);
  });

  it("keeps picked co-read languages when the global language changes", () => {
    const state = run({ type: "setCoReadChildLocale", locale: "en" }, { type: "setReadingMode", mode: "vi" });
    expect(state.prefs.coReadChildLocale).toBe("en");
    expect(state.prefs.coReadAdultLocale).toBeNull();
  });

  it("round-trips co-read prefs through storage", () => {
    const state = run(
      { type: "setCoRead", on: true },
      { type: "setCoReadChildLocale", locale: "vi" },
      { type: "setCoReadAdultLocale", locale: "en" },
    );
    expect(parseState(serializeState(state))).toEqual(state);
  });

  it("loads state saved before co-read existed with co-read off", () => {
    const legacy = JSON.stringify({
      prefs: { readingMode: "vi", locale: "vi", level: "kids", fontScale: "aplus", highContrast: true, narrationRate: 1 },
      savedSlugs: [cats],
    });
    const parsed = parseState(legacy);
    expect(parsed.prefs).toEqual({
      readingMode: "vi",
      locale: "vi",
      level: "kids",
      fontScale: "aplus",
      highContrast: true,
      narrationRate: 1,
      coRead: false,
      coReadChildLocale: null,
      coReadAdultLocale: null,
    });
    expect(parsed.savedSlugs).toEqual([cats]);
  });

  it("drops invalid co-read values", () => {
    const parsed = parseState(
      JSON.stringify({ prefs: { coRead: "yes", coReadChildLocale: "fr", coReadAdultLocale: 3 } }),
    );
    expect(parsed.prefs).toEqual(DEFAULT_STATE.prefs);
  });
});

describe("config", () => {
  it("defaults to the live API and normalizes overrides", () => {
    expect(resolveApiBaseUrl(undefined)).toBe(DEFAULT_API_BASE_URL);
    expect(resolveApiBaseUrl("  ")).toBe(DEFAULT_API_BASE_URL);
    expect(resolveApiBaseUrl("not a url")).toBe(DEFAULT_API_BASE_URL);
    expect(resolveApiBaseUrl("http://10.0.2.2:8787/api//")).toBe("http://10.0.2.2:8787/api");
    expect(DEFAULT_API_BASE_URL).toBe("https://wonderlab.mr-nhatvo.workers.dev/api");
  });

  it("builds app-scheme deep links", () => {
    expect(topicDeepLink(cats)).toBe("wonderlab://topic/why-do-cats-purr");
  });
});

describe("memory store", () => {
  it("gets, sets, and removes", async () => {
    const store = createMemoryStore({ a: "1" });
    expect(await store.getItem("a")).toBe("1");
    await store.setItem("b", "2");
    await store.removeItem("a");
    expect(await store.getItem("a")).toBeNull();
    expect(await store.getItem("b")).toBe("2");
  });
});
