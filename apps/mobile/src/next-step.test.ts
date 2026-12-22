import { WONDERS, parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { nextStep } from "./next-step.ts";
import { EMPTY_PROGRESS, finishWonder, saveAttempt } from "./progress.ts";

const rocket = parseTopicSlug("how-do-rockets-launch");
const moon = parseTopicSlug("mid-autumn-moon-tides");
const ice = parseTopicSlug("why-ice-floats");
const wonders = [rocket, moon, ice].flatMap((slug) => WONDERS.find((wonder) => wonder.slug === slug) ?? []);
const without = (locked: string) => (slug: string) => slug !== locked;
const anyOpen = () => true;

const won = { guess: 0, missions: [true, false, false] } as const;

describe("next step", () => {
  it("continues first, then today's wonder, then something new", () => {
    const attempt = { step: "play", guess: 1, missions: [false, false, false] } as const;
    const begun = saveAttempt(EMPTY_PROGRESS, moon, attempt, 1);
    const base = { dailySlug: ice, wonders, isOpen: anyOpen };
    expect(nextStep({ ...base, progress: begun })).toMatchObject({ kind: "continue", wonder: { slug: moon } });
    expect(nextStep({ ...base, progress: EMPTY_PROGRESS })).toMatchObject({ kind: "today", wonder: { slug: ice } });
    expect(nextStep({ ...base, progress: finishWonder(EMPTY_PROGRESS, ice, won, 1) })).toMatchObject({ kind: "new", wonder: { slug: rocket } });
  });

  it("never suggests a locked wonder", () => {
    const attempt = { step: "play", guess: 1, missions: [false, false, false] } as const;
    const progress = saveAttempt(EMPTY_PROGRESS, ice, attempt, 1);
    expect(nextStep({ progress, dailySlug: "great-pyramid", wonders, isOpen: without(ice) })).toMatchObject({ kind: "new" });
  });

  it("asks for more stars, then offers today's story", () => {
    let progress = [rocket, moon, ice].reduce((all, slug) => finishWonder(all, slug, { ...won, missions: [true, true, true] }, 1), EMPTY_PROGRESS);
    expect(nextStep({ progress, dailySlug: moon, wonders, isOpen: anyOpen })).toEqual({ kind: "read", slug: moon });
    progress = { ...progress, finished: [
        { slug: rocket, guess: 0, missions: [true, true, true] },
        { slug: moon, guess: 0, missions: [false, true, false] },
        { slug: ice, guess: 0, missions: [true, true, false] },
      ] };
    expect(nextStep({ progress, dailySlug: ice, wonders, isOpen: anyOpen })).toMatchObject({ kind: "stars", wonder: { slug: moon } });
  });
});
