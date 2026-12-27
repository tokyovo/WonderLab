import {
  CATEGORIES,
  CATEGORY_LABELS,
  TOPICS,
  getTopicBySlug,
  summarizeTopic,
  type Category,
  type Locale,
  type TopicSummary,
} from "@wonderlab/shared";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentRef } from "react";
import { BackHandler, FlatList, Platform, Pressable, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { Buddy } from "../../buddy.tsx";
import { UI, discoveryCount, fill, wonderCount } from "../../copy.ts";
import {
  applyDiscoverFilters,
  countTopicsByCategory,
  hasActiveFilters,
  pickSurpriseTopic,
  prepareSearch,
  surprisePool,
  type CategoryCounts,
  type CategoryFilter,
} from "../../discover-filters.ts";
import type { LibraryState, ListedDiscovery } from "../../discovery-library.ts";
import { DiscoveryCard, Unreachable } from "../../discovery-parts.tsx";
import { filterDiscoveries, prepareCards } from "../../discovery-search.ts";
import { DiscoveryShelf, shelfKey } from "../../discovery-shelf.tsx";
import { focusOn } from "../../focus.ts";
import { GRID_GAP } from "../../grid.ts";
import { Icon } from "../../icon.tsx";
import { Ideas } from "../../ideas.tsx";
import { createAwaited, createOnScreen, type Awaited, type OnScreen } from "../../on-screen.ts";
import { Pager, SectionTabs, ShowMore, WordTabs } from "../../page-parts.tsx";
import { pageOf, rowsOf, upTo } from "../../pages.ts";
import { PictureCard, PictureGrid } from "../../picture.tsx";
import { starsWon } from "../../progress.ts";
import { shelvesFor, type Shelf } from "../../shelves.ts";
import { fullPassport } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE, TEXT } from "../../theme.ts";
import { Button, Card, Cover, Heading, Mark, Stars, Title, Txt, styles } from "../../ui.tsx";
import { refreshDiscoveries, useDiscoveryLibrary } from "../../use-discoveries.ts";
import { useGrid } from "../../use-grid.ts";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openDiscovery, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

const PAGE_SIZE = 10;
// Discoveries are many, so their list grows by this many in place of turning pages.
const MORE_SIZE = 20;

type Section = "play" | "discoveries";
// `index` is the page of Play, and how often the Discoveries have grown.
type Looking = { readonly query: string; readonly category: CategoryFilter; readonly index: number };
const EVERYTHING: Looking = { query: "", category: "all", index: 0 };

type Row =
  | { readonly kind: "topics"; readonly topics: readonly TopicSummary[] }
  | { readonly kind: "discoveries"; readonly cards: readonly ListedDiscovery[] }
  | { readonly kind: "shelf"; readonly shelf: Shelf<ListedDiscovery> };

function keyOf(row: Row): string {
  if (row.kind === "shelf") return shelfKey(row.shelf.category);
  return (row.kind === "topics" ? row.topics : row.cards)[0]?.slug ?? "";
}

type Shelves = { readonly cards: readonly ListedDiscovery[]; readonly day: number; readonly offline: boolean; readonly list: readonly Shelf<ListedDiscovery>[] };

