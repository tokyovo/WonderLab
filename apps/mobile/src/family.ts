// Everyone who plays on this device. Profiles never leave it: there are no
// accounts, and nothing here is sent anywhere.
import type { DepthLevel, Locale } from "@wonderlab/shared";
import { asRecord, parseJson } from "./json.ts";
import { isNewsId, newestNews } from "./news.ts";
import { DEFAULT_PREFS, DEFAULT_STATE, parseAppState, parseState, reducer, type Action, type AppState } from "./state.ts";

export const FAMILY_KEY = "wonderlab.family.v1";
export const PROFILE_IDS = ["p1", "p2", "p3", "p4"] as const;
export type ProfileId = (typeof PROFILE_IDS)[number];

export const ANIMALS = ["fox", "panda", "frog", "cat", "lion", "owl", "octopus", "buffalo"] as const;
export type Animal = (typeof ANIMALS)[number];

export const NAME_LIMIT = 16;

export type Profile = {
  readonly id: ProfileId;
  readonly animal: Animal;
  // Empty means the player goes by their animal.
  readonly name: string;
  readonly state: AppState;
};

export type Family = {
  readonly profiles: readonly [Profile, ...Profile[]];
  readonly activeId: ProfileId;
  // False until the first run has asked who is playing.
  readonly welcomed: boolean;
  readonly sound: boolean;
  // A grown-up asked for a reminder when a review is due. The phone still has
  // to allow it: see reminderStatus().
  readonly reminder: boolean;
  // Null until a grown-up has touched the switch: see crashReportsOn().
  readonly crashReports: boolean | null;
  // The newest entry of NEWS that was closed on this phone. Null for a family
  // from before there was news.
  readonly newsSeen: string | null;
};

export type NewPlayer = {
  readonly animal: Animal;
  readonly name: string;
  readonly locale: Locale;
  readonly level: DepthLevel;
};

export type FamilyAction =
  | Action
  | { readonly type: "welcome"; readonly player: NewPlayer }
  | { readonly type: "addProfile"; readonly player: NewPlayer }
  | { readonly type: "switchProfile"; readonly id: ProfileId }
  | { readonly type: "editProfile"; readonly id: ProfileId; readonly animal: Animal; readonly name: string }
  | { readonly type: "removeProfile"; readonly id: ProfileId }
  | { readonly type: "setSound"; readonly on: boolean }
  | { readonly type: "setReminder"; readonly on: boolean }
  | { readonly type: "setCrashReports"; readonly on: boolean }
  | { readonly type: "closeNews" }
  | { readonly type: "hydrate"; readonly family: Family };

const cleanName = (name: string) => name.trim().slice(0, NAME_LIMIT);

function createProfile(id: ProfileId, player: NewPlayer): Profile {
  return {
    id,
    animal: player.animal,
    name: cleanName(player.name),
    state: {
      ...DEFAULT_STATE,
      prefs: { ...DEFAULT_PREFS, readingMode: player.locale, locale: player.locale, level: player.level },
    },
  };
}

export function newFamily(locale: Locale): Family {
  return {
    profiles: [createProfile("p1", { animal: "fox", name: "", locale, level: "kids" })],
    activeId: "p1",
    welcomed: false,
    sound: true,
    reminder: false,
    crashReports: null,
    newsSeen: null,
  };
}

export function activeProfile(family: Family): Profile {
  return family.profiles.find((profile) => profile.id === family.activeId) ?? family.profiles[0];
}

export function freeProfileId(family: Family): ProfileId | null {
  return PROFILE_IDS.find((id) => !family.profiles.some((profile) => profile.id === id)) ?? null;
}

const nonEmpty = (profiles: readonly Profile[]): readonly [Profile, ...Profile[]] | null => {
  const [first, ...rest] = profiles;
  return first ? [first, ...rest] : null;
};

function mapProfiles(family: Family, change: (profile: Profile) => Profile): Family {
  const [first, ...rest] = family.profiles;
  return { ...family, profiles: [change(first), ...rest.map(change)] };
}

export function familyReducer(family: Family, action: FamilyAction): Family {
  switch (action.type) {
    case "hydrate":
      return action.family;
    case "welcome":
      // To somebody who starts today everything is new, so nothing is news.
      return { ...family, profiles: [createProfile("p1", action.player)], activeId: "p1", welcomed: true, newsSeen: newestNews() };
    case "addProfile": {
      const id = freeProfileId(family);
      if (id === null) return family;
      return { ...family, profiles: [...family.profiles, createProfile(id, action.player)], activeId: id };
    }
    case "switchProfile":
      return family.profiles.some((profile) => profile.id === action.id) ? { ...family, activeId: action.id } : family;
    case "editProfile":
      return mapProfiles(family, (profile) =>
        profile.id === action.id ? { ...profile, animal: action.animal, name: cleanName(action.name) } : profile,
      );
    case "removeProfile": {
      const profiles = nonEmpty(family.profiles.filter((profile) => profile.id !== action.id));
      if (!profiles) return family;
      return { ...family, profiles, activeId: action.id === family.activeId ? profiles[0].id : family.activeId };
    }
    case "setSound":
      return { ...family, sound: action.on };
    case "setReminder":
      return { ...family, reminder: action.on };
    case "setCrashReports":
      return { ...family, crashReports: action.on };
    case "closeNews":
      return { ...family, newsSeen: newestNews() };
    default: {
      const active = activeProfile(family);
      const state = reducer(active.state, action);
      return state === active.state
        ? family
        : mapProfiles(family, (profile) => (profile.id === active.id ? { ...profile, state } : profile));
    }
  }
}

export function serializeFamily(family: Family): string {
  return JSON.stringify(family);
}

// legacyRaw is the single state that versions up to 0.4.0 saved. Its reader
// becomes the first player and skips the welcome. A phone that has neither is
// new, and starts in the language the phone uses.
export function parseFamily(raw: string | null, legacyRaw: string | null, deviceLocale: Locale): Family {
  const record = asRecord(parseJson(raw));
  const seen = new Set<string>();
  const profiles = nonEmpty(
    (Array.isArray(record.profiles) ? record.profiles : []).flatMap((item: unknown): Profile[] => {
      const { id, animal, name, state } = asRecord(item);
      if (!isProfileId(id) || seen.has(id)) return [];
      seen.add(id);
      return [
        {
          id,
          animal: isAnimal(animal) ? animal : "fox",
          name: typeof name === "string" ? cleanName(name) : "",
          state: parseAppState(state),
        },
      ];
    }),
  );
  if (profiles) {
    const active = profiles.find((profile) => profile.id === record.activeId) ?? profiles[0];
    return {
      profiles,
      activeId: active.id,
      welcomed: record.welcomed !== false,
      sound: record.sound !== false,
      reminder: record.reminder === true,
      crashReports: typeof record.crashReports === "boolean" ? record.crashReports : null,
      newsSeen: isNewsId(record.newsSeen) ? record.newsSeen : null,
    };
  }
  const fresh = newFamily(deviceLocale);
  if (legacyRaw === null) return fresh;
  return { ...fresh, welcomed: true, profiles: [{ ...fresh.profiles[0], state: parseState(legacyRaw) }] };
}

function isProfileId(value: unknown): value is ProfileId {
  return (PROFILE_IDS as readonly unknown[]).includes(value);
}

function isAnimal(value: unknown): value is Animal {
  return (ANIMALS as readonly unknown[]).includes(value);
}
