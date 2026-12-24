import {
  CATEGORY_LABELS,
  TOPICS,
  getRelatedTopics,
  isTopicSlug,
  nextDepthLevel,
  type DepthLevel,
  type Locale,
  type Quiz,
  type Topic,
  type TopicSlug,
  type TryAtHome,
} from "@wonderlab/shared";
import { router, useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, Share, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { coReadContent, readerNarrationScript, resolveCoReadLocales, type CoReadLocales } from "../../co-read.ts";
import { ListenBar, useNarration } from "../../listen-bar.tsx";
import { speakingIndex } from "../../narration.ts";
import { topicDeepLink } from "../../config.ts";
import { ComfortPanel, DepthSwitcher, ReadingModeToggle } from "../../controls.tsx";
import { UI } from "../../copy.ts";
import { isWordSaved } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, ChoiceGroup, Heading, Illustration, OfflineBanner, Screen, Txt } from "../../ui.tsx";
import { useLoad } from "../../use-load.ts";
import { TopicWidget } from "../../widget-view.tsx";

export default function TopicScreen() {
  const params = useLocalSearchParams<{ slug?: string }>();
  const slug = typeof params.slug === "string" && isTopicSlug(params.slug) ? params.slug : null;
  return slug ? <TopicLoader slug={slug} /> : <NotFound />;
}

function NotFound() {
  const { locale } = useApp();
  return (
    <Screen testID="screen-reader-not-found" edges={["bottom"]}>
      <Txt>{UI[locale].notFound}</Txt>
    </Screen>
  );
}

function TopicLoader({ slug }: { slug: TopicSlug }) {
  const { api, locale } = useApp();
  const load = useCallback(() => api.fetchTopic(slug), [api, slug]);
  const result = useLoad(load);
  if (result.kind === "loading") {
    return (
      <Screen testID="screen-reader-loading" edges={["bottom"]}>
        <Txt tone="muted">{UI[locale].loading}</Txt>
      </Screen>
    );
  }
  if (result.kind === "error" || result.value === null) return <NotFound />;
  return (
    <Screen testID="screen-reader" edges={["bottom"]}>
      <OfflineBanner source={result.value.source} />
      <Reader topic={result.value.value} />
    </Screen>
  );
}

