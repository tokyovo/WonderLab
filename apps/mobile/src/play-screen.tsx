// The player: Guess, Play, Discover, Prove, then a reward. player.ts decides
// what each tap does. This file draws it.
import { dayNumber, getTopicBySlug, labFor, togetherFor, type DepthLevel, type PlayQuestion, type Wonder } from "@wonderlab/shared";
import { router } from "expo-router";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { Animated, PanResponder, ScrollView, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import { Says } from "./buddy.tsx";
import { UI, fill } from "./copy.ts";
import { showsPicture } from "./guess-picture.ts";
import { GoldStar, StarRow } from "./icon.tsx";
import { Medal } from "./medal.tsx";
import { LabScreen } from "./lab-screen.tsx";
import { useNarration } from "./listen-bar.tsx";
import { Confetti, Land, Lift, PopIn, useReducedMotion, useWaited } from "./motion.tsx";
import { FooterBar, FooterButton, Header, useTapGuard } from "./play-parts.tsx";
import { advance, guessResult, missedOn, missionsOf, starsFor, type Attempt, type Choice } from "./player.ts";
import { openWonder, starsOf } from "./progress.ts";
import { proveQuestions } from "./prove.ts";
import { Question, useScrollToPick } from "./question.tsx";
import { PAGE_WIDTH, SPACE, type World } from "./theme.ts";
import { StoryStage, useStageAspect } from "./story-stage.tsx";
import { BigButton, Button, Emoji, Heading, Illustration, Title, Txt } from "./ui.tsx";
import { useNextStep } from "./use-next-step.ts";
import { WonderIcon, openArticle } from "./wonder-card.tsx";

const STEP_INDEX: Record<Attempt["step"], 0 | 1 | 2 | 3 | 4> = { guess: 0, play: 1, visit: 1, discover: 2, prove: 3, reward: 4 };

export function goHome() {
  if (router.canGoBack()) router.dismissTo("/");
  else router.replace("/");
}

export function Player({ wonder: original }: { wonder: Wonder }) {
  const { state, dispatch, locale, theme, play } = useApp();
  const [attempt, move] = useReducer(advance, state.progress, (progress) => openWonder(progress, original.slug));
  const { level } = state.prefs;
  const wonder = useMemo(() => ({ ...original, lab: labFor(original.lab, level) }), [original, level]);
  const world = theme.world(wonder.color);
  const questions = useMemo(() => proveQuestions(wonder, level), [wonder, level]);
  // A saved third question is gone if the player has moved to Kids since.
  const question = questions[attempt.step === "prove" ? attempt.question : 0] ?? questions[1];
  const step = STEP_INDEX[attempt.step];
  const t = UI[locale];

  // Every change is saved, so closing the app half way loses nothing.
  useEffect(() => {
    dispatch({ type: "saveAttempt", slug: wonder.slug, attempt, day: dayNumber(new Date()) });
  }, [dispatch, wonder.slug, attempt]);

  const won = starsFor(missionsOf(attempt));
  const celebrate = attempt.step === "reward" && won > 0;
  // Stars won before this visit are not news.
  const heard = useRef(won);
  useEffect(() => {
    if (celebrate) play("badge");
    else if (won > heard.current) play("win");
    heard.current = won;
    // play changes when a setting does, which must not repeat the sound.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celebrate, won]);

  // The hint in the lab, when one is open.
  const [hint, setHint] = useState<string | null>(null);
  const script = useMemo(() => scriptFor(wonder, attempt, question, locale, state.prefs.level, hint), [wonder, attempt, question, locale, state.prefs.level, hint]);
  const narration = useNarration(script.join("|"), locale, script, state.prefs.narrationRate);
  const onMission = useCallback((index: Choice) => move({ type: "mission", index }), []);
  const toLab = () => move({ type: "lab" });
  const next = () => move({ type: "next", storyCards: wonder.story.length, questions: questions.length });
  const guard = useTapGuard(attempt.step === "discover" ? `card-${attempt.card}` : attempt.step === "prove" ? `prove-${attempt.question}` : attempt.step);
  const onNext = () => guard(next);

  return (
    <SafeAreaView testID={`play-step-${step}`} style={{ flex: 1, backgroundColor: world.soft }}>
      {attempt.step === "play" || attempt.step === "visit" ? (
        <LabScreen wonder={wonder} world={world} missions={attempt.missions} visiting={attempt.step === "visit"} narration={narration} onMission={onMission} onNext={onNext} onHint={setHint} />
      ) : (
        <>
          <Header step={step} world={world} narration={narration} />
          <Body
            key={attempt.step === "prove" ? `prove-${attempt.question}` : attempt.step}
            picks={attempt.step === "prove" ? Number(attempt.missed !== null) + Number(attempt.answer !== null) : 0}
          >
            {attempt.step === "guess" ? <GuessStep wonder={wonder} world={world} guess={attempt.guess} onPick={(choice) => move({ type: "pick", choice })} /> : null}
            {attempt.step === "discover" ? (
              <StoryStep
                wonder={wonder}
                world={world}
                guess={attempt.guess}
                card={Math.min(attempt.card, wonder.story.length)}
                onNext={next}
                onBack={() => move({ type: "back" })}
              />
            ) : null}
            {attempt.step === "prove" ? (
              <View style={{ gap: SPACE.md }}>
                <Question
                  testID="prove"
                  question={question}
                  answer={attempt.answer}
                  missed={missedOn(attempt.missed, question.correct)}
                  onPick={(choice) => move({ type: "answer", choice, correct: question.correct })}
                  onLab={() => guard(toLab)}
                  reveal
                  world={world}
                />
                {attempt.answer !== null && attempt.answer !== question.correct ? (
                  <Button testID="prove-retry" icon="again" label={t.answerRetry} onPress={() => move({ type: "retry" })} style={{ alignSelf: "center" }} />
                ) : null}
              </View>
            ) : null}
            {attempt.step === "reward" ? (
              <Reward wonder={wonder} world={world} attempt={attempt} onLab={toLab} />
            ) : null}
          </Body>
          <Footer guard={guard} wonder={wonder} attempt={attempt} questions={questions.length} onNext={onNext} onLab={() => guard(toLab)} />
        </>
      )}
      {celebrate ? <Confetti /> : null}
    </SafeAreaView>
  );
}

// What "Read to me" says on each step.
function scriptFor(wonder: Wonder, attempt: Attempt, question: PlayQuestion, locale: "en" | "vi", level: DepthLevel, hint: string | null): readonly string[] {
  switch (attempt.step) {
    case "guess":
      return [wonder.guess.question[locale], ...wonder.guess.choices.map((choice) => choice[locale])];
    case "play":
    case "visit":
      return [wonder.lab.missions.find((_, i) => !attempt.missions[i as Choice])?.text[locale] ?? UI[locale].missionsAll, ...(hint ? [hint] : [])];
    case "discover": {
      if (attempt.card === 0) return [`${UI[locale].theAnswer}: ${guessResult(wonder.guess, attempt.guess).answer[locale]}`, wonder.guess.why[locale]];
      const card = wonder.story[Math.min(attempt.card, wonder.story.length) - 1];
      return card ? [card.title[locale], card.body[locale]] : [];
    }
    case "prove": {
      if (attempt.answer !== null) return [question.why[locale]];
      const missed = missedOn(attempt.missed, question.correct);
      const left = question.choices.filter((_, index) => index !== missed).map((choice) => choice[locale]);
      return [...(missed === null ? [] : [UI[locale].answerThink]), question.question[locale], ...left];
    }
    case "reward":
      return [starsFor(attempt.missions) ? wonder.badge[locale] : UI[locale].rewardNoneBody, togetherFor(wonder, level)[locale]];
    default: {
      const exhaustive: never = attempt;
      return exhaustive;
    }
  }
}

// Coming back from the lab starts at the question again.
function Body({ children, picks }: { children: ReactNode; picks: number }) {
  const scroll = useScrollToPick(picks);
  return (
    <ScrollView
      ref={scroll}
      testID="play-body"
      style={{ flex: 1 }}
      contentContainerStyle={{ width: "100%", maxWidth: PAGE_WIDTH, alignSelf: "center", padding: SPACE.lg, paddingBottom: SPACE.xl, flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

function GuessStep({ wonder, world, guess, onPick }: { wonder: Wonder; world: World; guess: Choice | null; onPick: (choice: Choice) => void }) {
  const { locale, theme } = useApp();
  // Large words fill the screen, and the answers matter more than the picture.
  const large = theme.size(10) > 13;
  const picture = large ? 72 : 104;
  return (
    <View style={{ gap: SPACE.lg }}>
      <View style={{ alignItems: "center", gap: SPACE.sm }}>
        <PopIn>
          {showsPicture(wonder.slug) ? <Medal slug={wonder.slug} size={picture} edge={world.bright} /> : <WonderIcon icon={wonder.icon} world={world} size={picture} />}
        </PopIn>
        <Title style={{ color: world.deep, textAlign: "center" }}>
          {wonder.title[locale]}
        </Title>
      </View>
      <Question testID="guess" question={wonder.guess} answer={guess} onPick={onPick} reveal={false} world={world} />
      {/* Under the answers, so nothing moves below a finger. With large words it would only be more to scroll. */}
      {guess === null || large ? null : (
        <PopIn>
          <View testID="guess-says" accessibilityLiveRegion="polite">
            <Says size={56} mood="glad">
              {UI[locale].guessSays}
            </Says>
          </View>
        </PopIn>
      )}
    </View>
  );
}

function StoryStep({
  wonder,
  world,
  guess,
  card,
  onNext,
  onBack,
}: {
  wonder: Wonder;
  world: World;
  guess: Choice;
  card: number;
  onNext: () => void;
  onBack: () => void;
}) {
  const { locale } = useApp();
  const t = UI[locale];
  const story = wonder.story[card - 1];
  const topic = getTopicBySlug(wonder.slug);
  const aspect = useStageAspect();
  const shot = wonder.lab.shots?.[card - 1] ?? null;
  const last = card === wonder.story.length;
  return (
    <View style={{ gap: SPACE.lg, flexGrow: 1 }}>
      <View style={{ flexDirection: "row", gap: SPACE.sm, justifyContent: "center" }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {Array.from({ length: wonder.story.length + 1 }, (_, index) => (
          <View
            key={index}
            style={{ width: index === card ? 28 : 10, height: 10, borderRadius: 5, backgroundColor: world.deep, opacity: index === card ? 1 : 0.3 }}
          />
        ))}
      </View>
      <Swipe key={card} onNext={last ? null : onNext} onBack={onBack}>
        <StoryCard testID={`story-${card}`}>
          {story ? (
            <>
              <StoryPicture>
                {card === 1 && topic && !shot ? (
                  <Illustration svg={topic.illustrationSvg} aspect={aspect} />
                ) : (
                  <StoryStage icon={story.icon} card={card} world={world} lab={wonder.lab} shot={shot} />
                )}
              </StoryPicture>
              <CardText>
                <Heading center>
                  {story.title[locale]}
                </Heading>
                <Txt size="large" style={{ textAlign: "center" }}>
                  {story.body[locale]}
                </Txt>
              </CardText>
            </>
          ) : (
            <GuessCard wonder={wonder} guess={guess} world={world} />
          )}
        </StoryCard>
      </Swipe>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACE.sm }}>
        <Button testID="story-back" variant="quiet" icon="back" label={card === 0 ? t.backToLab : t.back} onPress={onBack} />
        {last ? null : (
          <Txt size="small" tone="muted">
            {t.swipeHint}
          </Txt>
        )}
      </View>
    </View>
  );
}

function StoryCard({ children, testID }: { children: ReactNode; testID: string }) {
  const { theme } = useApp();
  return (
    <View
      testID={testID}
      accessibilityLiveRegion="polite"
      style={{
        flexGrow: 1,
        minHeight: 360,
        ...theme.surface,
        padding: SPACE.sm,
        borderRadius: 32,
      }}
    >
      {children}
    </View>
  );
}

// On a screen that is wider than tall, the picture leaves room for its words.
function StoryPicture({ children }: { children: ReactNode }) {
  const { height } = useWindowDimensions();
  return <View style={{ width: "100%", maxWidth: Math.max(240, Math.round(height * 0.65)), alignSelf: "center" }}>{children}</View>;
}

function CardText({ children }: { children: ReactNode }) {
  return <View style={{ flexGrow: 1, justifyContent: "center", gap: SPACE.lg, padding: SPACE.lg }}>{children}</View>;
}

// Says only what the app knows: the choice, and the true answer.
function GuessCard({ wonder, guess, world }: { wonder: Wonder; guess: Choice; world: World }) {
  const { locale } = useApp();
  const t = UI[locale];
  const result = guessResult(wonder.guess, guess);
  return (
    <View testID={result.right ? "guess-was-right" : "guess-was-wrong"} style={{ flexGrow: 1 }}>
      <StoryPicture>
        <StoryStage icon={result.right ? "🎯" : "😮"} card={0} world={world} />
      </StoryPicture>
      <CardText>
        <Heading center>
          {result.right ? t.guessTitleRight : t.guessTitleWrong}
        </Heading>
        {result.right ? null : <Fact label={t.youGuessed} text={result.guessed[locale]} />}
        <Fact label={t.theAnswer} text={result.answer[locale]} strong />
        <Txt size="large" style={{ textAlign: "center" }}>
          {wonder.guess.why[locale]}
        </Txt>
      </CardText>
    </View>
  );
}

function Fact({ label, text, strong = false }: { label: string; text: string; strong?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${text}`} style={{ alignItems: "center" }}>
      <Txt size="small" tone="muted" bold>
        {label}
      </Txt>
      <Txt size={strong ? "title" : "large"} bold={strong} tone={strong ? "ok" : "ink"} style={{ textAlign: "center" }}>
        {text}
      </Txt>
    </View>
  );
}

const SWIPE = 56;

// Follows the finger sideways. Past SWIPE it turns the card, else it springs back.
function Swipe({ children, onNext, onBack }: { children: ReactNode; onNext: (() => void) | null; onBack: () => void }) {
  const still = useReducedMotion();
  const [x] = useState(() => new Animated.Value(0));
  const responder = useMemo(() => {
    const settle = () => Animated.spring(x, { toValue: 0, friction: 7, useNativeDriver: true }).start();
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) => Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5,
      onPanResponderMove: (_, { dx }) => {
        if (!still) x.setValue(dx);
      },
      onPanResponderRelease: (_, { dx }) => {
        if (dx < -SWIPE && onNext) onNext();
        else if (dx > SWIPE) onBack();
        else settle();
      },
      onPanResponderTerminate: settle,
    });
  }, [x, still, onNext, onBack]);
  return (
    <Animated.View {...responder.panHandlers} style={{ flexGrow: 1, transform: [{ translateX: x }] }}>
      <PopIn style={{ flexGrow: 1 }}>{children}</PopIn>
    </Animated.View>
  );
}

function Reward({
  wonder,
  world,
  attempt,
  onLab,
}: {
  wonder: Wonder;
  world: World;
  attempt: Extract<Attempt, { step: "reward" }>;
  onLab: () => void;
}) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const result = guessResult(wonder.guess, attempt.guess);
  const stars = starsFor(attempt.missions);
  // Read once, before this win is saved: a second win is not a new badge.
  const [firstTime] = useState(() => starsOf(state.progress, wonder.slug) === 0);
  const line = stars === 0 ? t.rewardNoneBody : result.right ? t.rewardGuessRight : fill(t.rewardGuessWrong, { guess: result.guessed[locale] });
  return (
    <View testID="reward" style={{ gap: SPACE.xl }}>
      <View style={{ alignItems: "center", gap: SPACE.sm }}>
        <Title size="title" role="header" style={{ color: world.deep, textAlign: "center" }}>
          {stars === 0 ? t.rewardNone : firstTime ? t.rewardTitle : t.rewardAgain}
        </Title>
        <View style={{ alignItems: "center", justifyContent: "center", marginVertical: SPACE.lg }}>
          {stars > 0 && !theme.highContrast ? <Rays color={world.bright} /> : null}
          <Land delay={BADGE_MS}>
            <Medal slug={wonder.slug} size={MEDAL} won={stars > 0} />
          </Land>
        </View>
        {stars === 0 ? null : (
          <>
            <Heading size="display" center>
              {wonder.badge[locale]}
            </Heading>
            <LandingStars stars={stars} />
          </>
        )}
      </View>
      <PopIn delay={stars === 0 ? BADGE_MS : gladAt(stars)} style={{ alignItems: "center" }}>
        <Says testID="reward-guess" mood={stars === 0 ? "calm" : "glad"} delay={gladAt(stars) + 200}>
          {line}
        </Says>
      </PopIn>
      {stars === 1 || stars === 2 ? (
        <Button testID="reward-lab" icon="star" label={t.rewardMore} onPress={onLab} style={{ alignSelf: "center" }} />
      ) : null}
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", columnGap: SPACE.lg }}>
        {stars === 3 ? <Button testID="reward-lab" variant="quiet" icon="again" label={t.playAgain} onPress={onLab} /> : null}
        <Button
          testID="reward-read"
          variant="quiet"
          icon="book"
          role="link"
          label={t.fullStory}
          onPress={() => openArticle(wonder.slug)}
        />
        <Button testID="reward-home" variant="quiet" icon="home" role="link" label={t.goHome} onPress={goHome} />
      </View>
      <View testID="reward-together" style={{ flexDirection: "row", gap: SPACE.md, paddingTop: SPACE.lg, borderTopWidth: 1, borderColor: theme.highContrast ? theme.palette.ink : `${world.deep}40` }}>
        <Emoji size={24}>🤝</Emoji>
        <View style={{ flex: 1, gap: SPACE.xs }}>
          <Txt size="small" bold tone="muted" role="header">
            {t.together}
          </Txt>
          <Txt size="large">{togetherFor(wonder, state.prefs.level)[locale]}</Txt>
        </View>
      </View>
    </View>
  );
}

// The order of the big moment. Every word and button is there from the start or
// can be scrolled to, so nobody has to wait for the end of it.
const MEDAL = 184;
const REWARD_STAR = 44;
const BADGE_MS = 150;
const FIRST_STAR_MS = 800;
// Slow enough to count along.
const NEXT_STAR_MS = 360;
const gladAt = (stars: number) => FIRST_STAR_MS + stars * NEXT_STAR_MS;
// The next step hops once, after the animal.
const nextAt = (stars: number) => gladAt(stars) + 1700;

const RAYS = 240;

// Light behind the badge, in the wonder's own color.
function Rays({ color }: { color: string }) {
  return (
    <View style={{ position: "absolute", pointerEvents: "none" }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <PopIn delay={BADGE_MS + 200} from={0.4}>
        <Svg width={RAYS} height={RAYS} viewBox="0 0 288 288">
          {Array.from({ length: 12 }, (_, i) => (
            <Path key={i} d="M144 144L130 4Q144 -2 158 4Z" fill={color} opacity={0.28} transform={`rotate(${i * 30} 144 144)`} />
          ))}
        </Svg>
      </PopIn>
    </View>
  );
}

// The empty places are there from the start, and the won stars land in them.
function LandingStars({ stars }: { stars: number }) {
  const { locale } = useApp();
  return (
    <View testID="reward-stars" accessible accessibilityLabel={fill(UI[locale].starsLabel, { n: stars })}>
      <StarRow stars={0} size={REWARD_STAR} />
      <View style={{ position: "absolute", flexDirection: "row" }}>
        {Array.from({ length: stars }, (_, at) => (
          <Land key={at} delay={FIRST_STAR_MS + at * NEXT_STAR_MS}>
            <GoldStar won size={REWARD_STAR} />
          </Land>
        ))}
      </View>
    </View>
  );
}

function Footer({ guard, wonder, attempt, questions, onNext, onLab }: { guard: (act: () => void) => void; wonder: Wonder; attempt: Exclude<Attempt, { step: "play" | "visit" }>; questions: number; onNext: () => void; onLab: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  switch (attempt.step) {
    case "guess":
      return <FooterButton label={attempt.guess === null ? t.pickFirst : t.letsFindOut} disabled={attempt.guess === null} onPress={onNext} />;
    case "discover":
      return <FooterButton label={attempt.card < wonder.story.length ? t.next : t.proveNow} disabled={false} onPress={onNext} />;
    case "prove":
      return (
        <FooterButton
          label={attempt.answer === null ? t.pickAnswer : attempt.question + 1 < questions ? t.next : t.finish}
          disabled={attempt.answer === null}
          onPress={onNext}
        />
      );
    case "reward":
      return starsFor(attempt.missions) === 0 ? (
        <FooterButton testID="reward-lab" icon="flask" label={t.backToLab} disabled={false} onPress={onLab} />
      ) : (
        <NextWonder current={wonder.slug} calls={nextAt(starsFor(attempt.missions))} guard={guard} />
      );
    default: {
      const exhaustive: never = attempt;
      return exhaustive;
    }
  }
}

// Straight on to another wonder while it is still fun. Nothing starts by itself.
function NextWonder({ current, calls, guard }: { current: string; calls: number; guard: (act: () => void) => void }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const next = useNextStep(current);
  const wonder = next.kind === "read" ? null : next.wonder;
  const up = useWaited("next", calls);
  return (
    <FooterBar>
      {wonder ? (
        <Lift up={up} style={{ gap: SPACE.xs }}>
          {/* Large words need the room, and the button already says it to a screen reader. */}
          {theme.size(10) > 13 ? null : (
            <View aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <Txt size="small" bold tone="muted" style={{ textAlign: "center" }}>
                {t.nextWonder}
              </Txt>
            </View>
          )}
          <BigButton
            testID="reward-next"
            role="link"
            icon="play"
            label={wonder.title[locale]}
            accessibilityLabel={`${t.nextWonder}: ${wonder.title[locale]}`}
            onPress={() => guard(() => router.replace({ pathname: "/play/[slug]", params: { slug: wonder.slug } }))}
          />
        </Lift>
      ) : (
        <BigButton testID="reward-done" role="link" label={t.goHome} onPress={() => guard(goHome)} />
      )}
    </FooterBar>
  );
}
