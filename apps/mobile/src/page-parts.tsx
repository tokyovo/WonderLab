// What keeps long screens short: tabs for their parts, and pages for their lists.
import { useState, type ReactNode } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { pageOf, type Page } from "./pages.ts";
import { SPACE } from "./theme.ts";
import { Button, Txt } from "./ui.tsx";

export function SectionTabs<Id extends string>({ tabs, value, onChange }: {
  tabs: readonly { readonly id: Id; readonly icon: string; readonly label: string }[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  const { locale } = useApp();
  return (
    <View accessibilityRole="tablist" accessibilityLabel={UI[locale].sections} style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
      {tabs.map(({ id, icon, label }) => (
        <Button
          key={id}
          testID={`section-${id}`}
          role="tab"
          variant="pill"
          active={id === value}
          label={`${icon} ${label}`}
          accessibilityLabel={label}
          style={{ flexGrow: 1, paddingHorizontal: SPACE.sm }}
          onPress={() => onChange(id)}
        />
      ))}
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
    <View testID={testID} style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACE.sm }}>
      <Button testID={`${testID}-previous`} label={`‹ ${t.pagePrevious}`} accessibilityLabel={t.pagePreviousLong} disabled={index === 0} onPress={() => onTurn(index - 1)} />
      <View testID={`${testID}-now`} accessible accessibilityLiveRegion="polite" accessibilityLabel={fill(t.pageNow, { n: index + 1, total: count })}>
        <Txt bold tone="muted">{`${index + 1} / ${count}`}</Txt>
      </View>
      <Button testID={`${testID}-next`} label={`${t.pageNext} ›`} accessibilityLabel={t.pageNextLong} disabled={index === count - 1} onPress={() => onTurn(index + 1)} />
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
