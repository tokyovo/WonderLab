import { useState } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { ANIMAL_COPY, UI } from "../copy.ts";
import { freeProfileId } from "../family.ts";
import { goHome } from "../play-screen.tsx";
import { totalStars } from "../progress.ts";
import { RADIUS, SPACE } from "../theme.ts";
import { Avatar, Button, Heading, Screen, Txt } from "../ui.tsx";
import { NewPlayerForm } from "../welcome.tsx";

export default function PlayersScreen() {
  const { family, dispatch, locale, theme } = useApp();
  const { palette } = theme;
  const [adding, setAdding] = useState(false);
  const t = UI[locale];
  if (adding) {
    return (
      <Screen testID="screen-add-player" edges={["bottom"]}>
        <NewPlayerForm
          onDone={(player) => {
            dispatch({ type: "addProfile", player });
            goHome();
          }}
        />
      </Screen>
    );
  }
  return (
    <Screen testID="screen-players" edges={["bottom"]}>
      <Heading size={28}>{t.whoPlays}</Heading>
      {family.profiles.map((profile) => {
        const name = profile.name || ANIMAL_COPY[profile.animal].name[locale];
        const active = profile.id === family.activeId;
        return (
          <Pressable
            key={profile.id}
            testID={`player-${profile.id}`}
            accessibilityRole="button"
            accessibilityLabel={active ? `${name}, ${t.playerNow}` : name}
            accessibilityState={{ selected: active }}
            onPress={() => {
              dispatch({ type: "switchProfile", id: profile.id });
              goHome();
            }}
            style={({ pressed }) => ({
              flexDirection: "row",
              alignItems: "center",
              gap: SPACE.lg,
              padding: SPACE.lg,
              borderRadius: RADIUS.md,
              borderWidth: active ? 4 : 2,
              borderColor: active ? palette.brand : palette.line,
              backgroundColor: palette.card,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <Avatar animal={profile.animal} size={64} />
            <View style={{ flex: 1 }}>
              <Txt size={21} bold>
                {name}
              </Txt>
              <Txt tone="muted">{active ? `✓ ${t.playerNow}` : `⭐ ${totalStars(profile.state.progress)}`}</Txt>
            </View>
          </Pressable>
        );
      })}
      {freeProfileId(family) ? <Button testID="add-player" label={`＋ ${t.addPlayer}`} accessibilityLabel={t.addPlayer} onPress={() => setAdding(true)} /> : null}
    </Screen>
  );
}
