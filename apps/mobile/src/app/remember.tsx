import { useState } from "react";
import { View } from "react-native";
import { dayNumber, type Wonder } from "@wonderlab/shared";
import { useApp } from "../app-provider.tsx";
import { Buddy } from "../buddy.tsx";
import { UI, fill } from "../copy.ts";
import { Ideas, WonderShelf } from "../ideas.tsx";
import { Confetti } from "../motion.tsx";
import { MainButton } from "../play-parts.tsx";
import { goHome } from "../play-screen.tsx";
import { NO_TRIES, pickAnswer, type Choice, type Tries } from "../player.ts";
import { Question, useScrollToPick } from "../question.tsx";
import { firstAnswer, rememberRound } from "../rounds.ts";
import { SPACE } from "../theme.ts";
import { BigButton, Emoji, Heading, Screen, Txt } from "../ui.tsx";
import { getWonder } from "../wonders.ts";

type Turn = { readonly index: number; readonly tries: Tries; readonly missed: readonly Wonder[] };

export default function RememberScreen() {
  const { state, dispatch, locale, theme, day } = useApp();
  // Answering moves a card out of the due list, so the round is fixed here.
  const [round] = useState(() => rememberRound(state.progress.reviews, day, getWonder));
  const [turn, setTurn] = useState<Turn>({ index: 0, tries: NO_TRIES, missed: [] });
  const scroll = useScrollToPick(Number(turn.tries.missed !== null) + Number(turn.tries.answer !== null));
  const t = UI[locale];
  const right = round.length - turn.missed.length;
  const item = round[turn.index];
  if (!item) {
    return (
      <>
        <Screen testID={round.length ? "remember-done" : "remember-none"} edges={["bottom"]}>
          <View style={{ alignItems: "center" }}>
            {round.length ? <Buddy size={112} mood={right > 0 ? "glad" : "think"} delay={400} /> : <Emoji size={96}>🌱</Emoji>}
          </View>
          {round.length ? (
            <View accessibilityLiveRegion="polite" style={{ gap: SPACE.sm, alignItems: "center" }}>
              <Heading size="display" center>{right > 0 ? t.rememberDone : t.rememberTry}</Heading>
              {right > 0 ? (
                <Txt size="large" style={{ textAlign: "center" }}>
                  {fill(t.rememberScore, { n: right, total: round.length })}
                </Txt>
              ) : null}
              <Txt tone="muted" style={{ textAlign: "center" }}>
                {right < round.length ? t.rememberLater : t.rememberAll}
              </Txt>
            </View>
          ) : (
            <Txt size="large" style={{ textAlign: "center" }}>
              {t.rememberNone}
            </Txt>
          )}
          <BigButton testID="remember-home" role="link" label={t.goHome} onPress={goHome} />
          {round.length ? <WonderShelf testID="remember-look-again" title={t.lookAgain} wonders={turn.missed} /> : <Ideas />}
        </Screen>
        {right > 0 ? <Confetti /> : null}
      </>
    );
  }
  const { wonder, question } = item;
  const pick = (choice: Choice) => {
    const knew = firstAnswer(turn.tries, choice, question.correct);
    if (knew !== null) dispatch({ type: "answerReview", slug: wonder.slug, right: knew, day: dayNumber(new Date()) });
    setTurn({ ...turn, tries: pickAnswer(turn.tries, choice, question.correct), missed: knew === false ? [...turn.missed, wonder] : turn.missed });
  };
  return (
    <Screen key={turn.index} testID="screen-remember" scroll={scroll} edges={["bottom"]}>
      <Txt size="small" bold tone="muted">
        {`${wonder.icon} ${wonder.title[locale]} · ${fill(t.questionOf, { n: turn.index + 1, total: round.length })}`}
      </Txt>
      <Question key={turn.index} testID="prove" question={question} answer={turn.tries.answer} missed={turn.tries.missed} onPick={pick} reveal world={theme.world(wonder.color)} />
      <MainButton
        testID="remember-next"
        label={turn.tries.answer === null ? t.pickAnswer : turn.index + 1 < round.length ? t.next : t.finish}
        disabled={turn.tries.answer === null}
        onPress={() => setTurn({ index: turn.index + 1, tries: NO_TRIES, missed: turn.missed })}
      />
    </Screen>
  );
}