// Two lists to search or browse. Play has every topic in the app: a tap on one
// with a wonder plays it, and Read along the bottom of its card opens its
// article. The rest open their article. Discoveries come from the server, which
// is asked only on that tab. They start as shelves, one for each category, and
// become one list with a search or a category.
export default function BrowseScreen() {
  const { state, locale, theme, day } = useApp();
  const { level } = state.prefs;
  const [section, setSection] = useState<Section>("play");
  // Each list keeps its own search. A new search or category starts at its first page.
  const [looking, setLooking] = useState<Readonly<Record<Section, Looking>>>({ play: EVERYTHING, discoveries: EVERYTHING });
  const { query, category, index } = looking[section];
  const look = (change: Partial<Looking>) => setLooking({ ...looking, [section]: { query, category, index: 0, ...change } });
  const list = useRef<FlatList<Row>>(null);
  const headerHeight = useRef(0);
  // Where the shelves were left, and until when to hold that place on the way
  // back: they are drawn a few at a time, so the page is too short at first.
  const place = useRef({ offset: 0, holdUntil: 0 });
  // The category whose shelf was opened with "See all".
  const openedShelf = useRef<Category | null>(null);
  const isOpen = useIsOpen();
  const [seen] = useState(createOnScreen);
  const [awaited] = useState(createAwaited);
  // A list may not get another one of these while it is on the screen.
  const [onSeen] = useState(() => ({ viewableItems }: { viewableItems: readonly { readonly item: Row }[] }) => {
    seen.set(viewableItems.flatMap(({ item }) => (item.kind === "discoveries" ? item.cards.map((card) => card.slug) : [keyOf(item)])));
  });
  const { cell, columns } = useGrid(118, 2);
  // Alone in its row, a card lays its picture beside its words.
  const width = columns > 1 ? cell : undefined;
  const library = useDiscoveryLibrary();
  const t = UI[locale];

  const all = useMemo(() => TOPICS.map((topic) => summarizeTopic(topic, locale, level)), [locale, level]);
  const opened = useOpened();
  useEffect(() => {
    let next = 0;
    let timer = setTimeout(function prepare() {
      const topic = all[next++];
      if (!topic) return;
      prepareSearch(topic);
      timer = setTimeout(prepare, 0);
    }, 300);
    return () => clearTimeout(timer);
  }, [all]);
  // Also on coming back to this screen, which may be after the internet did.
  useFocusEffect(
    useCallback(() => {
      if (section === "discoveries") refreshDiscoveries();
    }, [section]),
  );

  const topics = useMemo(() => applyDiscoverFilters(all, { ...looking.play, locale }), [all, looking.play, locale]);
  const { saved } = library;
  const cards = library.list ?? NO_CARDS;
  const offline = library.server === "unreachable";
  // Without the internet the ones on the phone come first, or nobody would
  // find them among hundreds.
  const found = useMemo(() => {
    const matches = filterDiscoveries(cards, looking.discoveries);
    return offline ? [...matches.filter((card) => saved.has(card.slug)), ...matches.filter((card) => !saved.has(card.slug))] : matches;
  }, [cards, looking.discoveries, offline, saved]);
  useEffect(() => {
    if (section !== "discoveries") return;
    let timer = setTimeout(function prepare() {
      if (prepareCards(cards)) timer = setTimeout(prepare, 0);
    }, 300);
    return () => clearTimeout(timer);
  }, [section, cards]);
  const counts = useMemo(() => countTopicsByCategory(section === "play" ? all : cards), [section, all, cards]);
  const canRead = (card: ListedDiscovery) => !offline || saved.has(card.slug);
  const daily = cards[day % cards.length];
  const shelved = section === "discoveries" && !hasActiveFilters(looking.discoveries);
  // Today's Discovery stands above the others, so its photo is not drawn twice.
  const today = shelved && daily && canRead(daily) ? daily : null;
  // The shelves keep their order until a new day or a new list. If a card moved
  // as soon as it was opened, a reader would come back to another shelf.
  const [shelves, setShelves] = useState<Shelves | null>(null);
  if (shelves?.cards !== cards || shelves.day !== day || shelves.offline !== offline) {
    const waits = (card: ListedDiscovery) => (offline ? !saved.has(card.slug) : library.opened.has(card.slug));
    setShelves({ cards, day, offline, list: shelvesFor(cards, { day, waits, without: daily && canRead(daily) ? daily : null }) });
  }
  // Only whole rows, so nothing but the end of a list ends in a gap.
  const whole = (size: number) => size - (size % columns);
  const page = pageOf(topics, looking.play.index, whole(PAGE_SIZE));
  const shown = upTo(found, looking.discoveries.index, whole(MORE_SIZE));
  const rows: readonly Row[] =
    section === "play"
      ? rowsOf(page.items, columns).map((topics) => ({ kind: "topics", topics }))
      : shelved
        ? (shelves?.list ?? []).map((shelf) => ({ kind: "shelf", shelf }))
        : rowsOf(shown, columns).map((cards) => ({ kind: "discoveries", cards }));
  const total = section === "play" ? topics.length : found.length;
  const turn = (next: number) => {
    look({ index: next });
    list.current?.scrollToOffset({ offset: headerHeight.current, animated: false });
  };
  const showMore = () => {
    awaited.expect(found[shown.length]?.slug);
    look({ index: index + 1 });
  };
  const showAll = (chosen: Category) => {
    openedShelf.current = chosen;
    awaited.expect(found.find((card) => card.category === chosen)?.slug);
    look({ category: chosen });
    list.current?.scrollToOffset({ offset: 0, animated: false });
  };
  const listed = section === "discoveries" && !shelved;
  useFocusEffect(
    useCallback(() => {
      if (!listed || Platform.OS === "web") return;
      const back = BackHandler.addEventListener("hardwareBackPress", () => {
        if (openedShelf.current === category) awaited.expect(shelfKey(category));
        place.current.holdUntil = Date.now() + HOLD_MS;
        setLooking((now) => ({ ...now, discoveries: EVERYTHING }));
        return true;
      });
      return () => back.remove();
    }, [listed, category, awaited]),
  );
  const surprise = () => {
    if (section === "discoveries") {
      const pick = pickSurpriseTopic(surprisePool(found, cards, canRead), [...saved]);
      if (pick) openDiscovery(pick.slug);
      return;
    }
    const pick = pickSurpriseTopic(
      surprisePool(topics, all, (topic) => isOpen(topic.slug)),
      fullPassport(state).explored,
    );
    if (pick) openTopic(pick.slug);
  };

  const count = section === "play" ? wonderCount : discoveryCount;
  // Without one card there is nothing to search.
  const empty = section === "discoveries" && cards.length === 0;
  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.palette.paper }}>
      <FlatList
        ref={list}
        testID="screen-browse"
        data={opened ? rows : []}
        keyExtractor={keyOf}
        initialNumToRender={4}
        onViewableItemsChanged={onSeen}
        viewabilityConfig={SEEN}
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) => {
          if (shelved && Date.now() > place.current.holdUntil) place.current.offset = nativeEvent.contentOffset.y;
        }}
        onScrollBeginDrag={() => (place.current.holdUntil = 0)}
        onContentSizeChange={() => {
          if (shelved && Date.now() < place.current.holdUntil) list.current?.scrollToOffset({ offset: place.current.offset, animated: false });
        }}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.screen, { gap: GRID_GAP }]}
        renderItem={({ item }) =>
          item.kind === "shelf" ? (
            <DiscoveryShelf shelf={item.shelf} saved={saved} seen={seen} awaited={awaited} onAll={() => showAll(item.shelf.category)} />
          ) : (
            <View style={columns > 1 ? { flexDirection: "row", gap: GRID_GAP } : null}>
              {item.kind === "topics"
                ? item.topics.map((topic) => <TopicCard key={topic.slug} topic={topic} locked={!isOpen(topic.slug)} width={width} />)
                : item.cards.map((card) => <ListedCard key={card.slug} card={card} saved={saved.has(card.slug)} width={width} seen={seen} awaited={awaited} />)}
            </View>
          )
        }
        ListHeaderComponent={
          <View style={{ gap: SPACE.md }} onLayout={(event) => (headerHeight.current = event.nativeEvent.layout.height)}>
            <View testID="browse-header">
              <Heading size="display">{t.browse}</Heading>
            </View>
            <SectionTabs
              value={section}
              onChange={setSection}
              tabs={[
                { id: "play", label: t.play },
                { id: "discoveries", label: t.discoveries },
              ]}
            />
            {section === "discoveries" ? <DiscoveryNews library={library} /> : null}
            {empty ? null : (
              <>
                {/* No gaps: the rows under the search box are 48 high for fingers, which is space enough. */}
                <View>
                  <SearchBox label={section === "play" ? t.search : t.discoverySearch} ideas={section === "play" ? t.searchIdeas : null} value={query} onChange={(next) => look({ query: next })} />
                  <Categories value={category} counts={counts} spoken={count} onChange={(next) => look({ category: next })} />
                  <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACE.sm }}>
                    <View testID="discover-result-count" accessibilityLiveRegion="polite" style={{ flexShrink: 1 }}>
                      <Txt bold tone="muted">
                        {count(locale, total)}
                      </Txt>
                    </View>
                    <Button
                      testID="surprise-me-button"
                      variant="quiet"
                      role="link"
                      icon="dice"
                      label={t.surprise}
                      accessibilityHint={section === "play" ? t.surpriseHint : t.discoverySurpriseHint}
                      onPress={surprise}
                    />
                  </View>
                </View>
                {today ? (
                  <View testID="discovery-today" style={{ gap: SPACE.sm }}>
                    <Heading>{t.discoveryToday}</Heading>
                    <DiscoveryCard testID="discovery-today-card" card={today} saved={saved.has(today.slug)} onScreen />
                  </View>
                ) : null}
              </>
            )}
          </View>
        }
        ListFooterComponent={
          !opened || shelved ? undefined : section === "play" ? (
            <Pager testID="browse-pages" page={page} onTurn={turn} />
          ) : (
            <ShowMore testID="browse-more" shown={shown.length} total={total} step={whole(MORE_SIZE)} onMore={showMore} />
          )
        }
        ListEmptyComponent={
          opened && !empty && total === 0 ? (
            <NothingFound
              text={section === "play" ? t.noMatch : t.discoveryNoMatch}
              elsewhere={category === "all" ? 0 : (section === "play" ? applyDiscoverFilters(all, { query, category: "all", locale }) : filterDiscoveries(cards, { query, category: "all" })).length}
              onElsewhere={() => look({ category: "all" })}
              other={section === "play" ? t.searchDiscoveries : t.searchPlay}
              onOther={() => {
                const other = section === "play" ? "discoveries" : "play";
                setLooking({ ...looking, [other]: { ...EVERYTHING, query } });
                setSection(other);
              }}
              onClear={() => look(EVERYTHING)}
            />
          ) : undefined
        }
      />
    </SafeAreaView>
  );
}

