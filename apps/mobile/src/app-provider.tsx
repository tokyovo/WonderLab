import AsyncStorage from "@react-native-async-storage/async-storage";
import { TOPICS, dayNumber, pickDailyTopic, type Locale, type TopicAccess } from "@wonderlab/shared";
import * as SplashScreen from "expo-splash-screen";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
} from "react";
import { AppState as NativeAppState, useWindowDimensions } from "react-native";
import { crashReportsOn, setCrashReports } from "./crash-report-phone.ts";
import { createFamilyStore } from "./family-store.ts";
import {
  activeProfile,
  familyReducer,
  newFamily,
  type Family,
  type FamilyAction,
  type Profile,
} from "./family.ts";
import { loadFonts } from "./fonts.ts";
import { playStoreClient } from "./plus-store.ts";
import { createPlusController, type PlusController, type PlusState } from "./plus.ts";
import { canOpen } from "./progress.ts";
import { planOnPhone } from "./reminder-phone.ts";
import { reminderNotice } from "./reminder.ts";
import { playSound, type SoundName } from "./sound.ts";
import { uiLocale, type AppState } from "./state.ts";
import { removeOldCache, type KeyValueStore } from "./storage.ts";
import { createTheme, type Theme } from "./theme.ts";
import { getWonder } from "./wonders.ts";

const store: KeyValueStore = AsyncStorage;

const plusController = createPlusController({ client: playStoreClient, storage: store });

const todaysSlug = (): string => pickDailyTopic(TOPICS, new Date()).slug;

// Today's Wonder, reviews and curiosity days all follow the player's own calendar.
const localDay = () => dayNumber(new Date());

export const deviceLocale: Locale = Intl.DateTimeFormat().resolvedOptions().locale.startsWith("vi") ? "vi" : "en";

const familyStore = createFamilyStore(store, deviceLocale);

type AppContextValue = {
  // Set when the phone would not give back what it saved. The family shown is
  // then a blank one that is never written, and this asks the phone again.
  readonly retryLoad: (() => void) | null;
  readonly family: Family;
  // Whoever is playing now. state is this player's.
  readonly profile: Profile;
  readonly state: AppState;
  readonly dispatch: Dispatch<FamilyAction>;
  readonly locale: Locale;
  readonly theme: Theme;
  readonly plus: PlusState;
  readonly plusController: PlusController;
  readonly dailySlug: string;
  readonly day: number;
  readonly play: (sound: SoundName) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

void SplashScreen.preventAutoHideAsync();

export function AppProvider({ children }: { children: ReactNode }) {
  const [family, dispatch] = useReducer(familyReducer, deviceLocale, newFamily);
  const [saved, setSaved] = useState<"loading" | "ready" | "failed">("loading");
  const [fonts, setFonts] = useState(false);
  const { fontScale: phoneScale } = useWindowDimensions();
  const [dailySlug, setDailySlug] = useState(todaysSlug);
  const [day, setDay] = useState(localDay);
  const [returns, countReturn] = useReducer((count: number) => count + 1, 0);
  const plus = useSyncExternalStore(plusController.subscribe, plusController.getState);

  // The splash waits for the saved Plus entitlement too, so a payer never sees
  // locks flash, and for the fonts, so no word changes shape. It does not wait
  // for Google Play.
  useEffect(() => {
    let cancelled = false;
    // Only frees space, so a failure can wait for the next start.
    removeOldCache(AsyncStorage).catch(() => undefined);
    void Promise.all([familyStore.load(), plusController.start(), loadFonts()]).then(([loaded, , fontsReady]) => {
      if (cancelled) return;
      setFonts(fontsReady);
      if (loaded) {
        // Before the first screen is drawn, so an error in it can be reported too.
        setCrashReports(crashReportsOn(loaded.crashReports));
        dispatch({ type: "hydrate", family: loaded });
      }
      setSaved(loaded ? "ready" : "failed");
      void SplashScreen.hideAsync();
    });
    // A cash payment can clear, or a refund land, while the app is in the background.
    const foreground = NativeAppState.addEventListener("change", (status) => {
      if (status !== "active") return;
      setDailySlug(todaysSlug());
      setDay(localDay());
      countReturn();
      void plusController.sync();
    });
    return () => {
      cancelled = true;
      foreground.remove();
      plusController.stop();
    };
  }, []);

  useEffect(() => {
    if (saved === "ready") familyStore.save(family).catch(() => undefined);
  }, [saved, family]);

  const crashReports = crashReportsOn(family.crashReports);
  useEffect(() => {
    if (saved === "ready") setCrashReports(crashReports);
  }, [saved, crashReports]);

  // Every change and every return to the app plans the next reminders again. A
  // family the phone could not read keeps the plan it had.
  useEffect(() => {
    if (saved === "ready") planOnPhone(reminderNotice(family, new Date(), getWonder));
  }, [saved, family, returns]);

  const retryLoad = useCallback(() => {
    void familyStore.load().then((loaded) => {
      if (!loaded) return;
      dispatch({ type: "hydrate", family: loaded });
      setSaved("ready");
    });
  }, []);

  const value = useMemo<AppContextValue>(() => {
    const profile = activeProfile(family);
    const { state } = profile;
    return {
      retryLoad: saved === "failed" ? retryLoad : null,
      family,
      profile,
      state,
      dispatch,
      locale: uiLocale(state.prefs),
      theme: createTheme({ ...state.prefs, fonts, phoneScale }),
      plus,
      plusController,
      dailySlug,
      day,
      play: (sound) => {
        if (family.sound) playSound(sound);
      },
    };
  }, [saved, retryLoad, family, fonts, phoneScale, plus, dailySlug, day]);

  if (saved === "loading") return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProvider");
  return value;
}

// Whether this topic can be read and played. Once open it stays open while the
// screen is up, so midnight never takes a wonder away half way through.
export function useAccess(slug: string): TopicAccess {
  const { plus, dailySlug, state } = useApp();
  const open = canOpen(slug, { hasPlus: plus.kind === "owned", dailySlug, progress: state.progress });
  const [opened, setOpened] = useState(open);
  if (open && !opened) setOpened(true);
  return open || opened ? "open" : "locked";
}
