import { CATEGORY_LABELS, getTopicBySlug, type Topic, type Wonder } from "@wonderlab/shared";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { UI, fill } from "../../copy.ts";
import { Paged, SectionTabs } from "../../page-parts.tsx";
import { Passport } from "../../passport-card.tsx";
import { starsOf, totalStars } from "../../progress.ts";
import { RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Emoji, Heading, Screen, Stars, Txt } from "../../ui.tsx";
import { WonderIcon, openArticle, openPlay, useIsOpen } from "../../wonder-card.tsx";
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
      <Heading size={28}>{t.collection}</Heading>
      <SectionTabs
        value={section}
        onChange={setSection}
        tabs={[
          { id: "badges", icon: "🏅", label: t.tabBadges },
          { id: "saved", icon: "⭐", label: t.savedLabel },
          { id: "passport", icon: "🧭", label: t.sectionPassport },
        ]}
      />

      {section === "badges" ? (
        <>
          <View testID="collection-stats" style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
            <Stat id="badges" icon="🏅" value={earned.length} label={t.statBadges} />
            <Stat id="stars" icon="⭐" value={totalStars(progress)} label={t.statStars} />
            <Stat id="days" icon="🌞" value={progress.days.count} label={t.statDays} />
          </View>

          <View testID="collection-badges" style={{ gap: SPACE.md }}>
            <Heading size={20}>{t.badges}</Heading>
            {earned.length === 0 ? <Txt tone="muted">{t.badgesNone}</Txt> : null}
            <Paged testID="badge-pages" list={earned} size={BADGES}>
              {(wonders) => <Badges wonders={wonders} />}
            </Paged>
          </View>

          {toFind.length > 0 ? (
            <View testID="collection-to-find" style={{ gap: SPACE.md }}>
              <Heading size={20}>{t.badgesToFind}</Heading>
              <Paged testID="to-find-pages" list={toFind} size={BADGES}>
                {(wonders) => <Badges wonders={wonders} />}
              </Paged>
            </View>
          ) : null}
        </>
      ) : null}

      {section === "saved" ? (
        <>
          <View testID="saved-bookmarks" style={{ gap: SPACE.sm }}>
            <Heading size={20}>{t.bookmarks}</Heading>
            {bookmarks.length === 0 ? (
              <View testID="saved-bookmarks-empty">
                <Txt tone="muted">{t.emptySaved}</Txt>
              </View>
            ) : null}
            <Paged testID="bookmark-pages" list={bookmarks} size={LINES}>
              {(topics) => topics.map((topic) => <Bookmark key={topic.slug} topic={topic} />)}
            </Paged>
          </View>
          <Words />
        </>
      ) : null}

      {section === "passport" ? <Passport /> : null}
    </Screen>
  );
}

function Badges({ wonders }: { wonders: readonly Wonder[] }) {
  const { progress } = useApp().state;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.md }}>
      {wonders.map((wonder) => (
        <Badge key={wonder.slug} wonder={wonder} stars={starsOf(progress, wonder.slug)} />
      ))}
    </View>
  );
}

function Stat({ id, icon, value, label }: { id: string; icon: string; value: number; label: string }) {
  const { theme } = useApp();
  return (
    <Card
      testID={`stat-${id}`}
      style={{ flexGrow: 1, flexBasis: theme.size(96), padding: SPACE.md, gap: 0, alignItems: "center" }}
    >
      <View accessible accessibilityLabel={`${label}: ${value}`} style={{ alignItems: "center" }}>
        <Emoji size={28}>{icon}</Emoji>
        <Txt size={24} bold>
          {String(value)}
        </Txt>
        <Txt size={13} tone="muted" style={{ textAlign: "center" }}>
          {label}
        </Txt>
      </View>
    </Card>
  );
}

// An earned badge shows its name and stars. One still to find shows the
// wonder's title and a question mark, so it reads as an invitation.
function Badge({ wonder, stars }: { wonder: Wonder; stars: number }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const earned = stars > 0;
  const name = earned ? wonder.badge[locale] : wonder.title[locale];
  return (
    <Pressable
      testID={earned ? `badge-${wonder.slug}` : `badge-to-find-${wonder.slug}`}
      accessibilityRole="link"
      accessibilityLabel={earned ? `${name}, ${fill(t.starsLabel, { n: stars })}` : `${t.play}: ${name}`}
      onPress={() => openPlay(wonder.slug)}
      style={({ pressed }) => ({
        flexGrow: 1,
        flexBasis: theme.size(140),
        maxWidth: theme.size(200),
        alignItems: "center",
        gap: SPACE.xs,
        padding: SPACE.md,
        borderRadius: RADIUS.md,
        borderWidth: 2,
        borderStyle: earned ? "solid" : "dashed",
        borderColor: palette.line,
        backgroundColor: earned ? palette.card : "transparent",
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      {earned ? (
        <WonderIcon icon={wonder.icon} world={theme.world(wonder.color)} size={76} />
      ) : (
        <View style={{ width: 76, height: 76, borderRadius: 38, borderWidth: 3, borderColor: palette.line, alignItems: "center", justifyContent: "center" }}>
          <Txt size={30} bold tone="muted" style={{ fontSize: 30, lineHeight: 38 }}>
            ?
          </Txt>
        </View>
      )}
      <Txt size={15} bold style={{ textAlign: "center" }}>
        {name}
      </Txt>
      {earned ? <Stars stars={stars} /> : null}
    </Pressable>
  );
}

function Bookmark({ topic }: { topic: Topic }) {
  const { state, locale } = useApp();
  const variant = topic.content[locale][state.prefs.level];
  return (
    <Button
      testID={`saved-bookmark-${topic.slug}`}
      role="link"
      label={variant.title}
      accessibilityLabel={`${variant.title}, ${CATEGORY_LABELS[locale][topic.category]}`}
      onPress={() => openArticle(topic.slug)}
    />
  );
}

function Words() {
  const { state, dispatch, locale } = useApp();
  const t = UI[locale];
  return (
    <View testID="saved-words" style={{ gap: SPACE.sm }}>
      <Heading size={20}>{t.myWords}</Heading>
      {state.savedWords.length === 0 ? <Txt tone="muted">{t.emptyWords}</Txt> : null}
      <Paged testID="word-pages" list={state.savedWords} size={LINES}>
        {(words) => words.map((word) => (
          <Card key={`${word.slug}:${word.id}`} testID={`saved-word-${word.slug}-${word.id}`} style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt bold>{word.termEn}</Txt>
              <Txt tone="muted">{word.termVi}</Txt>
            </View>
            <Button
              testID={`saved-word-remove-${word.slug}-${word.id}`}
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
