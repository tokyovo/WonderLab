import {
  NARRATION_RATES,
  type Locale,
  type NarrationRate,
} from "@wonderlab/shared";
import * as Speech from "expo-speech";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { setSpeaking } from "./labs/lab-sound-out.ts";
import {
  IDLE,
  createNarrator,
  pickVoice,
  type NarrationState,
  type SpeechEngine,
  type VoiceInfo,
} from "./narration.ts";
import { RADIUS, SPACE } from "./theme.ts";
import { Button, Txt } from "./ui.tsx";

const engine: SpeechEngine = {
  speak: (text, options) => Speech.speak(text, options),
  stop: () => {
    void Speech.stop().catch(() => undefined);
  },
};

const RATE_IDS: Record<NarrationRate, string> = { 0.75: "075", 1: "100", 1.25: "125" };
const RATE_LABELS: Record<NarrationRate, string> = { 0.75: "0.75×", 1: "1×", 1.25: "1.25×" };

// "loading" until the device lists its voices; "none" shows the install hint
// but still lets the reader try, since some engines speak without listing.
type VoiceLookup =
  | { readonly kind: "loading" }
  | { readonly kind: "found"; readonly voice: VoiceInfo }
  | { readonly kind: "none" };

export type Narration = {
  readonly state: NarrationState;
  readonly voice: VoiceLookup;
  readonly play: () => void;
  readonly stop: () => void;
};

// Narrates `paragraphs` in `locale`, which is always the interface language
// (in EN + VI mode, the last single language picked), so the bar's labels and
// the voice-install hint match the language being read. Speech stops on unmount, when the screen
// loses focus (a related topic pushed on top), and whenever `scriptKey`
// changes (new topic, locale, depth, or reading mode).
export function useNarration(
  scriptKey: string,
  locale: Locale,
  paragraphs: readonly string[],
  rate: NarrationRate,
): Narration {
  const [state, setState] = useState<NarrationState>(IDLE);
  const narrator = useMemo(
    () =>
      createNarrator(engine, (next) => {
        setSpeaking(next.status === "playing");
        setState(next);
      }),
    [],
  );
  const [voices, setVoices] = useState<readonly VoiceInfo[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    Speech.getAvailableVoicesAsync().then(
      (list) => {
        if (!cancelled) setVoices(list);
      },
      () => {
        if (!cancelled) setVoices([]);
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => () => narrator.stop(), [narrator, scriptKey]);

  useFocusEffect(useCallback(() => () => narrator.stop(), [narrator]));

  useEffect(() => narrator.setRate(rate), [narrator, rate]);

  const found = voices === null ? null : pickVoice(voices, locale);
  const voice: VoiceLookup =
    voices === null ? { kind: "loading" } : found ? { kind: "found", voice: found } : { kind: "none" };
  const voiceId = voice.kind === "found" ? voice.voice.identifier : undefined;

  return {
    state,
    voice,
    play: () => narrator.play({ locale, paragraphs, voice: voiceId }, rate),
    stop: () => narrator.stop(),
  };
}

export function ListenBar({ narration }: { narration: Narration }) {
  const { state, dispatch, theme, locale } = useApp();
  const t = UI[locale];
  const playing = narration.state.status === "playing";
  return (
    <View
      testID="listen-bar"
      accessibilityLabel={t.listenTitle}
      style={{
        gap: SPACE.sm,
        padding: SPACE.md,
        borderRadius: RADIUS.md,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.highContrast ? theme.palette.ink : theme.palette.line,
        backgroundColor: theme.palette.card,
      }}
    >
      <Txt size={13} tone="muted" bold>
        {t.listenTitle}
      </Txt>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        <Button
          testID="listen-play"
          variant="primary"
          label={`▶ ${t.listen}`}
          accessibilityLabel={t.listen}
          onPress={narration.play}
        />
        <Button
          testID="listen-stop"
          label={`■ ${t.stop}`}
          accessibilityLabel={t.stop}
          disabled={!playing}
          onPress={narration.stop}
        />
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={t.speed}
        style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm, alignItems: "center" }}
      >
        <Txt size={13} tone="muted" bold>
          {t.speed}
        </Txt>
        {NARRATION_RATES.map((rate) => (
          <Button
            key={rate}
            testID={`listen-rate-${RATE_IDS[rate]}`}
            variant="pill"
            role="radio"
            label={RATE_LABELS[rate]}
            active={state.prefs.narrationRate === rate}
            onPress={() => dispatch({ type: "setNarrationRate", rate })}
          />
        ))}
      </View>
      {playing ? (
        <View testID="listen-status" accessibilityLiveRegion="polite">
          <Txt size={14} tone="brand">
            {t.listening} {narration.state.index + 1}
          </Txt>
        </View>
      ) : null}
      {narration.voice.kind === "none" ? (
        <View testID="listen-no-voice">
          <Txt size={14} tone="muted">
            {t.noVoice}
          </Txt>
        </View>
      ) : null}
    </View>
  );
}
