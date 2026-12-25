import { useState, useSyncExternalStore } from "react";
import { AppState, Linking, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { askForReminders, canRemind, remindersAllowed } from "./reminder-phone.ts";
import { reminderStatus, type ReminderAnswer } from "./reminder.ts";
import { SwitchRow } from "./switch-row.tsx";
import { SPACE } from "./theme.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";

// The answer can change in the phone's own settings while the app waits.
function onReturn(changed: () => void) {
  const listener = AppState.addEventListener("change", changed);
  return () => listener.remove();
}

export function ReminderCard() {
  const { family, dispatch, locale } = useApp();
  const allowed = useSyncExternalStore(onReturn, remindersAllowed);
  const [answer, setAnswer] = useState<ReminderAnswer | null>(null);
  const t = UI[locale];
  if (!canRemind) return null;
  const status = reminderStatus(family.reminder, allowed, answer);
  const on = status === "on";

  async function toggle() {
    if (on) return dispatch({ type: "setReminder", on: false });
    const next = await askForReminders();
    setAnswer(next);
    dispatch({ type: "setReminder", on: next === "allowed" });
  }

  // Going there to allow it means wanting it, so it is on once the phone agrees.
  function openSettings() {
    dispatch({ type: "setReminder", on: true });
    void Linking.openSettings().catch(() => undefined);
  }

  return (
    <Card testID="settings-reminder">
      <Heading>{t.reminder}</Heading>
      <Txt tone="muted">{t.reminderAbout}</Txt>
      <SwitchRow
        testID="settings-reminder-toggle"
        on={on}
        label={on ? t.reminderOn : t.reminderOff}
        spoken={t.reminder}
        onChange={() => void toggle()}
      />
      {status === "refused" || status === "blocked" ? (
        <View testID={`settings-reminder-${status}`} accessibilityLiveRegion="polite" style={{ gap: SPACE.sm }}>
          <Txt>{status === "refused" ? t.reminderRefused : t.reminderBlocked}</Txt>
          {status === "blocked" ? <Button testID="settings-reminder-open" icon="phone" label={t.reminderSettings} onPress={openSettings} /> : null}
        </View>
      ) : null}
    </Card>
  );
}
