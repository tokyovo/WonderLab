import Constants from "expo-constants";
import { router } from "expo-router";
import { useState } from "react";
import { Linking, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { PRIVACY_POLICY_URL } from "../config.ts";
import { ComfortPanel, DepthSwitcher, ReadingModeToggle } from "../controls.tsx";
import { ANIMAL_COPY, UI, fill, type UiKey } from "../copy.ts";
import { FactsCard } from "../facts-card.tsx";
import type { Profile } from "../family.ts";
import { GrownUpScreen } from "../grown-up-gate.tsx";
import { AnimalPicker, NameField } from "../player-form.tsx";
import type { PlusState } from "../plus.ts";
import { ReminderCard } from "../reminder-card.tsx";
import { SwitchRow } from "../switch-row.tsx";
import { SPACE } from "../theme.ts";
import { Avatar, Button, Card, Heading, Screen, Title, Txt } from "../ui.tsx";

const PLUS_STATUS: Record<PlusState["kind"], UiKey> = {
  owned: "plusStatusOwned",
  pending: "plusStatusPending",
  loading: "plusStatusNone",
  unavailable: "plusStatusNone",
  offer: "plusStatusNone",
};

export default function SettingsScreen() {
  return (
    <GrownUpScreen>
      <Settings />
    </GrownUpScreen>
  );
}

function Settings() {
  const { family, profile, dispatch, locale, plus } = useApp();
  const t = UI[locale];
  const name = profile.name || ANIMAL_COPY[profile.animal].name[locale];
  return (
    <Screen testID="screen-settings" edges={["bottom"]}>
      <Card testID="settings-players">
        <Heading>{t.players}</Heading>
        {family.profiles.map((item) => (
          <PlayerRow key={item.id} profile={item} removable={family.profiles.length > 1} />
        ))}
        <Txt size={14} tone="muted">
          {t.privacyNote}
        </Txt>
      </Card>

      <Card testID="settings-reading">
        <Heading>{fill(t.settingsFor, { name })}</Heading>
        <ReadingModeToggle />
        <DepthSwitcher />
        <ComfortPanel />
      </Card>

      <Card testID="settings-sound">
        <Heading>{t.sound}</Heading>
        <SwitchRow
          testID="settings-sound-toggle"
          on={family.sound}
          label={family.sound ? t.soundOn : t.soundOff}
          spoken={t.sound}
          onChange={() => dispatch({ type: "setSound", on: !family.sound })}
        />
      </Card>
      <ReminderCard />

      <Card testID="settings-plus">
        <Heading>{t.plus}</Heading>
        <Txt tone="muted">{t[PLUS_STATUS[plus.kind]]}</Txt>
        <Button testID="settings-open-plus" role="link" label={t.plusCardOpen} onPress={() => router.push("/plus")} />
      </Card>

      <FactsCard />

      <Button
        testID="settings-privacy"
        variant="quiet"
        icon="open"
        role="link"
        label={t.privacyPolicy}
        onPress={() => void Linking.openURL(PRIVACY_POLICY_URL).catch(() => undefined)}
      />
      <Txt size={14} tone="muted" style={{ textAlign: "center" }}>
        {`${t.brand} · ${t.version} ${Constants.expoConfig?.version ?? ""}`}
      </Txt>
    </Screen>
  );
}

type Mode = { readonly kind: "view" } | { readonly kind: "edit" } | { readonly kind: "confirm" };

function PlayerRow({ profile, removable }: { profile: Profile; removable: boolean }) {
  const { dispatch, locale } = useApp();
  const [mode, setMode] = useState<Mode>({ kind: "view" });
  const t = UI[locale];
  const name = profile.name || ANIMAL_COPY[profile.animal].name[locale];
  const edit = (patch: Partial<Pick<Profile, "animal" | "name">>) =>
    dispatch({ type: "editProfile", id: profile.id, animal: profile.animal, name: profile.name, ...patch });
  return (
    <View testID={`settings-${profile.id}`} style={{ gap: SPACE.md }}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: SPACE.md }}>
        <Avatar animal={profile.animal} size={48} />
        <Title size={18} style={{ flex: 1 }}>
          {name}
        </Title>
        <Button
          testID={`edit-${profile.id}`}
          variant="quiet"
          icon={mode.kind === "view" ? "edit" : "check"}
          label={mode.kind === "view" ? t.edit : t.done}
          accessibilityLabel={`${mode.kind === "view" ? t.edit : t.done}: ${name}`}
          onPress={() => setMode({ kind: mode.kind === "view" ? "edit" : "view" })}
        />
      </View>
      {mode.kind === "edit" ? (
        <>
          <AnimalPicker value={profile.animal} onChange={(animal) => edit({ animal })} />
          <NameDraft initial={profile.name} onChange={(next) => edit({ name: next })} />
          {removable ? <Button testID={`remove-${profile.id}`} icon="trash" label={t.removePlayer} onPress={() => setMode({ kind: "confirm" })} /> : null}
        </>
      ) : null}
      {mode.kind === "confirm" ? (
        <View accessibilityLiveRegion="polite" style={{ gap: SPACE.sm }}>
          <Txt tone="bad" bold>
            {fill(t.removeSure, { name })}
          </Txt>
          <Button testID={`remove-yes-${profile.id}`} label={t.removeYes} onPress={() => dispatch({ type: "removeProfile", id: profile.id })} />
          <Button testID={`remove-no-${profile.id}`} label={t.cancel} onPress={() => setMode({ kind: "view" })} />
        </View>
      ) : null}
    </View>
  );
}

// Saving trims the name, so typing keeps its own copy or spaces would vanish.
function NameDraft({ initial, onChange }: { initial: string; onChange: (name: string) => void }) {
  const [draft, setDraft] = useState(initial);
  return (
    <NameField
      value={draft}
      onChange={(name) => {
        setDraft(name);
        onChange(name);
      }}
    />
  );
}
