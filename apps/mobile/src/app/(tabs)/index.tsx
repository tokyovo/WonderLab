import { getTopicBySlug, topicAccess } from "@wonderlab/shared";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { Says } from "../../buddy.tsx";
import { ANIMAL_COPY, UI, fill, type UiKey } from "../../copy.ts";
import { Icon } from "../../icon.tsx";
import { NewsCard } from "../../news-card.tsx";
import type { NextStep } from "../../next-step.ts";
import { Paged } from "../../page-parts.tsx";
import { pathCover, type ReadyPath } from "../../paths.ts";
import { PictureCard, PictureGrid, PictureScreen } from "../../picture.tsx";
import { hasStarted, starsOf, starsWon } from "../../progress.ts";
import { rememberRound } from "../../rounds.ts";
import { MIN_TOUCH, RADIUS, SPACE } from "../../theme.ts";
import { Art, BigButton, Button, Card, Cover, Emoji, Heading, RoundButton, Stars, Title, Txt } from "../../ui.tsx";
import { useGrid } from "../../use-grid.ts";
import { useNextStep } from "../../use-next-step.ts";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openPlay } from "../../wonder-card.tsx";
import { READY_PATHS, getWonder } from "../../wonders.ts";

// Each path draws a whole picture, so they come a page at a time.
const PATHS_SHOWN = 6;

export default function HomeScreen() {
  const { state, locale, theme, day, dailySlug } = useApp();
  const t = UI[locale];
  const next = useNextStep();
  const due = rememberRound(state.progress.reviews, day, getWonder).length;
  // Today's Wonder is free for a day, so show it even when it is not first.
  const heroSlug = next.kind === "read" ? next.slug : next.wonder.slug;
  const today = dailySlug !== heroSlug ? dailySlug : null;
  return (
    <PictureScreen testID="screen-home" size={theme.size(10) > 13 ? "slim" : "tall"} art={<Picture slug={heroSlug} />} controls={<TopBar />}>
      <Hero next={next} />

      <NewsCard />

      {due > 0 ? (
        <Invitation
          testID="remember"
          icon="🧠"
          title={t.rememberTitle}
          body={due === 1 ? t.rememberOne : fill(t.rememberMany, { n: due })}
          go={t.rememberGo}
          onPress={() => router.push("/remember")}
        />
      ) : null}

      {today ? <Today slug={today} /> : null}

      <Paths shown={[heroSlug, dailySlug]} />

      {state.progress.finished.length > 0 ? (
        <Invitation testID="quiz" icon="👨‍👩‍👧" title={t.quizTitle} body={t.quizBody} go={t.play} onPress={() => router.push("/quiz")} />
      ) : null}

      <GrownUps />
    </PictureScreen>
  );
}

