// What every step of the player shares: the bar on top and the button below.
import { router } from "expo-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import type { Narration } from "./listen-bar.tsx";
import { MIN_TOUCH, SPACE, type World } from "./theme.ts";
import { BigButton, Txt } from "./ui.tsx";

function leave() {
  if (router.canGoBack()) router.back();
  else router.replace("/");
}

// `children` takes the place of the step's name.
export function Header({ step, world, narration, children }: { step: number; world: World; narration: Narration; children?: ReactNode }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const playing = narration.state.status === "playing";
  const [asked, setAsked] = useState(false);
  const names = [t.stepName0, t.stepName1, t.stepName2, t.stepName3];
  const name = names[step];
  return (
    <View style={{ paddingHorizontal: SPACE.md, paddingTop: SPACE.xs, gap: SPACE.xs }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
        <RoundButton testID="play-close" label={t.close} glyph="✕" onPress={leave} />
        <View style={{ flex: 1, gap: SPACE.xs, alignItems: "center" }}>
          <View
            accessible
            accessibilityLabel={name ? `${fill(t.stepOf, { n: step + 1 })}: ${name}` : t.rewardTitle}
            style={{ alignSelf: "stretch", gap: SPACE.xs, alignItems: "center" }}
          >
            <View style={{ flexDirection: "row", gap: 6, alignSelf: "stretch" }}>
              {names.map((item, index) => (
                <View
                  key={item}
                  style={{
                    flex: 1,
                    height: 10,
                    borderRadius: 5,
                    borderWidth: theme.highContrast ? 2 : 0,
                    borderColor: theme.palette.ink,
                    backgroundColor: index <= step ? world.deep : theme.palette.card,
                  }}
                />
              ))}
            </View>
            {name && !children ? (
              <Txt size={14} bold>
                {name}
              </Txt>
            ) : null}
          </View>
          {children}
        </View>
        <RoundButton
          testID="play-listen"
          label={playing ? t.stop : t.readToMe}
          glyph={playing ? "■" : "🔊"}
          onPress={() => {
            setAsked(true);
            if (playing) narration.stop();
            else narration.play();
          }}
        />
      </View>
      {asked && narration.voice.kind === "none" ? (
        <Txt size={14} tone="muted">
          {t.noVoice}
        </Txt>
      ) : null}
    </View>
  );
}

export function RoundButton({ testID, label, glyph, onPress }: { testID: string; label: string; glyph: string; onPress: () => void }) {
  const { theme } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: MIN_TOUCH,
        height: MIN_TOUCH,
        borderRadius: MIN_TOUCH / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.palette.card,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.palette.line,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Txt size={20} bold style={{ fontSize: 20, lineHeight: 26 }}>
        {glyph}
      </Txt>
    </Pressable>
  );
}

export type FooterAction = { readonly testID?: string; readonly label: string; readonly spoken?: string | undefined; readonly disabled: boolean; readonly onPress: () => void };

// The main button of a step. Until it can be pressed it is only a line of
// words, so nobody mistakes it for something to tap.
export function MainButton({ testID = "play-next", label, spoken, disabled, onPress }: FooterAction) {
  const { theme } = useApp();
  if (!disabled) return <BigButton testID={testID} label={label} accessibilityLabel={spoken} onPress={onPress} />;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={spoken ?? label}
      accessibilityState={{ disabled: true }}
      disabled
      style={{ minHeight: 60, alignItems: "center", justifyContent: "center", paddingHorizontal: SPACE.sm }}
    >
      <Txt size={17} bold tone="muted" style={{ textAlign: "center", fontSize: Math.min(24, theme.size(17)), lineHeight: Math.min(30, theme.size(24)) }}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function FooterButton(action: FooterAction) {
  return (
    <View style={{ paddingHorizontal: SPACE.lg, paddingBottom: SPACE.md, paddingTop: SPACE.sm }}>
      <MainButton {...action} />
    </View>
  );
}

const DOUBLE_TAP_MS = 400;

// Young children tap twice. A tap just after the screen changed was meant for
// the button that stood there before, so it does nothing.
export function useTapGuard(place: string): (act: () => void) => void {
  const since = useRef(0);
  useEffect(() => {
    since.current = Date.now();
  }, [place]);
  return useCallback((act) => {
    const now = Date.now();
    if (now - since.current < DOUBLE_TAP_MS) return;
    since.current = now;
    act();
  }, []);
}
