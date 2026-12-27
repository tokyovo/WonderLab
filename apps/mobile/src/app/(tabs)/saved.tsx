import { CATEGORY_LABELS, getTopicBySlug, type Topic, type Wonder } from "@wonderlab/shared";
import { useState } from "react";
import { View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { UI, fill } from "../../copy.ts";
import { GRID_GAP } from "../../grid.ts";
import { Ideas } from "../../ideas.tsx";
import { Icon, type IconName } from "../../icon.tsx";
import { Medal } from "../../medal.tsx";
import { Press } from "../../motion.tsx";
import { Paged, SectionTabs } from "../../page-parts.tsx";
import { Passport } from "../../passport-card.tsx";
import { PictureCard, PictureGrid } from "../../picture.tsx";
import { starsOf, totalStars } from "../../progress.ts";
import { SPACE } from "../../theme.ts";
import { Button, Card, Cover, Heading, Screen, Stars, Title, Txt } from "../../ui.tsx";
import { useGrid } from "../../use-grid.ts";
import { useOpened } from "../../use-opened.ts";
import { openArticle, openPlay, useIsOpen } from "../../wonder-card.tsx";
import { ORDERED_WONDERS, getWonder } from "../../wonders.ts";

const BADGES = 6;
const LINES = 8;

type Section = "badges" | "saved" | "passport";

export default function CollectionScreen() {
  const { state, locale } = useApp();
  const { progress } = state;
  const t = UI[locale];
  const isOpen = useIsOpen();
  // Newest badge first.
  const earned = progress.finished.flatMap(({ slug }) => getWonder(slug) ?? []).reverse();
  const [section, setSection] = useState<Section>("badges");
  const missing = ORDERED_WONDERS.filter((wonder) => starsOf(progress, wonder.slug) === 0);
  const toFind = [...missing.filter((wonder) => isOpen(wonder.slug)), ...missing.filter((wonder) => !isOpen(wonder.slug))];
  const bookmarks = state.savedSlugs.flatMap((slug) => getTopicBySlug(slug) ?? []);
  return (
    <Screen testID="screen-collection">
      <Heading size="display">{t.tabBadges}</Heading>
      <SectionTabs
        value={section}
        onChange={setSection}
        tabs={[
          { id: "badges", label: t.tabBadges },
          { id: "saved", label: t.savedLabel },
          { id: "passport", label: t.sectionPassport },
        ]}
      />

      {section === "badges" ? (
        <>
          <View testID="collection-stats" style={{ flexDirection: "row", flexWrap: "wrap", columnGap: SPACE.lg }}>
            <Stat id="badges" value={earned.length} one={t.statBadge} many={t.statBadges} />
            <Stat id="stars" value={totalStars(progress)} one={t.statStar} many={t.statStars} />
            <Stat id="days" value={progress.days.count} one={t.statDay} many={t.statDays} />
          </View>

          <View testID="collection-badges" style={{ gap: SPACE.lg }}>
            {earned.length === 0 ? <Empty icon="medal" text={t.badgesNone} /> : null}
            <Paged testID="badge-pages" list={earned} size={BADGES}>
              {(wonders) => <Badges wonders={wonders} />}
            </Paged>
          </View>

          {toFind.length > 0 ? (
            <View testID="collection-to-find" style={{ gap: SPACE.lg }}>
              <Heading>{t.badgesToFind}</Heading>
              <Paged testID="to-find-pages" list={toFind} size={BADGES}>
                {(wonders) => <Badges wonders={wonders} />}
              </Paged>
            </View>
          ) : null}
        </>
      ) : null}

      {section === "saved" ? (
        <>
          <View testID="saved-bookmarks" style={{ gap: SPACE.md }}>
            <Heading>{t.bookmarks}</Heading>
            {bookmarks.length === 0 ? (
              <View testID="saved-bookmarks-empty" style={{ gap: SPACE.xl }}>
                <Empty icon="star" text={t.emptySaved} />
                <Ideas reads />
              </View>
            ) : null}
            <Paged testID="bookmark-pages" list={bookmarks} size={LINES}>
              {(topics) => <Bookmarks topics={topics} />}
            </Paged>
          </View>
          <Words />
        </>
      ) : null}

      {section === "passport" ? <Passport /> : null}
    </Screen>
  );
}

function Empty({ icon, text }: { icon: IconName; text: string }) {
  return (
    <Card style={{ flexDirection: "row", alignItems: "center" }}>
      <Icon name={icon} size={32} tone="accent" />
      <Txt style={{ flex: 1 }}>{text}</Txt>
    </Card>
  );
}

function Stat({ id, value, one, many }: { id: string; value: number; one: string; many: string }) {
  const label = value === 1 ? one : many;
  return (
    <View testID={`stat-${id}`} accessible accessibilityLabel={`${value} ${label}`} style={{ flexDirection: "row", alignItems: "baseline", gap: SPACE.xs }}>
      <Title size="title">{String(value)}</Title>
      <Txt tone="muted">{label}</Txt>
    </View>
  );
}

function Badges({ wonders }: { wonders: readonly Wonder[] }) {
  const { progress } = useApp().state;
  const { cell, columns } = useGrid(94, 4);
  // Three in a row on a phone, and six, a whole page, on a tablet.
  // The words come first, so opening the tab stays quick.
  const opened = useOpened();
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: GRID_GAP, rowGap: SPACE.lg }}>
      {wonders.map((wonder) => (
        <Badge key={wonder.slug} wonder={wonder} stars={starsOf(progress, wonder.slug)} width={cell} row={columns === 1} drawn={opened} />
      ))}
    </View>
  );
}

