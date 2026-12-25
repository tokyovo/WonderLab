import { router } from "expo-router";
import type { ReactNode } from "react";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { ReadingScreen } from "./reading-screen.tsx";
import { BigButton, Card, PlusBadge, Title, Txt } from "./ui.tsx";

// What a reader sees instead of a Plus wonder: enough to be curious about,
// and one door, which leads through the grown-up check.
export function LockedWonder({ testID, art, title, dek, question }: { testID: string; art: ReactNode; title: string; dek: string; question: string }) {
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
        <PlusBadge />
        <Title size={20}>{question}</Title>
        <Txt>{t.lockedBody}</Txt>
      </Card>
    </ReadingScreen>
  );
}
