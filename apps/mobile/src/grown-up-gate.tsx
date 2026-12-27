import { useState, type ReactNode } from "react";
import { TextInput, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { isSumRight, makeSum } from "./grown-up.ts";
import { MIN_TOUCH, RADIUS, SPACE, TEXT } from "./theme.ts";
import { BigButton, Card, Emoji, Heading, Screen, Title, Txt } from "./ui.tsx";

// One right answer opens every grown-up page for two minutes, so a parent
// going from Settings to Plus is asked once.
const PASS_MS = 120_000;
let passedAt = -Infinity;
export const hasGrownUpPass = () => Date.now() - passedAt < PASS_MS;
export const giveGrownUpPass = () => {
  passedAt = Date.now();
};

export function GrownUpScreen({ children }: { children: ReactNode }) {
  const [passed, setPassed] = useState(hasGrownUpPass);
  if (passed) return children;
  return (
    <Screen testID="screen-grown-up" edges={["bottom"]}>
      <GrownUpCheck
        onPass={() => {
          giveGrownUpPass();
          setPassed(true);
        }}
      />
    </Screen>
  );
}

export function GrownUpCheck({ onPass }: { onPass: () => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const [sum, setSum] = useState(() => makeSum(Math.random));
  const [typed, setTyped] = useState("");
  const [wrong, setWrong] = useState(false);
  const t = UI[locale];
  const check = () => {
    if (isSumRight(sum, typed)) return onPass();
    setWrong(true);
    setTyped("");
    setSum(makeSum(Math.random));
  };
  return (
    <Card testID="grown-up-check">
      <Emoji size={48}>🦉</Emoji>
      <Heading center>{t.gateTitle}</Heading>
      <Txt style={{ textAlign: "center" }}>{t.gateBody}</Txt>
      {wrong ? (
        <View accessibilityLiveRegion="polite" testID="grown-up-wrong">
          <Txt tone="bad">{t.gateWrong}</Txt>
        </View>
      ) : null}
      <View testID="grown-up-sum" accessible accessibilityLabel={`${sum.a} × ${sum.b}`}>
        <Title size="display" style={{ textAlign: "center" }}>
          {`${sum.a} × ${sum.b} = ?`}
        </Title>
      </View>
      <TextInput
        testID="grown-up-answer"
        value={typed}
        onChangeText={setTyped}
        onSubmitEditing={check}
        keyboardType="number-pad"
        maxLength={4}
        accessibilityLabel={t.gateAnswer}
        placeholder={t.gateAnswer}
        placeholderTextColor={palette.muted}
        style={{
          minHeight: MIN_TOUCH + 8,
          borderRadius: RADIUS.sm,
          borderWidth: 2,
          borderColor: palette.brand,
          color: palette.ink,
          backgroundColor: palette.card,
          ...theme.face("text"),
          fontSize: theme.size(TEXT.title),
          textAlign: "center",
          paddingHorizontal: SPACE.md,
        }}
      />
      <BigButton testID="grown-up-go" label={t.gateGo} disabled={typed === ""} onPress={check} />
    </Card>
  );
}
