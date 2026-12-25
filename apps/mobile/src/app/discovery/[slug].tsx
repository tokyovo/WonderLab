import { isTopicSlug, type Discovery, type PlayQuestion } from "@wonderlab/shared";
import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { useMemo, useRef, useState, type ComponentRef } from "react";
import { Image, View, type ScrollView } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { DepthSwitcher } from "../../controls.tsx";
import { UI, fill } from "../../copy.ts";
import { DiscoveryCard, Unreachable } from "../../discovery-parts.tsx";
import { ListenBar, useNarration } from "../../listen-bar.tsx";
import { speakingIndex } from "../../narration.ts";
import { SectionTabs } from "../../page-parts.tsx";
import { NO_TRIES, pickAnswer, type Choice } from "../../player.ts";
import { Question } from "../../question.tsx";
import { Body, Sources } from "../../reader-parts.tsx";
import { RADIUS, SPACE, type World } from "../../theme.ts";
import { Button, Card, Emoji, Heading, Screen, Txt } from "../../ui.tsx";
import { useDiscovery, useDiscoveryLibrary } from "../../use-discoveries.ts";
import { WonderCard } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

export default function DiscoveryScreen() {
  const params = useLocalSearchParams<{ slug?: string }>();
  const slug = typeof params.slug === "string" && isTopicSlug(params.slug) ? params.slug : null;
  return slug === null ? <NotFound /> : <Opened key={slug} slug={slug} />;
}

function NotFound() {
  const { locale } = useApp();
  return (
    <Screen testID="screen-discovery-not-found" edges={["bottom"]}>
      <Txt>{UI[locale].discoveryNotFound}</Txt>
    </Screen>
  );
}

