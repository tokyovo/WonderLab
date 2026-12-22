import { expect, it } from "vitest";
import { removeOldCache } from "./storage.ts";

it("removes only the old server copies", async () => {
  const items = new Set(["wonderlab.cache.v1:/daily?locale=en", "wonderlab.cache.v1:/topics", "wonderlab.state.v1", "wonderlab.family.v1", "wonderlab.plus.v1"]);
  await removeOldCache({
    getAllKeys: async () => [...items],
    removeItem: async (key) => {
      items.delete(key);
    },
  });
  expect([...items]).toEqual(["wonderlab.state.v1", "wonderlab.family.v1", "wonderlab.plus.v1"]);
});
