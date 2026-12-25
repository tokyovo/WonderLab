import {
  CATEGORIES,
  CATEGORY_LABELS,
  TOPICS,
  getTopicBySlug,
  summarizeTopic,
  type Locale,
  type TopicSummary,
} from "@wonderlab/shared";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI, discoveryCount, wonderCount } from "../../copy.ts";
import {
  applyDiscoverFilters,
  countTopicsByCategory,
  filterDiscoveries,
  pickSurpriseTopic,
  prepareCards,
  prepareSearch,
  surprisePool,
  type CategoryCounts,
  type CategoryFilter,
} from "../../discover-filters.ts";
import type { LibraryState, ListedDiscovery } from "../../discovery-library.ts";
import { DiscoveryCard, Unreachable } from "../../discovery-parts.tsx";
import { Pager, SectionTabs } from "../../page-parts.tsx";
import { pageOf } from "../../pages.ts";
import { starsWon } from "../../progress.ts";
import { fullPassport } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Heading, Illustration, PlusBadge, Stars, Txt, styles } from "../../ui.tsx";
import { refreshDiscoveries, useDiscoveryLibrary } from "../../use-discoveries.ts";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openDiscovery, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

const PAGE_SIZE = 10;

type Section = "play" | "discoveries";
type Looking = { readonly query: string; readonly category: CategoryFilter; readonly index: number };
const EVERYTHING: Looking = { query: "", category: "all", index: 0 };

type Entry = { readonly kind: "topic"; readonly topic: TopicSummary } | { readonly kind: "discovery"; readonly card: ListedDiscovery };

// Two lists to search or browse. Play has every topic in the app: one with a
// wonder opens the player and offers its article beside it, the rest open their
// article. Discoveries come from the server, which is asked only on that tab.
export default function BrowseScreen() {
  const { state, locale, theme, day } = useApp();
  const { level } = state.prefs;
  const [section, setSection] = useState<Section>("play");
  // Each list keeps its own search. A new search or category starts at its first page.
  const [looking, setLooking] = useState<Readonly<Record<Section, Looking>>>({ play: EVERYTHING, discoveries: EVERYTHING });
  const { query, category, index } = looking[section];
  const look = (change: Partial<Looking>) => setLooking({ ...looking, [section]: { query, category, index: 0, ...change } });
  const list = useRef<FlatList<Entry>>(null);
  const headerHeight = useRef(0);
  const isOpen = useIsOpen();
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
  const visible = useMemo<readonly Entry[]>(
    () => (section === "play" ? topics.map((topic) => ({ kind: "topic", topic })) : found.map((card) => ({ kind: "discovery", card }))),
    [section, topics, found],
  );
  const page = pageOf(visible, index, PAGE_SIZE);
  const turn = (next: number) => {
    look({ index: next });
    list.current?.scrollToOffset({ offset: headerHeight.current, animated: false });
  };
  const canRead = (card: ListedDiscovery) => !offline || saved.has(card.slug);
  const today = cards[day % cards.length];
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
        data={opened ? page.items : []}
        keyExtractor={(entry) => (entry.kind === "topic" ? entry.topic.slug : entry.card.slug)}
        initialNumToRender={6}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.screen, { gap: SPACE.md }]}
        renderItem={({ item }) =>
          item.kind === "topic" ? <TopicCard topic={item.topic} locked={!isOpen(item.topic.slug)} /> : <DiscoveryCard card={item.card} saved={saved.has(item.card.slug)} />
        }
        ListHeaderComponent={
          <View style={{ gap: SPACE.md }} onLayout={(event) => (headerHeight.current = event.nativeEvent.layout.height)}>
            <View testID="browse-header">
              <Heading size={28}>{t.browse}</Heading>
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
                <SearchBox label={section === "play" ? t.search : t.discoverySearch} value={query} onChange={(next) => look({ query: next })} />
                <CategoryPills value={category} counts={counts} spoken={count} onChange={(next) => look({ category: next })} />
                <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACE.sm }}>
                  <View testID="discover-result-count" accessibilityLiveRegion="polite" style={{ flexShrink: 1 }}>
                    <Txt bold tone="muted">
                      {count(locale, visible.length)}
                    </Txt>
                  </View>
                  <Button
                    testID="surprise-me-button"
                    variant="pill"
                    role="link"
                    label={`🎲 ${t.surprise}`}
                    accessibilityLabel={t.surprise}
                    accessibilityHint={section === "play" ? t.surpriseHint : t.discoverySurpriseHint}
                    onPress={surprise}
                  />
                </View>
                {section === "discoveries" && query === "" && category === "all" && today && canRead(today) ? (
                  <View testID="discovery-today" style={{ gap: SPACE.sm }}>
                    <Heading size={18}>{t.discoveryToday}</Heading>
                    <DiscoveryCard testID="discovery-today-card" card={today} saved={saved.has(today.slug)} />
                    <Heading size={18}>{t.discoveryAll}</Heading>
                  </View>
                ) : null}
              </>
            )}
          </View>
        }
        ListFooterComponent={opened ? <Pager testID="browse-pages" page={page} onTurn={turn} /> : undefined}
        ListEmptyComponent={
          opened && !empty ? (
            <Card testID="topic-list-empty">
              <Txt bold>{section === "play" ? t.noMatch : t.discoveryNoMatch}</Txt>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                <Button testID="discover-clear-filters" label={t.clearFilters} onPress={() => look(EVERYTHING)} />
              </View>
            </Card>
          ) : undefined
        }
      />
    </SafeAreaView>
  );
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
  return none ? <Txt tone="muted">{t.discoveryLoading}</Txt> : null;
}

