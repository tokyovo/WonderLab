import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { View } from "react-native";
import { useApp } from "../../app-provider.tsx";
import { UI, fill } from "../../copy.ts";
import { starsOf } from "../../progress.ts";
import { SPACE } from "../../theme.ts";
import { Emoji, Heading, Screen, Txt } from "../../ui.tsx";
import { WonderCard } from "../../wonder-card.tsx";
import { READY_PATHS } from "../../wonders.ts";

export default function PathScreen() {
  const { state, locale } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const path = READY_PATHS.find((item) => item.id === id);
  const t = UI[locale];
  if (!path) {
    return (
      <Screen testID="screen-path-not-found" edges={["bottom"]}>
        <Txt>{t.notFound}</Txt>
      </Screen>
    );
  }
  const found = path.wonders.filter((wonder) => starsOf(state.progress, wonder.slug) > 0).length;
  return (
    <Screen testID="screen-path" edges={["bottom"]}>
      <Stack.Screen options={{ title: "" }} />
      <View style={{ alignItems: "center", gap: SPACE.xs }}>
        <Emoji size={72}>{path.icon}</Emoji>
        <Heading size={26} center>{path.name[locale]}</Heading>
        <Txt tone="muted">{fill(t.pathProgress, { n: found, total: path.wonders.length })}</Txt>
      </View>
      {path.wonders.map((wonder) => (
        <WonderCard key={wonder.slug} wonder={wonder} />
      ))}
    </Screen>
  );
}
