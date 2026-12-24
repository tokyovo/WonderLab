// The player: Guess, Play, Discover, Prove, then a reward. player.ts decides
// what each tap does. This file draws it.
import { dayNumber, getTopicBySlug, labFor, type PlayQuestion, type Wonder } from "@wonderlab/shared";
import { router } from "expo-router";
import { type ComponentRef, useCallback, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { Animated, PanResponder, Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { LabView } from "./labs/index.tsx";
import { useNarration, type Narration } from "./listen-bar.tsx";
import { Bob, Confetti, PopIn, useReducedMotion } from "./motion.tsx";
import { advance, guessResult, missionsOf, starsFor, type Attempt, type Choice, type Missions } from "./player.ts";
import { openWonder, starsOf } from "./progress.ts";
import { proveQuestions } from "./prove.ts";
import { Question } from "./question.tsx";
import { MIN_TOUCH, RADIUS, SPACE, type World } from "./theme.ts";
import { StoryStage, useStageAspect } from "./story-stage.tsx";
import { BigButton, Button, Emoji, Illustration, Stars, Txt } from "./ui.tsx";
import { useNextStep } from "./use-next-step.ts";
import { WonderIcon, openArticle } from "./wonder-card.tsx";

const STEP_INDEX: Record<Attempt["step"], 0 | 1 | 2 | 3 | 4> = { guess: 0, play: 1, discover: 2, prove: 3, reward: 4 };

// How long a child can struggle before the lab offers a way on.
const STUCK_MS = 30_000;

export function goHome() {
  if (router.canGoBack()) router.dismissTo("/");
  else router.replace("/");
}

function leave() {
  if (router.canGoBack()) router.back();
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

  const script = useMemo(() => scriptFor(wonder, attempt, question, locale), [wonder, attempt, question, locale]);
  const narration = useNarration(script.join("|"), locale, script, state.prefs.narrationRate);
  const onMission = useCallback((index: Choice) => move({ type: "mission", index }), []);
  const toLab = () => move({ type: "lab" });
  const next = () => move({ type: "next", storyCards: wonder.story.length, questions: questions.length });

  return (
    <SafeAreaView testID={`play-step-${step}`} style={{ flex: 1, backgroundColor: world.soft }}>
      <Header step={step} world={world} narration={narration} />
      <Body
        key={attempt.step === "prove" ? `prove-${attempt.question}` : attempt.step}
        answered={attempt.step === "prove" && attempt.answer !== null}
      >
        {attempt.step === "guess" ? <GuessStep wonder={wonder} world={world} guess={attempt.guess} onPick={(choice) => move({ type: "pick", choice })} /> : null}
        {attempt.step === "play" ? (
          <LabStep wonder={wonder} world={world} missions={attempt.missions} onMission={onMission} />
        ) : null}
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
          <Question
            testID="prove"
            question={question}
            answer={attempt.answer}
            onPick={(choice) => move({ type: "pick", choice })}
            reveal
            world={world}
          />
        ) : null}
        {attempt.step === "reward" ? (
          <Reward wonder={wonder} world={world} attempt={attempt} onLab={toLab} />
        ) : null}
      </Body>
      <Footer wonder={wonder} attempt={attempt} questions={questions.length} onNext={next} onLab={toLab} />
      {celebrate ? <Confetti /> : null}
    </SafeAreaView>
  );
}

// What "Read to me" says on each step.
function scriptFor(wonder: Wonder, attempt: Attempt, question: PlayQuestion, locale: "en" | "vi"): readonly string[] {
  switch (attempt.step) {
    case "guess":
      return [wonder.guess.question[locale], ...wonder.guess.choices.map((choice) => choice[locale])];
    case "play":
      return wonder.lab.missions.map((mission) => mission.text[locale]);
    case "discover": {
      if (attempt.card === 0) return [`${UI[locale].theAnswer}: ${guessResult(wonder.guess, attempt.guess).answer[locale]}`, wonder.guess.why[locale]];
      const card = wonder.story[Math.min(attempt.card, wonder.story.length) - 1];
      return card ? [card.title[locale], card.body[locale]] : [];
    }
    case "prove":
      return attempt.answer === null
        ? [question.question[locale], ...question.choices.map((choice) => choice[locale])]
        : [question.why[locale]];
    case "reward":
      return [starsFor(attempt.missions) ? wonder.badge[locale] : UI[locale].rewardNoneBody, wonder.together[locale]];
    default: {
      const exhaustive: never = attempt;
      return exhaustive;
    }
  }
}