function openTopic(slug: string) {
  if (getWonder(slug)) openPlay(slug);
  else openArticle(slug);
}

function SearchBox({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  return (
    <View
      testID="discover-search"
      style={{
        flexDirection: "row",
        alignItems: "center",
        minHeight: MIN_TOUCH,
        borderRadius: RADIUS.pill,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.highContrast ? palette.ink : palette.line,
        backgroundColor: palette.card,
      }}
    >
      <TextInput
        testID="discover-search-input"
        value={value}
        onChangeText={onChange}
        placeholder={label}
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
          paddingLeft: SPACE.lg,
          paddingRight: value ? 0 : SPACE.lg,
          ...theme.face("text"),
          fontSize: theme.size(16),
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
          <Text style={{ color: palette.ink, fontSize: theme.size(24), fontWeight: "600" }} importantForAccessibility="no">
            ×
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// One row of tabs that scrolls sideways, so pills keep their natural width at
// any font scale instead of squeezing or truncating.
function CategoryPills({
  value,
  counts,
  spoken,
  onChange,
}: {
  value: CategoryFilter;
  counts: CategoryCounts;
  spoken: (locale: Locale, count: number) => string;
  onChange: (value: CategoryFilter) => void;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  const options: readonly CategoryFilter[] = ["all", ...CATEGORIES];
  return (
    <View accessibilityRole="tablist" accessibilityLabel={t.categories} testID="category-pills">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: SPACE.sm, paddingVertical: 2, alignItems: "center" }}
      >
        {options.map((option) => {
          const name = option === "all" ? t.all : CATEGORY_LABELS[locale][option];
          const count = counts[option];
          return (
            <Button
              key={option}
              testID={`category-pill-${option}`}
              role="tab"
              variant="pill"
              active={option === value}
              label={`${name} · ${count}`}
              accessibilityLabel={`${name}, ${spoken(locale, count)}`}
              onPress={() => onChange(option)}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

function TopicCard({ topic, locked }: { topic: TopicSummary; locked: boolean }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const wonder = getWonder(topic.slug);
  // A wonder goes by its play name, as on Home and Badges, with its question below.
  const name = wonder?.title[locale] ?? topic.title;
  const question = wonder ? getTopicBySlug(topic.slug)?.content[locale].kids.title : undefined;
  const stars = starsWon(state.progress, topic.slug);
  const explored = state.passport.explored.includes(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const marks = [locked ? t.plusBadge : null, explored ? t.explored : null, saved ? t.savedLabel : null].filter((mark) => mark !== null);
  return (
    <Card style={{ padding: SPACE.md, gap: SPACE.sm }}>
      <Pressable
        testID={`topic-card-${topic.slug}`}
        accessibilityRole="link"
        accessibilityLabel={[name, ...(question ? [question] : []), CATEGORY_LABELS[locale][topic.category], ...marks].join(", ")}
        onPress={() => openTopic(topic.slug)}
        style={({ pressed }) => ({
          minHeight: MIN_TOUCH,
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "center",
          gap: SPACE.md,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <View style={{ width: theme.size(104) }}>
          <Illustration svg={topic.illustrationSvg} aspect={1.3} />
        </View>
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: theme.size(150), gap: 2 }}>
          <Txt size={13} tone="muted" bold>
            {CATEGORY_LABELS[locale][topic.category]}
          </Txt>
          <Txt size={18} bold>
            {name}
          </Txt>
          {question ? <Txt size={15}>{question}</Txt> : null}
          {locked ? <PlusBadge testID={`topic-card-plus-${topic.slug}`} /> : null}
          {stars > 0 ? <Stars stars={stars} size={16} /> : null}
          {explored || saved ? (
            <Txt size={13} tone="ok" bold>
              {[explored ? `✓ ${t.explored}` : null, saved ? `★ ${t.savedLabel}` : null].filter((mark) => mark !== null).join("  ")}
            </Txt>
          ) : null}
        </View>
      </Pressable>
      {wonder && !locked ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
          <Button
            testID={`topic-play-${topic.slug}`}
            variant="primary"
            role="link"
            label={`▶ ${t.play}`}
            accessibilityLabel={`${t.play}: ${name}`}
            style={{ flexGrow: 1 }}
            onPress={() => openPlay(topic.slug)}
          />
          <Button
            testID={`topic-read-${topic.slug}`}
            role="link"
            label={`📖 ${t.readIt}`}
            accessibilityLabel={`${t.readIt}: ${name}`}
            style={{ flexGrow: 1 }}
            onPress={() => openArticle(topic.slug)}
          />
        </View>
      ) : null}
    </Card>
  );
}
