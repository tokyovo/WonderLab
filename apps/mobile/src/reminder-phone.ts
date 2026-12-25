// Android's side of the reminder, and the only file that knows about it. The
// alarm and the message are set by modules/reminder, a few lines of our own
// Kotlin: expo-notifications would bring Firebase into a children's app.
import { requireOptionalNativeModule } from "expo";
import { PermissionsAndroid, Platform } from "react-native";
import type { ReminderAnswer, ReminderNotice } from "./reminder.ts";

type ReminderModule = {
  isAllowed(): boolean;
  // The notice as JSON, which the phone keeps so it can remind without the app.
  plan(notice: string): void;
};

const phone = requireOptionalNativeModule<ReminderModule>("WonderLabReminder");

export const canRemind = phone !== null;

export const remindersAllowed = (): boolean => phone?.isAllowed() ?? false;

// Replaces whatever was planned before. A notice without days cancels it.
export function planOnPhone(notice: ReminderNotice): void {
  phone?.plan(JSON.stringify(notice));
}

// Shows Android's own question the first time. Before Android 13 there is no
// question: reminders are allowed until someone turns them off in the settings.
export async function askForReminders(): Promise<ReminderAnswer> {
  if (remindersAllowed()) return "allowed";
  if (Platform.OS !== "android" || Platform.Version < 33) return "blocked";
  const { GRANTED, DENIED } = PermissionsAndroid.RESULTS;
  const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  if (result === GRANTED) return "allowed";
  return result === DENIED ? "refused" : "blocked";
}