// Sits on the picture, so the name has paper of its own to stay readable.
function TopBar() {
  const { family, profile, dispatch, locale, theme } = useApp();
  const t = UI[locale];
  const other = locale === "en" ? "vi" : "en";
  const hello = fill(t.hello, { name: profile.name || ANIMAL_COPY[profile.animal].name[locale] });
  return (
    <>
      <View testID="home-header" style={{ flex: 1, alignItems: "flex-start" }}>
        <Pressable
          testID="player-switch"
          accessibilityRole="button"
          accessibilityLabel={`${hello} ${t.whoPlays}`}
          onPress={() => router.push("/players")}
          style={({ pressed }) => ({
            ...theme.surface,
            borderRadius: MIN_TOUCH / 2,
            minHeight: MIN_TOUCH,
            maxWidth: "100%",
            flexDirection: "row",
            alignItems: "center",
            gap: SPACE.xs,
            paddingLeft: SPACE.lg,
            paddingRight: SPACE.md,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          {/* Without the animal: it sits large on the hill below. */}
          <Title style={{ flexShrink: 1 }}>{hello}</Title>
          <Icon name="down" size={20} tone="muted" />
        </Pressable>
      </View>
      <RoundButton testID="lang-switch" label={t.switchLanguage} icon="globe" onPress={() => dispatch({ type: "setReadingMode", mode: other })} />
      <RoundButton
        testID="sound-toggle"
        label={family.sound ? t.soundOn : t.soundOff}
        icon={family.sound ? "sound" : "mute"}
        onPress={() => dispatch({ type: "setSound", on: !family.sound })}
      />
    </>
  );
}

function Picture({ slug }: { slug: string }) {
  const svg = getTopicBySlug(slug)?.illustrationSvg;
  return svg ? <Art svg={svg} /> : null;
}

// What the player's animal says about it.
const HERO_LINE = { continue: "stepContinue", today: "stepToday", new: "stepNew", stars: "stepStars", read: "stepRead" } as const satisfies Record<NextStep["kind"], UiKey>;

// How far the animal sits up over the edge of the hill.
const OVER_HILL = 44;

// What the animal hopped for last. It outlives the screen, so coming back to
// Home does not repeat the hop.
let hoppedFor = "";

// Turns into `news` once Home is in front, unless the animal hopped for it before.
function useNews(news: string): string {
  const [beat, setBeat] = useState("");
  useFocusEffect(
    useCallback(() => {
      if (hoppedFor === news) return;
      hoppedFor = news;
      setBeat(news);
    }, [news]),
  );
  return beat;
}

// The one clear thing to do next, under its picture.
function Hero({ next }: { next: NextStep }) {
  const { state, profile, locale, theme } = useApp();
  const freeToday = useFreeToday();
  const title = useTitle();
  const t = UI[locale];
  const { finished, unfinished } = state.progress;
  const line = next.kind === "new" && finished.length + unfinished.length === 0 ? "stepFirst" : HERO_LINE[next.kind];
  const beat = useNews(`${profile.id} ${line} ${next.kind === "read" ? next.slug : next.wonder.slug}`);
  return (
    <View testID={`hero-${next.kind}`} style={{ gap: SPACE.md, marginTop: -OVER_HILL }}>
      <Says size={72} mood={beat ? "glad" : "calm"} beat={beat} delay={600}>
        {t[line]}
      </Says>
      <View>
        {/* At the largest text a long name takes four lines, and Play would leave the screen. */}
        <Heading size={theme.size(10) > 13 ? "title" : "display"}>{next.kind === "read" ? title(next.slug) : next.wonder.title[locale]}</Heading>
        {next.kind === "read" ? null : (
          <Txt size="large" tone="muted">
            {next.wonder.hook[locale]}
          </Txt>
        )}
        {next.kind === "stars" ? <Stars stars={starsWon(state.progress, next.wonder.slug)} size={24} /> : null}
      </View>
      {next.kind === "read" ? (
        <BigButton testID="hero-story" role="link" icon="book" label={t.read} onPress={() => openArticle(next.slug)} />
      ) : (
        <BigButton
          testID="hero-play"
          role="link"
          icon="play"
          label={t.play}
          accessibilityLabel={`${t.play}: ${next.wonder.title[locale]}`}
          onPress={() => openPlay(next.wonder.slug)}
        />
      )}
      {next.kind === "today" && freeToday ? (
        <Txt bold style={{ textAlign: "center" }}>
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

// An article's title at this player's level.
function useTitle(): (slug: string) => string {
  const { state, locale } = useApp();
  return (slug) => getTopicBySlug(slug)?.content[locale][state.prefs.level].title ?? "";
}

// Today's Wonder as a card, when the top of the screen shows another one. It
// may be a topic nobody can play yet, and then its article opens.
function Today({ slug }: { slug: string }) {
  const { state, locale } = useApp();
  const t = UI[locale];
  const title = useTitle();
  const freeToday = useFreeToday();
  const wonder = getWonder(slug);
  const stars = starsWon(state.progress, slug);
  const name = wonder ? wonder.title[locale] : title(slug);
  const note = wonder ? wonder.hook[locale] : t.freeToday;
  return (
    <View testID="today" style={{ gap: SPACE.md }}>
      <Heading>{t.today}</Heading>
      {wonder && freeToday ? <Txt tone="muted">{t.freeTodayKeep}</Txt> : null}
      <PictureCard
        testID="today-card"
        art={<Cover slug={slug} />}
        title={name}
        note={note}
        accessibilityLabel={[name, note, ...(stars > 0 ? [fill(t.starsLabel, { n: stars })] : [])].join(". ")}
        onPress={() => (wonder ? openPlay(slug) : openArticle(slug))}
      >
        {stars > 0 ? <Stars stars={stars} size={16} /> : null}
      </PictureCard>
    </View>
  );
}

function Paths({ shown }: { shown: readonly string[] }) {
  const t = UI[useApp().locale];
  const { cell } = useGrid(118, 2);
  // The top of the screen comes first, so opening the app stays quick.
  const opened = useOpened();
  return (
    <View testID="paths" style={{ gap: SPACE.md }}>
      <Heading>{t.paths}</Heading>
      <Paged testID="path-pages" list={READY_PATHS} size={PATHS_SHOWN}>
        {(paths) => (
          <PictureGrid>
            {paths.map((path) => (
              <PathCard key={path.id} path={path} width={cell} art={opened ? <Cover slug={pathCover(path, shown)} /> : null} />
            ))}
          </PictureGrid>
        )}
      </Paged>
    </View>
  );
}

function PathCard({ path, width, art }: { path: ReadyPath; width: number; art: ReactNode }) {
  const { state, locale, theme } = useApp();
  const { palette } = theme;
  const found = path.wonders.filter((wonder) => starsOf(state.progress, wonder.slug) > 0).length;
  const progress = fill(UI[locale].pathProgress, { n: found, total: path.wonders.length });
  return (
    <PictureCard
      testID={`path-${path.id}`}
      width={width}
      art={art}
      title={path.name[locale]}
      accessibilityLabel={`${path.name[locale]}. ${progress}`}
      onPress={() => router.push({ pathname: "/path/[id]", params: { id: path.id } })}
    >
      <View style={{ marginTop: "auto", paddingTop: SPACE.xs, gap: SPACE.xs }}>
        <View style={{ height: 8, borderRadius: RADIUS.pill, backgroundColor: palette.well, borderWidth: theme.highContrast ? 1 : 0, borderColor: palette.ink, overflow: "hidden" }}>
          <View style={{ height: 8, width: `${(found / path.wonders.length) * 100}%`, backgroundColor: theme.world(path.color).deep }} />
        </View>
        <Txt size="small" tone="muted">
          {progress}
        </Txt>
      </View>
    </PictureCard>
  );
}

// Something else to do, when there is something. Quieter than the main button.
function Invitation({ testID, icon, title, body, go, onPress }: { testID: "remember" | "quiz"; icon: string; title: string; body: string; go: string; onPress: () => void }) {
  return (
    <Card testID={`${testID}-card`}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
        <Emoji size={40}>{icon}</Emoji>
        <View style={{ flex: 1 }}>
          <Title>{title}</Title>
          <Txt tone="muted">{body}</Txt>
        </View>
      </View>
      <Button testID={`${testID}-open`} role="link" label={go} accessibilityLabel={`${go}: ${title}`} onPress={onPress} />
    </Card>
  );
}

function GrownUps() {
  const { locale, plus } = useApp();
  const t = UI[locale];
  return (
    <View testID="grown-ups">
      <Txt size="small" bold tone="muted">
        {t.grownUps}
      </Txt>
      <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: SPACE.xl }}>
        <Button testID="open-settings" variant="quiet" role="link" icon="settings" label={t.settings} onPress={() => router.push("/settings")} />
        {plus.kind === "owned" ? null : (
          <Button testID="open-plus" variant="quiet" role="link" icon="lock" label={t.plus} onPress={() => router.push("/plus")} />
        )}
      </View>
    </View>
  );
}
