import type { Locale } from "@wonderlab/shared";
import { useState } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { DEAL } from "./deal.ts";
import type { Animal, NewPlayer } from "./family.ts";
import { Bob, PopIn } from "./motion.tsx";
import { AgePicker, AnimalPicker, NameField } from "./player-form.tsx";
import { SPACE } from "./theme.ts";
import { BigButton, Button, Emoji, Heading, Screen, Txt } from "./ui.tsx";

const LANGUAGES: readonly { readonly locale: Locale; readonly label: string }[] = [
  { locale: "en", label: "English" },
  { locale: "vi", label: "Tiếng Việt" },
];

// The first run: language, animal, age. Three taps and the fun starts.
export function Welcome() {
  const { dispatch, locale } = useApp();
  const [picked, setPicked] = useState(false);
  const t = UI[locale];
  if (picked) return <Screen testID="welcome-player" edges={["top", "bottom"]}><NewPlayerForm onDone={(player) => dispatch({ type: "welcome", player })} /></Screen>;
  return (
    <Screen testID="welcome-language" edges={["top", "bottom"]}>
      <View style={{ alignItems: "center", gap: SPACE.lg, paddingTop: 48, paddingBottom: SPACE.xl }}>
        <Bob>
          <Emoji size={110}>🔭</Emoji>
        </Bob>
        <Heading size={30} center>{t.welcome}</Heading>
        <Txt size={18} tone="muted" style={{ textAlign: "center" }}>
          {t.tagline}
        </Txt>
      </View>
      {LANGUAGES.map((item) => (
        <BigButton
          key={item.locale}
          testID={`welcome-${item.locale}`}
          label={item.label}
          onPress={() => {
            dispatch({ type: "setReadingMode", mode: item.locale });
            setPicked(true);
          }}
        />
      ))}
      <View testID="welcome-deal">
        <Txt size={14} tone="muted" style={{ textAlign: "center" }}>
          {fill(t.welcomeDeal, { free: DEAL.free, more: DEAL.more })}
        </Txt>
      </View>
    </Screen>
  );
}

// Asks for an animal, then an age. The new player reads in the language on
// screen, and can change it any time from Home.
export function NewPlayerForm({ onDone }: { onDone: (player: NewPlayer) => void }) {
  const { locale } = useApp();
  const [step, setStep] = useState<"animal" | "age">("animal");
  const [animal, setAnimal] = useState<Animal>("fox");
  const [name, setName] = useState("");
  const t = UI[locale];
  if (step === "animal") {
    return (
      <View testID="new-player-animal" style={{ gap: SPACE.xl }}>
        <Heading size={28}>{t.whoPlays}</Heading>
        <Txt size={18}>{t.welcomeWho}</Txt>
        <AnimalPicker value={animal} onChange={setAnimal} />
        <NameField value={name} onChange={setName} />
        <BigButton testID="new-player-next" label={t.next} onPress={() => setStep("age")} />
      </View>
    );
  }
  return (
    <PopIn>
      <View testID="new-player-age" style={{ gap: SPACE.xl }}>
        <Heading size={28}>{t.welcomeAge}</Heading>
        <AgePicker onPick={(level) => onDone({ animal, name, locale, level })} />
        <View style={{ flexDirection: "row" }}>
          <Button testID="new-player-back" variant="pill" label={`‹ ${t.back}`} onPress={() => setStep("animal")} />
        </View>
      </View>
    </PopIn>
  );
}
