import { WONDERS, dayNumber, type ReviewCard } from "@wonderlab/shared";
import { afterEach, describe, expect, it } from "vitest";
import { familyReducer, newFamily, type Family } from "./family.ts";
import { recordReview } from "./progress.ts";
import { REMINDER_HOUR, reminderNotice, reminderStatus } from "./reminder.ts";
import { getWonder } from "./wonders.ts";

const [a = "", b = "", c = "", d = "", e = "", f = ""] = WONDERS.map((wonder) => wonder.slug);
const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);
const day = (date: number) => dayNumber(at(date, 12));
const card = (slug: string, dueDate: number, box = 0): ReviewCard => ({ slug, box, dueDay: day(dueDate) });

function family(...players: (readonly ReviewCard[])[]): Family {
  const add = { type: "addProfile", player: { animal: "owl", name: "Zyx", locale: "en", level: "kids" } } as const;
  const on = familyReducer(newFamily("en"), { type: "setReminder", on: true });
  const full = players.slice(1).reduce((all) => familyReducer(all, add), on);
  const [first, ...rest] = full.profiles;
  const give = (profile: Family["profiles"][0], index: number) => ({
    ...profile,
    state: { ...profile.state, progress: { ...profile.state.progress, reviews: players[index] ?? [] } },
  });
  return { ...full, profiles: [give(first, 0), ...rest.map((profile, index) => give(profile, index + 1))] };
}
const plan = (of: Family, now: Date) => reminderNotice(of, now, getWonder).days;

describe("reminder days", () => {
  it("has none when there is nothing to review", () => {
    expect(plan(family([]), at(10, 9))).toEqual([]);
    expect(plan(family([card("a-topic-this-version-lacks", 10)]), at(10, 9))).toEqual([]);
  });

  it("has none while the reminder is off", () => {
    const off = familyReducer(family([card(a, 10)]), { type: "setReminder", on: false });
    expect(plan(off, at(10, 9))).toEqual([]);
    expect(newFamily("en").reminder).toBe(false);
  });

  it("starts on the day the first question is due, never before", () => {
    expect(plan(family([card(a, 20), card(b, 14)]), at(10, 9))).toEqual([day(14), day(15), day(16)]);
  });

  it("counts today only until the late afternoon", () => {
    const due = family([card(a, 8)]);
    expect(plan(due, at(10, REMINDER_HOUR - 1, 59))[0]).toBe(day(10));
    expect(plan(due, at(10, REMINDER_HOUR))[0]).toBe(day(11));
  });

  it("asks for any player, once a day", () => {
    const days = plan(family([card(a, 25)], [card(b, 12)], [card(a, 12)]), at(10, 9));
    expect(days).toEqual([day(12), day(13), day(14)]);
  });

  it("leaves a player who has reviewed today in peace", () => {
    const before = family([a, b, c, d, e, f].map((slug) => card(slug, 10)));
    const { progress } = before.profiles[0].state;
    // One round holds five questions, so the sixth is still due.
    const reviewed = [a, b, c, d, e].reduce((all, slug, index) => recordReview(all, slug, index > 0, day(10)), progress).reviews;
    expect(plan(family(reviewed), at(10, 9))[0]).toBe(day(11));
    expect(plan(family(reviewed, [card(b, 10)]), at(10, 9))[0]).toBe(day(10));
  });

  it("goes back to waiting when every question is answered", () => {
    const { progress } = family([card(a, 10, 1)]).profiles[0].state;
    const reviewed = recordReview(progress, a, true, day(10)).reviews;
    expect(plan(family(reviewed), at(10, 9))[0]).toBe(day(17));
  });

  it("goes quiet after three, until the app is opened again", () => {
    const due = family([card(a, 10)]);
    expect(plan(due, at(10, 9))).toHaveLength(3);
    expect(plan(due, at(30, 9))).toEqual([day(30), day(31), day(32)]);
  });
});

describe("reminder days on the phone's own calendar", () => {
  const zone = process.env.TZ;
  afterEach(() => {
    if (zone === undefined) delete process.env.TZ;
    else process.env.TZ = zone;
  });
  const due = family([{ slug: a, box: 0, dueDay: 0 }]);
  const inZone = (tz: string, instant: string) => {
    process.env.TZ = tz;
    return plan(due, new Date(instant))[0];
  };
  const dayOf = (date: string) => Date.parse(date) / 86_400_000;

  it("follows the family to another time zone", () => {
    const instant = "2026-12-10T12:00:00Z";
    expect(inZone("Asia/Ho_Chi_Minh", instant)).toBe(dayOf("2026-12-11"));
    expect(inZone("America/Los_Angeles", instant)).toBe(dayOf("2026-12-10"));
    expect(inZone("Pacific/Auckland", instant)).toBe(dayOf("2026-12-11"));
  });

  it("keeps the calendar day when the clocks change", () => {
    // New York moves its clocks on 8 March and 1 November 2026.
    expect(inZone("America/New_York", "2026-03-08T04:30:00Z")).toBe(dayOf("2026-03-08"));
    expect(inZone("America/New_York", "2026-03-08T20:59:00Z")).toBe(dayOf("2026-03-08"));
    expect(inZone("America/New_York", "2026-03-08T21:00:00Z")).toBe(dayOf("2026-03-09"));
    expect(inZone("America/New_York", "2026-11-01T21:59:00Z")).toBe(dayOf("2026-11-01"));
    expect(inZone("America/New_York", "2026-11-01T22:00:00Z")).toBe(dayOf("2026-11-02"));
  });

  it("starts over when the phone's clock is set back", () => {
    expect(inZone("Asia/Ho_Chi_Minh", "2026-12-20T03:00:00Z")).toBe(dayOf("2026-12-20"));
    expect(inZone("Asia/Ho_Chi_Minh", "2026-12-05T03:00:00Z")).toBe(dayOf("2026-12-05"));
  });
});

describe("reminder words", () => {
  it("speak the family's language and name no player", () => {
    const english = family([card(a, 10)]);
    const vietnamese = familyReducer(english, { type: "setReadingMode", mode: "vi" });
    const [en, vi] = [english, vietnamese].map((of) => reminderNotice(of, at(10, 9), getWonder));
    expect(en?.title).not.toBe(vi?.title);
    expect(`${vi?.title} ${vi?.text}`).toMatch(/[ạảãàáâậầấẩẫăắằặẳẵớợờởỡộồốổỗđếềệểễịỉĩíì]/);
    expect(JSON.stringify([en, vi])).not.toContain("Zyx");
  });
});

describe("reminder switch", () => {
  it("is on only when the family wants it and the phone allows it", () => {
    expect(reminderStatus(true, true, null)).toBe("on");
    expect(reminderStatus(false, true, null)).toBe("off");
    expect(reminderStatus(false, false, null)).toBe("off");
  });

  it("says why it stays off", () => {
    expect(reminderStatus(false, false, "refused")).toBe("refused");
    expect(reminderStatus(false, false, "blocked")).toBe("blocked");
    // Turned off later in the phone's own settings.
    expect(reminderStatus(true, false, null)).toBe("blocked");
  });

  it("forgets the refusal once the phone allows reminders", () => {
    expect(reminderStatus(false, true, "blocked")).toBe("off");
  });
});