function Header({ step, world, narration }: { step: number; world: World; narration: Narration }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const playing = narration.state.status === "playing";
  const [asked, setAsked] = useState(false);
  const names = [t.stepName0, t.stepName1, t.stepName2, t.stepName3];
  const name = names[step];
  return (
    <View style={{ paddingHorizontal: SPACE.md, paddingTop: SPACE.xs, gap: SPACE.xs }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
        <RoundButton testID="play-close" label={t.close} glyph="✕" onPress={leave} />
        <View
          accessible
          accessibilityLabel={name ? `${fill(t.stepOf, { n: step + 1 })}: ${name}` : t.rewardTitle}
          style={{ flex: 1, gap: SPACE.xs, alignItems: "center" }}
        >
          <View style={{ flexDirection: "row", gap: 6, alignSelf: "stretch" }}>
            {names.map((item, index) => (
              <View
                key={item}
                style={{
                  flex: 1,
                  height: 10,
                  borderRadius: 5,
                  borderWidth: theme.highContrast ? 2 : 0,
                  borderColor: theme.palette.ink,
                  backgroundColor: index <= step ? world.deep : theme.palette.card,
                }}
              />
            ))}
          </View>
          {name ? (
            <Txt size={14} bold>
              {name}
            </Txt>
          ) : null}
        </View>
        <RoundButton
          testID="play-listen"
          label={playing ? t.stop : t.readToMe}
          glyph={playing ? "■" : "🔊"}
          onPress={() => {
            setAsked(true);
            if (playing) narration.stop();
            else narration.play();
          }}
        />
      </View>
      {asked && narration.voice.kind === "none" ? (
        <Txt size={14} tone="muted">
          {t.noVoice}
        </Txt>
      ) : null}
    </View>
  );
}

export function RoundButton({ testID, label, glyph, onPress }: { testID: string; label: string; glyph: string; onPress: () => void }) {
  const { theme } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: MIN_TOUCH,
        height: MIN_TOUCH,
        borderRadius: MIN_TOUCH / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.palette.card,
        borderWidth: theme.highContrast ? 2 : 1,
        borderColor: theme.palette.line,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Txt size={20} bold style={{ fontSize: 20, lineHeight: 26 }}>
        {glyph}
      </Txt>
    </Pressable>
  );
}

