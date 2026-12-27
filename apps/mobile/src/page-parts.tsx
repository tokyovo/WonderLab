// What keeps long screens short: tabs for their parts, and pages for their lists.
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { gridFor } from "./grid.ts";
import { pageOf, type Page } from "./pages.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "./theme.ts";
import { Button, RoundButton, Title, Txt } from "./ui.tsx";
import { usePageRoom, useTextScale } from "./use-grid.ts";

type Choice<Id extends string> = { readonly id: Id; readonly label: string };

// Two or three parts of one screen, side by side in a sunken strip. When their
// words get too big for that they stand under each other.
export function SectionTabs<Id extends string>({ tabs, value, onChange }: {
  tabs: readonly Choice<Id>[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  const { locale, theme } = useApp();
  const { palette, highContrast } = theme;
  const longest = Math.max(...tabs.flatMap(({ label }) => label.split(" ").map((word) => word.length)));
  const { columns } = gridFor({
    room: usePageRoom() - WELL * 2,
    least: longest * LETTER * useTextScale() + SPACE.sm * 2,
    most: tabs.length,
    gap: 0,
  });
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={UI[locale].sections}
      style={{
        flexDirection: columns < tabs.length ? "column" : "row",
        padding: WELL,
        borderRadius: RADIUS.sm + WELL,
        borderWidth: highContrast ? 2 : 0,
        borderColor: palette.line,
        backgroundColor: palette.well,
      }}
    >
      {tabs.map(({ id, label }) => {
        const on = id === value;
        // On white paper only a filled part stands out.
        const inked = on && highContrast;
        return (
          <Pressable
            key={id}
            testID={`section-${id}`}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: on }}
            onPress={() => onChange(id)}
            style={({ pressed }) => [
              { flexGrow: 1, flexBasis: columns < tabs.length ? "auto" : 0, minHeight: MIN_TOUCH, alignItems: "center", justifyContent: "center", paddingHorizontal: SPACE.sm, borderRadius: RADIUS.sm },
              on ? { backgroundColor: inked ? palette.ink : palette.card, borderBottomWidth: 2, borderColor: palette.line } : null,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Title size="body" tone={inked ? "onBrand" : on ? "ink" : "muted"} style={{ textAlign: "center" }}>
              {label}
            </Title>
          </Pressable>
        );
      })}
    </View>
  );
}

const WELL = 4;
// The width of a letter of Title 16, on the wide side.
const LETTER = 9.5;

// Categories as plain words in one line that scrolls sideways. The chosen one
// is underlined, and comes into sight when something else on the page chose it.
export function WordTabs<Id extends string>({ testID, label, tabs, value, onChange }: {
  // Each word gets `${testID}-${id}`.
  testID: string;
  label: string;
  tabs: readonly (Choice<Id> & { readonly accessibilityLabel?: string })[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  const { palette } = useApp().theme;
  const row = useRef<ComponentRef<typeof ScrollView>>(null);
  const [places] = useState(() => new Map<Id, { readonly x: number; readonly width: number }>());
  const window = useRef({ x: 0, width: 0 });
  useEffect(() => {
    const word = places.get(value);
    const { x, width } = window.current;
    if (!word || width === 0) return;
    const middle = word.x + word.width / 2;
    if (middle < x || middle > x + width) row.current?.scrollTo({ x: Math.max(0, middle - width / 2), animated: false });
  }, [places, value]);
  return (
    <View accessibilityRole="tablist" accessibilityLabel={label}>
      <ScrollView
        ref={row}
        horizontal
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) => (window.current.x = nativeEvent.contentOffset.x)}
        onLayout={({ nativeEvent }) => (window.current.width = nativeEvent.layout.width)}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: SPACE.lg }}
      >
        {tabs.map((tab) => {
          const on = tab.id === value;
          return (
            <Pressable
              key={tab.id}
              testID={`${testID}-${tab.id}`}
              accessibilityRole="tab"
              accessibilityLabel={tab.accessibilityLabel ?? tab.label}
              accessibilityState={{ selected: on }}
              onLayout={({ nativeEvent }) => places.set(tab.id, nativeEvent.layout)}
              onPress={() => onChange(tab.id)}
              style={({ pressed }) => ({ minHeight: MIN_TOUCH, minWidth: MIN_TOUCH, justifyContent: "center", alignItems: "flex-start", opacity: pressed ? 0.6 : 1 })}
            >
              <View style={{ borderBottomWidth: 3, borderColor: on ? palette.accent : "transparent" }}>
                <Txt bold tone={on ? "accent" : "muted"}>
                  {tab.label}
                </Txt>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

// Nothing to turn when all of it fits on one page.
export function Pager({ testID, page, onTurn }: { testID: string; page: Pick<Page<unknown>, "index" | "count">; onTurn: (index: number) => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  const { index, count } = page;
  if (count === 1) return null;
  return (
    <View testID={testID} style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: SPACE.lg }}>
      <RoundButton testID={`${testID}-previous`} icon="back" label={t.pagePrevious} disabled={index === 0} onPress={() => onTurn(index - 1)} />
      <View testID={`${testID}-now`} accessible accessibilityLiveRegion="polite" accessibilityLabel={fill(t.pageNow, { n: index + 1, total: count })}>
        <Txt bold tone="muted">{`${index + 1} / ${count}`}</Txt>
      </View>
      <RoundButton testID={`${testID}-next`} icon="next" label={t.pageNext} disabled={index === count - 1} onPress={() => onTurn(index + 1)} />
    </View>
  );
}

// For a list that goes on in the same place. Nothing when all of it shows.
export function ShowMore({ testID, shown, total, step, onMore }: { testID: string; shown: number; total: number; step: number; onMore: () => void }) {
  const t = UI[useApp().locale];
  if (shown >= total) return null;
  return (
    <View style={{ gap: SPACE.xs }}>
      <Button testID={testID} label={fill(t.showMore, { n: Math.min(step, total - shown) })} onPress={onMore} />
      <View testID={`${testID}-now`} style={{ alignItems: "center" }}>
        <Txt tone="muted">{fill(t.shownOf, { n: shown, total })}</Txt>
      </View>
    </View>
  );
}

export function Paged<T>({ testID, list, size, children }: { testID: string; list: readonly T[]; size: number; children: (items: readonly T[]) => ReactNode }) {
  const [index, setIndex] = useState(0);
  const page = pageOf(list, index, size);
  return (
    <>
      {children(page.items)}
      <Pager testID={testID} page={page} onTurn={setIndex} />
    </>
  );
}
