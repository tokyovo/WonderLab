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
  type Dispatch,
  type ReactNode,
} from "react";
import { createApiClient, type ApiClient } from "./api.ts";
import { API_BASE_URL } from "./config.ts";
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

type AppContextValue = {
  readonly state: AppState;
  readonly dispatch: Dispatch<Action>;
  readonly locale: Locale;
  readonly theme: Theme;
  readonly api: ApiClient;
};

const AppContext = createContext<AppContextValue | null>(null);

void SplashScreen.preventAutoHideAsync();

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    store
      .getItem(STATE_KEY)
      .catch(() => null)
      .then((raw) => {
        if (cancelled) return;
        dispatch({ type: "hydrate", state: parseState(raw) });
        setHydrated(true);
        void SplashScreen.hideAsync();
      });
    return () => {
      cancelled = true;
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
    }),
    [state],
  );

  if (!hydrated) return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}