// Says what to try, and gives something to tap. The other list comes with the
// same words, because Discoveries has far more topics than Play.
function NothingFound({ text, elsewhere, onElsewhere, other, onOther, onClear }: { text: string; elsewhere: number; onElsewhere: () => void; other: string; onOther: () => void; onClear: () => void }) {
  const t = UI[useApp().locale];
  return (
    <View style={{ gap: SPACE.xl }}>
      <Card testID="topic-list-empty">
        <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
          <Buddy size={56} mood="think" />
          <View style={{ flex: 1 }}>
            <Title>{text}</Title>
            <Txt tone="muted">{t.searchTip}</Txt>
          </View>
        </View>
        {elsewhere > 0 ? <Button testID="discover-all-categories" icon="search" label={fill(t.searchAll, { n: elsewhere })} onPress={onElsewhere} /> : null}
        <Button testID="discover-other-list" icon="search" label={other} onPress={onOther} />
        <Button testID="discover-clear-filters" variant="quiet" icon="close" label={t.clearFilters} onPress={onClear} />
      </Card>
      <Ideas />
    </View>
  );
}

const HOLD_MS = 1500;

// A card that only flies past in a quick scroll does not count.
const SEEN = { itemVisiblePercentThreshold: 10, minimumViewTime: 150 };

