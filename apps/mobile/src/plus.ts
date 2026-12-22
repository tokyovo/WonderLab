// WonderLab Plus: one non-consumable purchase that opens every topic. This
// module owns the entitlement and the purchase state. It talks to the store
// through StoreClient, so the rules run in plain Node tests.
import type { KeyValueStore } from "./storage.ts";

export const PLUS_PRODUCT_ID = "wonderlab_plus";
export const PLUS_KEY = "wonderlab.plus.v1";

export type StorePurchase = {
  readonly productId: string;
  readonly status: "purchased" | "pending" | "unknown";
  readonly acknowledged: boolean;
};

export type StoreError = "cancelled" | "already-owned" | "failed";

export type StoreEvents = {
  readonly onPurchase: (purchase: StorePurchase) => void;
  readonly onError: (error: StoreError) => void;
};

// A rejection means the store did not answer. An empty purchase list and a
// null price are answers.
export type StoreClient = {
  // Safe to call again while connected.
  connect(): Promise<void>;
  loadPrice(productId: string): Promise<string | null>;
  queryPurchases(): Promise<readonly StorePurchase[]>;
  // Starts the purchase. Its outcome arrives through subscribe().
  buy(productId: string): Promise<void>;
  acknowledge(purchase: StorePurchase): Promise<void>;
  subscribe(events: StoreEvents): () => void;
  disconnect(): Promise<void>;
};

export type PlusState =
  | { readonly kind: "owned" }
  // Paid with cash or a bank transfer that Google Play has not confirmed yet.
  | { readonly kind: "pending" }
  | { readonly kind: "loading" }
  | { readonly kind: "unavailable" }
  | {
      readonly kind: "offer";
      // The store's own localized price, shown as is.
      readonly price: string;
      readonly step: "ready" | "buying" | "failed";
    };

export type RestoreResult = "found" | "none" | "unreachable";

export type PlusController = {
  getState(): PlusState;
  subscribe(listener: () => void): () => void;
  // Resolves once the saved entitlement is loaded. The store sync it starts
  // goes on in the background.
  start(): Promise<void>;
  // Resolves to whether the store answered.
  sync(): Promise<boolean>;
  buy(): void;
  restore(): Promise<RestoreResult>;
  stop(): void;
};

const OWNED: PlusState = { kind: "owned" };
const PENDING: PlusState = { kind: "pending" };
const LOADING: PlusState = { kind: "loading" };
const UNAVAILABLE: PlusState = { kind: "unavailable" };

export function createPlusController({
  client,
  storage,
}: {
  readonly client: StoreClient;
  readonly storage: KeyValueStore;
}): PlusController {
  let state: PlusState = LOADING;
  let unsubscribeStore: (() => void) | null = null;
  const listeners = new Set<() => void>();

  // Orders everything we learn about ownership. An answer counts only if
  // nothing newer was applied after it was asked for, so a slow query cannot
  // undo a purchase that landed while it ran.
  let clock = 0;
  let appliedAt = 0;

  function set(next: PlusState) {
    if (next === state) return;
    state = next;
    for (const listener of listeners) listener();
  }

  function setStep(step: "ready" | "failed") {
    if (state.kind === "offer") set({ ...state, step });
  }

  function save(owned: boolean) {
    // A failed write is retried by the next sync.
    storage.setItem(PLUS_KEY, JSON.stringify({ owned })).catch(() => undefined);
  }

  function apply(purchases: readonly StorePurchase[]) {
    const ours = purchases.filter((purchase) => purchase.productId === PLUS_PRODUCT_ID);
    const purchased = ours.filter((purchase) => purchase.status === "purchased");
    if (purchased.length > 0) {
      set(OWNED);
      save(true);
      for (const purchase of purchased) {
        // Google refunds a purchase left unacknowledged for 3 days. A failure
        // here keeps the grant, and the next sync tries again.
        if (!purchase.acknowledged) client.acknowledge(purchase).catch(() => undefined);
      }
      return;
    }
    if (ours.some((purchase) => purchase.status === "pending")) {
      set(PENDING);
      save(false);
      return;
    }
    if (ours.length === 0) {
      save(false);
      if (state.kind === "owned" || state.kind === "pending") set(LOADING);
    }
    if (state.kind === "offer" && state.step === "buying") setStep("ready");
  }

  function onPurchase(purchase: StorePurchase) {
    if (purchase.productId !== PLUS_PRODUCT_ID) return;
    appliedAt = ++clock;
    apply([purchase]);
  }

  function onError(error: StoreError) {
    switch (error) {
      case "cancelled":
        return setStep("ready");
      case "failed":
        return setStep("failed");
      case "already-owned":
        // The sync finds the purchase. If it does not, say so instead of
        // offering the same dead end again.
        void sync().then(() => setStep("failed"));
        return;
      default: {
        const exhaustive: never = error;
        return exhaustive;
      }
    }
  }

  async function open() {
    // Subscribe first: connecting delivers purchases the store held back.
    unsubscribeStore ??= client.subscribe({ onPurchase, onError });
    await client.connect();
  }

  async function sync(): Promise<boolean> {
    if (state.kind === "unavailable") set(LOADING);
    try {
      await open();
      const askedAt = ++clock;
      const purchases = await client.queryPurchases();
      if (askedAt > appliedAt) {
        appliedAt = askedAt;
        apply(purchases);
      }
    } catch {
      // No answer says nothing about ownership: an offline payer keeps Plus.
      if (state.kind === "loading") set(UNAVAILABLE);
      return false;
    }
    if (needsPrice()) {
      const price = await client.loadPrice(PLUS_PRODUCT_ID).catch(() => null);
      // A purchase can land while the price loads.
      if (needsPrice()) set(price === null ? UNAVAILABLE : { kind: "offer", price, step: "ready" });
    }
    return true;
  }

  function needsPrice(): boolean {
    return state.kind === "loading" || state.kind === "unavailable";
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    async start() {
      const askedAt = ++clock;
      const raw = await storage.getItem(PLUS_KEY).catch(() => null);
      if (parseOwned(raw) && askedAt > appliedAt) set(OWNED);
      void sync();
    },
    sync,
    buy() {
      if (state.kind !== "offer" || state.step === "buying") return;
      // A query already running was asked before this purchase.
      appliedAt = ++clock;
      set({ ...state, step: "buying" });
      open()
        .then(() => client.buy(PLUS_PRODUCT_ID))
        .catch(() => {
          // The store usually reports the error itself. This covers a request
          // that failed before it reached the store.
          if (state.kind === "offer" && state.step === "buying") setStep("failed");
        });
    },
    async restore() {
      if (!(await sync())) return "unreachable";
      return state.kind === "owned" || state.kind === "pending" ? "found" : "none";
    },
    stop() {
      appliedAt = ++clock;
      unsubscribeStore?.();
      unsubscribeStore = null;
      client.disconnect().catch(() => undefined);
    },
  };
}

// The saved entitlement is external data: anything but an explicit yes is no.
function parseOwned(raw: string | null): boolean {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    return typeof value === "object" && value !== null && "owned" in value && value.owned === true;
  } catch {
    return false;
  }
}