function Reader({ topic }: { topic: Topic }) {
  const { state, dispatch, locale } = useApp();
  const { level, readingMode, coRead, coReadChildLocale, coReadAdultLocale } = state.prefs;
  const [comfortOpen, setComfortOpen] = useState(false);
  const t = UI[locale];
  const variant = topic.content[locale][level];
  const saved = state.savedSlugs.includes(topic.slug);
  const next = nextDepthLevel(level);
  const coLocales = resolveCoReadLocales({ child: coReadChildLocale, adult: coReadAdultLocale }, locale);
  const script = useMemo(
    () =>
      readerNarrationScript(
        topic,
        coRead
          ? { coRead: true, childLocale: coLocales.child }
          : { coRead: false, locale, level, readingMode },
      ),
    [topic, coRead, coLocales.child, locale, level, readingMode],
  );
  const narration = useNarration(script.key, script.locale, script.paragraphs, state.prefs.narrationRate);
  const speaking = speakingIndex(narration.state);

  useEffect(() => {
    dispatch({ type: "recordVisit", slug: topic.slug, level });
  }, [dispatch, topic.slug, level]);

  function share() {
    void Share.share({
      title: variant.title,
      message: `${variant.title}\n${variant.dek}\n${topicDeepLink(topic.slug)}`,
    }).catch(() => undefined);
  }

  return (
    <View style={{ gap: SPACE.lg }}>
      <Stack.Screen options={{ title: variant.title }} />
      <Illustration svg={topic.illustrationSvg} />
      <View testID="reader-header" style={{ gap: SPACE.sm }}>
        <Heading size={26}>{variant.title}</Heading>
        <Txt size={18} tone="muted">
          {variant.dek}
        </Txt>
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        <Button
          testID="bookmark-toggle"
          role="switch"
          label={saved ? t.savedLabel : t.save}
          active={saved}
          onPress={() => dispatch({ type: "toggleSaved", slug: topic.slug })}
        />
        <Button testID="share-button" label={t.share} onPress={share} />
        <Button
          testID="comfort-toggle"
          label={t.comfort}
          active={comfortOpen}
          role="switch"
          onPress={() => setComfortOpen((open) => !open)}
        />
        <Button
          testID="coread-toggle"
          role="switch"
          label={t.coread}
          active={coRead}
          onPress={() => dispatch({ type: "setCoRead", on: !coRead })}
        />
      </View>
      {comfortOpen ? (
        <Card>
          <ComfortPanel />
        </Card>
      ) : null}

      <ReadingModeToggle />
      <DepthSwitcher />

      <ListenBar narration={narration} />

      {coRead ? (
        <CoReadPanel topic={topic} locales={coLocales} speaking={speaking} />
      ) : readingMode === "parallel" ? (
        <ParallelBody topic={topic} level={level} speaking={{ locale, index: speaking }} />
      ) : (
        <Body paragraphs={script.paragraphs} speaking={speaking} />
      )}

      {/* As on the web, the widget follows the body in every view, co-read
          included: it sits after the co-read panel, never inside it. */}
      {topic.widgetId ? <TopicWidget key={topic.slug} widgetId={topic.widgetId} /> : null}

      <Card testID="reader-takeaways">
        <Heading size={18}>{t.takeaways}</Heading>
        {variant.keyTakeaways.map((item) => (
          <Txt key={item}>• {item}</Txt>
        ))}
      </Card>

      <Card testID="reader-did-you-know">
        <Heading size={18}>{t.didYouKnow}</Heading>
        <Txt>{variant.didYouKnow}</Txt>
      </Card>

      <Vocabulary topic={topic} />
      <MythCard key={`myth:${locale}`} topic={topic} locale={locale} />
      <LevelExtras topic={topic} locale={locale} level={level} />
      <QuizCard key={`quiz:${locale}:${level}`} quiz={variant.quiz} />

      {next ? (
        <Button
          testID="climb-next-level"
          variant="primary"
          label={t.climb}
          onPress={() => dispatch({ type: "setLevel", level: next })}
        />
      ) : null}

      <Related topic={topic} onOpen={narration.stop} />
    </View>
  );
}

// One body paragraph. The paragraph being read aloud gets a brand rule and a
// card background; high contrast uses a heavier ink rule instead of tint.
function Paragraph({
  testID,
  text,
  speaking,
  tone = "ink",
}: {
  testID: string;
  text: string;
  speaking: boolean;
  tone?: "ink" | "brand";
}) {
  const { theme } = useApp();
  const { palette } = theme;
  return (
    <View
      testID={testID}
      style={{
        borderLeftWidth: speaking ? (theme.highContrast ? 6 : 4) : 0,
        borderLeftColor: theme.highContrast ? palette.ink : palette.brand,
        backgroundColor: speaking ? palette.card : "transparent",
        paddingLeft: speaking ? SPACE.md : 0,
        paddingVertical: speaking ? SPACE.xs : 0,
        borderRadius: speaking ? RADIUS.sm : 0,
      }}
    >
      <Txt size={18} tone={tone} bold={speaking && theme.highContrast}>
        {text}
      </Txt>
    </View>
  );
}

function Body({ paragraphs, speaking }: { paragraphs: readonly string[]; speaking: number | null }) {
  return (
    <View testID="reader-body" style={{ gap: SPACE.md }}>
      {paragraphs.map((paragraph, index) => (
        <Paragraph
          key={paragraph}
          testID={`reader-paragraph-${index}`}
          text={paragraph}
          speaking={speaking === index}
        />
      ))}
    </View>
  );
}

