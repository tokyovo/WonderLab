import {
  CATEGORIES,
  CATEGORY_LABELS,
  topicAccess,
  type Prediction,
  type TopicSummary,
} from "@wonderlab/shared";
import { router } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { DepthSwitcher, ReadingModeToggle } from "../../controls.tsx";
import { UI, wonderCount } from "../../copy.ts";
import {
  applyDiscoverFilters,
  countTopicsByCategory,
  pickSurpriseTopic,
  surprisePool,
  type CategoryCounts,
  type CategoryFilter,
} from "../../discover-filters.ts";
import { PlayStrip } from "../../play/player.tsx";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Heading, Illustration, OfflineBanner, PlusBadge, Screen, Txt } from "../../ui.tsx";
import { useLoad } from "../../use-load.ts";

// Predict -> Observe -> Explain. Explain is the reader itself, so the guess
// only tracks the pick; null means the reader has not guessed yet.
type Guess = { readonly choice: 0 | 1 | 2 } | null;

function openTopic(slug: string) {
  router.push({ pathname: "/topic/[slug]", params: { slug } });
}

// A new day starts the screen over, so the Today's Wonder it shows is always
// the one the reader opens for free.
export default function DiscoverScreen() {
  const { today } = useApp();
  return <Discover key={today} />;
}

function Discover() {
  const { state, locale, api, plus } = useApp();
  const { level } = state.prefs;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const t = UI[locale];

  const loadDaily = useCallback(() => api.fetchDaily({ locale, level }), [api, locale, level]);
  // The full list loads once per locale and level; search and category filter
  // it locally, so typing is instant and works the same online and offline.
  const loadTopics = useCallback(() => api.fetchTopics({ locale, level }), [api, locale, level]);
  const daily = useLoad(loadDaily);
  const topics = useLoad(loadTopics);
  const all = topics.kind === "ready" ? topics.value.value : null;
  const visible = useMemo(
    () => (all ? applyDiscoverFilters(all, { query, category, locale }) : []),
    [all, query, category, locale],
  );
  const counts = useMemo(() => (all ? countTopicsByCategory(all) : null), [all]);
  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };
  const hasPlus = plus.kind === "owned";
  const dailySlug = daily.kind === "ready" ? daily.value.value.topic.slug : null;
  const isOpen = (topic: TopicSummary) => topicAccess(topic.slug, hasPlus, dailySlug) === "open";
  const surprise = () => {
    const pick = pickSurpriseTopic(surprisePool(visible, all ?? [], isOpen), state.passport.explored);
    if (pick) openTopic(pick.slug);
  };

  return (
    <Screen testID="screen-discover">
      <View testID="discover-header" style={{ gap: SPACE.xs }}>
        <Heading size={28}>{t.brand}</Heading>
        <Txt tone="muted">{t.tagline}</Txt>
      </View>
      <ReadingModeToggle />
      <PlayStrip />
      <DepthSwitcher />

      {daily.kind === "ready" ? (
        <TodayCard
          key={`${daily.value.value.topic.slug}:${locale}:${level}`}
          topic={daily.value.value.topic}
          prediction={daily.value.value.prediction}
        />
      ) : (
        <View testID={daily.kind === "loading" ? "today-loading" : "today-error"}>
          <Txt tone="muted">{daily.kind === "loading" ? t.loading : t.error}</Txt>
        </View>
      )}

      {hasPlus ? null : <PlusCard />}

      <SearchBox value={query} onChange={setQuery} />
      <CategoryPills value={category} counts={counts} onChange={setCategory} />

      {topics.kind === "loading" ? <Txt tone="muted">{t.loading}</Txt> : null}
      {topics.kind === "error" ? <Txt tone="bad">{t.error}</Txt> : null}
      {topics.kind === "ready" ? (
        <View testID="topic-list" style={{ gap: SPACE.md }}>
          <OfflineBanner source={topics.value.source} />
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: SPACE.sm,
            }}
          >
            <View testID="discover-result-count" accessibilityLiveRegion="polite" style={{ flexShrink: 1 }}>
              <Txt bold tone="muted">
                {wonderCount(locale, visible.length)}
              </Txt>
            </View>
            <Button
              testID="surprise-me-button"
              variant="primary"
              role="link"
              label={`✦ ${t.surprise}`}
              accessibilityLabel={t.surprise}
              accessibilityHint={t.surpriseHint}
              disabled={(all ?? []).length === 0}
              onPress={surprise}
            />
          </View>
          {visible.length === 0 ? (
            <Card testID="topic-list-empty">
              <Txt bold>{t.noMatch}</Txt>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                <Button testID="discover-clear-filters" label={t.clearFilters} onPress={clearFilters} />
              </View>
            </Card>
          ) : null}
          {visible.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} locked={!isOpen(topic)} />
          ))}
        </View>
      ) : null}
    </Screen>
  );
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

