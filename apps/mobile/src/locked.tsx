import type { ReactNode } from "react";
import { router } from "expo-router";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { SPACE } from "./theme.ts";
import { Button, Card, Heading, PlusBadge, Txt } from "./ui.tsx";

// What a reader sees instead of a Plus wonder: enough to be curious about,
// and one door, which leads through the grown-up check.
export function LockedWonder({ picture, title, dek, question }: { picture: ReactNode; title: string; dek: string; question: string }) {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <View style={{ gap: SPACE.lg }}>
      {picture}
      <View testID="reader-header" style={{ gap: SPACE.sm }}>
        <Heading size={26}>{title}</Heading>
        <Txt size={18} tone="muted">
          {dek}
        </Txt>
      </View>
      <Card testID="locked-teaser">
        <PlusBadge />
        <Txt size={18} bold>
          {question}
        </Txt>
        <Txt>{t.lockedBody}</Txt>
        <Button testID="locked-open-plus" variant="primary" role="link" label={t.plusCardOpen} onPress={() => router.push("/plus")} />
      </Card>
    </View>
  );
}
