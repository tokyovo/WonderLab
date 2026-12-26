import { CATEGORY_LABELS, type Category } from "@wonderlab/shared";
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentRef } from "react";
import { ScrollView, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import type { ListedDiscovery } from "./discovery-library.ts";
import { DiscoveryCard } from "./discovery-parts.tsx";
import { focusOn } from "./focus.ts";
import { GRID_GAP } from "./grid.ts";
import type { Awaited, OnScreen } from "./on-screen.ts";
import type { Shelf } from "./shelves.ts";
import { SPACE } from "./theme.ts";
import { Button, Heading } from "./ui.tsx";
import { useShelf } from "./use-grid.ts";
import { useOpened } from "./use-opened.ts";

// What the page's list calls a shelf when it says what is on the screen.
export const shelfKey = (category: Category) => `shelf:${category}`;

// A row of cards that scrolls sideways to the edge of the page, where the next
// card is cut off so that a reader sees there is more.
export function DiscoveryShelf({ shelf: { category, total, cards }, saved, seen, awaited, onAll }: {
  shelf: Shelf<ListedDiscovery>;
  saved: ReadonlySet<string>;
  seen: OnScreen;
  // Holds this shelf's key when a reader comes back from its whole list.
  awaited: Awaited;
  onAll: () => void;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  const { cell, columns } = useShelf(118, 2);
  const shown = useSyncExternalStore(seen.subscribe, () => seen.has(shelfKey(category)));
  // The cards out of sight come a moment later, so the first ones are not held up.
  const opened = useOpened();
  const { first, onScroll } = useFirst(cell + GRID_GAP);
  const button = useRef<ComponentRef<typeof View>>(null);
  useEffect(() => {
    if (awaited.take(shelfKey(category)) && button.current) focusOn(button.current);
  }, [awaited, category]);
  const name = CATEGORY_LABELS[locale][category];
  const all = fill(t.seeAll, { n: total });
  return (
    <View testID={`shelf-${category}`}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", columnGap: SPACE.sm }}>
        <Heading size={22}>{name}</Heading>
        <Button ref={button} testID={`shelf-all-${category}`} variant="quiet" label={all} accessibilityLabel={`${all}, ${name}`} onPress={onAll} />
      </View>
      <ScrollView
        testID={`shelf-cards-${category}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) => onScroll(nativeEvent.contentOffset.x)}
        style={{ marginHorizontal: -SPACE.lg }}
        contentContainerStyle={{ gap: GRID_GAP, paddingHorizontal: SPACE.lg }}
      >
        {(opened ? cards : cards.slice(0, columns + 1)).map((card, at) => (
          <DiscoveryCard key={card.slug} card={card} brief saved={saved.has(card.slug)} width={cell} onScreen={shown && at >= first && at <= first + columns} />
        ))}
      </ScrollView>
    </View>
  );
}

// As long as the page's own list waits, so cards that only fly past do not count.
const STAYS_MS = 150;

// The first card in sight of a row that scrolls sideways, once it stays there.
function useFirst(step: number) {
  const [first, setFirst] = useState(0);
  const passing = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const onScroll = (x: number) => {
    const at = Math.max(0, Math.floor(x / step));
    if (at === passing.current) return;
    passing.current = at;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFirst(at), STAYS_MS);
  };
  return { first, onScroll };
}