function TodayCard({ topic, prediction }: { topic: TopicSummary; prediction: Prediction }) {
  const { locale } = useApp();
  const [guess, setGuess] = useState<Guess>(null);
  const t = UI[locale];
  const quiz = prediction[locale];
  return (
    <Card testID="today-card">
      <Txt size={13} tone="brand" bold>
        {t.today}
      </Txt>
      <Illustration svg={topic.illustrationSvg} />
      <Heading size={22}>{topic.title}</Heading>
      <Txt tone="muted">{topic.dek}</Txt>

      <Txt size={13} tone="brand" bold>
        {t.guessFirst}
      </Txt>
      <Txt bold>{quiz.question}</Txt>
      <View accessibilityRole="radiogroup" accessibilityLabel={quiz.question} style={{ gap: SPACE.sm }}>
        {quiz.choices.map((choice, index) => (
          <Button
            key={choice}
            testID={`guess-option-${index}`}
            role="radio"
            label={choice}
            active={guess?.choice === index}
            disabled={guess !== null}
            onPress={() => setGuess({ choice: index as 0 | 1 | 2 })}
          />
        ))}
      </View>
      {guess ? (
        <View testID="guess-result" accessibilityLiveRegion="polite" style={{ gap: SPACE.xs }}>
          <Txt bold tone={guess.choice === quiz.correctIndex ? "ok" : "bad"}>
            {guess.choice === quiz.correctIndex ? t.correct : t.incorrect}
          </Txt>
          <Txt>{quiz.explanation}</Txt>
        </View>
      ) : null}
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        <Button
          testID="today-read"
          variant="primary"
          role="link"
          label={guess ? t.diveIn : t.read}
          onPress={() => openTopic(topic.slug)}
        />
        {guess ? null : <Button testID="today-skip" role="link" label={t.skipGuess} onPress={() => openTopic(topic.slug)} />}
      </View>
    </Card>
  );
}

function PlusCard() {
  const { locale, plus } = useApp();
  const t = UI[locale];
  return (
    <Card testID="plus-card">
      <Txt bold>{t.plus}</Txt>
      <Txt tone="muted">{plus.kind === "pending" ? t.plusPending : t.plusCardBody}</Txt>
      <Button testID="plus-card-open" role="link" label={t.plusCardOpen} onPress={() => router.push("/plus")} />
    </Card>
  );
}

function TopicCard({ topic, locked }: { topic: TopicSummary; locked: boolean }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const explored = state.passport.explored.includes(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const marks = [
    locked ? t.plusBadge : null,
    explored ? t.explored : null,
    saved ? t.savedLabel : null,
  ].filter((mark): mark is string => mark !== null);
  return (
    <Pressable
      testID={`topic-card-${topic.slug}`}
      accessibilityRole="link"
      accessibilityLabel={[topic.title, CATEGORY_LABELS[locale][topic.category], ...marks].join(", ")}
      onPress={() => openTopic(topic.slug)}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1, minHeight: MIN_TOUCH })}
    >
      <Card>
        <Illustration svg={topic.illustrationSvg} aspect={2.4} />
        <Txt size={13} tone="muted" bold>
          {CATEGORY_LABELS[locale][topic.category]}
          {saved ? `  ·  ${t.savedLabel}` : ""}
        </Txt>
        <Txt size={18} bold>
          {topic.title}
        </Txt>
        <Txt tone="muted">{topic.dek}</Txt>
        {locked ? <PlusBadge testID={`topic-card-plus-${topic.slug}`} /> : null}
        {explored ? (
          <View
            testID={`topic-card-explored-${topic.slug}`}
            style={{
              alignSelf: "flex-start",
              borderRadius: RADIUS.pill,
              paddingHorizontal: SPACE.sm,
              paddingVertical: 2,
              backgroundColor: theme.palette.ok,
            }}
          >
            <Txt size={12} tone="onBrand" bold>
              ✓ {t.explored}
            </Txt>
          </View>
        ) : null}
      </Card>
    </Pressable>
  );
}