// EN and VI paragraphs paired in reading order. Bodies can differ in paragraph
// count, so the longer side keeps its tail instead of being dropped.
// Narration reads the interface language, so only that side highlights.
function ParallelBody({
  topic,
  level,
  speaking,
}: {
  topic: Topic;
  level: DepthLevel;
  speaking: { readonly locale: Locale; readonly index: number | null };
}) {
  const en = topic.content.en[level].body.split("\n\n");
  const vi = topic.content.vi[level].body.split("\n\n");
  const rows = Array.from({ length: Math.max(en.length, vi.length) }, (_, index) => ({
    en: en[index],
    vi: vi[index],
  }));
  return (
    <View testID="reader-body-parallel" style={{ gap: SPACE.lg }}>
      <Heading size={18}>{topic.content.vi[level].title}</Heading>
      {rows.map((row, index) => (
        <View key={index} style={{ gap: SPACE.xs }}>
          {row.en ? (
            <Paragraph
              testID={`reader-paragraph-en-${index}`}
              text={row.en}
              speaking={speaking.locale === "en" && speaking.index === index}
            />
          ) : null}
          {row.vi ? (
            <Paragraph
              testID={`reader-paragraph-vi-${index}`}
              text={row.vi}
              tone="brand"
              speaking={speaking.locale === "vi" && speaking.index === index}
            />
          ) : null}
        </View>
      ))}
    </View>
  );
}

const LOCALE_OPTIONS = [
  { value: "en", label: "EN", accessibilityLabel: "English" },
  { value: "vi", label: "VI", accessibilityLabel: "Tiếng Việt" },
] as const satisfies readonly { value: Locale; label: string; accessibilityLabel: string }[];

// Co-read: the child's Kids body above the grown-up's Everyday Adult body and
// the talk-together prompts, stacked for a phone. Narration reads the child
// side, so only its paragraphs highlight.
function CoReadPanel({
  topic,
  locales,
  speaking,
}: {
  topic: Topic;
  locales: CoReadLocales;
  speaking: number | null;
}) {
  const { dispatch, locale } = useApp();
  const t = UI[locale];
  const content = coReadContent(topic, locales);
  return (
    <View testID="coread-panel" style={{ gap: SPACE.lg }}>
      <Card testID="coread-child">
        <Txt size={13} tone="muted" bold>
          {t.childRead}
        </Txt>
        <ChoiceGroup
          label={t.childRead}
          testIDPrefix="coread-child"
          value={locales.child}
          options={LOCALE_OPTIONS}
          onChange={(next) => dispatch({ type: "setCoReadChildLocale", locale: next })}
        />
        <View testID="coread-child-title">
          <Heading size={22}>{content.child.title}</Heading>
        </View>
        {content.child.paragraphs.map((paragraph, index) => (
          <Paragraph
            key={paragraph}
            testID={`coread-child-paragraph-${index}`}
            text={paragraph}
            speaking={speaking === index}
          />
        ))}
      </Card>

      <Card testID="coread-adult">
        <Txt size={13} tone="muted" bold>
          {t.adultRead}
        </Txt>
        <ChoiceGroup
          label={t.adultRead}
          testIDPrefix="coread-adult"
          value={locales.adult}
          options={LOCALE_OPTIONS}
          onChange={(next) => dispatch({ type: "setCoReadAdultLocale", locale: next })}
        />
        <View testID="coread-adult-title">
          <Heading size={20}>{content.adult.title}</Heading>
        </View>
        {content.adult.paragraphs.map((paragraph, index) => (
          <Paragraph key={paragraph} testID={`coread-adult-paragraph-${index}`} text={paragraph} speaking={false} />
        ))}
        <View testID="coread-prompts" style={{ gap: SPACE.sm }}>
          <Heading size={18}>{t.prompts}</Heading>
          {content.prompts.map((prompt, index) => (
            <View key={prompt} testID={`coread-prompt-${index}`}>
              <Txt size={18}>• {prompt}</Txt>
            </View>
          ))}
        </View>
      </Card>
    </View>
  );
}

