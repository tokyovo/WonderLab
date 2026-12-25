// When the phone may remind the family that a review is waiting, and in which
// words. The phone makes the reminder itself: nothing here is sent anywhere.
import { REVIEW_GAPS_DAYS, dayNumber, type ReviewCard, type Wonder } from "@wonderlab/shared";
import { UI } from "./copy.ts";
import { activeProfile, type Family, type Profile } from "./family.ts";
import { uiLocale } from "./state.ts";

// Late afternoon, on the phone's own clock.
export const REMINDER_HOUR = 17;
// Opening the app plans again, so a family that stays away hears this many
// reminders and then none.
const QUIET_AFTER = 3;

export type ReminderNotice = {
  // Days in the phone's own calendar, as dayNumber() counts them. The phone
  // turns each into a time only when it sets the alarm, so a reminder stays in
  // the late afternoon when the family travels or the clocks change.
  // Empty means no reminder at all.
  readonly days: readonly number[];
  readonly hour: number;
  readonly title: string;
  readonly text: string;
  // The name Android shows for these messages in its own settings.
  readonly channel: string;
};

type FindWonder = (slug: string) => Wonder | null;

export function reminderNotice(family: Family, now: Date, find: FindWonder): ReminderNotice {
  const t = UI[uiLocale(activeProfile(family).state.prefs)];
  return {
    days: family.reminder ? reminderDays(family.profiles, now, find) : [],
    hour: REMINDER_HOUR,
    title: t.rememberTitle,
    text: t.reminderText,
    channel: t.reminder,
  };
}

// A question that is due stays due until it is answered, so every day from the
// first one on has something to review.
function reminderDays(profiles: readonly Profile[], now: Date, find: FindWonder): readonly number[] {
  const today = dayNumber(now);
  const due = profiles.flatMap(({ state }) => {
    const cards = state.progress.reviews.filter((card) => find(card.slug) !== null);
    if (cards.length === 0) return [];
    const first = Math.min(...cards.map((card) => card.dueDay));
    return [cards.some((card) => rememberedOn(card, today)) ? Math.max(first, today + 1) : first];
  });
  if (due.length === 0) return [];
  const start = Math.max(Math.min(...due), now.getHours() < REMINDER_HOUR ? today : today + 1);
  return Array.from({ length: QUIET_AFTER }, (_, index) => start + index);
}

// A right answer moves a card up a box and sets its next day from that day.
const rememberedOn = (card: ReviewCard, day: number) => card.box > 0 && card.dueDay === day + (REVIEW_GAPS_DAYS[card.box] ?? 0);

// What the phone said when a grown-up turned the reminder on. After "blocked"
// it will not ask again, and only its own settings can change that.
export type ReminderAnswer = "allowed" | "refused" | "blocked";

export type ReminderStatus = "on" | "off" | "refused" | "blocked";

export function reminderStatus(wanted: boolean, allowed: boolean, answer: ReminderAnswer | null): ReminderStatus {
  if (allowed) return wanted ? "on" : "off";
  if (wanted) return "blocked";
  return answer === "refused" || answer === "blocked" ? answer : "off";
}
