import { labFor, type Wonder } from "@wonderlab/shared";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { Ideas } from "./ideas.tsx";
import { LAB_ASPECT, LabPicture } from "./lab-picture.tsx";
import { Medal } from "./medal.tsx";
import { ReadingScreen } from "./reading-screen.tsx";
import { RADIUS, SPACE } from "./theme.ts";
import { BigButton, Card, Heading, PlusBadge, Title, Txt } from "./ui.tsx";

// What a reader sees instead of a Plus wonder: what they would do there, one
// door, which leads through the grown-up check, and two wonders that are open,
// so nobody gets stuck here.
export function LockedWonder({ testID, wonder, art, title, dek, question }: { testID: string; wonder: Wonder | null; art: ReactNode; title: string; dek: string; question: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <ReadingScreen
      testID={testID}
      headerID="reader-header"
      art={art}
      title={title}
      dek={dek}
      dock={<BigButton testID="locked-open-plus" role="link" icon="lock" label={t.plusCardOpen} onPress={() => router.push("/plus")} />}
    >
      <Card testID="locked-teaser">
        <Title size="title">{question}</Title>
        <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
          <PlusBadge />
          <Txt tone="muted" style={{ flex: 1 }}>
            {t.lockedBody}
          </Txt>
        </View>
      </Card>
      {wonder ? <Inside wonder={wonder} /> : null}
      <Ideas testID="locked-ideas" title={t.openNow} />
    </ReadingScreen>
  );
}

// The lab with its first mission, and the badge.
function Inside({ wonder }: { wonder: Wonder }) {
  const { state, locale, theme } = useApp();
  const t = UI[locale];
  const world = theme.world(wonder.color);
  const lab = labFor(wonder.lab, state.prefs.level);
  const shot = lab.shots?.find((each) => each !== null) ?? null;
  return (
    <View testID="locked-inside" style={{ gap: SPACE.lg }}>
      <View style={{ gap: SPACE.sm }}>
        <Heading>{t.lockedLab}</Heading>
        {shot === null ? null : (
          <View style={{ width: "100%", aspectRatio: LAB_ASPECT, borderRadius: RADIUS.md, overflow: "hidden", backgroundColor: world.soft, borderWidth: theme.highContrast ? 2 : 0, borderColor: theme.palette.ink }}>
            <LabPicture lab={lab} input={shot} accent={world.deep} />
          </View>
        )}
        <Txt size="large">{lab.missions[0].text[locale]}</Txt>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.lg }}>
        <Medal slug={wonder.slug} size={72} won={false} />
        <View style={{ flex: 1 }}>
          <Txt size="small" bold tone="muted">
            {t.lockedBadge}
          </Txt>
          <Title>{wonder.badge[locale]}</Title>
        </View>
      </View>
    </View>
  );
}
