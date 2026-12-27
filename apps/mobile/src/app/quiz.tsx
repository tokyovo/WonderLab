import { useReducer, useState } from "react";
import { View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { Buddy } from "../buddy.tsx";
import { ANIMAL_COPY, UI, fill } from "../copy.ts";
import { Icon } from "../icon.tsx";
import { Ideas, WonderShelf } from "../ideas.tsx";
import { Confetti, PopIn } from "../motion.tsx";
import { MainButton } from "../play-parts.tsx";
import { goHome } from "../play-screen.tsx";
import { Question, useScrollToPick } from "../question.tsx";
import { QUIZ_PLAYERS, QUIZ_START, advanceQuiz, missedWonders, quizPlayer, quizRound, quizScore, type QuizMove, type QuizPlayer, type QuizTurn, type RoundQuestion } from "../rounds.ts";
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
        <Txt size="large" style={{ textAlign: "center" }}>
          {UI[locale].quizNone}
        </Txt>
        <Ideas />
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
  const scroll = useScrollToPick(turn.phase === "ask" && turn.answer !== null ? 1 : 0);
  const t = UI[locale];
  const child = useChildName();

  if (turn.phase === "done") return <Done round={round} right={turn.right} onAgain={onAgain} />;

  const index = turn.right.length;
  const isChild = quizPlayer(index) === "child";
  if (turn.phase === "pass") {
    return (
      <Screen testID="quiz-pass" edges={["bottom"]}>
        <PopIn key={index}>
          <Card style={{ alignItems: "center", paddingVertical: SPACE.xl * 2 }}>
            {isChild ? <Avatar animal={profile.animal} size={120} /> : <Emoji size={96}>🧑‍🏫</Emoji>}
            <Txt size="large" tone="muted">
              {t.quizPass}
            </Txt>
            <Heading size="display" center>{isChild ? child : t.quizGrownUp}</Heading>
          </Card>
        </PopIn>
        <BigButton testID="quiz-ready" label={t.quizReady} onPress={() => move({ type: "ready" })} />
      </Screen>
    );
  }

  const item = round[index];
  if (!item) return null;
  return (
    <Screen testID="quiz-ask" scroll={scroll} edges={["bottom"]}>
      <Txt size="small" bold tone="muted">
        {`${isChild ? child : t.quizGrownUpShort} · ${fill(t.questionOf, { n: index + 1, total: round.length })}`}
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
        label={turn.answer === null ? t.pickAnswer : index + 1 < round.length ? t.next : t.finish}
        disabled={turn.answer === null}
        onPress={() => {
          if (index + 1 === round.length) play("badge");
          move({ type: "next" });
        }}
      />
    </Screen>
  );
}

function useChildName(): string {
  const { profile, locale } = useApp();
  return profile.name || ANIMAL_COPY[profile.animal].name[locale];
}

// They played as a team, so the score is one number and nobody comes second.
// With nothing right there is no number at all: every answer was explained.
function Done({ round, right, onAgain }: { round: readonly RoundQuestion[]; right: readonly boolean[]; onAgain: () => void }) {
  const { locale } = useApp();
  const t = UI[locale];
  const total = right.filter(Boolean).length;
  return (
    <>
      <Screen testID="quiz-done" edges={["bottom"]}>
        <View accessibilityLiveRegion="polite" style={{ alignItems: "center", gap: SPACE.xs }}>
          <Heading size="display" center>{t.quizDone}</Heading>
          <Txt size="large" style={{ textAlign: "center" }}>
            {total === 0 ? t.quizTricky : fill(t.quizTeam, { n: total, total: round.length })}
          </Txt>
        </View>
        <View testID="quiz-players" style={{ flexDirection: "row", gap: SPACE.md }}>
          {QUIZ_PLAYERS.map((player) => (
            <PlayerResult key={player} player={player} score={quizScore(right, player)} />
          ))}
        </View>
        <BigButton testID="quiz-again" icon="again" label={t.quizAgain} onPress={onAgain} />
        <WonderShelf testID="quiz-look-again" title={t.lookAgain} wonders={missedWonders(right, round)} />
        <Button testID="quiz-home" variant="quiet" role="link" icon="home" label={t.goHome} onPress={goHome} />
      </Screen>
      {total > 0 ? <Confetti /> : null}
    </>
  );
}

function PlayerResult({ player, score }: { player: QuizPlayer; score: number }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const child = useChildName();
  const name = player === "child" ? child : t.quizGrownUpShort;
  const result = score === 0 ? t.quizTry : fill(t.quizRight, { n: score });
  return (
    <View testID={`quiz-result-${player}`} accessible accessibilityLabel={`${name}: ${result}`} style={{ flex: 1 }}>
      <Card style={{ flexGrow: 1, alignItems: "center", gap: SPACE.sm, padding: SPACE.md }}>
        {player === "child" ? <Buddy size={80} mood="glad" delay={500} /> : <Emoji size={64}>🧑‍🏫</Emoji>}
        <View style={{ alignItems: "center" }}>
          <Title style={{ textAlign: "center" }}>{name}</Title>
          <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.xs }}>
            {score > 0 ? <Icon name="check" size={theme.size(20)} tone="ok" /> : null}
            <Txt bold tone={score > 0 ? "ok" : "muted"} style={{ flexShrink: 1, textAlign: "center" }}>
              {result}
            </Txt>
          </View>
        </View>
      </Card>
    </View>
  );
}