function ListedCard({ card, saved, width, seen, awaited }: { card: ListedDiscovery; saved: boolean; width: number | undefined; seen: OnScreen; awaited: Awaited }) {
  const onScreen = useSyncExternalStore(seen.subscribe, () => seen.has(card.slug));
  const face = useRef<ComponentRef<typeof View>>(null);
  useEffect(() => {
    if (awaited.take(card.slug) && face.current) focusOn(face.current);
  }, [awaited, card.slug]);
  return <DiscoveryCard card={card} saved={saved} width={width} onScreen={onScreen} face={face} />;
}

const NO_CARDS: readonly ListedDiscovery[] = [];

// What to say above the Discoveries: nothing at all when they are here and new.
function DiscoveryNews({ library: { list, server, asking, saved } }: { library: LibraryState }) {
  const { locale } = useApp();
  const t = UI[locale];
  const none = !list?.length;
  if (server === "unreachable" || (server === "reached" && none)) {
    const body = none ? t.discoveryUnreachableNone : list.some((card) => saved.has(card.slug)) ? t.discoveryUnreachableSaved : null;
    return <Unreachable testID="discoveries-unreachable" title={t.discoveryUnreachable} body={body} asking={asking} onRetry={refreshDiscoveries} />;
  }
  return none ? <Coming /> : null;
}

// Holds the places of the first cards while they are on their way.
function Coming() {
  const { locale, theme } = useApp();
  const { cell, columns } = useGrid(118, 2);
  return (
    <View style={{ gap: SPACE.md }}>
      <Txt tone="muted">{UI[locale].discoveryLoading}</Txt>
      <PictureGrid>
        {Array.from({ length: columns * 2 }, (_, at) => (
          <View key={at} style={{ width: cell, height: theme.size(190), borderRadius: RADIUS.md, backgroundColor: theme.palette.well }} />
        ))}
      </PictureGrid>
    </View>
  );
}

