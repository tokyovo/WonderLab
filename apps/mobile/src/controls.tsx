import {
  DEPTH_LABELS,
  DEPTH_LEVELS,
  FONT_SCALES,
  READING_MODES,
  type FontScale,
  type ReadingMode,
} from "@wonderlab/shared";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { Button, ChoiceGroup, Txt } from "./ui.tsx";
import { SPACE } from "./theme.ts";

const MODE_LABELS: Record<ReadingMode, { label: string; spoken: string }> = {
  en: { label: "EN", spoken: "English" },
  vi: { label: "VI", spoken: "Tiếng Việt" },
  parallel: { label: "EN + VI", spoken: "English + Tiếng Việt" },
};

const FONT_LABELS: Record<FontScale, string> = { a: "A", aplus: "A+", aplusplus: "A++" };

export function ReadingModeToggle() {
  const { state, dispatch, locale } = useApp();
  return (
    <ChoiceGroup
      label={UI[locale].language}
      testIDPrefix="lang"
      value={state.prefs.readingMode}
      options={READING_MODES.map((mode) => ({
        value: mode,
        label: MODE_LABELS[mode].label,
        accessibilityLabel: MODE_LABELS[mode].spoken,
      }))}
      onChange={(mode) => dispatch({ type: "setReadingMode", mode })}
    />
  );
}

export function DepthSwitcher() {
  const { state, dispatch, locale, theme } = useApp();
  return (
    <View style={{ gap: SPACE.xs }}>
      <Txt size={13} tone="muted" bold>
        {UI[locale].depth}
      </Txt>
      <ChoiceGroup
        role="tab"
        label={UI[locale].depth}
        testIDPrefix="depth"
        value={state.prefs.level}
        options={DEPTH_LEVELS.map((level) => ({ value: level, label: DEPTH_LABELS[locale][level] }))}
        accentFor={(level) => theme.palette.depth[level]}
        onChange={(level) => dispatch({ type: "setLevel", level })}
      />
    </View>
  );
}

export function ComfortPanel() {
  const { state, dispatch, locale } = useApp();
  const t = UI[locale];
  return (
    <View testID="comfort-panel" style={{ gap: SPACE.sm }}>
      <Txt size={13} tone="muted" bold>
        {t.fontSize}
      </Txt>
      <ChoiceGroup
        label={t.fontSize}
        testIDPrefix="font"
        value={state.prefs.fontScale}
        options={FONT_SCALES.map((scale) => ({ value: scale, label: FONT_LABELS[scale] }))}
        onChange={(fontScale) => dispatch({ type: "setFontScale", fontScale })}
      />
      <Button
        role="switch"
        testID="high-contrast-toggle"
        label={t.highContrast}
        active={state.prefs.highContrast}
        onPress={() => dispatch({ type: "setHighContrast", on: !state.prefs.highContrast })}
      />
    </View>
  );
}