// With large text the reason can land below the screen, so it scrolls into view.
function Body({ children, answered }: { children: ReactNode; answered: boolean }) {
  const still = useReducedMotion();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    if (!answered) return;
    const timer = setTimeout(() => scroll.current?.scrollToEnd({ animated: !still }), 150);
    return () => clearTimeout(timer);
  }, [answered, still]);
  return (
    <ScrollView
      ref={scroll}
      testID="play-body"
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: SPACE.lg, paddingBottom: SPACE.xl, flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

function GuessStep({ wonder, world, guess, onPick }: { wonder: Wonder; world: World; guess: Choice | null; onPick: (choice: Choice) => void }) {
  const { locale } = useApp();
  return (
    <View style={{ gap: SPACE.lg }}>
      <View style={{ alignItems: "center", gap: SPACE.sm }}>
        <Bob>
          <WonderIcon icon={wonder.icon} world={world} size={104} />
        </Bob>
        <Txt size={16} bold style={{ color: world.deep, textAlign: "center" }}>
          {wonder.title[locale]}
        </Txt>
      </View>
      <Question testID="guess" question={wonder.guess} answer={guess} onPick={onPick} reveal={false} world={world} />
    </View>
  );
}

function LabStep({
  wonder,
  world,
  missions,
  onMission,
}: {
  wonder: Wonder;
  world: World;
  missions: Missions;
  onMission: (index: Choice) => void;
}) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  return (
    <View style={{ gap: SPACE.lg }}>
      <View testID="missions" accessibilityLabel={t.missions} style={{ gap: SPACE.sm }}>
        {wonder.lab.missions.map((mission, index) => {
          const done = missions[index as Choice];
          return (
            <View
              key={index}
              testID={done ? `mission-${index}-done` : `mission-${index}`}
              accessible
              accessibilityLiveRegion="polite"
              accessibilityLabel={done ? `${mission.text[locale]}, ${t.missionDone}` : mission.text[locale]}
              style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}
            >
              <PopIn key={done ? "done" : "open"}>
                <Emoji size={theme.size(20)}>{done ? "⭐" : "☆"}</Emoji>
              </PopIn>
              <Txt size={16} bold={!done} tone={done ? "ok" : "ink"} style={{ flex: 1 }}>
                {mission.text[locale]}
              </Txt>
            </View>
          );
        })}
      </View>
      <LabView lab={wonder.lab} locale={locale} accent={world.deep} onMission={onMission} />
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
              {card === 1 && topic ? (
                <Illustration svg={topic.illustrationSvg} aspect={aspect} />
              ) : (
                <StoryStage icon={story.icon} card={card} world={world} />
              )}
              <CardText>
                <Txt size={25} bold role="header" style={{ textAlign: "center" }}>
                  {story.title[locale]}
                </Txt>
                <Txt size={19} style={{ textAlign: "center" }}>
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
        <Button testID="story-back" variant="pill" label={card === 0 ? `‹ ${t.backToLab}` : `‹ ${t.back}`} onPress={onBack} />
        {last ? null : (
          <Txt size={14} tone="muted">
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
        padding: SPACE.sm,
        borderRadius: 32,
        borderWidth: theme.highContrast ? 2 : 0,
        borderColor: theme.palette.ink,
        backgroundColor: theme.palette.card,
      }}
    >
      {children}
    </View>
  );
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
      <StoryStage icon={result.right ? "🎯" : "😮"} card={0} world={world} />
      <CardText>
        <Txt size={25} bold role="header" style={{ textAlign: "center" }}>
          {result.right ? t.guessTitleRight : t.guessTitleWrong}
        </Txt>
        {result.right ? null : <Fact label={t.youGuessed} text={result.guessed[locale]} />}
        <Fact label={t.theAnswer} text={result.answer[locale]} strong />
        <Txt size={19} style={{ textAlign: "center" }}>
          {wonder.guess.why[locale]}
        </Txt>
      </CardText>
    </View>
  );
}

