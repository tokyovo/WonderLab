import { useReducer, useState } from "react";
import { View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { ANIMAL_COPY, UI, fill } from "../copy.ts";
import { Confetti, PopIn } from "../motion.tsx";
import { MainButton } from "../play-parts.tsx";
import { goHome } from "../play-screen.tsx";
import { Question } from "../question.tsx";
import { QUIZ_START, advanceQuiz, quizPlayer, quizRound, type QuizMove, type QuizTurn, type RoundQuestion } from "../rounds.ts";
import { SPACE } from "../theme.ts";
import { Avatar, BigButton, Button, Card, Emoji, Heading, Screen, Title, Txt } from "../ui.tsx";
import { getWonder } from "../wonders.ts";

export default function QuizScreen() {
  const { state, locale } = useApp();
  const [game, setGame] = useState(() => ({ id: 0, round: quizRound(state.progress.finished, getWonder, Math.random) }));
  if (game.round.length === 0) {
    return (
      <Screen testID="quiz-none" edges={["bottom"]}>
        <Emoji size={96}>🌱</Emoji>
        <Txt size={18} style={{ textAlign: "center" }}>
          {UI[locale].quizNone}
        </Txt>
        <BigButton testID="quiz-home" role="link" label={UI[locale].goHome} onPress={goHome} />
      </Screen>
    );
  }
  return (
    <Game
      key={game.id}
      round={game.round}
      onAgain={() => setGame({ id: game.id + 1, round: quizRound(state.progress.finished, getWonder, Math.random) })}
    />
  );
}

function Game({ round, onAgain }: { round: readonly RoundQuestion[]; onAgain: () => void }) {
  const { profile, locale, theme, play } = useApp();
  const [turn, move] = useReducer((now: QuizTurn, next: QuizMove) => advanceQuiz(now, next, round), QUIZ_START);
  const t = UI[locale];
  const child = profile.name || ANIMAL_COPY[profile.animal].name[locale];

  if (turn.phase === "done") {
    return (
      <>
        <Screen testID="quiz-done" edges={["bottom"]}>
          <Emoji size={96}>🏆</Emoji>
          <View accessibilityLiveRegion="polite" style={{ alignItems: "center", gap: SPACE.sm }}>
            <Heading size={32} center>{t.quizDone}</Heading>
            <Title size={20} style={{ textAlign: "center" }}>
              {fill(t.quizTeam, { n: turn.score.child + turn.score.grownUp, total: round.length })}
            </Title>
            <Txt tone="muted" style={{ textAlign: "center" }}>
              {`${child}: ${turn.score.child} · ${t.quizGrownUpShort}: ${turn.score.grownUp}`}
            </Txt>
          </View>
          <BigButton testID="quiz-again" icon="again" label={t.quizAgain} onPress={onAgain} />
          <Button testID="quiz-home" role="link" icon="home" label={t.goHome} onPress={goHome} />
        </Screen>
        <Confetti />
      </>
    );
  }

  const isChild = quizPlayer(turn.index) === "child";
  if (turn.phase === "pass") {
    return (
      <Screen testID="quiz-pass" edges={["bottom"]}>
        <PopIn key={turn.index}>
          <Card style={{ alignItems: "center", paddingVertical: SPACE.xl * 2 }}>
            {isChild ? <Avatar animal={profile.animal} size={120} /> : <Emoji size={96}>🧑‍🏫</Emoji>}
            <Txt size={18} tone="muted">
              {t.quizPass}
            </Txt>
            <Heading size={32} center>{isChild ? child : t.quizGrownUp}</Heading>
          </Card>
        </PopIn>
        <BigButton testID="quiz-ready" label={t.quizReady} onPress={() => move({ type: "ready" })} />
      </Screen>
    );
  }

  const item = round[turn.index];
  if (!item) return null;
  return (
    <Screen testID="quiz-ask" edges={["bottom"]}>
      <Txt size={15} bold tone="muted">
        {`${isChild ? child : t.quizGrownUpShort} · ${fill(t.questionOf, { n: turn.index + 1, total: round.length })}`}
      </Txt>
      <Question
        testID="prove"
        question={item.question}
        answer={turn.answer}
        onPick={(choice) => move({ type: "pick", choice })}
        reveal
        world={theme.world(item.wonder.color)}
      />
      <MainButton
        testID="quiz-next"
        label={turn.answer === null ? t.pickAnswer : turn.index + 1 < round.length ? t.next : t.finish}
        disabled={turn.answer === null}
        onPress={() => {
          if (turn.index + 1 === round.length) play("badge");
          move({ type: "next" });
        }}
      />
    </Screen>
  );
}
