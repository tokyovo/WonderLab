import { describe, expect, it } from "vitest";
import { createFamilyStore } from "./family-store.ts";
import { FAMILY_KEY, familyReducer, newFamily, serializeFamily } from "./family.ts";
import { STATE_KEY } from "./state.ts";
import { createMemoryStore } from "./storage.ts";

const real = familyReducer(newFamily("vi"), {
  type: "welcome",
  player: { animal: "buffalo", name: "An", locale: "vi", level: "kids" },
});

// Storage that holds a real family and fails its first reads.
function flaky(failures: number, items: Record<string, string> = { [FAMILY_KEY]: serializeFamily(real) }) {
  const store = createMemoryStore(items);
  let left = failures;
  const waits: number[] = [];
  const families = createFamilyStore(
    { ...store, getItem: (key) => (left-- > 0 ? Promise.reject(new Error("disk is busy")) : store.getItem(key)) },
    "en",
    async (ms) => void waits.push(ms),
  );
  return { store, families, waits };
}

describe("family store", () => {
  it("never writes over a family it could not read", async () => {
    const { store, families } = flaky(Infinity);
    expect(await families.load()).toBeNull();
    await families.save(newFamily("en"));
    expect(await store.getItem(FAMILY_KEY)).toBe(serializeFamily(real));
  });

  it("tries again, and saves once it has read", async () => {
    const { store, families, waits } = flaky(2);
    expect(await families.load()).toEqual(real);
    expect(waits.length).toBeGreaterThan(0);
    const quiet = familyReducer(real, { type: "setSound", on: false });
    await families.save(quiet);
    expect(await store.getItem(FAMILY_KEY)).toBe(serializeFamily(quiet));
  });

  it("can be asked again after giving up", async () => {
    const { store, families, waits } = flaky(4);
    expect(await families.load()).toBeNull();
    expect(waits).toHaveLength(3);
    expect(await families.load()).toEqual(real);
    await families.save(real);
    expect(await store.getItem(FAMILY_KEY)).toBe(serializeFamily(real));
  });

  it("starts a new family only when the phone has none", async () => {
    const empty = flaky(0, {});
    expect(await empty.families.load()).toEqual(newFamily("en"));
    const old = flaky(0, { [STATE_KEY]: JSON.stringify({ savedSlugs: ["why-do-cats-purr"] }) });
    expect((await old.families.load())?.profiles[0].state.savedSlugs).toEqual(["why-do-cats-purr"]);
  });

  it("does not mistake an unread old state for a new phone", async () => {
    const store = createMemoryStore();
    const families = createFamilyStore(
      { ...store, getItem: (key) => (key === STATE_KEY ? Promise.reject(new Error("no")) : store.getItem(key)) },
      "en",
      async () => undefined,
    );
    expect(await families.load()).toBeNull();
    await families.save(newFamily("en"));
    expect(await store.getItem(FAMILY_KEY)).toBeNull();
  });
});
