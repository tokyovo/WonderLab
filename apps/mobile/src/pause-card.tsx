// The pause to think inside an article: a still picture of the wonder's lab,
// one question, and the reason after a pick. Nothing here is saved.
import type { Locale, Text, Wonder } from "@wonderlab/shared";
import { useState } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import type { ArticlePause } from "./article-pause.ts";
import { UI } from "./copy.ts";
import { LAB_ASPECT, LabPicture } from "./lab-picture.tsx";
import { isChoice, type Choice } from "./player.ts";
import { RADIUS, SPACE } from "./theme.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";

// `locales` holds both languages when the article is read side by side.
export function PauseCard({ pause, wonder, locales }: { pause: ArticlePause; wonder: Wonder; locales: readonly Locale[] }) {
  const { locale, theme } = useApp();
  const [picked, setPicked] = useState<Choice | null>(null);
  const t = UI[locale];
  const world = theme.world(wonder.color);
  const { question, picture } = pause;
  const told = picked !== null;
  const right = picked === question.correct;
  const inAll = (text: Text, between: string) => locales.map((each) => text[each]).join(between);
  return (
    <Card testID="reader-pause" style={{ borderColor: world.deep, borderWidth: 2 }}>
      <Heading size={18}>{t.pauseTitle}</Heading>
      {picture === null ? null : (
        <View
          testID="reader-pause-picture"
          style={{
            width: "100%",
            maxWidth: 360,
            alignSelf: "center",
            aspectRatio: LAB_ASPECT,
            borderRadius: RADIUS.sm,
            overflow: "hidden",
            backgroundColor: world.soft,
            borderWidth: theme.highContrast ? 2 : 0,
            borderColor: theme.palette.ink,
          }}
        >
          <LabPicture lab={wonder.lab} input={picture} accent={world.deep} />
        </View>
      )}
      <InEach locales={locales} text={question.question} bold />
      <View accessibilityRole="radiogroup" accessibilityLabel={inAll(question.question, " ")} style={{ gap: SPACE.sm }}>
        {question.choices.map((choice, index) => {
          const answer = told && index === question.correct;
          return (
            <Button
              key={index}
              testID={`reader-pause-option-${index}`}
              role="radio"
              label={`${answer ? "✓ " : ""}${inAll(choice, "\n")}`}
              accessibilityLabel={`${inAll(choice, ", ")}${answer ? `, ${t.theAnswer}` : ""}`}
              active={picked === index}
              disabled={told}
              // The answer and the pick stay easy to read once the buttons are off.
              style={told && (answer || picked === index) ? { opacity: 1, ...(answer ? { borderColor: theme.palette.ok, borderWidth: 3 } : {}) } : null}
              onPress={() => {
                if (isChoice(index)) setPicked(index);
              }}
            />
          );
        })}
      </View>
      {told ? (
        <View testID="reader-pause-why" accessibilityLiveRegion="polite" style={{ gap: SPACE.xs }}>
          <Txt bold tone={right ? "ok" : "ink"}>
            {right ? t.answerRight : t.answerWrong}
          </Txt>
          <InEach locales={locales} text={question.why} />
        </View>
      ) : null}
    </Card>
  );
}

// Vietnamese under English in the brand color, as in the side-by-side article.
function InEach({ locales, text, bold = false }: { locales: readonly Locale[]; text: Text; bold?: boolean }) {
  return (
    <View style={{ gap: SPACE.xs }}>
      {locales.map((each) => (
        <Txt key={each} bold={bold} tone={locales.length > 1 && each === "vi" ? "brand" : "ink"}>
          {text[each]}
        </Txt>
      ))}
    </View>
  );
}
