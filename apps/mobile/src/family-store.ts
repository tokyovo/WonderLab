// Where the family is kept between starts. Phone storage can fail for a moment,
// and a failed read looks nothing like an empty one here: load() gives null, and
// save() does nothing until a load has worked. So a blank family can never
// replace the badges that are really on the phone.
import type { Locale } from "@wonderlab/shared";
import { FAMILY_KEY, parseFamily, serializeFamily, type Family } from "./family.ts";
import { STATE_KEY } from "./state.ts";
import type { KeyValueStore } from "./storage.ts";

const RETRY_MS = [200, 600, 1500] as const;

export type FamilyStore = {
  load(): Promise<Family | null>;
  save(family: Family): Promise<void>;
};

export function createFamilyStore(
  store: KeyValueStore,
  deviceLocale: Locale,
  wait: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
): FamilyStore {
  let loaded = false;

  async function read(): Promise<Family> {
    const raw = await store.getItem(FAMILY_KEY);
    return parseFamily(raw, raw === null ? await store.getItem(STATE_KEY) : null, deviceLocale);
  }

  return {
    async load() {
      for (const ms of [...RETRY_MS, null]) {
        try {
          const family = await read();
          loaded = true;
          return family;
        } catch {
          if (ms !== null) await wait(ms);
        }
      }
      return null;
    },
    async save(family) {
      if (loaded) await store.setItem(FAMILY_KEY, serializeFamily(family));
    },
  };
}