function Opened({ slug }: { slug: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  const { opened, retry } = useDiscovery(slug);
  switch (opened.kind) {
    case "loading":
      return (
        <Screen testID="screen-discovery-loading" edges={["bottom"]}>
          <Txt tone="muted">{t.loading}</Txt>
        </Screen>
      );
    case "unreachable":
      return (
        <Screen testID="screen-discovery-unreachable" edges={["bottom"]}>
          <Unreachable testID="discovery-unreachable" title={t.discoveryNotSaved} body={t.discoveryNotSavedBody} onRetry={retry} />
        </Screen>
      );
    case "missing":
      return <NotFound />;
    case "ready":
      // A new version may have other questions, so answers start again with it.
      return <Page key={opened.version} discovery={opened.discovery} picture={opened.picture} />;
    default: {
      const exhaustive: never = opened;
      return exhaustive;
    }
  }
}

type Section = "read" | "explore";

function Page({ discovery, picture }: { discovery: Discovery; picture: string | null }) {
  const { state, locale, theme } = useApp();
  const { level, narrationRate } = state.prefs;
  const [section, setSection] = useState<Section>("read");
  const [guess, setGuess] = useState<Choice | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const tabsTop = useRef(0);
  const t = UI[locale];
  const world = theme.world(discovery.color);
  const body = discovery.body[locale][level];
  const paragraphs = useMemo(() => body.split("\n\n"), [body]);
  const narration = useNarration(`${discovery.slug}:${locale}:${level}`, locale, paragraphs, narrationRate);
  const photo = discovery.picture.kind === "photo" ? discovery.picture : null;
  // Our drawings explain how the thing works, which gives the guess away.
  const covered = photo === null && guess === null;

  // The voice's controls are on the reading tab, so it stops when that goes.
  function show(next: Section) {
    if (next === "explore") narration.stop();
    setSection(next);
  }

  return (
    <Screen testID="screen-discovery" edges={["bottom"]} scroll={scroll}>
      <Stack.Screen options={{ title: discovery.title[locale] }} />
      <View style={{ gap: SPACE.xs }}>
        <Picture discovery={discovery} address={picture} covered={covered} world={world} />
        <Txt size={13} tone="muted">
          {photo
            ? fill(t.discoveryPhoto, { credit: photo.credit, license: photo.license === "Public domain" ? t.publicDomain : photo.license })
            : covered
              ? t.discoveryCovered
              : t.discoveryDrawing}
        </Txt>
      </View>
      <View testID="discovery-header" style={{ gap: SPACE.sm }}>
        <Heading size={26}>{discovery.title[locale]}</Heading>
        <Txt size={18} tone="muted">
          {discovery.hook[locale]}
        </Txt>
      </View>

      <View onLayout={(event) => (tabsTop.current = event.nativeEvent.layout.y)}>
        <SectionTabs
          value={section}
          onChange={show}
          tabs={[
            { id: "read", icon: "📖", label: t.sectionRead },
            { id: "explore", icon: "🔎", label: t.sectionExplore },
          ]}
        />
      </View>

      {/* Both stay mounted, so an answer given on one is still there after a look at the other. */}
      <View style={{ gap: SPACE.lg, display: section === "read" ? "flex" : "none" }}>
        <Card testID="discovery-guess">
          <Txt size={13} bold tone="brand">
            {t.pickFirst}
          </Txt>
          <Question testID="guess" question={discovery.guess} answer={guess} onPick={setGuess} reveal world={world} />
        </Card>
        <DepthSwitcher />
        <ListenBar narration={narration} />
        <Body paragraphs={paragraphs} speaking={speakingIndex(narration.state)} />
        <Button
          testID="discovery-explore"
          variant="primary"
          label={`${t.sectionExplore} →`}
          accessibilityLabel={t.sectionExplore}
          onPress={() => {
            show("explore");
            scroll.current?.scrollTo({ y: tabsTop.current, animated: false });
          }}
        />
      </View>

      <View style={{ gap: SPACE.lg, display: section === "explore" ? "flex" : "none" }}>
        <Card testID="discovery-words">
          <Heading size={18}>{t.discoveryWords}</Heading>
          {discovery.words.map(({ term, meaning }) => (
            <View key={term.en}>
              <Txt bold>
                {term.en} · {term.vi}
              </Txt>
              <Txt>{meaning[locale]}</Txt>
            </View>
          ))}
        </Card>
        <Card testID="discovery-did-you-know">
          <Heading size={18}>{t.didYouKnow}</Heading>
          <Txt>{discovery.didYouKnow[locale]}</Txt>
        </Card>
        <Quiz questions={discovery.quiz} world={world} />
        <Sources sources={photo ? [...discovery.sources, { title: fill(t.discoveryPhotoPage, { credit: photo.credit }), url: photo.sourceUrl }] : discovery.sources} />
        <Related discovery={discovery} />
      </View>
    </Screen>
  );
}

// The Discovery's own icon holds the place until its picture is here.
function Picture({ discovery, address, covered, world }: { discovery: Discovery; address: string | null; covered: boolean; world: World }) {
  const { locale } = useApp();
  return (
    <View
      testID="discovery-picture"
      accessible
      accessibilityRole="image"
      accessibilityLabel={covered ? UI[locale].discoveryCovered : discovery.picture.alt[locale]}
      style={{ width: "100%", aspectRatio: 1.5, borderRadius: RADIUS.md, overflow: "hidden", backgroundColor: world.soft, alignItems: "center", justifyContent: "center" }}
    >
      {covered || address === null ? (
        <Emoji size={80}>{discovery.icon}</Emoji>
      ) : (
        <Image source={{ uri: address }} resizeMode="cover" style={{ width: "100%", height: "100%" }} accessible={false} />
      )}
    </View>
  );
}

// One question at a time, with a second pick after a miss as in the player.
function Quiz({ questions, world }: { questions: Discovery["quiz"]; world: World }) {
  const { locale } = useApp();
  const [{ second, tries }, setTurn] = useState({ second: false, tries: NO_TRIES });
  const t = UI[locale];
  const question: PlayQuestion = questions[second ? 1 : 0];
  return (
    <Card testID="discovery-quiz">
      <Heading size={18}>{t.quiz}</Heading>
      <Txt size={13} bold tone="muted">
        {fill(t.questionOf, { n: second ? 2 : 1, total: questions.length })}
      </Txt>
      <Question
        key={String(second)}
        testID="prove"
        question={question}
        answer={tries.answer}
        missed={tries.missed}
        onPick={(choice) => setTurn({ second, tries: pickAnswer(tries, choice, question.correct) })}
        reveal
        world={world}
      />
      {!second && tries.answer !== null ? (
        <Button testID="discovery-quiz-next" variant="primary" label={t.next} onPress={() => setTurn({ second: true, tries: NO_TRIES })} />
      ) : null}
    </Card>
  );
}

// Wonders come from the app, other Discoveries from the list. One that is in
// neither, such as a Discovery not published yet, is left out.
function Related({ discovery }: { discovery: Discovery }) {
  const { locale } = useApp();
  const { list, saved } = useDiscoveryLibrary();
  const cards = discovery.related.flatMap((slug) => {
    const wonder = getWonder(slug);
    if (wonder) return [<WonderCard key={slug} wonder={wonder} />];
    const card = list?.find((each) => each.slug === slug);
    return card ? [<DiscoveryCard key={slug} card={card} saved={saved.has(slug)} />] : [];
  });
  if (cards.length === 0) return null;
  return (
    <View testID="discovery-related" style={{ gap: SPACE.sm }}>
      <Heading size={20}>{UI[locale].keepExploring}</Heading>
      {cards}
    </View>
  );
}
