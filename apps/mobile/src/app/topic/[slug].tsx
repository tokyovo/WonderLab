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
  type Topic,
  type TopicSlug,
  type TryAtHome,
} from "@wonderlab/shared";
import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { Share, View } from "react-native";
import { createTopicLookup, ourServer } from "../../api.ts";
import { useAccess, useApp } from "../../app-provider.tsx";
import { articlePause } from "../../article-pause.ts";
import { ReadingTools } from "../../controls.tsx";
import { UI, fill } from "../../copy.ts";
import { GrownUpCheck, giveGrownUpPass, hasGrownUpPass } from "../../grown-up-gate.tsx";
import { Icon } from "../../icon.tsx";
import { useNarration } from "../../listen-bar.tsx";
import { LockedWonder } from "../../locked.tsx";
import { speakingIndex } from "../../narration.ts";
import { PauseCard } from "../../pause-card.tsx";
import { PictureCard } from "../../picture.tsx";
import { AnswerRow, type AnswerMark } from "../../question.tsx";
import { Body, Paragraph, Points, Sources, Word, type Middle } from "../../reader-parts.tsx";
import { PlainScreen, ReadingScreen, useSections } from "../../reading-screen.tsx";
import { fullPassport, isWordSaved } from "../../state.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Art, BigButton, Button, Card, Heading, RoundButton, Screen, Title, Txt } from "../../ui.tsx";
import { useTextScale } from "../../use-grid.ts";
import { useLoad } from "../../use-load.ts";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

const lookUp = createTopicLookup(ourServer);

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
    <PlainScreen testID="screen-reader-not-found">
      <Txt>{UI[locale].notFound}</Txt>
    </PlainScreen>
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
        <PlainScreen testID="screen-reader-loading">
          <Txt tone="muted">{t.loading}</Txt>
        </PlainScreen>
      );
    case "error":
      return (
        <PlainScreen testID="screen-reader-unreachable">
          <Txt>{t.notInApp}</Txt>
          <Button testID="reader-retry" label={t.retry} onPress={() => setAttempt((count) => count + 1)} />
        </PlainScreen>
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
  if (!useOpened()) return <Screen testID="screen-reader-opening">{null}</Screen>;
  return access === "locked" ? <LockedTopic topic={topic} /> : <Reader topic={topic} />;
}

function LockedTopic({ topic }: { topic: Topic }) {
  const { state, locale } = useApp();
  const variant = topic.content[locale][state.prefs.level];
  return (
    <>
      <Stack.Screen options={{ title: variant.title }} />
      <LockedWonder
        testID="screen-reader-locked"
        art={<Art svg={topic.illustrationSvg} />}
        title={variant.title}
        dek={variant.dek}
        question={variant.previewQuestion}
      />
    </>
  );
}

function Reader({ topic }: { topic: Topic }) {
  const { state, dispatch, locale } = useApp();
  const { level, readingMode } = state.prefs;
  const [askedToShare, setAskedToShare] = useState(false);
  const large = useTextScale() > 1.3;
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
  const { section, show, scroll, onHeader, tabs, visited } = useSections(narration.stop);
  const speaking = speakingIndex(narration.state);
  const pause = useMemo(() => articlePause(topic, level, wonder), [topic, level, wonder]);
  const middle: Middle | null =
    pause && wonder
      ? { after: pause.after, card: <PauseCard key={level} pause={pause} wonder={wonder} locales={readingMode === "parallel" ? LOCALES : [locale]} /> }
      : null;

  useEffect(() => {
    dispatch({ type: "recordVisit", slug: topic.slug, level });
  }, [dispatch, topic.slug, level]);

  // Words only: a wonderlab:// link does nothing on a phone without the app.
  function share() {
    void Share.share({ message: fill(t.shareText, { title: variant.title }) }).catch(() => undefined);
  }

  return (
    <ReadingScreen
      testID="screen-reader"
      headerID="reader-header"
      scroll={scroll}
      onHeader={onHeader}
      art={<Art svg={topic.illustrationSvg} />}
      title={variant.title}
      dek={variant.dek}
      controls={
        <>
          <RoundButton
            testID="bookmark-toggle"
            role="switch"
            icon="star"
            filled={saved}
            label={saved ? t.savedLabel : t.save}
            onPress={() => dispatch({ type: "toggleSaved", slug: topic.slug })}
          />
          <RoundButton
            testID="share-button"
            icon="share"
            label={t.share}
            onPress={() => (hasGrownUpPass() ? share() : setAskedToShare((asked) => !asked))}
          />
        </>
      }
      notice={
        askedToShare ? (
          <GrownUpCheck
            onPass={() => {
              giveGrownUpPass();
              setAskedToShare(false);
              share();
            }}
          />
        ) : null
      }
      dock={
        wonder && !askedToShare ? (
          <BigButton
            testID="reader-play"
            role="link"
            icon="play"
            // One line at any text size, so the bar leaves room for the story.
            label={large ? t.play : t.playThis}
            accessibilityLabel={t.playThis}
            onPress={() => openPlay(wonder.slug)}
          />
        ) : null
      }
    >
      <Stack.Screen options={{ title: variant.title }} />
      <ReadingTools narration={section === "read" ? narration : null} />
      {tabs}

      {/* Both stay mounted once seen, so an answer given on one is still there after a look at the other. */}
      <View style={{ gap: SPACE.lg, display: section === "read" ? "flex" : "none" }}>
        {readingMode === "parallel" ? (
          <ParallelBody topic={topic} level={level} speaking={{ locale, index: speaking }} middle={middle} />
        ) : (
          <Body paragraphs={paragraphs} speaking={speaking} middle={middle} />
        )}

        <Card testID="reader-takeaways">
          <Heading>{t.takeaways}</Heading>
          <Points icon="check" items={variant.keyTakeaways} />
        </Card>

        <Button testID="reader-explore" icon="next" label={t.sectionExplore} onPress={() => show("explore")} />
        {next ? (
          <Button
            testID="climb-next-level"
            icon="up"
            label={t.climb}
            onPress={() => {
              dispatch({ type: "setLevel", level: next });
              scroll.current?.scrollTo({ y: 0, animated: false });
            }}
          />
        ) : null}
      </View>

      {visited ? (
        <View style={{ gap: SPACE.lg, display: section === "explore" ? "flex" : "none" }}>
          <Card testID="reader-did-you-know">
            <Heading>{t.didYouKnow}</Heading>
            <Txt>{variant.didYouKnow}</Txt>
          </Card>

          <Vocabulary topic={topic} />
          <MythCard key={`myth:${locale}`} topic={topic} locale={locale} />
          <LevelExtras topic={topic} locale={locale} level={level} />
          <QuizCard key={`quiz:${locale}:${level}`} quiz={variant.quiz} />

          {wonder ? <Sources sources={wonder.sources} /> : null}

          <Related topic={topic} onOpen={narration.stop} />
        </View>
      ) : null}
    </ReadingScreen>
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
      <Heading size={22}>{topic.content.vi[level].title}</Heading>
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
      <Heading>{t.vocab}</Heading>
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
            gap: SPACE.md,
            padding: SPACE.md,
            borderRadius: RADIUS.sm,
            borderWidth: theme.highContrast ? 2 : 0,
            borderColor: theme.palette.line,
            backgroundColor: theme.palette.well,
          }}
        >
          <Word term={open.term} meaning={open.explanation[locale]} />
          {isWordSaved(state.savedWords, { id: open.id, slug: topic.slug }) ? (
            <View testID="vocab-saved" style={{ minHeight: MIN_TOUCH, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: SPACE.sm }}>
              <Icon name="check" size={theme.size(20)} tone="ok" />
              <Txt tone="ok" bold>
                {t.savedWord}
              </Txt>
            </View>
          ) : (
            <Button
              testID="vocab-save"
              icon="plus"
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
        icon="swap"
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
      <View>
        <Txt size={14} tone="accent" bold>
          {t.tryAtHome}
        </Txt>
        <Heading>{value.title}</Heading>
      </View>
      <Txt bold>{t.materials}</Txt>
      <Points icon="check" items={value.materials} />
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
      <Heading>{UI[locale].openQuestions}</Heading>
      <Points icon="hint" items={questions} />
    </Card>
  );
}