function Vocabulary({ topic }: { topic: Topic }) {
  const { state, dispatch, locale, theme } = useApp();
  const [peek, setPeek] = useState<string | null>(null);
  const t = UI[locale];
  const open = topic.vocabulary.find((term) => term.id === peek);
  return (
    <Card testID="reader-vocab">
      <Heading size={18}>{t.vocab}</Heading>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        {topic.vocabulary.map((term) => (
          <Button
            key={term.id}
            testID={`vocab-chip-${term.id}`}
            variant="pill"
            role="button"
            label={term.term[locale]}
            active={peek === term.id}
            accessibilityHint={term.explanation[locale]}
            onPress={() => setPeek((current) => (current === term.id ? null : term.id))}
          />
        ))}
      </View>
      {open ? (
        <View
          testID="vocab-peek"
          accessibilityLiveRegion="polite"
          style={{
            gap: SPACE.sm,
            padding: SPACE.md,
            borderRadius: RADIUS.sm,
            borderWidth: theme.highContrast ? 2 : 1,
            borderColor: theme.palette.brand,
          }}
        >
          <Txt bold>
            {open.term.en} · {open.term.vi}
          </Txt>
          <Txt>{open.explanation[locale]}</Txt>
          {isWordSaved(state.savedWords, { id: open.id, slug: topic.slug }) ? (
            <View testID="vocab-saved">
              <Txt tone="ok" bold>
                ✓ {t.savedWord}
              </Txt>
            </View>
          ) : (
            <Button
              testID="vocab-save"
              label={t.saveWord}
              onPress={() =>
                dispatch({
                  type: "saveWord",
                  word: { id: open.id, slug: topic.slug, termEn: open.term.en, termVi: open.term.vi },
                })
              }
            />
          )}
        </View>
      ) : null}
    </Card>
  );
}

function MythCard({ topic, locale }: { topic: Topic; locale: Locale }) {
  const [side, setSide] = useState<"myth" | "reality">("myth");
  const t = UI[locale];
  const copy = topic.mythReality[locale];
  return (
    <Card testID="reader-myth">
      <Txt size={13} tone={side === "myth" ? "bad" : "ok"} bold>
        {side === "myth" ? t.myth : t.reality}
      </Txt>
      <View testID={`myth-side-${side}`} accessibilityLiveRegion="polite">
        <Txt size={18}>{side === "myth" ? copy.myth : copy.reality}</Txt>
      </View>
      <Button
        testID="myth-flip"
        label={side === "myth" ? t.flipMyth : t.flipBack}
        accessibilityLabel={`${side === "myth" ? t.myth : t.reality}. ${side === "myth" ? t.flipMyth : t.flipBack}`}
        onPress={() => setSide((current) => (current === "myth" ? "reality" : "myth"))}
      />
    </Card>
  );
}

function LevelExtras({ topic, locale, level }: { topic: Topic; locale: Locale; level: DepthLevel }) {
  switch (level) {
    case "kids":
    case "explorer":
      return <TryAtHomeCard locale={locale} value={topic.content[locale][level].tryAtHome} />;
    case "deep_dive":
      return <OpenQuestions locale={locale} questions={topic.content[locale].deep_dive.openQuestions} />;
    case "adult":
      return null;
    default: {
      const exhaustive: never = level;
      return exhaustive;
    }
  }
}

function TryAtHomeCard({ locale, value }: { locale: Locale; value: TryAtHome }) {
  const t = UI[locale];
  return (
    <Card testID="reader-try-at-home">
      <Txt size={13} tone="brand" bold>
        {t.tryAtHome}
      </Txt>
      <Heading size={18}>{value.title}</Heading>
      <Txt bold>{t.materials}</Txt>
      {value.materials.map((item) => (
        <Txt key={item}>• {item}</Txt>
      ))}
      <Txt bold>{t.steps}</Txt>
      {value.steps.map((step, index) => (
        <Txt key={step}>
          {index + 1}. {step}
        </Txt>
      ))}
    </Card>
  );
}

