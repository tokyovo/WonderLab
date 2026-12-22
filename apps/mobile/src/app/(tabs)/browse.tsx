import {
  CATEGORIES,
  CATEGORY_LABELS,
  TOPICS,
  summarizeTopic,
  type TopicSummary,
} from "@wonderlab/shared";
import { useCallback, useEffect, useMemo, useState } from "react";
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
  withBundled,
  type CategoryCounts,
  type CategoryFilter,
} from "../../discover-filters.ts";
import { starsOf } from "../../progress.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Heading, Illustration, OfflineBanner, PlusBadge, Stars, Txt, styles } from "../../ui.tsx";
import { useLoad } from "../../use-load.ts";
import { openArticle, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

// Every topic, to search or browse. A topic with a wonder opens the player
// and offers its article beside it. The rest open their article.
export default function BrowseScreen() {
  const { state, locale, theme, api } = useApp();
  const { level } = state.prefs;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const isOpen = useIsOpen();
  const t = UI[locale];

  // The full list loads once per locale and level; search and category filter
  // it locally, so typing is instant and works the same online and offline.
  const load = useCallback(() => api.fetchTopics({ locale, level }), [api, locale, level]);
  const topics = useLoad(load);
  const all = useMemo(
    () =>
      topics.kind === "ready"
        ? withBundled(topics.value.value, TOPICS.map((topic) => summarizeTopic(topic, locale, level)))
        : null,
    [topics, locale, level],
  );
  useEffect(() => {
    if (!all) return;
    let next = 0;
    let timer = setTimeout(function prepare() {
      const topic = all[next++];
      if (!topic) return;
      prepareSearch(topic);
      timer = setTimeout(prepare, 0);
    }, 300);
    return () => clearTimeout(timer);
  }, [all]);
  const visible = useMemo(() => (all ? applyDiscoverFilters(all, { query, category, locale }) : []), [all, query, category, locale]);
  const counts = useMemo(() => (all ? countTopicsByCategory(all) : null), [all]);
  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };
  const surprise = () => {
    const pick = pickSurpriseTopic(
      surprisePool(visible, all ?? [], (topic) => isOpen(topic.slug)),
      [...state.passport.explored, ...state.progress.finished.map((item) => item.slug)],
    );
    if (pick) openTopic(pick.slug);
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: theme.palette.paper }}>
      <FlatList
        testID="screen-browse"
        data={visible}
        keyExtractor={(topic) => topic.slug}
        initialNumToRender={6}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.screen, { gap: SPACE.md }]}
        renderItem={({ item }) => <TopicCard topic={item} locked={!isOpen(item.slug)} />}
        ListHeaderComponent={
          <View style={{ gap: SPACE.md }}>
            <View testID="browse-header">
              <Heading size={28}>{t.browse}</Heading>
            </View>
            <SearchBox value={query} onChange={setQuery} />
            <CategoryPills value={category} counts={counts} onChange={setCategory} />
            {topics.kind === "loading" ? <Txt tone="muted">{t.loading}</Txt> : null}
            {topics.kind === "error" ? <Txt tone="bad">{t.error}</Txt> : null}
            {topics.kind === "ready" ? (
              <>
                <OfflineBanner source={topics.value.source} />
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
              </>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          topics.kind === "ready" ? (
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
  counts: CategoryCounts | null;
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
          const count = counts?.[option];
          return (
            <Button
              key={option}
              testID={`category-pill-${option}`}
              role="tab"
              variant="pill"
              active={option === value}
              label={count === undefined ? name : `${name} · ${count}`}
              accessibilityLabel={count === undefined ? name : `${name}, ${wonderCount(locale, count)}`}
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
  const stars = starsOf(state.progress, topic.slug);
  const explored = state.passport.explored.includes(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const marks = [locked ? t.plusBadge : null, explored ? t.explored : null, saved ? t.savedLabel : null].filter((mark) => mark !== null);
  return (
    <Card style={{ padding: SPACE.md, gap: SPACE.sm }}>
      <Pressable
        testID={`topic-card-${topic.slug}`}
        accessibilityRole="link"
        accessibilityLabel={[topic.title, CATEGORY_LABELS[locale][topic.category], ...marks].join(", ")}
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
          <Txt size={17} bold>
            {topic.title}
          </Txt>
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
            accessibilityLabel={`${t.play}: ${topic.title}`}
            style={{ flexGrow: 1 }}
            onPress={() => openPlay(topic.slug)}
          />
          <Button
            testID={`topic-read-${topic.slug}`}
            role="link"
            label={`📖 ${t.readIt}`}
            accessibilityLabel={`${t.readIt}: ${topic.title}`}
            style={{ flexGrow: 1 }}
            onPress={() => openArticle(topic.slug)}
          />
        </View>
      ) : null}
    </Card>
  );
}
