import { describe, expect, it } from "vitest";
import {
  PLUS_KEY,
  PLUS_PRODUCT_ID,
  createPlusController,
  type PlusController,
  type StoreClient,
  type StoreEvents,
  type StorePurchase,
} from "./plus.ts";
import { createMemoryStore, type KeyValueStore } from "./storage.ts";

const PRICE = "₫49.000";
const bought: StorePurchase = { productId: PLUS_PRODUCT_ID, status: "purchased", acknowledged: true };
const unacknowledged: StorePurchase = { ...bought, acknowledged: false };
const pending: StorePurchase = { ...unacknowledged, status: "pending" };
const unknown: StorePurchase = { ...unacknowledged, status: "unknown" };

const OFFER = { kind: "offer", price: PRICE, step: "ready" };

// Stands in for Google Play. Tests change `purchases`, `price`, and `online`,
// and send purchase events the way the store does.
class FakeStore implements StoreClient {
  purchases: readonly StorePurchase[] = [];
  price: string | null = PRICE;
  online = true;
  queryFails = false;
  acknowledgeFails = false;
  requested: string[] = [];
  acknowledged: StorePurchase[] = [];
  events: StoreEvents | null = null;

  async connect() {
    if (!this.online) throw new Error("offline");
  }
  async loadPrice() {
    return this.price;
  }
  async queryPurchases() {
    if (this.queryFails) throw new Error("query failed");
    return this.purchases;
  }
  async buy(productId: string) {
    this.requested.push(productId);
  }
  async acknowledge(purchase: StorePurchase) {
    this.acknowledged.push(purchase);
    if (this.acknowledgeFails) throw new Error("not acknowledged");
  }
  subscribe(events: StoreEvents) {
    this.events = events;
    return () => {
      this.events = null;
    };
  }
  async disconnect() {}
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

async function launch(store: FakeStore, storage: KeyValueStore = createMemoryStore()): Promise<PlusController> {
  const plus = createPlusController({ client: store, storage });
  await plus.start();
  await settle();
  return plus;
}

const paidBefore = () => createMemoryStore({ [PLUS_KEY]: JSON.stringify({ owned: true }) });

// What the next cold start shows before the store answers.
async function savedState(storage: KeyValueStore): Promise<string> {
  const store = new FakeStore();
  store.connect = () => new Promise(() => undefined);
  return (await launch(store, storage)).getState().kind;
}

describe("start", () => {
  it("shows a payer as owner before the store answers", async () => {
    expect(await savedState(paidBefore())).toBe("owned");
    expect(await savedState(createMemoryStore())).toBe("loading");
  });

  it("ignores a saved entitlement it cannot read", async () => {
    for (const raw of ["{oops", "null", "true", '{"owned":"yes"}', '{"owned":false}']) {
      expect(await savedState(createMemoryStore({ [PLUS_KEY]: raw }))).toBe("loading");
    }
  });

  it("survives a store that throws and storage that fails", async () => {
    const store = new FakeStore();
    store.subscribe = () => {
      throw new Error("no native module");
    };
    const storage = createMemoryStore();
    storage.getItem = () => Promise.reject(new Error("disk"));
    expect((await launch(store, storage)).getState()).toEqual({ kind: "unavailable" });
  });
});

describe("offer", () => {
  it("shows the store's own price", async () => {
    expect((await launch(new FakeStore())).getState()).toEqual(OFFER);
  });

  it("is unavailable without a price, and a retry recovers", async () => {
    const store = new FakeStore();
    store.price = null;
    const plus = await launch(store);
    expect(plus.getState()).toEqual({ kind: "unavailable" });
    plus.buy();
    await settle();
    expect(store.requested).toEqual([]);

    store.price = PRICE;
    await plus.sync();
    expect(plus.getState()).toEqual(OFFER);
  });
});

describe("entitlement", () => {
  it("grants a purchased item and remembers it", async () => {
    const store = new FakeStore();
    store.purchases = [bought];
    const storage = createMemoryStore();
    expect((await launch(store, storage)).getState()).toEqual({ kind: "owned" });
    expect(await savedState(storage)).toBe("owned");
    expect(store.acknowledged).toEqual([]);
  });

  it("does not grant a pending payment, and grants it once it is paid", async () => {
    const store = new FakeStore();
    store.purchases = [pending];
    const storage = createMemoryStore();
    const plus = await launch(store, storage);
    expect(plus.getState()).toEqual({ kind: "pending" });
    expect(await savedState(storage)).toBe("loading");
    expect(store.acknowledged).toEqual([]);

    store.purchases = [unacknowledged];
    await plus.sync();
    expect(plus.getState()).toEqual({ kind: "owned" });
  });

  it("does not grant an unknown state or another product", async () => {
    const store = new FakeStore();
    store.purchases = [unknown, { ...bought, productId: "something_else" }];
    const plus = await launch(store);
    expect(plus.getState()).toEqual(OFFER);
    store.events?.onPurchase({ ...bought, productId: "something_else" });
    store.events?.onPurchase(unknown);
    expect(plus.getState()).toEqual(OFFER);
    expect(store.acknowledged).toEqual([]);
  });

  it("acknowledges a new purchase, and retries on the next sync when that fails", async () => {
    const store = new FakeStore();
    store.purchases = [unacknowledged];
    store.acknowledgeFails = true;
    const plus = await launch(store);
    expect(plus.getState()).toEqual({ kind: "owned" });
    expect(store.acknowledged).toHaveLength(1);

    store.acknowledgeFails = false;
    await plus.sync();
    expect(store.acknowledged).toHaveLength(2);
  });

  it("revokes a refunded purchase when the store no longer lists it", async () => {
    const storage = paidBefore();
    const plus = await launch(new FakeStore(), storage);
    expect(plus.getState()).toEqual(OFFER);
    expect(await savedState(storage)).toBe("loading");
  });

  it("keeps an offline payer's access when the store cannot be reached", async () => {
    const storage = paidBefore();
    const store = new FakeStore();
    store.online = false;
    const plus = await launch(store, storage);
    expect(plus.getState()).toEqual({ kind: "owned" });

    store.online = true;
    store.queryFails = true;
    expect(await plus.sync()).toBe(false);
    expect(plus.getState()).toEqual({ kind: "owned" });
    expect(await savedState(storage)).toBe("owned");
  });

  it("does not let an older query undo a purchase that landed while it ran", async () => {
    const store = new FakeStore();
    const storage = createMemoryStore();
    const plus = await launch(store, storage);
    let answer: (purchases: readonly StorePurchase[]) => void = () => undefined;
    store.queryPurchases = () => new Promise((resolve) => (answer = resolve));
    const syncing = plus.sync();
    await settle();
    store.events?.onPurchase(bought);
    answer([]);
    await syncing;
    expect(plus.getState()).toEqual({ kind: "owned" });
    expect(await savedState(storage)).toBe("owned");
  });
});

describe("buy", () => {
  it("waits for the store's purchase event, not for the request to return", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    expect(store.requested).toEqual([PLUS_PRODUCT_ID]);
    expect(plus.getState()).toEqual({ ...OFFER, step: "buying" });

    store.events?.onPurchase(unacknowledged);
    expect(plus.getState()).toEqual({ kind: "owned" });
    expect(store.acknowledged).toEqual([unacknowledged]);
  });

  it("shows a cash or bank payment as pending", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    store.events?.onPurchase(pending);
    expect(plus.getState()).toEqual({ kind: "pending" });
  });

