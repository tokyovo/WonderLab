import { dayNumber, dueReviews, parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import type { Attempt } from "./player.ts";
import { EMPTY_PROGRESS, finishWonder, parseProgress, recordReview, saveAttempt, starsOf, totalStars } from "./progress.ts";

const ice = parseTopicSlug("why-ice-floats");
const moon = parseTopicSlug("mid-autumn-moon-tides");
const inLab: Attempt = { step: "play", guess: 1, missions: [true, false, false] };
const day = dayNumber(new Date(2026, 11, 22));

describe("progress", () => {
  it("keeps the best stars and brings a finished wonder back tomorrow", () => {
    let progress = finishWonder(EMPTY_PROGRESS, ice, 2, day);
    expect(dueReviews(progress.reviews, day)).toEqual([]);
    expect(dueReviews(progress.reviews, day + 1)).toMatchObject([{ slug: ice }]);
    progress = finishWonder(progress, ice, 1, day);
    expect(starsOf(progress, ice)).toBe(2);
    progress = finishWonder(progress, ice, 3, day);
    expect(totalStars(progress)).toBe(3);
    expect(progress.reviews).toHaveLength(1);
  });

  it("counts each day once, and a long gap changes nothing", () => {
    let progress = finishWonder(EMPTY_PROGRESS, ice, 1, day);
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
    progress = saveAttempt(progress, ice, { step: "reward", guess: 1, stars: 1 }, day);
    expect(progress.unfinished).toBeNull();
    expect(starsOf(progress, ice)).toBe(1);
  });

  it("round-trips, and drops only the broken parts", () => {
    const progress = saveAttempt(finishWonder(EMPTY_PROGRESS, ice, 3, day), moon, inLab, day);
    expect(parseProgress(JSON.parse(JSON.stringify(progress)))).toEqual(progress);
    expect(
      parseProgress({ finished: [{ slug: ice, stars: 9 }, { slug: moon, stars: 2 }, { slug: moon, stars: 3 }, 4], reviews: "no", days: { count: -1 } }),
    ).toEqual({ ...EMPTY_PROGRESS, finished: [{ slug: moon, stars: 2 }] });
  });
});
