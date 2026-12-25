import type { DepthLevel } from "@wonderlab/shared";
import { Pressable, TextInput, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { ANIMAL_COPY, UI } from "./copy.ts";
import { ANIMALS, NAME_LIMIT, type Animal } from "./family.ts";
import { Icon } from "./icon.tsx";
import { MIN_TOUCH, RADIUS, SPACE } from "./theme.ts";
import { Emoji, Title, Txt } from "./ui.tsx";

export function AnimalPicker({ value, onChange }: { value: Animal; onChange: (animal: Animal) => void }) {
  const { locale, theme, play } = useApp();
  const { palette } = theme;
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={UI[locale].welcomeWho}
      style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: SPACE.sm }}
    >
      {ANIMALS.map((animal) => {
        const chosen = animal === value;
        return (
          <Pressable
            key={animal}
            testID={`animal-${animal}`}
            accessibilityRole="radio"
            accessibilityLabel={ANIMAL_COPY[animal].name[locale]}
            accessibilityState={{ checked: chosen }}
            onPress={() => {
              play("tap");
              onChange(animal);
            }}
            style={({ pressed }) => ({
              // Four fit in a row, also inside a card with its high contrast border.
              width: 66,
              height: 66,
              borderRadius: 33,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: chosen ? 4 : 2,
              borderColor: chosen ? palette.brand : palette.line,
              backgroundColor: chosen ? palette.sun : palette.card,
              transform: [{ scale: pressed ? 0.94 : 1 }],
            })}
          >
            <Emoji size={36}>{ANIMAL_COPY[animal].icon}</Emoji>
          </Pressable>
        );
      })}
    </View>
  );
}

export function NameField({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  return (
    <View style={{ gap: SPACE.xs }}>
      {/* The field says it to screen readers. */}
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
        <Txt bold>{t.welcomeName}</Txt>
      </View>
      <TextInput
        testID="player-name"
        value={value}
        onChangeText={onChange}
        maxLength={NAME_LIMIT}
        accessibilityLabel={t.welcomeName}
        autoCorrect={false}
        style={{
          minHeight: MIN_TOUCH + 8,
          borderRadius: RADIUS.md,
          borderWidth: 2,
          borderColor: palette.muted,
          backgroundColor: palette.card,
          color: palette.ink,
          ...theme.face("text"),
          fontSize: theme.size(18),
          paddingHorizontal: SPACE.lg,
        }}
      />
      <Txt size={14} tone="muted">
        {t.welcomeNamePrivate}
      </Txt>
    </View>
  );
}

const AGES = [
  { level: "kids", icon: "🐣", key: "ageKids" },
  { level: "explorer", icon: "🧭", key: "ageExplorer" },
  { level: "adult", icon: "☕", key: "ageAdult" },
] as const satisfies readonly { level: DepthLevel; icon: string; key: string }[];

// One tap picks the age and moves on.
export function AgePicker({ onPick }: { onPick: (level: DepthLevel) => void }) {
  const { locale, theme, play } = useApp();
  return (
    <View style={{ gap: SPACE.md }}>
      {AGES.map(({ level, icon, key }) => (
        <Pressable
          key={level}
          testID={`age-${level}`}
          accessibilityRole="button"
          accessibilityLabel={UI[locale][key]}
          onPress={() => {
            play("tap");
            onPick(level);
          }}
          style={({ pressed }) => ({
            ...theme.surface,
            minHeight: 76,
            flexDirection: "row",
            alignItems: "center",
            gap: SPACE.lg,
            paddingHorizontal: SPACE.lg,
            paddingVertical: SPACE.md,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          })}
        >
          <Emoji size={36}>{icon}</Emoji>
          <Title size={21} style={{ flex: 1 }}>
            {UI[locale][key]}
          </Title>
          <Icon name="next" tone="muted" />
        </Pressable>
      ))}
    </View>
  );
}