const MEDAL = 96;

// An earned badge shows its name and stars. One still to find shows the
// wonder's title and its faded picture, so it reads as an invitation. In a `row`
// of its own, for large text, the words stand beside the picture.
function Badge({ wonder, stars, width, row, drawn }: { wonder: Wonder; stars: number; width: number; row: boolean; drawn: boolean }) {
  const { locale } = useApp();
  const t = UI[locale];
  const earned = stars > 0;
  const name = earned ? wonder.badge[locale] : wonder.title[locale];
  return (
    <Press
      testID={earned ? `badge-${wonder.slug}` : `badge-to-find-${wonder.slug}`}
      accessibilityRole="link"
      accessibilityLabel={earned ? `${name}, ${fill(t.starsLabel, { n: stars })}` : `${t.play}: ${name}`}
      onPress={() => openPlay(wonder.slug)}
      style={{ width, flexDirection: row ? "row" : "column", alignItems: "center", gap: row ? SPACE.lg : SPACE.xs }}
    >
      <Medal slug={wonder.slug} size={Math.min(MEDAL, width)} won={earned} drawn={drawn} />
      <View style={row ? { flex: 1, alignItems: "flex-start" } : { alignItems: "center", gap: SPACE.xs }}>
        {earned ? <Stars stars={stars} size={16} /> : null}
        <Title size="body" tone={earned ? "ink" : "muted"} style={{ textAlign: row ? "auto" : "center" }}>
          {name}
        </Title>
      </View>
    </Press>
  );
}

function Bookmarks({ topics }: { topics: readonly Topic[] }) {
  const { state, locale } = useApp();
  const { cell } = useGrid(118, 2);
  const opened = useOpened();
  return (
    <PictureGrid>
      {topics.map((topic) => {
        const { title } = topic.content[locale][state.prefs.level];
        const category = CATEGORY_LABELS[locale][topic.category];
        return (
          <PictureCard
            key={topic.slug}
            testID={`saved-bookmark-${topic.slug}`}
            width={cell}
            art={opened ? <Cover slug={topic.slug} /> : null}
            title={title}
            note={category}
            accessibilityLabel={`${title}, ${category}`}
            onPress={() => openArticle(topic.slug)}
          />
        );
      })}
    </PictureGrid>
  );
}

function Words() {
  const { state, dispatch, locale } = useApp();
  const t = UI[locale];
  return (
    <View testID="saved-words" style={{ gap: SPACE.md }}>
      <Heading>{t.myWords}</Heading>
      {state.savedWords.length === 0 ? <Empty icon="book" text={fill(t.emptyWords, { explore: t.sectionExplore })} /> : null}
      <Paged testID="word-pages" list={state.savedWords} size={LINES}>
        {(words) => words.map((word) => (
          <Card key={`${word.slug}:${word.id}`} testID={`saved-word-${word.slug}-${word.id}`} style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", paddingVertical: SPACE.sm }}>
            <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 120 }}>
              <Title>{word.termEn}</Title>
              <Txt tone="muted">{word.termVi}</Txt>
            </View>
            <Button
              testID={`saved-word-remove-${word.slug}-${word.id}`}
              variant="quiet"
              icon="trash"
              label={t.removeWord}
              accessibilityLabel={`${t.removeWord} ${locale === "vi" ? word.termVi : word.termEn}`}
              onPress={() => dispatch({ type: "removeWord", word })}
            />
          </Card>
        ))}
      </Paged>
    </View>
  );
}
