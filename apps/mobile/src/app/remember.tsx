import { useState } from "react";
import { View } from "react-native";
import { dayNumber } from "@wonderlab/shared";
import { useApp } from "../app-provider.tsx";
import { UI, fill } from "../copy.ts";
import { Confetti } from "../motion.tsx";
import { MainButton } from "../play-parts.tsx";
import { goHome } from "../play-screen.tsx";
import { NO_TRIES, pickAnswer, type Choice, type Tries } from "../player.ts";
import { Question } from "../question.tsx";
import { firstAnswer, rememberRound } from "../rounds.ts";
import { SPACE } from "../theme.ts";
import { BigButton, Emoji, Heading, Screen, Txt } from "../ui.tsx";
import { getWonder } from "../wonders.ts";

type Turn = { readonly index: number; readonly tries: Tries; readonly right: number };

export default function RememberScreen() {
  const { state, dispatch, locale, theme, day } = useApp();
  // Answering moves a card out of the due list, so the round is fixed here.
  const [round] = useState(() => rememberRound(state.progress.reviews, day, getWonder));
  const [turn, setTurn] = useState<Turn>({ index: 0, tries: NO_TRIES, right: 0 });
  const t = UI[locale];
  const item = round[turn.index];
  if (!item) {
    return (
      <>
        <Screen testID={round.length ? "remember-done" : "remember-none"} edges={["bottom"]}>
          <Emoji size={96}>{round.length ? "🧠" : "🌱"}</Emoji>
          {round.length ? (
            <View accessibilityLiveRegion="polite" style={{ gap: SPACE.sm, alignItems: "center" }}>
              <Heading size={30} center>{turn.right > 0 ? t.rememberDone : t.rememberTry}</Heading>
              <Txt size={18} style={{ textAlign: "center" }}>
                {fill(t.rememberScore, { n: turn.right, total: round.length })}
              </Txt>
              <Txt tone="muted" style={{ textAlign: "center" }}>
                {turn.right < round.length ? t.rememberLater : t.rememberAll}
              </Txt>
            </View>
          ) : (
            <Txt size={18} style={{ textAlign: "center" }}>
              {t.rememberNone}
            </Txt>
          )}
          <BigButton testID="remember-home" role="link" label={t.goHome} onPress={goHome} />
        </Screen>
        {turn.right > 0 ? <Confetti /> : null}
      </>
    );
  }
  const { wonder, question } = item;
  const pick = (choice: Choice) => {
    const right = firstAnswer(turn.tries, choice, question.correct);
    if (right !== null) dispatch({ type: "answerReview", slug: wonder.slug, right, day: dayNumber(new Date()) });
    setTurn({ ...turn, tries: pickAnswer(turn.tries, choice, question.correct), right: turn.right + (right ? 1 : 0) });
  };
  return (
    <Screen testID="screen-remember" edges={["bottom"]}>
      <Txt size={15} bold tone="muted">
        {`${wonder.icon} ${wonder.title[locale]} · ${fill(t.questionOf, { n: turn.index + 1, total: round.length })}`}
      </Txt>
      <Question key={turn.index} testID="prove" question={question} answer={turn.tries.answer} missed={turn.tries.missed} onPick={pick} reveal world={theme.world(wonder.color)} />
      <MainButton
        testID="remember-next"
        label={turn.tries.answer === null ? t.pickAnswer : turn.index + 1 < round.length ? t.next : t.finish}
        disabled={turn.tries.answer === null}
        onPress={() => setTurn({ index: turn.index + 1, tries: NO_TRIES, right: turn.right })}
      />
    </Screen>
  );
}
