import type { PlayQuestion } from "@wonderlab/shared";
import { useEffect, useRef, type ComponentRef, type RefObject } from "react";
import { View, type ScrollView } from "react-native";
import { useApp } from "./app-provider.tsx";
import { Buddy } from "./buddy.tsx";
import { UI } from "./copy.ts";
import { Icon } from "./icon.tsx";
import { Lift, PopIn, Press, useReducedMotion } from "./motion.tsx";
import { isChoice, type Choice } from "./player.ts";
import { RADIUS, SPACE, type World } from "./theme.ts";
import { Button, Heading, Title, Txt } from "./ui.tsx";

// With large text the words after a pick can land below the screen, so they
// scroll into view. For the ref of the page's ScrollView.
export function useScrollToPick(picks: number): RefObject<ComponentRef<typeof ScrollView> | null> {
  const still = useReducedMotion();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const seen = useRef(picks);
  useEffect(() => {
    const more = picks > seen.current;
    seen.current = picks;
    if (!more) return;
    const timer = setTimeout(() => scroll.current?.scrollToEnd({ animated: !still }), 150);
    return () => clearTimeout(timer);
  }, [picks, still]);
  return scroll;
}

// The player's animal beside what it says about a pick.
const BUDDY = 44;

// One question with three big answers. With reveal, a pick is final and the
// reason appears. Without it, this is a guess the child can change. A first pick
// kept in `missed` is marked and out of play, and gives nothing else away.
export function Question({
  question,
  answer,
  missed = null,
  onPick,
  onLab,
  reveal,
  world,
  testID,
}: {
  question: PlayQuestion;
  answer: Choice | null;
  missed?: Choice | null;
  onPick: (choice: Choice) => void;
  // Offered after a miss, where there is a lab to look in.
  onLab?: () => void;
  reveal: boolean;
  world: World;
  testID: "guess" | "prove";
}) {
  const { locale, theme, play } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const told = reveal && answer !== null;
  return (
    <View style={{ gap: SPACE.md }}>
      <Heading>{question.question[locale]}</Heading>
      <View accessibilityRole="radiogroup" accessibilityLabel={question.question[locale]} style={{ gap: SPACE.sm }}>
        {question.choices.map((choice, index) => {
          const chosen = answer === index;
          const right = told && index === question.correct;
          const out = missed === index;
          const wrong = out || (told && chosen && !right);
          return (
            <AnswerRow
              key={index}
              testID={`${testID}-${index}`}
              label={choice[locale]}
              mark={right ? "right" : wrong ? "wrong" : chosen ? "chosen" : told ? "passed" : "open"}
              checked={chosen}
              disabled={told || out}
              world={world}
              onPress={() => {
                if (!isChoice(index)) return;
                play(reveal && index === question.correct ? "win" : "tap");
                onPick(index);
              }}
            />
          );
        })}
      </View>
      {told ? (
        <PopIn>
          <View
            testID={`${testID}-why`}
            accessibilityLiveRegion="polite"
            style={{
              gap: SPACE.sm,
              borderRadius: RADIUS.md,
              borderWidth: 2,
              borderColor: answer === question.correct ? palette.ok : palette.line,
              backgroundColor: palette.card,
              padding: SPACE.lg,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
              <Buddy size={BUDDY} mood={answer === question.correct ? "glad" : "think"} />
              <Title tone={answer === question.correct ? "ok" : "ink"} style={{ flex: 1 }}>
                {answer === question.correct ? t.answerRight : t.answerWrong}
              </Title>
            </View>
            {/* Under the animal, not beside it: large words need the whole width. */}
            <Txt size="large">{question.why[locale]}</Txt>
          </View>
        </PopIn>
      ) : missed !== null ? (
        <PopIn>
          <View
            testID={`${testID}-think`}
            style={{ gap: SPACE.sm, borderRadius: RADIUS.md, borderWidth: 2, borderColor: palette.line, backgroundColor: palette.card, padding: SPACE.md }}
          >
            <View accessibilityLiveRegion="polite" style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
              <Buddy size={BUDDY} mood="think" />
              <Txt size="large" bold style={{ flex: 1 }}>
                {t.answerThink}
              </Txt>
            </View>
            {onLab ? <Button testID={`${testID}-lab`} icon="flask" label={t.lookInLab} onPress={onLab} /> : null}
          </View>
        </PopIn>
      ) : null}
    </View>
  );
}

// "passed" is an answer that was neither picked nor right, once that is told.
export type AnswerMark = "open" | "chosen" | "right" | "wrong" | "passed";

// One answer to choose, with a ring that fills with a check or a cross.
export function AnswerRow({ testID, label, spoken = label, mark, checked, disabled, world, onPress }: {
  testID: string;
  label: string;
  // The name for screen readers, before what the mark adds to it.
  spoken?: string;
  mark: AnswerMark;
  checked: boolean;
  disabled: boolean;
  world: Pick<World, "deep" | "soft">;
  onPress: () => void;
}) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const color = { open: null, passed: null, chosen: world.deep, right: palette.ok, wrong: palette.bad }[mark];
  return (
    <Lift up={mark === "right" && checked} style={{ opacity: mark === "passed" ? 0.65 : 1 }}>
      <Press
        testID={testID}
        accessibilityRole="radio"
        accessibilityLabel={mark === "right" ? `${spoken}, ${t.theAnswer}` : mark === "wrong" ? `${spoken}, ${t.answerMissed}` : spoken}
        accessibilityState={{ checked, disabled }}
        disabled={disabled}
        onPress={onPress}
        style={{
          minHeight: 60,
          flexDirection: "row",
          alignItems: "center",
          gap: SPACE.md,
          borderRadius: RADIUS.md,
          borderWidth: color === null ? 2 : 3,
          // The words stay in place when the edge gets thicker.
          margin: color === null ? 1 : 0,
          borderColor: color ?? palette.line,
          backgroundColor: mark === "chosen" ? world.soft : palette.card,
          paddingHorizontal: SPACE.md,
          paddingVertical: SPACE.sm,
        }}
      >
        <View
          style={{
            width: 26,
            height: 26,
            borderRadius: 13,
            borderWidth: color === null ? 2 : 3,
            borderColor: color ?? palette.muted,
            backgroundColor: color ?? "transparent",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {mark === "right" || mark === "wrong" ? <Icon name={mark === "right" ? "check" : "close"} size={18} tone="onBrand" /> : null}
        </View>
        <Txt size="large" bold style={{ flex: 1 }}>
          {label}
        </Txt>
      </Press>
    </Lift>
  );
}
