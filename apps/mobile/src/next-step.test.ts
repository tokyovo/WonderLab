import { WONDERS, parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { nextStep, pickIdeas } from "./next-step.ts";
import { EMPTY_PROGRESS, finishWonder, saveAttempt } from "./progress.ts";

const rocket = parseTopicSlug("how-do-rockets-launch");
const moon = parseTopicSlug("mid-autumn-moon-tides");
const ice = parseTopicSlug("why-ice-floats");
const find = (slug: string) => WONDERS.find((wonder) => wonder.slug === slug)!;
const tet = find("tet-lunar-calendar");
const wonders = [rocket, moon, ice].map(find);
const without = (locked: string) => (slug: string) => slug !== locked;
const anyOpen = () => true;

const won = { guess: 0, missions: [true, false, false] } as const;

describe("next step", () => {
  it("continues first, then today's wonder, then something new", () => {
    const attempt = { step: "play", guess: 1, missions: [false, false, false] } as const;
    const begun = saveAttempt(EMPTY_PROGRESS, moon, attempt, 1);
    const base = { read: [], dailySlug: ice, wonders: [tet, ...wonders], isOpen: anyOpen };
    expect(nextStep({ ...base, progress: begun })).toMatchObject({ kind: "continue", wonder: { slug: moon } });
    const started = [rocket, ice].reduce((all, slug) => finishWonder(all, slug, won, 1), EMPTY_PROGRESS);
    expect(nextStep({ ...base, dailySlug: moon, progress: started })).toMatchObject({ kind: "today", wonder: { slug: moon } });
    expect(nextStep({ ...base, progress: started })).toMatchObject({ kind: "new", wonder: { slug: tet.slug } });
  });

  it("leads a new player with the chosen first wonders, whatever the date gives", () => {
    const base = { read: [], dailySlug: moon, wonders, isOpen: anyOpen };
    expect(nextStep({ ...base, progress: EMPTY_PROGRESS })).toMatchObject({ kind: "new", wonder: { slug: rocket } });
    expect(nextStep({ ...base, progress: finishWonder(EMPTY_PROGRESS, rocket, won, 1) })).toMatchObject({ wonder: { slug: ice } });
  });

  it("offers another wonder right after one finished without a star", () => {
    const progress = finishWonder(EMPTY_PROGRESS, rocket, { ...won, missions: [false, false, false] }, 1);
    const base = { read: [], dailySlug: moon, wonders, isOpen: anyOpen, progress };
    expect(nextStep({ ...base, after: rocket })).toMatchObject({ kind: "new", wonder: { slug: ice } });
    expect(nextStep(base)).toMatchObject({ kind: "continue", wonder: { slug: rocket } });
  });

  it("never suggests a locked wonder", () => {
    const attempt = { step: "play", guess: 1, missions: [false, false, false] } as const;
    const progress = saveAttempt(EMPTY_PROGRESS, ice, attempt, 1);
    expect(nextStep({ progress, read: [], dailySlug: "great-pyramid", wonders, isOpen: without(ice) })).toMatchObject({ kind: "new" });
  });

  it("asks for more stars, then offers today's story", () => {
    let progress = [rocket, moon, ice].reduce((all, slug) => finishWonder(all, slug, { ...won, missions: [true, true, true] }, 1), EMPTY_PROGRESS);
    expect(nextStep({ progress, read: [], dailySlug: moon, wonders, isOpen: anyOpen })).toEqual({ kind: "read", slug: moon });
    expect(nextStep({ progress, read: [moon, rocket], dailySlug: moon, wonders, isOpen: anyOpen })).toEqual({ kind: "read", slug: ice });
    progress = { ...progress, finished: [
        { slug: rocket, guess: 0, missions: [true, true, true] },
        { slug: moon, guess: 0, missions: [false, true, false] },
        { slug: ice, guess: 0, missions: [true, true, false] },
      ] };
    expect(nextStep({ progress, read: [], dailySlug: ice, wonders, isOpen: anyOpen })).toMatchObject({ kind: "stars", wonder: { slug: moon } });
  });
});

describe("ideas for an empty screen", () => {
  const base = { wonders: [tet, ...wonders], isOpen: anyOpen, count: 2 };
  const slugs = (progress: typeof EMPTY_PROGRESS, day: number, isOpen: (slug: string) => boolean = anyOpen) => pickIdeas({ ...base, progress, day, isOpen }).map((wonder) => wonder.slug);

  it("offers open wonders without a star, and other ones the next day", () => {
    expect(slugs(EMPTY_PROGRESS, 0)).toEqual([tet.slug, rocket]);
    expect(slugs(EMPTY_PROGRESS, 1)).toEqual([moon, ice]);
    expect(slugs(finishWonder(EMPTY_PROGRESS, rocket, won, 1), 0)).toEqual([tet.slug, moon]);
    expect(slugs(EMPTY_PROGRESS, 0, without(rocket))).toEqual([tet.slug, moon]);
  });

  it("offers won ones again when too few are new, and nothing when none is open", () => {
    const progress = [rocket, moon, tet.slug].reduce((all, slug) => finishWonder(all, slug, won, 1), EMPTY_PROGRESS);
    expect(slugs(progress, 0)).toEqual([tet.slug, rocket]);
    expect(slugs(EMPTY_PROGRESS, 3, () => false)).toEqual([]);
  });
});
