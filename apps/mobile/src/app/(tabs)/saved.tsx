import {
  CATEGORY_LABELS,
  TOPICS,
  categoryStamps,
  getTopicBySlug,
  milestones,
  type Stamp,
  type Topic,
} from "@wonderlab/shared";
import { router } from "expo-router";
import { View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { MILESTONE_COPY, UI, type UiKey } from "../../copy.ts";
import type { PlusState } from "../../plus.ts";
import { RADIUS, SPACE } from "../../theme.ts";
import { Button, Card, Heading, Screen, Txt } from "../../ui.tsx";

const PLUS_STATUS: Record<PlusState["kind"], UiKey> = {
  owned: "plusStatusOwned",
  pending: "plusStatusPending",
  loading: "plusStatusNone",
  unavailable: "plusStatusNone",
  offer: "plusStatusNone",
};

export default function SavedScreen() {
  const { state, locale, plus } = useApp();
  const t = UI[locale];
  const bookmarks = state.savedSlugs.flatMap((slug) => {
    const topic = getTopicBySlug(slug);
    return topic ? [topic] : [];
  });
  return (
    <Screen testID="screen-saved">
      <Heading size={28}>{t.saved}</Heading>
      <Button
        testID="saved-plus"
        role="link"
        label={`${t.plus} · ${t[PLUS_STATUS[plus.kind]]}`}
        accessibilityLabel={`${t.plus}, ${t[PLUS_STATUS[plus.kind]]}`}
        onPress={() => router.push("/plus")}
      />
      <Passport />

      <View testID="saved-bookmarks" style={{ gap: SPACE.sm }}>
        <Heading size={20}>{t.bookmarks}</Heading>
        {bookmarks.length === 0 ? (
          <View testID="saved-bookmarks-empty">
            <Txt tone="muted">{t.emptySaved}</Txt>
          </View>
        ) : null}
        {bookmarks.map((topic) => (
          <Bookmark key={topic.slug} topic={topic} />
        ))}
      </View>

      <Words />
    </Screen>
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
      onPress={() => router.push({ pathname: "/topic/[slug]", params: { slug: topic.slug } })}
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
      {state.savedWords.map((word) => (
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
    </View>
  );
}

// Counts only grow and unearned stamps read as "ready when you are": nothing
// here can be lost, broken, or missed.
function Passport() {
  const { state, locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const stamps = categoryStamps(state.passport, TOPICS);
  const earnedMilestones = milestones(state.passport, state.savedWords.length);
  const stats = [
    { id: "explored", label: t.statExplored, value: state.passport.explored.length },
    { id: "climbed", label: t.statClimbed, value: state.passport.climbed.length },
    { id: "words", label: t.statWords, value: state.savedWords.length },
  ];
  return (
    <Card testID="passport-card">
      <Heading size={22}>{t.passport}</Heading>
      <Txt tone="muted">{t.passportIntro}</Txt>
      <View style={{ flexDirection: "row", gap: SPACE.sm }}>
        {stats.map((stat) => (
          <View
            key={stat.label}
            testID={`passport-stat-${stat.id}`}
            accessible
            accessibilityLabel={`${stat.label}: ${stat.value}`}
            style={{
              flex: 1,
              padding: SPACE.sm,
              borderRadius: RADIUS.sm,
              borderWidth: theme.highContrast ? 2 : 1,
              borderColor: palette.line,
              alignItems: "center",
            }}
          >
            <Txt size={24} bold tone="brand">
              {String(stat.value)}
            </Txt>
            <Txt size={12} tone="muted" style={{ textAlign: "center" }}>
              {stat.label}
            </Txt>
          </View>
        ))}
      </View>

      <CuriosityMap stamps={stamps} />

      <Txt size={13} tone="muted" bold>
        {t.stamps}
      </Txt>
      <View testID="passport-stamps" style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm }}>
        {stamps.map((stamp) => {
          const name = CATEGORY_LABELS[locale][stamp.category];
          const status = stamp.earned ? t.stampEarned : t.stampWaiting;
          return (
            <View
              key={stamp.category}
              testID={`passport-stamp-${stamp.category}${stamp.earned ? "-earned" : ""}`}
              accessible
              accessibilityLabel={`${name}: ${status}, ${stamp.explored}/${stamp.total}`}
              style={{
                minWidth: 140,
                flexGrow: 1,
                minHeight: 48,
                padding: SPACE.sm,
                borderRadius: RADIUS.md,
                borderWidth: 2,
                borderStyle: stamp.earned ? "solid" : "dashed",
                borderColor: stamp.earned ? palette.ok : palette.line,
              }}
            >
              <Txt bold tone={stamp.earned ? "ok" : "muted"}>
                {stamp.earned ? "✓ " : "○ "}
                {name}
              </Txt>
              <Txt size={13} tone="muted">
                {status} · {stamp.explored}/{stamp.total}
              </Txt>
            </View>
          );
        })}
      </View>
      {earnedMilestones.map((milestone) => {
        const copy = MILESTONE_COPY[locale][milestone.id];
        return (
          <Txt key={milestone.id} tone={milestone.earned ? "ok" : "muted"}>
            {milestone.earned ? "★ " : "☆ "}
            {copy.name} · {copy.hint}
          </Txt>
        );
      })}
    </Card>
  );
}

// A compact progress view of all six categories: one dot per wonder, filled
// for each one opened. Filled vs hollow carries the meaning, not color alone,
// and dot size follows the font scale so A++ stays legible.
function CuriosityMap({ stamps }: { stamps: readonly Stamp[] }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const dot = Math.max(14, theme.size(14));
  const ring = theme.highContrast ? palette.ink : palette.brand;
  return (
    <View testID="curiosity-map" style={{ gap: SPACE.sm }}>
      <Txt size={13} tone="muted" bold>
        {t.map}
      </Txt>
      <Txt size={13} tone="muted">
        {t.mapIntro}
      </Txt>
      {stamps.map((stamp) => {
        const name = CATEGORY_LABELS[locale][stamp.category];
        return (
          <View
            key={stamp.category}
            testID={`map-row-${stamp.category}`}
            accessible
            accessibilityLabel={`${name}: ${stamp.explored}/${stamp.total} ${t.mapExplored}`}
            style={{ gap: SPACE.xs }}
          >
            {/* Name and count share the top line: the name takes the free
                width (and wraps by word at A++), the count never shrinks. */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: SPACE.sm,
              }}
            >
              <Txt size={14} bold style={{ flex: 1 }}>
                {name}
              </Txt>
              <Txt size={13} tone="muted" style={{ flexShrink: 0 }}>
                {stamp.explored}/{stamp.total}
              </Txt>
            </View>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "flex-start",
                gap: SPACE.xs,
              }}
            >
              {Array.from({ length: stamp.total }, (_, index) => (
                <View
                  key={index}
                  style={{
                    width: dot,
                    height: dot,
                    borderRadius: dot / 2,
                    borderWidth: 2,
                    borderColor: ring,
                    backgroundColor: index < stamp.explored ? ring : "transparent",
                  }}
                />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}
