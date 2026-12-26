import { describe, expect, it } from "vitest";
import { familyReducer, newFamily, parseFamily, serializeFamily, type Family } from "./family.ts";
import { NEWS, isNewsId, newestNews, unseenNews, type News } from "./news.ts";

const an = { animal: "buffalo", name: "An", locale: "vi", level: "kids" } as const;
const restart = (family: object) => parseFamily(JSON.stringify(family), null, "en");
// What a phone has saved by a version from before there was news.
const before = (family: Family) => restart({ ...family, newsSeen: undefined });
const welcomed = familyReducer(newFamily("vi"), { type: "welcome", player: an });

describe("the list of news", () => {
  it("has a day as id, and the newest entry first", () => {
    const ids = NEWS.map(({ id }) => id);
    expect(ids.every(isNewsId)).toBe(true);
    expect(ids).toEqual([...new Set(ids)].sort().reverse());
  });

  it("says the same in both languages, in up to three short lines", () => {
    for (const { en, vi } of NEWS) {
      expect(vi.lines).toHaveLength(en.lines.length);
      for (const { title, lines } of [en, vi]) {
        expect(lines.length).toBeLessThanOrEqual(3);
        for (const text of [title, ...lines]) {
          expect(text.trim().length).toBeGreaterThan(0);
          expect(text.length).toBeLessThanOrEqual(110);
        }
      }
      expect(vi.title).not.toBe(en.title);
    }
  });
});

describe("whether a phone shows news", () => {
  it("does for a family from before there was news", () => {
    expect(unseenNews(before(welcomed).newsSeen)).toBe(NEWS[0]);
  });

  it("does for a reader of version 0.4, whose state becomes a family", () => {
    expect(unseenNews(parseFamily(null, "{}", "en").newsSeen)).toBe(NEWS[0]);
  });

  it("does not for somebody who starts today, also when the app was opened before but never begun", () => {
    expect(unseenNews(welcomed.newsSeen)).toBeNull();
    expect(unseenNews(familyReducer(before(newFamily("vi")), { type: "welcome", player: an }).newsSeen)).toBeNull();
  });

  it("does not once closed, for every player and after a restart", () => {
    const two = familyReducer(before(welcomed), { type: "addProfile", player: an });
    const closed = parseFamily(serializeFamily(familyReducer(two, { type: "closeNews" })), null, "en");
    expect(unseenNews(closed.newsSeen)).toBeNull();
    expect(unseenNews(familyReducer(closed, { type: "switchProfile", id: "p1" }).newsSeen)).toBeNull();
    expect(closed.newsSeen).toBe(newestNews());
  });

  it("shows only the newest of several, and nothing after a way back to an older version", () => {
    const entry = (id: string): News => ({ ...NEWS[0], id });
    const list = [entry("2027-03-01b"), entry("2027-03-01"), entry("2027-02-01")] as const;
    expect(unseenNews("2027-01-01", [...list])?.id).toBe("2027-03-01b");
    expect(unseenNews("2027-03-01", [...list])?.id).toBe("2027-03-01b");
    expect(unseenNews("2027-03-01b", [...list])).toBeNull();
    expect(unseenNews("2027-04-01", [...list])).toBeNull();
  });

  it("takes nothing odd from the phone", () => {
    for (const newsSeen of [7, "zzz", "2026-12-26; x", {}]) expect(restart({ ...welcomed, newsSeen }).newsSeen).toBeNull();
  });
});
