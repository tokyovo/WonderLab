import { getTopicBySlug, topicAccess } from "@wonderlab/shared";
import { router, useIsFocused } from "expo-router";
import { Pressable, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { ANIMAL_COPY, UI, fill } from "../../copy.ts";
import { Bob } from "../../motion.tsx";
import type { NextStep } from "../../next-step.ts";
import { RoundButton } from "../../play-screen.tsx";
import type { ReadyPath } from "../../paths.ts";
import { hasStarted, starsOf } from "../../progress.ts";
import { rememberRound } from "../../rounds.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Avatar, BigButton, Button, Card, Emoji, Heading, Illustration, Screen, Txt } from "../../ui.tsx";
import { useNextStep } from "../../use-next-step.ts";
import { WonderCard, openArticle, openPlay } from "../../wonder-card.tsx";
import { READY_PATHS, getWonder } from "../../wonders.ts";

export default function HomeScreen() {
  const { state, locale, day, dailySlug } = useApp();
  const t = UI[locale];
  const next = useNextStep();
  const due = rememberRound(state.progress.reviews, day, getWonder).length;
  // Today's Wonder is free for a day, so show it even when it is not first.
  const heroSlug = next.kind === "read" ? next.slug : next.wonder.slug;
  const today = dailySlug !== heroSlug ? dailySlug : null;
  return (
    <Screen testID="screen-home">
      <TopBar />
      <View testID="home-header">
        <Hello />
        <Txt tone="muted">{t.helloSub}</Txt>
      </View>

      <Hero next={next} />

      {due > 0 ? (
        <Card testID="remember-card">
          <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
            <Emoji size={40}>🧠</Emoji>
            <View style={{ flex: 1 }}>
              <Txt size={18} bold>
                {t.rememberTitle}
              </Txt>
              <Txt tone="muted">{due === 1 ? t.rememberOne : fill(t.rememberMany, { n: due })}</Txt>
            </View>
          </View>
          <Button testID="remember-open" variant="primary" role="link" label={t.rememberGo} onPress={() => router.push("/remember")} />
        </Card>
      ) : null}

      {today ? <Today slug={today} /> : null}

      <View testID="paths" style={{ gap: SPACE.md }}>
        <Heading size={22}>{t.paths}</Heading>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.md }}>
          {READY_PATHS.map((path) => (
            <PathCard key={path.id} path={path} />
          ))}
        </View>
      </View>

      {state.progress.finished.length > 0 ? (
        <Card testID="quiz-card">
          <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
            <Emoji size={40}>👨‍👩‍👧</Emoji>
            <View style={{ flex: 1 }}>
              <Txt size={18} bold>
                {t.quizTitle}
              </Txt>
              <Txt tone="muted">{t.quizBody}</Txt>
            </View>
          </View>
          <Button testID="quiz-open" role="link" label={`▶ ${t.play}`} accessibilityLabel={`${t.play}: ${t.quizTitle}`} onPress={() => router.push("/quiz")} />
        </Card>
      ) : null}

      <GrownUps />
    </Screen>
  );
}

function Hello() {
  const { profile, locale } = useApp();
  return <Heading size={28}>{fill(UI[locale].hello, { name: profile.name || ANIMAL_COPY[profile.animal].name[locale] })}</Heading>;
}

function TopBar() {
  const { family, profile, dispatch, locale, theme } = useApp();
  const t = UI[locale];
  const other = locale === "en" ? "vi" : "en";
  const name = profile.name || ANIMAL_COPY[profile.animal].name[locale];
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: SPACE.sm }}>
      <Pressable
        testID="player-switch"
        accessibilityRole="button"
        accessibilityLabel={`${name}. ${t.whoPlays}`}
        onPress={() => router.push("/players")}
        style={({ pressed }) => ({
          minHeight: MIN_TOUCH,
          minWidth: MIN_TOUCH,
          flexDirection: "row",
          alignItems: "center",
          gap: SPACE.xs,
          opacity: pressed ? 0.7 : 1,
        })}
      >
        <Avatar animal={profile.animal} size={MIN_TOUCH} />
        <Txt size={16} bold tone="muted">
          ▾
        </Txt>
      </Pressable>
      <View style={{ flex: 1 }} />
      <Button
        testID="lang-switch"
        variant="pill"
        label={`🌐 ${t.switchLanguage}`}
        accessibilityLabel={t.switchLanguage}
        onPress={() => dispatch({ type: "setReadingMode", mode: other })}
        style={{ backgroundColor: theme.palette.card }}
      />
      <RoundButton
        testID="sound-toggle"
        label={family.sound ? t.soundOn : t.soundOff}
        glyph={family.sound ? "🔊" : "🔇"}
        onPress={() => dispatch({ type: "setSound", on: !family.sound })}
      />
    </View>
  );
}

const HERO_LABEL = { continue: "stepContinue", today: "stepToday", new: "stepNew", stars: "stepStars" } as const;

