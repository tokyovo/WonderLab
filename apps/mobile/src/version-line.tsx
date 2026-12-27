import Constants from "expo-constants";
import { createdAt, reloadAsync, useUpdates } from "expo-updates";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { SPACE } from "./theme.ts";
import { Button, Txt } from "./ui.tsx";

// The phone looks for an update at each start and fetches it in the background.
// It runs from the next start on, or when a grown-up taps the button here.
// Nothing else restarts the app, so no game is ever cut short.
export function VersionLine() {
  const { locale } = useApp();
  const { isUpdatePending } = useUpdates();
  const t = UI[locale];
  // An update keeps the version number, so the day it was made tells them apart.
  const made = createdAt ? ` (${createdAt.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-GB")})` : "";
  return (
    <View testID="settings-version" style={{ gap: SPACE.sm }}>
      <Txt size="small" tone="muted" style={{ textAlign: "center" }}>
        {`${t.brand} · ${t.version} ${Constants.expoConfig?.version ?? ""}${made}`}
      </Txt>
      {isUpdatePending ? (
        <View testID="settings-update" accessibilityLiveRegion="polite" style={{ gap: SPACE.sm }}>
          <Txt style={{ textAlign: "center" }}>{t.updateReady}</Txt>
          <Button testID="settings-restart" label={t.updateRestart} onPress={() => void reloadAsync().catch(() => undefined)} />
        </View>
      ) : null}
    </View>
  );
}