function OpenQuestions({ locale, questions }: { locale: Locale; questions: readonly string[] }) {
  return (
    <Card testID="reader-open-questions">
      <Heading size={18}>{UI[locale].openQuestions}</Heading>
      {questions.map((question) => (
        <Txt key={question}>? {question}</Txt>
      ))}
    </Card>
  );
}

// "picked" holds a choice the reader has not checked yet; "checked" is final.
type QuizState =
  | { readonly step: "open" }
  | { readonly step: "picked"; readonly choice: 0 | 1 | 2 }
  | { readonly step: "checked"; readonly choice: 0 | 1 | 2 };

function QuizCard({ quiz }: { quiz: Quiz }) {
  const { locale } = useApp();
  const [quizState, setQuizState] = useState<QuizState>({ step: "open" });
  const t = UI[locale];
  const choice = quizState.step === "open" ? null : quizState.choice;
  return (
    <Card testID="reader-quiz">
      <Heading size={18}>{t.quiz}</Heading>
      <Txt bold>{quiz.question}</Txt>
      <View accessibilityRole="radiogroup" accessibilityLabel={quiz.question} style={{ gap: SPACE.sm }}>
        {quiz.choices.map((label, index) => (
          <Button
            key={label}
            testID={`quiz-option-${index}`}
            role="radio"
            label={label}
            active={choice === index}
            disabled={quizState.step === "checked"}
            onPress={() => setQuizState({ step: "picked", choice: index as 0 | 1 | 2 })}
          />
        ))}
      </View>
      {quizState.step === "picked" ? (
        <Button
          testID="quiz-check"
          variant="primary"
          label={t.check}
          onPress={() => setQuizState({ step: "checked", choice: quizState.choice })}
        />
      ) : null}
      {quizState.step === "checked" ? (
        <View testID="quiz-result" accessibilityLiveRegion="polite" style={{ gap: SPACE.xs }}>
          <Txt bold tone={quizState.choice === quiz.correctIndex ? "ok" : "bad"}>
            {quizState.choice === quiz.correctIndex ? t.correct : t.incorrect}
          </Txt>
          <Txt>{quiz.explanation}</Txt>
        </View>
      ) : null}
    </Card>
  );
}

// "Keep Exploring": three next reads, unexplored same-category first (see
// getRelatedTopics). Narration is stopped before the push so speech never
// carries over to the next topic, even if focus events arrive late.
function Related({ topic, onOpen }: { topic: Topic; onOpen: () => void }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const explored = state.passport.explored;
  const related = getRelatedTopics(topic.slug, TOPICS, explored);
  if (related.length === 0) return null;
  return (
    <View testID="related-wonders-section" style={{ gap: SPACE.sm }}>
      <Heading size={20}>{t.keepExploring}</Heading>
      {related.map((item) => {
        const copy = item.content[locale][state.prefs.level];
        const seen = explored.includes(item.slug);
        const category = CATEGORY_LABELS[locale][item.category];
        return (
          <Pressable
            key={item.slug}
            testID={`related-wonder-card-${item.slug}`}
            accessibilityRole="link"
            accessibilityLabel={[copy.title, category, ...(seen ? [t.explored] : [])].join(", ")}
            onPress={() => {
              onOpen();
              router.push({ pathname: "/topic/[slug]", params: { slug: item.slug } });
            }}
            style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1, minHeight: MIN_TOUCH })}
          >
            <Card
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                alignItems: "center",
                gap: SPACE.md,
                minHeight: MIN_TOUCH,
              }}
            >
              <View style={{ width: theme.size(104), maxWidth: "100%" }}>
                <Illustration svg={item.illustrationSvg} />
              </View>
              <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: theme.size(160), gap: SPACE.xs }}>
                <Txt size={13} tone="muted" bold>
                  {category}
                  {seen ? `  ·  ✓ ${t.explored}` : ""}
                </Txt>
                <Txt size={18} bold>
                  {copy.title}
                </Txt>
              </View>
            </Card>
          </Pressable>
        );
      })}
    </View>
  );
}
