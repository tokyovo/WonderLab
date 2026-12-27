import type { Locale } from "@wonderlab/shared";
import * as SplashScreen from "expo-splash-screen";
import * as Updates from "expo-updates";
import { Component, useEffect, type ReactNode } from "react";
import { Pressable, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { deviceLocale } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { guardWith } from "./crash-guard.ts";
import { reportProblem } from "./crash-report-phone.ts";
import { MIN_TOUCH, RADIUS, SPACE, TEXT, createTheme, type Theme } from "./theme.ts";
import { Emoji, styles } from "./ui.tsx";

// The player's language and look, as last drawn. The page stands outside the
// provider that knows them, because an error may be in there.
let look: { readonly locale: Locale; readonly theme: Theme } = {
  locale: deviceLocale,
  theme: createTheme({ highContrast: false, fontScale: "a", fonts: false, phoneScale: 1 }),
};

export function usePageLook(locale: Locale, theme: Theme): void {
  useEffect(() => {
    look = { locale, theme };
  }, [locale, theme]);
}

type Guarded = { readonly broken: false } | { readonly broken: true; readonly error: unknown };

export class CrashGuard extends Component<{ children: ReactNode }, Guarded> {
  override state: Guarded = { broken: false };
  private onScreen = false;
  private release: (() => void) | null = null;

  static getDerivedStateFromError(error: unknown): Guarded {
    return { broken: true, error };
  }

  override componentDidMount(): void {
    this.onScreen = true;
    this.release = guardWith((error) => this.setState({ broken: true, error }));
  }

  override componentDidCatch(error: unknown): void {
    reportProblem(error, true);
  }

  override componentWillUnmount(): void {
    this.release?.();
  }

  override render(): ReactNode {
    if (!this.state.broken) return this.props.children;
    // Never drawn yet, so this one is for the phone: see crash-guard.ts.
    if (!this.onScreen) throw this.state.error;
    return <CrashPage onStay={() => this.setState({ broken: false })} />;
  }
}

// Made of plain parts, as those in ui.tsx ask the provider for the player.
function CrashPage({ onStay }: { onStay: () => void }) {
  const { locale, theme } = look;
  const { palette } = theme;
  const t = UI[locale];
  useEffect(() => {
    void SplashScreen.hideAsync();
  }, []);
  // A fresh start, with the newest update the phone has. Where that is not
  // possible, such as on a dev server, the app is drawn anew.
  const startAgain = () => void Updates.reloadAsync().catch(onStay);
  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: palette.paper }}>
      <ScrollView testID="screen-crash" contentContainerStyle={[styles.screen, { flexGrow: 1, justifyContent: "center" }]}>
        <Emoji size={80}>🦉</Emoji>
        <Text accessibilityRole="header" accessibilityLiveRegion="assertive" style={[theme.type("display", TEXT.title), { color: palette.ink, textAlign: "center" }]}>
          {t.broke}
        </Text>
        <Text style={[theme.type("text", TEXT.large), { color: palette.ink, textAlign: "center" }]}>{t.brokeBody}</Text>
        <Pressable
          testID="crash-start-again"
          accessibilityRole="button"
          onPress={startAgain}
          style={({ pressed }) => ({
            minHeight: MIN_TOUCH,
            padding: SPACE.lg,
            borderRadius: RADIUS.md,
            backgroundColor: palette.sun,
            borderColor: palette.sunEdge,
            borderWidth: theme.highContrast ? 2 : 0,
            borderBottomWidth: 5,
            opacity: pressed ? 0.8 : 1,
          })}
        >
          <Text style={[theme.type("display", TEXT.title), { color: palette.sunInk, textAlign: "center" }]}>{t.startAgain}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
