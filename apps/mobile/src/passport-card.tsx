import { CATEGORY_LABELS, TOPICS, categoryStamps, milestones, type Stamp } from "@wonderlab/shared";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { MILESTONE_COPY, UI } from "./copy.ts";
import { fullPassport } from "./state.ts";
import { RADIUS, SPACE } from "./theme.ts";
import { Card, Heading, Txt } from "./ui.tsx";

// Counts only grow and unearned stamps read as "ready when you are": nothing
// here can be lost, broken, or missed.
export function Passport() {
  const { state, locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const passport = fullPassport(state);
  const stamps = categoryStamps(passport, TOPICS);
  const earnedMilestones = milestones(passport, state.savedWords.length);
  const stats = [
    { id: "explored", label: t.statExplored, value: passport.explored.length },
    { id: "climbed", label: t.statClimbed, value: passport.climbed.length },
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
// for each one opened or played. Filled vs hollow carries the meaning, not color alone,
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
