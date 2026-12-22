// Google Play Billing behind the StoreClient port. This is the only file that
// knows expo-iap. It uses the root API on purpose: expo-iap's IAPKit helpers
// would send purchase data to a third party.
import {
  ErrorCode,
  endConnection,
  fetchProducts,
  finishTransaction,
  getAvailablePurchases,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  type Purchase,
} from "expo-iap";
import type { StoreClient, StoreError, StorePurchase } from "./plus.ts";

// finishTransaction needs the original purchase back.
const originals = new WeakMap<StorePurchase, Purchase>();

function toStorePurchase(purchase: Purchase): StorePurchase {
  const converted: StorePurchase = {
    productId: purchase.productId,
    status: purchase.purchaseState,
    acknowledged: "isAcknowledgedAndroid" in purchase && purchase.isAcknowledgedAndroid === true,
  };
  originals.set(converted, purchase);
  return converted;
}

function toStoreError(code: ErrorCode | undefined): StoreError {
  switch (code) {
    case ErrorCode.UserCancelled:
      return "cancelled";
    case ErrorCode.AlreadyOwned:
      return "already-owned";
    default:
      return "failed";
  }
}

export const playStoreClient: StoreClient = {
  async connect() {
    if (!(await initConnection())) throw new Error("Google Play Billing did not connect");
  },
  async loadPrice(productId) {
    const products = await fetchProducts({ skus: [productId], type: "in-app" });
    return products?.find((product) => product.id === productId)?.displayPrice || null;
  },
  async queryPurchases() {
    return (await getAvailablePurchases()).map(toStorePurchase);
  },
  async buy(productId) {
    await requestPurchase({ request: { google: { skus: [productId] } }, type: "in-app" });
  },
  async acknowledge(purchase) {
    const original = originals.get(purchase);
    if (!original) throw new Error("Unknown purchase");
    await finishTransaction({ purchase: original, isConsumable: false });
  },
  subscribe({ onPurchase, onError }) {
    const updates = purchaseUpdatedListener((purchase) => onPurchase(toStorePurchase(purchase)));
    const errors = purchaseErrorListener((error) => onError(toStoreError(error.code)));
    return () => {
      updates.remove();
      errors.remove();
    };
  },
  async disconnect() {
    await endConnection();
  },
};
