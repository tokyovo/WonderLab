import { useState } from "react";
import { Pressable, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { ANIMAL_COPY, UI } from "../copy.ts";
import { freeProfileId } from "../family.ts";
import { Icon } from "../icon.tsx";
import { goHome } from "../play-screen.tsx";
import { totalStars } from "../progress.ts";
import { SPACE } from "../theme.ts";
import { Avatar, Button, Heading, Screen, Title, Txt } from "../ui.tsx";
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
      <Heading size={32}>{t.whoPlays}</Heading>
      {family.profiles.map((profile) => {
        const name = profile.name || ANIMAL_COPY[profile.animal].name[locale];
        const active = profile.id === family.activeId;
        const stars = totalStars(profile.state.progress);
        const note = active ? t.playerNow : `${stars} ${stars === 1 ? t.statStar : t.statStars}`;
        return (
          <Pressable
            key={profile.id}
            testID={`player-${profile.id}`}
            accessibilityRole="button"
            accessibilityLabel={`${name}, ${note}`}
            accessibilityState={{ selected: active }}
            onPress={() => {
              dispatch({ type: "switchProfile", id: profile.id });
              goHome();
            }}
            style={({ pressed }) => ({
              ...theme.surface,
              ...(active ? { borderWidth: 3, borderBottomWidth: 3, borderColor: palette.brand } : null),
              flexDirection: "row",
              alignItems: "center",
              gap: SPACE.lg,
              padding: SPACE.lg,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <Avatar animal={profile.animal} size={64} />
            <View style={{ flex: 1 }}>
              <Title size={21}>{name}</Title>
              <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.xs }}>
                <Icon name={active ? "check" : "star"} size={theme.size(18)} tone={active ? "brand" : "star"} filled={!active} />
                <Txt tone="muted" style={{ flexShrink: 1 }}>
                  {note}
                </Txt>
              </View>
            </View>
          </Pressable>
        );
      })}
      {freeProfileId(family) ? <Button testID="add-player" icon="plus" label={t.addPlayer} onPress={() => setAdding(true)} /> : null}
    </Screen>
  );
}