function openTopic(slug: string) {
  if (getWonder(slug)) openPlay(slug);
  else openArticle(slug);
}

function SearchBox({ label, ideas, value, onChange }: { label: string; ideas: string | null; value: string; onChange: (value: string) => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  return (
    <View
      testID="discover-search"
      style={{ ...theme.surface, flexDirection: "row", alignItems: "center", minHeight: MIN_TOUCH, paddingLeft: SPACE.lg }}
    >
      <Icon name="search" size={theme.size(20)} tone="muted" />
      <TextInput
        testID="discover-search-input"
        value={value}
        onChangeText={onChange}
        // A few words to try, when they fit.
        placeholder={ideas && theme.size(10) === 10 ? ideas : label}
        placeholderTextColor={palette.muted}
        accessibilityLabel={label}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: MIN_TOUCH,
          color: palette.ink,
          paddingLeft: SPACE.sm,
          paddingRight: value ? 0 : SPACE.lg,
          ...theme.face("text"),
          fontSize: theme.size(TEXT.body),
        }}
      />
      {value ? (
        <Pressable
          testID="discover-search-clear"
          accessibilityRole="button"
          accessibilityLabel={t.clearSearch}
          onPress={() => onChange("")}
          hitSlop={4}
          style={({ pressed }) => ({
            minWidth: MIN_TOUCH,
            minHeight: MIN_TOUCH,
            alignItems: "center",
            justifyContent: "center",
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Icon name="close" size={theme.size(20)} />
        </Pressable>
      ) : null}
    </View>
  );
}

function Categories({ value, counts, spoken, onChange }: {
  value: CategoryFilter;
  counts: CategoryCounts;
  spoken: (locale: Locale, count: number) => string;
  onChange: (value: CategoryFilter) => void;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  const options: readonly CategoryFilter[] = ["all", ...CATEGORIES];
  return (
    <View testID="category-pills">
      <WordTabs
        testID="category-pill"
        label={t.categories}
        value={value}
        onChange={onChange}
        tabs={options.map((id) => {
          const label = id === "all" ? t.all : CATEGORY_LABELS[locale][id];
          return { id, label, accessibilityLabel: `${label}, ${spoken(locale, counts[id])}` };
        })}
      />
    </View>
  );
}

function TopicCard({ topic, locked, width }: { topic: TopicSummary; locked: boolean; width: number | undefined }) {
  const { state, locale } = useApp();
  const t = UI[locale];
  const wonder = getWonder(topic.slug);
  // A wonder goes by its play name, as on Home and Badges, with its question below.
  const name = wonder?.title[locale] ?? topic.title;
  const question = wonder ? getTopicBySlug(topic.slug)?.content[locale].kids.title : undefined;
  const stars = starsWon(state.progress, topic.slug);
  const explored = state.passport.explored.includes(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const marks = [
    locked ? t.plusBadge : null,
    stars > 0 ? fill(t.starsLabel, { n: stars }) : null,
    explored ? t.explored : null,
    saved ? t.savedLabel : null,
  ].filter((mark) => mark !== null);
  const does = wonder ? t.play : t.readIt;
  return (
    <PictureCard
      testID={`topic-card-${topic.slug}`}
      art={<Cover slug={topic.slug} />}
      title={name}
      note={question}
      mark={wonder ? "play" : "book"}
      locked={locked}
      width={width}
      accessibilityLabel={[locked ? name : `${does}: ${name}`, ...(question ? [question] : []), CATEGORY_LABELS[locale][topic.category], ...marks].join(", ")}
      onPress={() => openTopic(topic.slug)}
      action={
        wonder && !locked ? (
          <Button
            testID={`topic-read-${topic.slug}`}
            variant="quiet"
            role="link"
            icon="book"
            label={t.readIt}
            accessibilityLabel={`${t.readIt}: ${name}`}
            onPress={() => openArticle(topic.slug)}
          />
        ) : null
      }
    >
      {stars > 0 ? <Stars stars={stars} size={16} /> : null}
      {explored && stars === 0 ? <Mark icon="check" label={t.explored} /> : null}
      {saved ? <Mark icon="star" filled label={t.savedLabel} /> : null}
    </PictureCard>
  );
}
