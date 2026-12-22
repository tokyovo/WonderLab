import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Locale } from "@wonderlab/shared";
import * as SplashScreen from "expo-splash-screen";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
} from "react";
import { AppState as NativeAppState } from "react-native";
import { createApiClient, type ApiClient } from "./api.ts";
import { API_BASE_URL } from "./config.ts";
import { playStoreClient } from "./plus-store.ts";
import { createPlusController, type PlusController, type PlusState } from "./plus.ts";
import type { KeyValueStore } from "./storage.ts";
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
import { createTheme, type Theme } from "./theme.ts";

const store: KeyValueStore = AsyncStorage;

const api = createApiClient({ baseUrl: API_BASE_URL, fetch: globalThis.fetch, store });

const plusController = createPlusController({ client: playStoreClient, storage: store });

// Today's Wonder changes at midnight UTC, like dailyTopicIndex.
const utcDay = () => new Date().toISOString().slice(0, 10);

type AppContextValue = {
  readonly state: AppState;
  readonly dispatch: Dispatch<Action>;
  readonly locale: Locale;
  readonly theme: Theme;
  readonly api: ApiClient;
  readonly plus: PlusState;
  readonly plusController: PlusController;
  readonly today: string;
};

const AppContext = createContext<AppContextValue | null>(null);

void SplashScreen.preventAutoHideAsync();

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [today, setToday] = useState(utcDay);
  const plus = useSyncExternalStore(plusController.subscribe, plusController.getState);

  // The splash waits for the saved Plus entitlement too, so a payer never sees
  // locks flash. It does not wait for Google Play.
  useEffect(() => {
    let cancelled = false;
    void Promise.all([store.getItem(STATE_KEY).catch(() => null), plusController.start()]).then(([raw]) => {
      if (cancelled) return;
      dispatch({ type: "hydrate", state: parseState(raw) });
      setHydrated(true);
      void SplashScreen.hideAsync();
    });
    // A cash payment can clear, or a refund land, while the app is in the background.
    const foreground = NativeAppState.addEventListener("change", (status) => {
      if (status !== "active") return;
      setToday(utcDay());
      void plusController.sync();
    });
    return () => {
      cancelled = true;
      foreground.remove();
      plusController.stop();
    };
  }, []);

  // Persist only after hydration, so the defaults never overwrite saved state.
  useEffect(() => {
    if (!hydrated) return;
    store.setItem(STATE_KEY, serializeState(state)).catch(() => undefined);
  }, [hydrated, state]);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      dispatch,
      locale: uiLocale(state.prefs),
      theme: createTheme(state.prefs),
      api,
      plus,
      plusController,
      today,
    }),
    [state, plus, today],
  );

  if (!hydrated) return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
