import {
  DEPTH_LABELS,
  DEPTH_LEVELS,
  FONT_SCALES,
  READING_MODES,
  type DepthLevel,
  type FontScale,
  type Locale,
  type ReadingMode,
} from "@wonderlab/shared";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { Icon, type IconName } from "./icon.tsx";
import { ListenBar, type Narration } from "./listen-bar.tsx";
import { SwitchRow } from "./switch-row.tsx";
import { MIN_TOUCH, RADIUS, SPACE } from "./theme.ts";
import { Card, ChoiceGroup, Txt } from "./ui.tsx";

const MODE_LABELS: Record<ReadingMode, { label: string; spoken: string }> = {
  en: { label: "EN", spoken: "English" },
  vi: { label: "VI", spoken: "Tiếng Việt" },
  parallel: { label: "EN + VI", spoken: "English + Tiếng Việt" },
};

const FONT_LABELS: Record<FontScale, string> = { a: "A", aplus: "A+", aplusplus: "A++" };

// The full names of DEPTH_LABELS do not fit in the row of tools.
const SHORT_LEVEL: Record<Locale, Record<DepthLevel, string>> = {
  en: { kids: "Kids", explorer: "Explorer", adult: "Adult", deep_dive: "Deep Dive" },
  vi: { kids: "Thiếu nhi", explorer: "Khám phá", adult: "Người lớn", deep_dive: "Đào sâu" },
};

export function ReadingModeToggle({ modes = READING_MODES, onDone }: { modes?: readonly ReadingMode[]; onDone?: () => void }) {
  const { state, dispatch, locale } = useApp();
  const { readingMode } = state.prefs;
  return (
    <ChoiceGroup
      label={UI[locale].language}
      testIDPrefix="lang"
      value={modes.includes(readingMode) ? readingMode : locale}
      options={modes.map((mode) => ({
        value: mode,
        label: MODE_LABELS[mode].label,
        accessibilityLabel: MODE_LABELS[mode].spoken,
      }))}
      onChange={(mode) => {
        dispatch({ type: "setReadingMode", mode });
        onDone?.();
      }}
    />
  );
}

export function DepthSwitcher({ onDone }: { onDone?: () => void }) {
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
        onChange={(level) => {
          dispatch({ type: "setLevel", level });
          onDone?.();
        }}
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
      <SwitchRow
        testID="high-contrast-toggle"
        label={t.highContrast}
        spoken={t.highContrast}
        on={state.prefs.highContrast}
        onChange={() => dispatch({ type: "setHighContrast", on: !state.prefs.highContrast })}
      />
    </View>
  );
}

type Tool = "listen" | "level" | "language" | "comfort";

// The one row of tools above a story. Each opens its choices under the row, one
// at a time. `narration` is null while there is no story on the screen.
export function ReadingTools({ narration, modes = READING_MODES }: { narration: Narration | null; modes?: readonly ReadingMode[] }) {
  const { state, locale } = useApp();
  const [open, setOpen] = useState<Tool | null>(null);
  const t = UI[locale];
  const { level, readingMode } = state.prefs;
  const mode = modes.includes(readingMode) ? readingMode : locale;
  const shown = open === "listen" && narration === null ? null : open;
  const toggle = (tool: Tool) => setOpen(shown === tool ? null : tool);
  const close = () => setOpen(null);
  return (
    <View style={{ gap: SPACE.sm }}>
      <View testID="reader-tools" style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center" }}>
        {narration ? <ListenTool narration={narration} onOpen={() => setOpen("listen")} onStop={close} /> : null}
        <ToolButton
          testID="level-toggle"
          label={SHORT_LEVEL[locale][level]}
          spoken={`${t.depth}: ${DEPTH_LABELS[locale][level]}`}
          open={shown === "level"}
          onPress={() => toggle("level")}
        />
        <ToolButton
          testID="language-toggle"
          label={MODE_LABELS[mode].label.replaceAll(" ", "")}
          spoken={`${t.language}: ${MODE_LABELS[mode].spoken}`}
          open={shown === "language"}
          onPress={() => toggle("language")}
        />
        <ToolButton testID="comfort-toggle" icon="text" spoken={t.comfort} open={shown === "comfort"} end onPress={() => toggle("comfort")} />
      </View>
      {shown === "listen" && narration ? <ListenBar narration={narration} /> : null}
      {shown === "level" ? (
        <Card>
          <DepthSwitcher onDone={close} />
        </Card>
      ) : null}
      {shown === "language" ? (
        <Card>
          <ReadingModeToggle modes={modes} onDone={close} />
        </Card>
      ) : null}
      {shown === "comfort" ? (
        <Card>
          <ComfortPanel />
        </Card>
      ) : null}
    </View>
  );
}

// Starts the voice and shows its speed, then turns into the way to stop it.
function ListenTool({ narration, onOpen, onStop }: { narration: Narration; onOpen: () => void; onStop: () => void }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const playing = narration.state.status === "playing";
  return (
    <Pressable
      testID={playing ? "listen-stop" : "listen-play"}
      accessibilityRole="button"
      accessibilityLabel={playing ? t.stop : t.listen}
      onPress={() => {
        if (playing) {
          narration.stop();
          onStop();
        } else {
          narration.play();
          onOpen();
        }
      }}
      style={({ pressed }) => ({
        minHeight: MIN_TOUCH,
        flexDirection: "row",
        alignItems: "center",
        gap: SPACE.sm,
        paddingHorizontal: SPACE.md,
        borderRadius: RADIUS.pill,
        backgroundColor: theme.palette.brand,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Icon name={playing ? "stop" : "headphones"} size={theme.size(20)} tone="onBrand" />
      <Txt size={15} bold tone="onBrand">
        {playing ? t.stop : t.listenShort}
      </Txt>
    </Pressable>
  );
}

function ToolButton({ testID, label, icon, spoken, open, end = false, onPress }: {
  testID: string;
  label?: string;
  icon?: IconName;
  spoken: string;
  open: boolean;
  // Stands at the far end of the row.
  end?: boolean;
  onPress: () => void;
}) {
  const { theme } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={spoken}
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: MIN_TOUCH,
        minWidth: MIN_TOUCH,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: end ? "auto" : 0,
        gap: 2,
        paddingHorizontal: 6,
        borderRadius: RADIUS.pill,
        backgroundColor: open ? theme.palette.well : "transparent",
        borderWidth: 2,
        borderColor: open && theme.highContrast ? theme.palette.ink : "transparent",
        opacity: pressed ? 0.6 : 1,
      })}
    >
      {label ? (
        <Txt size={15} bold>
          {label}
        </Txt>
      ) : null}
      {icon ? <Icon name={icon} size={theme.size(24)} /> : <Icon name={open ? "up" : "down"} size={theme.size(16)} />}
    </Pressable>
  );
}