  it("starts one purchase on a double tap", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    plus.buy();
    await settle();
    plus.buy();
    await settle();
    expect(store.requested).toHaveLength(1);
  });

  it("goes back to the offer without a message when the buyer cancels", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    store.events?.onError("cancelled");
    expect(plus.getState()).toEqual(OFFER);
  });

  it("shows a failure the buyer can retry", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    store.events?.onError("failed");
    expect(plus.getState()).toEqual({ ...OFFER, step: "failed" });
    plus.buy();
    await settle();
    expect(store.requested).toHaveLength(2);
  });

  it("fails when the request never reaches the store", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    store.online = false;
    plus.buy();
    await settle();
    expect(plus.getState()).toEqual({ ...OFFER, step: "failed" });
  });

  it("finds the purchase when the store says it is already owned", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    store.purchases = [bought];
    store.events?.onError("already-owned");
    await settle();
    expect(plus.getState()).toEqual({ kind: "owned" });
  });

  it("shows a failure when the store says already owned but lists nothing", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    store.events?.onError("already-owned");
    await settle();
    expect(plus.getState()).toEqual({ ...OFFER, step: "failed" });
  });

  it("frees the button when a later sync finds no purchase", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    plus.buy();
    await settle();
    await plus.sync();
    expect(plus.getState()).toEqual(OFFER);
  });
});

describe("restore", () => {
  it("reports what the store said", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    expect(await plus.restore()).toBe("none");
    store.online = false;
    expect(await plus.restore()).toBe("unreachable");
    store.online = true;
    store.purchases = [bought];
    expect(await plus.restore()).toBe("found");
    expect(plus.getState()).toEqual({ kind: "owned" });
  });
});

describe("subscribe", () => {
  it("notifies on change until unsubscribed, and stop leaves the store", async () => {
    const store = new FakeStore();
    const plus = await launch(store);
    const seen: string[] = [];
    const unsubscribe = plus.subscribe(() => seen.push(plus.getState().kind));
    store.events?.onPurchase(pending);
    store.events?.onPurchase(bought);
    unsubscribe();
    store.purchases = [];
    await plus.sync();
    expect(seen).toEqual(["pending", "owned"]);
    plus.stop();
    expect(store.events).toBeNull();
  });
});
