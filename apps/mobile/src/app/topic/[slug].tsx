import {
  CATEGORY_LABELS,
  LOCALES,
  TOPICS,
  getRelatedTopics,
  getTopicBySlug,
  isTopicSlug,
  nextDepthLevel,
  type DepthLevel,
  type Locale,
  type Quiz,
  type Source,
  type Topic,
  type TopicSlug,
  type TryAtHome,
} from "@wonderlab/shared";
import { router, useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { Linking, Pressable, Share, View, type ScrollView } from "react-native";
import { createTopicLookup } from "../../api.ts";
import { useAccess, useApp } from "../../app-provider.tsx";
import { articlePause } from "../../article-pause.ts";
import { ListenBar, useNarration } from "../../listen-bar.tsx";
import { speakingIndex } from "../../narration.ts";
import { API_BASE_URL } from "../../config.ts";
import { ComfortPanel, DepthSwitcher, ReadingModeToggle } from "../../controls.tsx";
import { UI, fill } from "../../copy.ts";
import { GrownUpCheck, giveGrownUpPass, hasGrownUpPass } from "../../grown-up-gate.tsx";
import { LockedWonder } from "../../locked.tsx";
import { SectionTabs } from "../../page-parts.tsx";
import { PauseCard } from "../../pause-card.tsx";
import { fullPassport, isWordSaved } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { BigButton, Button, Card, Heading, Illustration, PlusBadge, Screen, Txt } from "../../ui.tsx";
import { useLoad } from "../../use-load.ts";
import { useOpened } from "../../use-opened.ts";
import { openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

// Browsers reject a fetch that is called as a method of another object.
const lookUp = createTopicLookup({ baseUrl: API_BASE_URL, fetch: (input, init) => fetch(input, init) });

export default function TopicScreen() {
  const params = useLocalSearchParams<{ slug?: string }>();
  const slug = typeof params.slug === "string" && isTopicSlug(params.slug) ? params.slug : null;
  if (slug === null) return <NotFound />;
  const topic = getTopicBySlug(slug);
  return topic ? <TopicPage key={slug} topic={topic} /> : <RemoteTopic key={slug} slug={slug} />;
}

function NotFound() {
  const { locale } = useApp();
  return (
    <Screen testID="screen-reader-not-found" edges={["bottom"]}>
      <Txt>{UI[locale].notFound}</Txt>
    </Screen>
  );
}

// A link to a topic this version does not have. Only this asks the server.
function RemoteTopic({ slug }: { slug: TopicSlug }) {
  const { locale } = useApp();
  const t = UI[locale];
  const [attempt, setAttempt] = useState(0);
  // attempt gives the loader a new identity, which asks again.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const result = useLoad(useCallback(() => lookUp(slug), [slug, attempt]));
  switch (result.kind) {
    case "loading":
      return (
        <Screen testID="screen-reader-loading" edges={["bottom"]}>
          <Txt tone="muted">{t.loading}</Txt>
        </Screen>
      );
    case "error":
      return (
        <Screen testID="screen-reader-unreachable" edges={["bottom"]}>
          <Txt>{t.notInApp}</Txt>
          <Button testID="reader-retry" label={t.retry} onPress={() => setAttempt((count) => count + 1)} />
        </Screen>
      );
    case "ready":
      return result.value ? <TopicPage topic={result.value} /> : <NotFound />;
    default: {
      const exhaustive: never = result;
      return exhaustive;
    }
  }
}

function TopicPage({ topic }: { topic: Topic }) {
  const access = useAccess(topic.slug);
  if (!useOpened()) return <Screen testID="screen-reader-opening" edges={["bottom"]}>{null}</Screen>;
  if (access !== "locked") return <Reader topic={topic} />;
  return (
    <Screen testID="screen-reader-locked" edges={["bottom"]}>
      <LockedTopic topic={topic} />
    </Screen>
  );
}

function LockedTopic({ topic }: { topic: Topic }) {
  const { state, locale } = useApp();
  const variant = topic.content[locale][state.prefs.level];
  return (
    <>
      <Stack.Screen options={{ title: variant.title }} />
      <LockedWonder
        picture={<Illustration svg={topic.illustrationSvg} />}
        title={variant.title}
        dek={variant.dek}
        question={variant.previewQuestion}
      />
    </>
  );
}

type Section = "read" | "explore";

function Reader({ topic }: { topic: Topic }) {
  const { state, dispatch, locale } = useApp();
  const { level, readingMode } = state.prefs;
  const [askedToShare, setAskedToShare] = useState(false);
  const [comfortOpen, setComfortOpen] = useState(false);
  const [section, setSection] = useState<Section>("read");
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const tabsTop = useRef(0);
  const t = UI[locale];
  const variant = topic.content[locale][level];
  const wonder = getWonder(topic.slug);
  const saved = state.savedSlugs.includes(topic.slug);
  const next = nextDepthLevel(level);
  const paragraphs = useMemo(() => variant.body.split("\n\n"), [variant.body]);
  const narration = useNarration(
    `${topic.slug}:${locale}:${level}:${readingMode}`,
    locale,
    paragraphs,
    state.prefs.narrationRate,
  );
  const speaking = speakingIndex(narration.state);
  const pause = useMemo(() => articlePause(topic, level, wonder), [topic, level, wonder]);
  const middle: Middle | null =
    pause && wonder
      ? { after: pause.after, card: <PauseCard key={level} pause={pause} wonder={wonder} locales={readingMode === "parallel" ? LOCALES : [locale]} /> }
      : null;

  useEffect(() => {
    dispatch({ type: "recordVisit", slug: topic.slug, level });
  }, [dispatch, topic.slug, level]);

  // The voice's controls are on the reading tab, so it stops when that goes.
  function show(next: Section) {
    if (next === "explore") narration.stop();
    setSection(next);
  }

  // Words only: a wonderlab:// link does nothing on a phone without the app.
  function share() {
    void Share.share({ message: fill(t.shareText, { title: variant.title }) }).catch(() => undefined);
  }

  return (
    <Screen testID="screen-reader" edges={["bottom"]} scroll={scroll}>
      <Stack.Screen options={{ title: variant.title }} />
      <Illustration svg={topic.illustrationSvg} />
      <View testID="reader-header" style={{ gap: SPACE.sm }}>
        <Heading size={26}>{variant.title}</Heading>
        <Txt size={18} tone="muted">
          {variant.dek}
        </Txt>
      </View>

      {wonder ? (
        <BigButton
          testID="reader-play"
          role="link"
          label={`${wonder.icon} ${t.playThis}`}
          accessibilityLabel={t.playThis}
          onPress={() => openPlay(wonder.slug)}
        />
      ) : null}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        <Button
          testID="bookmark-toggle"
          role="switch"
          label={saved ? t.savedLabel : t.save}
          active={saved}
          onPress={() => dispatch({ type: "toggleSaved", slug: topic.slug })}
        />
        <Button testID="share-button" label={t.share} onPress={() => (hasGrownUpPass() ? share() : setAskedToShare(true))} />
        <Button
          testID="comfort-toggle"
          label={t.comfort}
          active={comfortOpen}
          role="switch"
          onPress={() => setComfortOpen((open) => !open)}
        />
      </View>
      {askedToShare ? (
        <GrownUpCheck
          onPass={() => {
            giveGrownUpPass();
            setAskedToShare(false);
            share();
          }}
        />
      ) : null}
      {comfortOpen ? (
        <Card>
          <ComfortPanel />
        </Card>
      ) : null}

      <View onLayout={(event) => (tabsTop.current = event.nativeEvent.layout.y)}>
        <SectionTabs
          value={section}
          onChange={show}
          tabs={[
            { id: "read", icon: "📖", label: t.sectionRead },
            { id: "explore", icon: "🔎", label: t.sectionExplore },
          ]}
        />
      </View>

      {/* Both stay mounted, so an answer given on one is still there after a look at the other. */}
      <View style={{ gap: SPACE.lg, display: section === "read" ? "flex" : "none" }}>
        <ReadingModeToggle />
        <DepthSwitcher />

        <ListenBar narration={narration} />

        {readingMode === "parallel" ? (
          <ParallelBody topic={topic} level={level} speaking={{ locale, index: speaking }} middle={middle} />
        ) : (
          <Body paragraphs={paragraphs} speaking={speaking} middle={middle} />
        )}

        <Card testID="reader-takeaways">
          <Heading size={18}>{t.takeaways}</Heading>
          {variant.keyTakeaways.map((item) => (
            <Txt key={item}>• {item}</Txt>
          ))}
        </Card>

        {next ? (
          <Button
            testID="climb-next-level"
            variant="primary"
            label={t.climb}
            onPress={() => dispatch({ type: "setLevel", level: next })}
          />
        ) : null}
        <Button
          testID="reader-explore"
          label={`${t.sectionExplore} →`}
          accessibilityLabel={t.sectionExplore}
          onPress={() => {
            show("explore");
            scroll.current?.scrollTo({ y: tabsTop.current, animated: false });
          }}
        />
      </View>

      <View style={{ gap: SPACE.lg, display: section === "explore" ? "flex" : "none" }}>
        <Card testID="reader-did-you-know">
          <Heading size={18}>{t.didYouKnow}</Heading>
          <Txt>{variant.didYouKnow}</Txt>
        </Card>

        <Vocabulary topic={topic} />
        <MythCard key={`myth:${locale}`} topic={topic} locale={locale} />
        <LevelExtras topic={topic} locale={locale} level={level} />
        <QuizCard key={`quiz:${locale}:${level}`} quiz={variant.quiz} />

        {wonder ? <Sources sources={wonder.sources} /> : null}

        <Related topic={topic} onOpen={narration.stop} />
      </View>
    </Screen>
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

// A card between two paragraphs. It is not a paragraph, so read-aloud and its
// highlight keep their numbers.
type Middle = { readonly after: number; readonly card: ReactNode };

function Body({ paragraphs, speaking, middle }: { paragraphs: readonly string[]; speaking: number | null; middle: Middle | null }) {
  return (
    <View testID="reader-body" style={{ gap: SPACE.md }}>
      {paragraphs.map((paragraph, index) => (
        <Fragment key={paragraph}>
          {middle?.after === index ? middle.card : null}
          <Paragraph testID={`reader-paragraph-${index}`} text={paragraph} speaking={speaking === index} />
        </Fragment>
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
  middle,
}: {
  topic: Topic;
  level: DepthLevel;
  speaking: { readonly locale: Locale; readonly index: number | null };
  middle: Middle | null;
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
        <Fragment key={index}>
          {middle?.after === index ? middle.card : null}
          <View style={{ gap: SPACE.xs }}>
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
        </Fragment>
      ))}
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

// Where the facts were checked. The pages are on the open web, so a grown-up
// has to pass the check before one opens.
function Sources({ sources }: { sources: readonly Source[] }) {
  const { locale } = useApp();
  const [asked, setAsked] = useState<string | null>(null);
  const t = UI[locale];
  const open = (url: string) => void Linking.openURL(url).catch(() => undefined);
  return (
    <Card testID="reader-sources">
      <Heading size={18}>{t.sources}</Heading>
      <Txt size={14} tone="muted">
        {t.sourcesHint}
      </Txt>
      {sources.map((source, index) => (
        <Button
          key={source.url}
          testID={`source-${index}`}
          role="link"
          label={`${source.title} ↗`}
          accessibilityLabel={source.title}
          style={{ alignItems: "flex-start" }}
          onPress={() => (hasGrownUpPass() ? open(source.url) : setAsked(source.url))}
        />
      ))}
      {asked !== null ? (
        <GrownUpCheck
          onPass={() => {
            giveGrownUpPass();
            setAsked(null);
            open(asked);
          }}
        />
      ) : null}
    </Card>
  );
}

// "Keep Exploring": three next reads, unexplored same-category first (see
// getRelatedTopics). Narration is stopped before the push so speech never
// carries over to the next topic, even if focus events arrive late.
function Related({
  topic,
  onOpen,
}: {
  topic: Topic;
  onOpen: () => void;
}) {
  const { state, locale, theme } = useApp();
  const isOpen = useIsOpen();
  const t = UI[locale];
  const { explored } = fullPassport(state);
  const related = getRelatedTopics(topic.slug, TOPICS, explored);
  if (related.length === 0) return null;
  return (
    <View testID="related-wonders-section" style={{ gap: SPACE.sm }}>
      <Heading size={20}>{t.keepExploring}</Heading>
      {related.map((item) => {
        const copy = item.content[locale][state.prefs.level];
        const seen = explored.includes(item.slug);
        const locked = !isOpen(item.slug);
        const category = CATEGORY_LABELS[locale][item.category];
        const marks = [...(locked ? [t.plusBadge] : []), ...(seen ? [t.explored] : [])];
        return (
          <Pressable
            key={item.slug}
            testID={`related-wonder-card-${item.slug}`}
            accessibilityRole="link"
            accessibilityLabel={[copy.title, category, ...marks].join(", ")}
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
                {locked ? <PlusBadge testID={`related-wonder-plus-${item.slug}`} /> : null}
              </View>
            </Card>
          </Pressable>
        );
      })}
    </View>
  );
}
