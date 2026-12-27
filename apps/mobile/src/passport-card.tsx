import { CATEGORY_LABELS, TOPICS, categoryStamps, milestones, type Stamp } from "@wonderlab/shared";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { MILESTONE_COPY, UI } from "./copy.ts";
import { GoldStar, Icon } from "./icon.tsx";
import { PictureGrid } from "./picture.tsx";
import { fullPassport } from "./state.ts";
import { RADIUS, SPACE } from "./theme.ts";
import { Card, Heading, Title, Txt } from "./ui.tsx";
import { useGrid } from "./use-grid.ts";

// Counts only grow and unearned stamps read as "ready when you are": nothing
// here can be lost, broken, or missed.
export function Passport() {
  const { state, locale } = useApp();
  const t = UI[locale];
  const passport = fullPassport(state);
  const stamps = categoryStamps(passport, TOPICS);
  const stats = [
    { id: "explored", label: t.statExplored, value: passport.explored.length },
    { id: "climbed", label: t.statClimbed, value: passport.climbed.length },
    { id: "words", label: t.statWords, value: state.savedWords.length },
  ];
  const stat = useGrid(92, 3);
  return (
    <View testID="passport-card" style={{ gap: SPACE.xl }}>
      <View style={{ gap: SPACE.md }}>
        <View>
          <Heading>{t.passport}</Heading>
          <Txt tone="muted">{t.passportIntro}</Txt>
        </View>
        <PictureGrid>
          {stats.map(({ id, label, value }) => (
            <View key={id} testID={`passport-stat-${id}`} accessible accessibilityLabel={`${label}: ${value}`} style={{ flexGrow: 1, flexBasis: stat.cell }}>
              <Card style={{ flexGrow: 1, alignItems: "center", gap: 0, paddingHorizontal: SPACE.xs, paddingVertical: SPACE.sm }}>
                <Title size="title" tone="accent">
                  {String(value)}
                </Title>
                <Txt size="small" tone="muted" style={{ textAlign: "center" }}>
                  {label}
                </Txt>
              </Card>
            </View>
          ))}
        </PictureGrid>
      </View>
      <CuriosityMap stamps={stamps} />
      <Stamps stamps={stamps} />
      <Milestones earned={milestones(passport, state.savedWords.length)} />
    </View>
  );
}

function Stamps({ stamps }: { stamps: readonly Stamp[] }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const { cell } = useGrid(130, 2);
  return (
    <View style={{ gap: SPACE.md }}>
      <Heading>{t.stamps}</Heading>
      <View testID="passport-stamps">
        <PictureGrid>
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
                  width: cell,
                  minHeight: 48,
                  padding: SPACE.md,
                  borderRadius: RADIUS.md,
                  borderWidth: 2,
                  borderStyle: stamp.earned ? "solid" : "dashed",
                  borderColor: stamp.earned ? palette.ok : palette.muted,
                  backgroundColor: stamp.earned ? palette.card : "transparent",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.xs }}>
                  <Title size="body" tone={stamp.earned ? "ok" : "ink"} style={{ flexShrink: 1 }}>
                    {name}
                  </Title>
                  {stamp.earned ? <Icon name="check" size={theme.size(20)} tone="ok" /> : null}
                </View>
                <Txt size="small" tone="muted">
                  {status}
                </Txt>
                <Txt size="small" tone="muted">
                  {`${stamp.explored}/${stamp.total}`}
                </Txt>
              </View>
            );
          })}
        </PictureGrid>
      </View>
    </View>
  );
}

function Milestones({ earned }: { earned: ReturnType<typeof milestones> }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  return (
    <View style={{ gap: SPACE.md }}>
      {earned.map((milestone) => {
        const { name, hint } = MILESTONE_COPY[locale][milestone.id];
        return (
          <View
            key={milestone.id}
            accessible
            accessibilityLabel={`${name}: ${milestone.earned ? t.stampEarned : t.stampWaiting}. ${hint}`}
            style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}
          >
            <GoldStar won={milestone.earned} size={theme.size(28)} />
            <View style={{ flex: 1 }}>
              <Title size="body">{name}</Title>
              <Txt tone="muted">
                {hint}
              </Txt>
            </View>
          </View>
        );
      })}
    </View>
  );
}

// A compact progress view of all six categories: one dot per wonder, filled
// for each one opened or played. Filled vs hollow carries the meaning, not color alone,
// and dot size follows the font scale so A++ stays legible.
function CuriosityMap({ stamps }: { stamps: readonly Stamp[] }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const dot = Math.max(12, theme.size(12));
  const ring = theme.palette.accent;
  return (
    <View testID="curiosity-map" style={{ gap: SPACE.md }}>
      <View>
        <Heading>{t.map}</Heading>
        <Txt tone="muted">{t.mapIntro}</Txt>
      </View>
      <Card>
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
              {/* The name takes the free width and wraps at A++. The count never shrinks. */}
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: SPACE.sm }}>
                <Title size="body" style={{ flex: 1 }}>
                  {name}
                </Title>
                <Txt size="small" tone="muted" style={{ flexShrink: 0 }}>
                  {`${stamp.explored}/${stamp.total}`}
                </Txt>
              </View>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: SPACE.xs }}>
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
      </Card>
    </View>
  );
}
