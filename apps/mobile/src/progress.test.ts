import { dayNumber, dueReviews, parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { START, type Attempt, type Missions } from "./player.ts";
import { EMPTY_PROGRESS, finishWonder, openWonder, parseProgress, recordReview, saveAttempt, starsOf, totalStars } from "./progress.ts";

const ice = parseTopicSlug("why-ice-floats");
const moon = parseTopicSlug("mid-autumn-moon-tides");
const inLab: Attempt = { step: "play", guess: 1, missions: [true, false, false] };
const won = (missions: Missions) => ({ guess: 1, missions }) as const;
const day = dayNumber(new Date(2026, 11, 22));

describe("progress", () => {
  it("adds up the missions won and brings a finished wonder back tomorrow", () => {
    let progress = finishWonder(EMPTY_PROGRESS, ice, won([true, true, false]), day);
    expect(dueReviews(progress.reviews, day)).toEqual([]);
    expect(dueReviews(progress.reviews, day + 1)).toMatchObject([{ slug: ice }]);
    progress = finishWonder(progress, ice, won([false, true, false]), day);
    expect(starsOf(progress, ice)).toBe(2);
    progress = finishWonder(progress, ice, won([false, false, true]), day);
    expect(totalStars(progress)).toBe(3);
    expect(progress.reviews).toHaveLength(1);
  });

  it("counts each day once, and a long gap changes nothing", () => {
    let progress = finishWonder(EMPTY_PROGRESS, ice, won([true, false, false]), day);
    progress = recordReview(progress, ice, true, day);
    expect(progress.days.count).toBe(1);
    progress = saveAttempt(progress, moon, inLab, day + 300);
    expect(progress.days.count).toBe(2);
  });

  it("offers a half-played wonder until it is finished", () => {
    let progress = saveAttempt(EMPTY_PROGRESS, ice, inLab, day);
    expect(progress.unfinished).toEqual({ slug: ice, attempt: inLab });
    // Looking at another wonder does not lose it.
    progress = saveAttempt(progress, moon, { step: "guess", guess: 1 }, day);
    expect(progress.unfinished?.slug).toBe(ice);
    progress = saveAttempt(progress, ice, { step: "reward", ...won([true, false, false]) }, day);
    expect(progress.unfinished).toBeNull();
    expect(starsOf(progress, ice)).toBe(1);
  });

  it("gives no badge without a mission, and keeps the wonder one to find", () => {
    let progress = saveAttempt(EMPTY_PROGRESS, ice, { step: "play", ...won([false, false, false]) }, day);
    progress = saveAttempt(progress, ice, { step: "reward", ...won([false, false, false]) }, day);
    expect(progress).toEqual({ ...EMPTY_PROGRESS, days: { count: 1, last: day } });
  });

  it("opens a finished wonder in its lab, and counts a new star at once", () => {
    let progress = finishWonder(EMPTY_PROGRESS, ice, won([true, false, false]), day);
    expect(openWonder(progress, moon)).toBe(START);
    expect(openWonder(progress, ice)).toEqual(inLab);
    // Leaves right after winning, without the story.
    progress = saveAttempt(progress, ice, { step: "play", ...won([true, false, true]) }, day);
    expect(starsOf(progress, ice)).toBe(2);
    expect(progress.unfinished).toBeNull();
  });

  it("round-trips, and drops only the broken parts", () => {
    const progress = saveAttempt(finishWonder(EMPTY_PROGRESS, ice, won([true, true, true]), day), moon, inLab, day);
    expect(parseProgress(JSON.parse(JSON.stringify(progress)))).toEqual(progress);
    expect(
      parseProgress({ finished: [{ slug: ice, guess: 1, missions: [false, false, false] }, { slug: moon, stars: 2 }, { slug: moon, stars: 3 }, 4], reviews: "no", days: { count: -1 } }),
    ).toEqual({ ...EMPTY_PROGRESS, finished: [{ slug: moon, guess: null, missions: [true, true, false] }] });
  });
});
