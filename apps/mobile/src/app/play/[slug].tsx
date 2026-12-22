import type { Wonder } from "@wonderlab/shared";
import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { View } from "react-native";
import { useAccess, useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";
import { LockedWonder } from "../../locked.tsx";
import { Player } from "../../play-screen.tsx";
import { Screen, Txt } from "../../ui.tsx";
import { WonderIcon } from "../../wonder-card.tsx";
import { getWonder } from "../../wonders.ts";

export default function PlayScreen() {
  const { locale } = useApp();
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const wonder = typeof slug === "string" ? getWonder(slug) : null;
  if (wonder) return <Gate key={wonder.slug} wonder={wonder} />;
  return (
    <Screen testID="screen-play-not-found" edges={["bottom"]}>
      <Stack.Screen options={{ headerShown: true, title: "" }} />
      <Txt>{UI[locale].notFound}</Txt>
    </Screen>
  );
}

function Gate({ wonder }: { wonder: Wonder }) {
  const { locale, theme } = useApp();
  const access = useAccess(wonder.slug);
  if (access === "open") {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <Player wonder={wonder} />
      </>
    );
  }
  return (
    <Screen testID={access === "loading" ? "screen-play-loading" : "screen-play-locked"} edges={["bottom"]}>
      <Stack.Screen options={{ headerShown: true, title: "" }} />
      {access === "loading" ? (
        <Txt tone="muted">{UI[locale].loading}</Txt>
      ) : (
        <LockedWonder
          picture={
            <View style={{ alignItems: "center" }}>
              <WonderIcon icon={wonder.icon} world={theme.world(wonder.color)} size={140} />
            </View>
          }
          title={wonder.title[locale]}
          dek={wonder.hook[locale]}
          question={wonder.guess.question[locale]}
        />
      )}
    </Screen>
  );
}