// The one clear thing to do next.
function Hero({ next }: { next: NextStep }) {
  const { locale, theme } = useApp();
  const focused = useIsFocused();
  const freeToday = useFreeToday();
  const t = UI[locale];
  if (next.kind === "read") return <StoryHero slug={next.slug} />;
  const { wonder } = next;
  const world = theme.world(wonder.color);
  return (
    <View
      testID={`hero-${next.kind}`}
      style={{ borderRadius: 32, padding: SPACE.xl, gap: SPACE.md, backgroundColor: world.deep, overflow: "hidden" }}
    >
      <View
        style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: 110, backgroundColor: world.bright, opacity: theme.highContrast ? 0 : 0.28 }}
      />
      <Txt size={15} bold tone="onBrand">
        {t[HERO_LABEL[next.kind]]}
      </Txt>
      <Bob paused={!focused}>
        <Emoji size={96}>{wonder.icon}</Emoji>
      </Bob>
      <Txt size={27} bold tone="onBrand" role="header" style={{ textAlign: "center" }}>
        {wonder.title[locale]}
      </Txt>
      <Txt size={18} tone="onBrand" style={{ textAlign: "center" }}>
        {wonder.hook[locale]}
      </Txt>
      <BigButton
        testID="hero-play"
        role="link"
        label={`▶ ${t.play}`}
        accessibilityLabel={`${t.play}: ${wonder.title[locale]}`}
        onPress={() => openPlay(wonder.slug)}
      />
      {next.kind === "today" && freeToday ? (
        <Txt size={16} bold tone="onBrand" style={{ textAlign: "center" }}>
          {t.freeTodayKeep}
        </Txt>
      ) : null}
    </View>
  );
}

// Whether Today's Wonder is open only because of the day.
function useFreeToday(): boolean {
  const { state, plus, dailySlug } = useApp();
  return plus.kind !== "owned" && topicAccess(dailySlug, false, null) === "locked" && !hasStarted(state.progress, dailySlug);
}

function useStory(slug: string): { readonly title: string; readonly svg: string | null } {
  const { state, locale } = useApp();
  const topic = getTopicBySlug(slug);
  return topic
    ? { title: topic.content[locale][state.prefs.level].title, svg: topic.illustrationSvg }
    : { title: "", svg: null };
}

function StoryHero({ slug }: { slug: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  const { title, svg } = useStory(slug);
  return (
    <Card testID="hero-read">
      <Txt size={15} bold tone="brand">
        {t.stepRead}
      </Txt>
      {svg ? <Illustration svg={svg} /> : null}
      <Heading size={24}>{title}</Heading>
      <BigButton testID="hero-story" role="link" label={t.read} onPress={() => openArticle(slug)} />
    </Card>
  );
}

function Today({ slug }: { slug: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  const wonder = getWonder(slug);
  const freeToday = useFreeToday();
  return (
    <View testID="today" style={{ gap: SPACE.sm }}>
      <Heading size={22}>{t.today}</Heading>
      {wonder && freeToday ? <Txt tone="muted">{t.freeTodayKeep}</Txt> : null}
      {wonder ? <WonderCard wonder={wonder} testID="today-card" /> : <TodayStory slug={slug} />}
    </View>
  );
}

function TodayStory({ slug }: { slug: string }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const { title, svg } = useStory(slug);
  return (
    <Pressable
      testID="today-card"
      accessibilityRole="link"
      accessibilityLabel={`${title}. ${t.freeToday}`}
      onPress={() => openArticle(slug)}
      style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
    >
      <Card style={{ flexDirection: "row", alignItems: "center", padding: SPACE.md }}>
        {svg ? (
          <View style={{ width: 88 }}>
            <Illustration svg={svg} aspect={1.2} />
          </View>
        ) : null}
        <View style={{ flex: 1, minWidth: theme.size(100) }}>
          <Txt size={17} bold>
            {title}
          </Txt>
          <Txt size={14} tone="muted">
            {t.freeToday}
          </Txt>
        </View>
      </Card>
    </Pressable>
  );
}

function PathCard({ path }: { path: ReadyPath }) {
  const { state, locale, theme } = useApp();
  const world = theme.world(path.color);
  const found = path.wonders.filter((wonder) => starsOf(state.progress, wonder.slug) > 0).length;
  const progress = fill(UI[locale].pathProgress, { n: found, total: path.wonders.length });
  return (
    <Pressable
      testID={`path-${path.id}`}
      accessibilityRole="link"
      accessibilityLabel={`${path.name[locale]}. ${progress}`}
      onPress={() => router.push({ pathname: "/path/[id]", params: { id: path.id } })}
      style={({ pressed }) => ({
        flexGrow: 1,
        flexBasis: theme.size(150),
        gap: SPACE.xs,
        padding: SPACE.lg,
        borderRadius: RADIUS.md,
        borderWidth: theme.highContrast ? 2 : 0,
        borderColor: theme.palette.ink,
        backgroundColor: world.soft,
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      <View style={{ alignItems: "flex-start" }}>
        <Emoji size={40}>{path.icon}</Emoji>
      </View>
      <Txt size={17} bold style={{ color: world.deep }}>
        {path.name[locale]}
      </Txt>
      <View style={{ height: 8, borderRadius: 4, backgroundColor: theme.palette.card, overflow: "hidden", marginTop: "auto" }}>
        <View style={{ height: 8, width: `${(found / path.wonders.length) * 100}%`, backgroundColor: world.deep }} />
      </View>
      <Txt size={14}>{progress}</Txt>
    </Pressable>
  );
}

function GrownUps() {
  const { locale, plus } = useApp();
  const t = UI[locale];
  return (
    <View testID="grown-ups" style={{ gap: SPACE.sm }}>
      <Txt size={14} bold tone="muted">
        {t.grownUps}
      </Txt>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        <Button testID="open-settings" variant="pill" role="link" label={`⚙️ ${t.settings}`} accessibilityLabel={t.settings} onPress={() => router.push("/settings")} />
        {plus.kind === "owned" ? null : (
          <Button testID="open-plus" variant="pill" role="link" label={t.plus} onPress={() => router.push("/plus")} />
        )}
      </View>
    </View>
  );
}
