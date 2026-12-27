// What every step of the player shares: the bar on top and the button below.
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { goBack } from "./back-button.tsx";
import { UI, fill } from "./copy.ts";
import type { IconName } from "./icon.tsx";
import type { Narration } from "./listen-bar.tsx";
import { PAGE_WIDTH, SPACE, TEXT, type World } from "./theme.ts";
import { BigButton, RoundButton, Txt } from "./ui.tsx";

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
        <RoundButton testID="play-close" label={t.close} icon="close" onPress={goBack} />
        <View style={{ flex: 1, gap: SPACE.xs, alignItems: "center" }}>
          <View
            accessible
            accessibilityLabel={name ? `${fill(t.stepOf, { n: step + 1 })}: ${name}` : t.rewardTitle}
            style={{ alignSelf: "stretch", gap: SPACE.xs, alignItems: "center" }}
          >
            <View style={{ flexDirection: "row", gap: SPACE.xs, alignSelf: "stretch" }}>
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
              <Txt size="small" bold>
                {name}
              </Txt>
            ) : null}
          </View>
          {children}
        </View>
        <RoundButton
          testID="play-listen"
          label={playing ? t.stop : t.readToMe}
          icon={playing ? "stop" : "sound"}
          onPress={() => {
            setAsked(true);
            if (playing) narration.stop();
            else narration.play();
          }}
        />
      </View>
      {asked && narration.voice.kind === "none" ? (
        <Txt size="small" tone="muted">
          {t.noVoice}
        </Txt>
      ) : null}
    </View>
  );
}

export type FooterAction = { readonly testID?: string; readonly label: string; readonly icon?: IconName; readonly spoken?: string | undefined; readonly disabled: boolean; readonly onPress: () => void };

// The main button of a step. Until it can be pressed it is only a line of
// words, so nobody mistakes it for something to tap.
export function MainButton({ testID = "play-next", label, icon, spoken, disabled, onPress }: FooterAction) {
  const { theme } = useApp();
  if (!disabled) return <BigButton testID={testID} label={label} {...(icon ? { icon } : {})} accessibilityLabel={spoken} onPress={onPress} />;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={spoken ?? label}
      accessibilityState={{ disabled: true }}
      disabled
      style={{ minHeight: 60, alignItems: "center", justifyContent: "center", paddingHorizontal: SPACE.sm }}
    >
      <Txt size="large" bold tone="muted" style={{ textAlign: "center", fontSize: Math.min(24, theme.size(TEXT.large)), lineHeight: Math.min(30, theme.size(24)) }}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function FooterBar({ children }: { children: ReactNode }) {
  return (
    <View style={{ width: "100%", maxWidth: PAGE_WIDTH, alignSelf: "center", paddingHorizontal: SPACE.lg, paddingBottom: SPACE.md, paddingTop: SPACE.sm }}>{children}</View>
  );
}

export function FooterButton(action: FooterAction) {
  return (
    <FooterBar>
      <MainButton {...action} />
    </FooterBar>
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