function Fact({ label, text, strong = false }: { label: string; text: string; strong?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${text}`} style={{ alignItems: "center" }}>
      <Txt size={14} tone="muted" bold>
        {label}
      </Txt>
      <Txt size={strong ? 22 : 18} bold={strong} tone={strong ? "ok" : "ink"} style={{ textAlign: "center" }}>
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
  const { palette } = theme;
  const t = UI[locale];
  const result = guessResult(wonder.guess, attempt.guess);
  const stars = starsFor(attempt.missions);
  // Read once, before this win is saved: a second win is not a new badge.
  const [firstTime] = useState(() => starsOf(state.progress, wonder.slug) === 0);
  return (
    <View testID="reward" style={{ gap: SPACE.lg, alignItems: "center" }}>
      <Txt size={20} bold role="header" style={{ color: world.deep, textAlign: "center" }}>
        {stars === 0 ? t.rewardNone : firstTime ? t.rewardTitle : t.rewardAgain}
      </Txt>
      <PopIn delay={150}>
        <WonderIcon icon={wonder.icon} world={world} size={168} />
      </PopIn>
      {stars === 0 ? null : (
        <>
          <Txt size={28} bold style={{ textAlign: "center" }}>
            {wonder.badge[locale]}
          </Txt>
          <PopIn delay={350}>
            <Stars stars={stars} size={40} />
          </PopIn>
        </>
      )}
      <View testID="reward-guess" style={{ gap: SPACE.xs }}>
        <Txt style={{ textAlign: "center" }}>
          {result.right ? t.rewardGuessRight : fill(t.rewardGuessWrong, { guess: result.guessed[locale] })}
        </Txt>
        {stars === 0 ? <Txt style={{ textAlign: "center" }}>{t.rewardNoneBody}</Txt> : null}
      </View>
      {stars === 1 || stars === 2 ? (
        <Button testID="reward-lab" variant="primary" label={`⭐ ${t.rewardMore}`} accessibilityLabel={t.rewardMore} onPress={onLab} />
      ) : null}
      <View
        testID="reward-together"
        style={{
          alignSelf: "stretch",
          flexDirection: "row",
          gap: SPACE.md,
          padding: SPACE.lg,
          borderRadius: RADIUS.md,
          borderWidth: theme.highContrast ? 2 : 0,
          borderColor: palette.ink,
          backgroundColor: palette.card,
        }}
      >
        <Emoji size={36}>🤝</Emoji>
        <View style={{ flex: 1, gap: SPACE.xs }}>
          <Txt size={18} bold role="header">
            {t.together}
          </Txt>
          <Txt size={17}>{wonder.together[locale]}</Txt>
        </View>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: SPACE.sm }}>
        {stars === 3 ? <Button testID="reward-lab" variant="pill" label={`↻ ${t.playAgain}`} accessibilityLabel={t.playAgain} onPress={onLab} /> : null}
        <Button
          testID="reward-read"
          variant="pill"
          role="link"
          label={`📖 ${t.fullStory}`}
          accessibilityLabel={t.fullStory}
          onPress={() => openArticle(wonder.slug)}
        />
        <Button testID="reward-home" variant="pill" role="link" label={`🏠 ${t.goHome}`} accessibilityLabel={t.goHome} onPress={goHome} />
      </View>
    </View>
  );
}

function Footer({ wonder, attempt, questions, onNext, onLab }: { wonder: Wonder; attempt: Attempt; questions: number; onNext: () => void; onLab: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  switch (attempt.step) {
    case "guess":
      return <FooterButton label={attempt.guess === null ? t.pickFirst : t.letsFindOut} disabled={attempt.guess === null} onPress={onNext} />;
    case "play":
      return <LabFooter missions={attempt.missions} onNext={onNext} />;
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
        <FooterButton testID="reward-lab" label={`🔬 ${t.backToLab}`} spoken={t.backToLab} disabled={false} onPress={onLab} />
      ) : (
        <NextWonder current={wonder.slug} />
      );
    default: {
      const exhaustive: never = attempt;
      return exhaustive;
    }
  }
}

// Mounted for one visit to the lab, so every visit gets the full time to try
// before the way out appears.
function LabFooter({ missions, onNext }: { missions: Missions; onNext: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setStuck(true), STUCK_MS);
    return () => clearTimeout(timer);
  }, []);
  // The mission list can be off screen, so the button counts the stars too.
  const won = starsFor(missions);
  if (won === 0) return <FooterButton label={stuck ? t.missionSkip : t.missionFirst} disabled={!stuck} onPress={onNext} />;
  return <FooterButton label={`${"⭐".repeat(won)} ${t.findOutWhy}`} spoken={`${t.findOutWhy}, ${fill(t.starsLabel, { n: won })}`} disabled={false} onPress={onNext} />;
}

function FooterButton({ testID = "play-next", label, spoken, disabled, onPress }: { testID?: string; label: string; spoken?: string | undefined; disabled: boolean; onPress: () => void }) {
  return (
    <View style={{ paddingHorizontal: SPACE.lg, paddingBottom: SPACE.md, paddingTop: SPACE.sm }}>
      <BigButton testID={testID} label={label} accessibilityLabel={spoken} disabled={disabled} onPress={onPress} />
    </View>
  );
}

// Straight on to another wonder while it is still fun. Nothing starts by itself.
function NextWonder({ current }: { current: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  const next = useNextStep();
  const wonder = next && next.kind !== "read" && next.wonder.slug !== current ? next.wonder : null;
  return (
    <View style={{ paddingHorizontal: SPACE.lg, paddingBottom: SPACE.md, paddingTop: SPACE.sm }}>
      {wonder ? (
        <BigButton
          testID="reward-next"
          role="link"
          label={`${wonder.icon} ${wonder.title[locale]} ▶`}
          accessibilityLabel={`${t.nextWonder}: ${wonder.title[locale]}`}
          onPress={() => router.replace({ pathname: "/play/[slug]", params: { slug: wonder.slug } })}
        />
      ) : (
        <BigButton testID="reward-done" role="link" label={t.goHome} onPress={goHome} />
      )}
    </View>
  );
}
