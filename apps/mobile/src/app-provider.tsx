import AsyncStorage from "@react-native-async-storage/async-storage";
import { dayNumber, topicAccess, type Locale, type TopicSummary } from "@wonderlab/shared";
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
import {
  FAMILY_KEY,
  activeProfile,
  familyReducer,
  newFamily,
  parseFamily,
  serializeFamily,
  type Family,
  type FamilyAction,
  type Profile,
} from "./family.ts";
import { playStoreClient } from "./plus-store.ts";
import { createPlusController, type PlusController, type PlusState } from "./plus.ts";
import { playSound, type SoundName } from "./sound.ts";
import { STATE_KEY, uiLocale, type AppState } from "./state.ts";
import type { KeyValueStore } from "./storage.ts";
import { createTheme, type Theme } from "./theme.ts";
import { useLoad, type LoadState } from "./use-load.ts";

const store: KeyValueStore = AsyncStorage;

// Browsers reject a fetch that is called as a method of another object.
const api = createApiClient({ baseUrl: API_BASE_URL, fetch: (input, init) => fetch(input, init), store });

const plusController = createPlusController({ client: playStoreClient, storage: store });

// Today's Wonder changes at midnight UTC, like dailyTopicIndex.
const utcDay = () => new Date().toISOString().slice(0, 10);

// Reviews and curiosity days follow the player's own calendar.
const localDay = () => dayNumber(new Date());

const deviceLocale: Locale = Intl.DateTimeFormat().resolvedOptions().locale.startsWith("vi") ? "vi" : "en";

type DailyWonder = { readonly day: string; readonly topic: TopicSummary };
const dailyLoader = (day: string) => async (): Promise<DailyWonder> => ({
  day,
  topic: (await api.fetchDaily({ locale: "en", level: "kids" })).value.topic,
});

type AppContextValue = {
  readonly family: Family;
  // Whoever is playing now. state is this player's.
  readonly profile: Profile;
  readonly state: AppState;
  readonly dispatch: Dispatch<FamilyAction>;
  readonly locale: Locale;
  readonly theme: Theme;
  readonly api: ApiClient;
  readonly plus: PlusState;
  readonly plusController: PlusController;
  // Today's Wonder is the same topic in every language and level, so its
  // title here is only a fallback for a topic the app does not have.
  readonly daily: LoadState<DailyWonder>;
  readonly day: number;
  readonly play: (sound: SoundName) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

void SplashScreen.preventAutoHideAsync();

export function AppProvider({ children }: { children: ReactNode }) {
  const [family, dispatch] = useReducer(familyReducer, deviceLocale, newFamily);
  const [hydrated, setHydrated] = useState(false);
  const [today, setToday] = useState(utcDay);
  const [day, setDay] = useState(localDay);
  const daily = useLoad(useMemo(() => dailyLoader(today), [today]));
  const plus = useSyncExternalStore(plusController.subscribe, plusController.getState);

  // The splash waits for the saved Plus entitlement too, so a payer never sees
  // locks flash. It does not wait for Google Play.
  useEffect(() => {
    let cancelled = false;
    const read = (key: string) => store.getItem(key).catch(() => null);
    void Promise.all([read(FAMILY_KEY), read(STATE_KEY), plusController.start()]).then(([raw, legacy]) => {
      if (cancelled) return;
      dispatch({ type: "hydrate", family: parseFamily(raw, legacy, deviceLocale) });
      setHydrated(true);
      void SplashScreen.hideAsync();
    });
    // A cash payment can clear, or a refund land, while the app is in the background.
    const foreground = NativeAppState.addEventListener("change", (status) => {
      if (status !== "active") return;
      setToday(utcDay());
      setDay(localDay());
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
    store.setItem(FAMILY_KEY, serializeFamily(family)).catch(() => undefined);
  }, [hydrated, family]);

  const value = useMemo<AppContextValue>(() => {
    const profile = activeProfile(family);
    const { state } = profile;
    return {
      family,
      profile,
      state,
      dispatch,
      locale: uiLocale(state.prefs),
      theme: createTheme(state.prefs),
      api,
      plus,
      plusController,
      daily,
      day,
      play: (sound) => {
        if (family.sound) playSound(sound);
      },
    };
  }, [family, plus, daily, day]);

  if (!hydrated) return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}

export type Access = "loading" | "open" | "locked";

export function useDailySlug(): string | null {
  const { daily } = useApp();
  return daily.kind === "ready" ? daily.value.topic.slug : null;
}

// Whether this topic can be read and played. Once open it stays open while the
// screen is up, so midnight never takes a wonder away half way through.
export function useAccess(slug: string): Access {
  const { plus, daily } = useApp();
  const open = topicAccess(slug, plus.kind === "owned", useDailySlug()) === "open";
  const [opened, setOpened] = useState(open);
  if (open && !opened) setOpened(true);
  if (open || opened) return "open";
  // A topic that looks locked may turn out to be Today's Wonder.
  return daily.kind === "loading" ? "loading" : "locked";
}