// "picked" holds a choice the reader has not checked yet; "checked" is final.
type QuizState =
  | { readonly step: "open" }
  | { readonly step: "picked"; readonly choice: 0 | 1 | 2 }
  | { readonly step: "checked"; readonly choice: 0 | 1 | 2 };

function QuizCard({ quiz }: { quiz: Quiz }) {
  const { locale, theme } = useApp();
  const [quizState, setQuizState] = useState<QuizState>({ step: "open" });
  const t = UI[locale];
  const choice = quizState.step === "open" ? null : quizState.choice;
  const checked = quizState.step === "checked";
  const markOf = (index: number): AnswerMark => {
    if (!checked) return choice === index ? "chosen" : "open";
    return index === quiz.correctIndex ? "right" : choice === index ? "wrong" : "passed";
  };
  return (
    <Card testID="reader-quiz">
      <Heading>{t.quiz}</Heading>
      <Txt bold>{quiz.question}</Txt>
      <View accessibilityRole="radiogroup" accessibilityLabel={quiz.question} style={{ gap: SPACE.sm }}>
        {quiz.choices.map((label, index) => (
          <AnswerRow
            key={label}
            testID={`quiz-option-${index}`}
            label={label}
            mark={markOf(index)}
            checked={choice === index}
            disabled={checked}
            world={{ deep: theme.palette.brand, soft: theme.palette.well }}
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
          <Title size={18} tone={quizState.choice === quiz.correctIndex ? "ok" : "ink"}>
            {quizState.choice === quiz.correctIndex ? t.correct : t.incorrect}
          </Title>
          <Txt>{quiz.explanation}</Txt>
        </View>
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
    <View testID="related-wonders-section" style={{ gap: SPACE.md }}>
      <Heading size={22}>{t.keepExploring}</Heading>
      {related.map((item) => {
        const copy = item.content[locale][state.prefs.level];
        const seen = explored.includes(item.slug);
        const locked = !isOpen(item.slug);
        const category = CATEGORY_LABELS[locale][item.category];
        const marks = [...(locked ? [t.plusBadge] : []), ...(seen ? [t.explored] : [])];
        return (
          <PictureCard
            key={item.slug}
            testID={`related-wonder-card-${item.slug}`}
            art={<Art svg={item.illustrationSvg} />}
            title={copy.title}
            note={category}
            locked={locked}
            accessibilityLabel={[copy.title, category, ...marks].join(", ")}
            onPress={() => {
              onOpen();
              openArticle(item.slug);
            }}
          >
            {seen ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.xs }}>
                <Icon name="check" size={theme.size(16)} tone="ok" />
                <Txt size={14} tone="ok" bold>
                  {t.explored}
                </Txt>
              </View>
            ) : null}
          </PictureCard>
        );
      })}
    </View>
  );
}
