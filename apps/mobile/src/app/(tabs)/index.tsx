import {
  CATEGORIES,
  CATEGORY_LABELS,
  type Category,
  type Prediction,
  type TopicSummary,
} from "@wonderlab/shared";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { DepthSwitcher, ReadingModeToggle } from "../../controls.tsx";
import { UI } from "../../copy.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, ChoiceGroup, Heading, Illustration, OfflineBanner, Screen, Txt } from "../../ui.tsx";
import { useLoad } from "../../use-load.ts";

type CategoryFilter = Category | "all";

// Predict -> Observe -> Explain. Explain is the reader itself, so the guess
// only tracks the pick; null means the reader has not guessed yet.
type Guess = { readonly choice: 0 | 1 | 2 } | null;

function openTopic(slug: string) {
  router.push({ pathname: "/topic/[slug]", params: { slug } });
}

export default function DiscoverScreen() {
  const { state, locale, api } = useApp();
  const { level } = state.prefs;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const t = UI[locale];

  const loadDaily = useCallback(() => api.fetchDaily({ locale, level }), [api, locale, level]);
  const loadTopics = useCallback(
    () =>
      api.fetchTopics({
        locale,
        level,
        category: category === "all" ? undefined : category,
        q: query,
      }),
    [api, locale, level, category, query],
  );
  const daily = useLoad(loadDaily);
  const topics = useLoad(loadTopics);

  return (
    <Screen testID="screen-discover">
      <View testID="discover-header" style={{ gap: SPACE.xs }}>
        <Heading size={28}>{t.brand}</Heading>
        <Txt tone="muted">{t.tagline}</Txt>
      </View>
      <ReadingModeToggle />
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

      <SearchBox value={query} onChange={setQuery} />
      <ChoiceGroup
        label={t.categories}
        testIDPrefix="category"
        value={category}
        options={[
          { value: "all" as const, label: t.all },
          ...CATEGORIES.map((id) => ({ value: id, label: CATEGORY_LABELS[locale][id] })),
        ]}
        onChange={setCategory}
      />

      {topics.kind === "loading" ? <Txt tone="muted">{t.loading}</Txt> : null}
      {topics.kind === "error" ? <Txt tone="bad">{t.error}</Txt> : null}
      {topics.kind === "ready" ? (
        <View testID="topic-list" style={{ gap: SPACE.md }}>
          <OfflineBanner source={topics.value.source} />
          {topics.value.value.length === 0 ? (
            <View testID="topic-list-empty">
              <Txt tone="muted">{t.noResults}</Txt>
            </View>
          ) : null}
          {topics.value.value.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  return (
    <TextInput
      testID="search-input"
      value={value}
      onChangeText={onChange}
      placeholder={UI[locale].search}
      placeholderTextColor={palette.muted}
      accessibilityLabel={UI[locale].search}
      returnKeyType="search"
      autoCorrect={false}
      style={{
        minHeight: MIN_TOUCH,
        borderRadius: RADIUS.pill,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.highContrast ? palette.ink : palette.line,
        backgroundColor: palette.card,
        color: palette.ink,
        paddingHorizontal: SPACE.lg,
        fontSize: theme.size(16),
      }}
    />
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

function TopicCard({ topic }: { topic: TopicSummary }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const explored = state.passport.explored.includes(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const marks = [explored ? t.explored : null, saved ? t.savedLabel : null].filter(
    (mark): mark is string => mark !== null,
  );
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
