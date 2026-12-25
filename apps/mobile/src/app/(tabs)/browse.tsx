import {
  CATEGORIES,
  CATEGORY_LABELS,
  TOPICS,
  getTopicBySlug,
  summarizeTopic,
  type TopicSummary,
} from "@wonderlab/shared";
import { useEffect, useMemo, useRef, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI, wonderCount } from "../../copy.ts";
import {
  applyDiscoverFilters,
  countTopicsByCategory,
  pickSurpriseTopic,
  prepareSearch,
  surprisePool,
  type CategoryCounts,
  type CategoryFilter,
} from "../../discover-filters.ts";
import { Pager } from "../../page-parts.tsx";
import { pageOf } from "../../pages.ts";
import { starsWon } from "../../progress.ts";
import { fullPassport } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Heading, Illustration, PlusBadge, Stars, Txt, styles } from "../../ui.tsx";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

const PAGE_SIZE = 10;

// Every topic, to search or browse. A topic with a wonder opens the player
// and offers its article beside it. The rest open their article.
export default function BrowseScreen() {
  const { state, locale, theme } = useApp();
  const { level } = state.prefs;
  // A new search or category starts at its first page.
  const [{ query, category, index }, setView] = useState<{ query: string; category: CategoryFilter; index: number }>({ query: "", category: "all", index: 0 });
  const setQuery = (next: string) => setView({ query: next, category, index: 0 });
  const setCategory = (next: CategoryFilter) => setView({ query, category: next, index: 0 });
  const list = useRef<FlatList<TopicSummary>>(null);
  const headerHeight = useRef(0);
  const isOpen = useIsOpen();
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
  const visible = useMemo(() => applyDiscoverFilters(all, { query, category, locale }), [all, query, category, locale]);
  const counts = useMemo(() => countTopicsByCategory(all), [all]);
  const page = pageOf(visible, index, PAGE_SIZE);
  const turn = (next: number) => {
    setView({ query, category, index: next });
    list.current?.scrollToOffset({ offset: headerHeight.current, animated: false });
  };
  const clearFilters = () => setView({ query: "", category: "all", index: 0 });
  const surprise = () => {
    const pick = pickSurpriseTopic(
      surprisePool(visible, all, (topic) => isOpen(topic.slug)),
      fullPassport(state).explored,
    );
    if (pick) openTopic(pick.slug);
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.palette.paper }}>
      <FlatList
        ref={list}
        testID="screen-browse"
        data={opened ? page.items : []}
        keyExtractor={(topic) => topic.slug}
        initialNumToRender={6}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.screen, { gap: SPACE.md }]}
        renderItem={({ item }) => <TopicCard topic={item} locked={!isOpen(item.slug)} />}
        ListHeaderComponent={
          <View style={{ gap: SPACE.md }} onLayout={(event) => (headerHeight.current = event.nativeEvent.layout.height)}>
            <View testID="browse-header">
              <Heading size={28}>{t.browse}</Heading>
            </View>
            <SearchBox value={query} onChange={setQuery} />
            <CategoryPills value={category} counts={counts} onChange={setCategory} />
            <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACE.sm }}>
              <View testID="discover-result-count" accessibilityLiveRegion="polite" style={{ flexShrink: 1 }}>
                <Txt bold tone="muted">
                  {wonderCount(locale, visible.length)}
                </Txt>
              </View>
              <Button
                testID="surprise-me-button"
                variant="pill"
                role="link"
                label={`🎲 ${t.surprise}`}
                accessibilityLabel={t.surprise}
                accessibilityHint={t.surpriseHint}
                onPress={surprise}
              />
            </View>
          </View>
        }
        ListFooterComponent={opened ? <Pager testID="browse-pages" page={page} onTurn={turn} /> : undefined}
        ListEmptyComponent={
          opened ? (
            <Card testID="topic-list-empty">
              <Txt bold>{t.noMatch}</Txt>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                <Button testID="discover-clear-filters" label={t.clearFilters} onPress={clearFilters} />
              </View>
            </Card>
          ) : undefined
        }
      />
    </SafeAreaView>
  );
}

function openTopic(slug: string) {
  if (getWonder(slug)) openPlay(slug);
  else openArticle(slug);
}

function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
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
        placeholder={t.search}
        placeholderTextColor={palette.muted}
        accessibilityLabel={t.search}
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
  onChange,
}: {
  value: CategoryFilter;
  counts: CategoryCounts;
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
              accessibilityLabel={`${name}, ${wonderCount(locale, count)}`}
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
