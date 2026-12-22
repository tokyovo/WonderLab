import type { PlayQuestion } from "@wonderlab/shared";
import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { PopIn } from "./motion.tsx";
import { isChoice, type Choice } from "./player.ts";
import { RADIUS, SPACE, type World } from "./theme.ts";
import { Emoji, Txt } from "./ui.tsx";

// One question with three big answers. With reveal, the first pick is final
// and the reason appears. Without it, this is a guess the child can change.
export function Question({
  question,
  answer,
  onPick,
  reveal,
  world,
  testID,
}: {
  question: PlayQuestion;
  answer: Choice | null;
  onPick: (choice: Choice) => void;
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
      <Txt size={23} bold role="header">
        {question.question[locale]}
      </Txt>
      <View accessibilityRole="radiogroup" accessibilityLabel={question.question[locale]} style={{ gap: SPACE.md }}>
        {question.choices.map((choice, index) => {
          const chosen = answer === index;
          const right = told && index === question.correct;
          const wrong = told && chosen && !right;
          const edge = right ? palette.ok : wrong ? palette.bad : chosen ? world.deep : palette.line;
          return (
            <Pressable
              key={index}
              testID={`${testID}-${index}`}
              accessibilityRole="radio"
              accessibilityLabel={right ? `${choice[locale]}, ${t.theAnswer}` : choice[locale]}
              accessibilityState={{ checked: chosen, disabled: told }}
              disabled={told}
              onPress={() => {
                if (!isChoice(index)) return;
                play(reveal && index === question.correct ? "win" : "tap");
                onPick(index);
              }}
              style={({ pressed }) => ({
                minHeight: 64,
                flexDirection: "row",
                alignItems: "center",
                gap: SPACE.md,
                borderRadius: RADIUS.md,
                borderWidth: 3,
                borderColor: edge,
                backgroundColor: chosen && !told ? world.soft : palette.card,
                paddingHorizontal: SPACE.lg,
                paddingVertical: SPACE.md,
                opacity: told && !right && !chosen ? 0.6 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }],
              })}
            >
              <View
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  borderWidth: 3,
                  borderColor: edge,
                  backgroundColor: chosen || right ? edge : "transparent",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {right || wrong ? (
                  <Txt size={13} bold tone="onBrand" style={{ fontSize: 13, lineHeight: 18 }}>
                    {right ? "✓" : "✕"}
                  </Txt>
                ) : null}
              </View>
              <Txt size={18} bold style={{ flex: 1 }}>
                {choice[locale]}
              </Txt>
            </Pressable>
          );
        })}
      </View>
      {told ? (
        <PopIn>
          <View
            testID={`${testID}-why`}
            accessibilityLiveRegion="polite"
            style={{
              flexDirection: "row",
              gap: SPACE.md,
              borderRadius: RADIUS.md,
              borderWidth: 2,
              borderColor: answer === question.correct ? palette.ok : palette.line,
              backgroundColor: palette.card,
              padding: SPACE.lg,
            }}
          >
            <Emoji size={34}>{answer === question.correct ? "🎉" : "💡"}</Emoji>
            <View style={{ flex: 1, gap: SPACE.xs }}>
              <Txt size={18} bold tone={answer === question.correct ? "ok" : "ink"}>
                {answer === question.correct ? t.answerRight : t.answerWrong}
              </Txt>
              <Txt size={17}>{question.why[locale]}</Txt>
            </View>
          </View>
        </PopIn>
      ) : null}
    </View>
  );
}
