import { parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import {
  PROFILE_IDS,
  activeProfile,
  familyReducer,
  newFamily,
  parseFamily,
  serializeFamily,
  type Family,
  type FamilyAction,
  type NewPlayer,
} from "./family.ts";
import { DEFAULT_PREFS } from "./state.ts";

const an: NewPlayer = { animal: "buffalo", name: "  An  ", locale: "vi", level: "kids" };
const dad: NewPlayer = { animal: "owl", name: "Dad", locale: "en", level: "adult" };
const ice = parseTopicSlug("why-ice-floats");
const run = (family: Family, ...actions: FamilyAction[]) => actions.reduce(familyReducer, family);

// Written by the 0.4.0 app: every key it saved, and none it did not.
const V040 = JSON.stringify({
  prefs: { readingMode: "parallel", locale: "vi", level: "explorer", fontScale: "aplus", highContrast: true, narrationRate: 1.25 },
  savedSlugs: ["why-do-cats-purr", "great-pyramid"],
  savedWords: [{ id: "purr", slug: "why-do-cats-purr", termEn: "purr", termVi: "gừ gừ" }],
  passport: { explored: ["why-do-cats-purr"], climbed: ["why-do-cats-purr:kids", "why-do-cats-purr:explorer"] },
});

describe("family", () => {
  it("turns a 0.4.0 state into the first player and loses nothing", () => {
    const family = parseFamily(null, V040, "en");
    expect(family.welcomed).toBe(true);
    expect(family.profiles).toHaveLength(1);
    const { state } = activeProfile(family);
    expect(JSON.parse(JSON.stringify(state))).toMatchObject(JSON.parse(V040));
    expect(state.progress.finished).toEqual([]);
  });

  it("prefers the family state once there is one", () => {
    const family = run(newFamily("en"), { type: "welcome", player: an });
    expect(parseFamily(serializeFamily(family), V040, "en")).toEqual(family);
  });

  it("knows a choice about crash reports from none, also after an update of the app", () => {
    const before = { ...newFamily("vi"), crashReports: undefined };
    const load = (family: object) => parseFamily(JSON.stringify(family), null, "en");
    expect(load(before).crashReports).toBeNull();
    expect(load({ ...before, crashReports: "yes" }).crashReports).toBeNull();
    for (const on of [true, false]) {
      const chosen = familyReducer(load(before), { type: "setCrashReports", on });
      expect(load(chosen).crashReports).toBe(on);
    }
  });

  it("loads a 1.0 family with the reminder off, and keeps it on once asked for", () => {
    const family = run(newFamily("en"), { type: "welcome", player: an }, { type: "setSound", on: false });
    const { profiles, activeId, welcomed, sound } = family;
    const saved10 = { profiles, activeId, welcomed, sound };
    const loaded = parseFamily(JSON.stringify(saved10), null, "en");
    expect(loaded).toEqual({ ...family, newsSeen: null });
    expect(loaded.reminder).toBe(false);
    const on = run(loaded, { type: "setReminder", on: true });
    expect(parseFamily(serializeFamily(on), null, "en")).toEqual(on);
    expect(parseFamily(JSON.stringify({ ...saved10, reminder: "yes" }), null, "en").reminder).toBe(false);
  });

  it("welcomes a new phone in its own language", () => {
    const family = parseFamily(null, null, "vi");
    expect(family.welcomed).toBe(false);
    expect(activeProfile(family).state.prefs).toEqual({ ...DEFAULT_PREFS, readingMode: "vi", locale: "vi", level: "kids" });
    const welcomed = run(family, { type: "welcome", player: an });
    expect(activeProfile(welcomed)).toMatchObject({ name: "An", animal: "buffalo" });
  });

  it("keeps each player's progress apart", () => {
    let family = run(
      newFamily("en"),
      { type: "welcome", player: an },
      { type: "saveAttempt", slug: ice, attempt: { step: "reward", guess: 0, missions: [true, true, true] }, day: 10 },
      { type: "addProfile", player: dad },
    );
    expect(activeProfile(family)).toMatchObject({ id: "p2", name: "Dad" });
    expect(activeProfile(family).state.progress.finished).toEqual([]);
    family = run(family, { type: "setLevel", level: "deep_dive" }, { type: "switchProfile", id: "p1" });
    expect(activeProfile(family).state.progress.finished).toHaveLength(1);
    expect(activeProfile(family).state.prefs.level).toBe("kids");
  });

  it("stops at four players, and always keeps one", () => {
    const add: FamilyAction = { type: "addProfile", player: dad };
    let family = run(newFamily("en"), add, add, add, add, add);
    expect(family.profiles.map((profile) => profile.id)).toEqual(PROFILE_IDS);
    family = run(family, { type: "removeProfile", id: "p4" });
    expect(family.activeId).toBe("p1");
    family = run(family, ...PROFILE_IDS.map((id): FamilyAction => ({ type: "removeProfile", id })));
    expect(family.profiles).toHaveLength(1);
    expect(activeProfile(family).id).toBe("p3");
  });

  it("recovers from damaged storage", () => {
    expect(parseFamily("{oops", null, "en")).toEqual(newFamily("en"));
    expect(parseFamily('{"profiles":[]}', V040, "en").welcomed).toBe(true);
    const family = parseFamily(
      JSON.stringify({ profiles: [{ id: "p9" }, { id: "p2", animal: "dragon", name: 5, state: null }, { id: "p2" }], activeId: "p1" }),
      null,
      "en",
    );
    expect(family.profiles).toHaveLength(1);
    expect(activeProfile(family)).toMatchObject({ id: "p2", animal: "fox", name: "" });
  });
});
