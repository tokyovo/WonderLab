import { describe, expect, it } from "vitest";
import { DEPTH_LEVELS, LOCALES } from "../domain.ts";
import { ENGINES, hintFor, labFor, type Engine, type Lab, type LabInput } from "../labs/index.ts";
import { WONDERS } from "../wonders/index.ts";
import { BONUSES, bonusLab, missionWon } from "./index.ts";

type AnyEngine = Engine<unknown, unknown, unknown, unknown>;
const engineOf = (lab: Lab) => ENGINES[lab.engine] as unknown as AnyEngine;
const inputsOf = (lab: Lab) => [...engineOf(lab).inputs(lab.config)];
const startOf = (lab: Lab) => engineOf(lab).start(lab.config);

// Every wonder with a bonus, once for each set of missions a reader can meet.
const labs = WONDERS.flatMap(({ slug, lab }) =>
  [...new Map(DEPTH_LEVELS.map((level) => [labFor(lab, level).missions, level])).values()].flatMap((level) => {
    const played = labFor(lab, level);
    const bonus = bonusLab(slug, played);
    return bonus ? [[`${slug} (${level})`, played, bonus] as const] : [];
  }),
);

// Does what the hints say until the mission is won, and returns where that ends.
function follow(lab: Lab, mission: 0 | 1 | 2, from: unknown): unknown {
  let input = from;
  const moves: string[] = [];
  while (!missionWon(lab, input, mission)) {
    const hint = hintFor(lab, input, mission);
    if (!hint || moves.length > 60) throw new Error(`stuck at ${JSON.stringify(input)}`);
    input = hint.done;
    moves.push(hint.key);
  }
  // Cards count only once Check is pressed.
  if (lab.engine === "arrange" && moves.length > 0 && moves.at(-1) !== "check") {
    const { slots, checks } = input as LabInput<"arrange">;
    input = { slots, checks: checks + 1 };
  }
  return input;
}

describe("the bonus table", () => {
  it("has a line for every wonder and for nothing else", () => {
    expect(Object.keys(BONUSES).sort()).toEqual(WONDERS.map((wonder) => wonder.slug as string).sort());
  });
  it("asks each lab for something its engine knows", () => {
    for (const { slug, lab } of WONDERS) {
      const bonus = BONUSES[slug];
      if (bonus) expect([slug, bonus.engine]).toEqual([slug, lab.engine]);
    }
  });
  it("asks a different, short question every time, in both languages", () => {
    const texts = Object.values(BONUSES).flatMap((bonus) => (bonus ? [bonus.text] : []));
    for (const locale of LOCALES) {
      expect(new Set(texts.map((text) => text[locale])).size).toBe(texts.length);
      // Two lines of the mission bar on a small phone.
      expect(texts.map((text) => text[locale]).filter((text) => text.length > 62)).toEqual([]);
    }
    expect(texts.filter((text) => !text.en.startsWith("What if ") || !text.en.includes("?"))).toEqual([]);
    expect(texts.filter((text) => !text.vi.startsWith("Nếu ") || !text.vi.includes("?"))).toEqual([]);
  });
});

describe("a bonus that some level already asks for a star", () => {
  const bonusAt = (slug: string, level: (typeof DEPTH_LEVELS)[number]) => {
    const wonder = WONDERS.find((one) => one.slug === slug);
    return wonder ? bonusLab(slug, labFor(wonder.lab, level)) : undefined;
  };
  it("is offered only where it is new", () => {
    expect(bonusAt("why-you-sneeze", "kids")?.missions[0].goal).toEqual({ kind: "all", maxChecks: 1 });
    expect(bonusAt("why-you-sneeze", "explorer")).toBeNull();
    expect(bonusAt("why-you-sneeze", "deep_dive")).toBeNull();
  });
  it("leaves only the solar eclipse without one for kids", () => {
    expect(WONDERS.filter(({ slug }) => !bonusAt(slug, "kids")).map(({ slug }) => slug)).toEqual(["what-is-a-solar-eclipse"]);
  });
});

describe("every bonus", () => {
  it.each(labs)("can be won, and is not won at the start, in %s", (_, lab, bonus) => {
    expect(engineOf(lab).issues(lab.config, [bonus.missions[0].goal])).toEqual([]);
    expect(missionWon(bonus, startOf(lab), 0)).toBe(false);
    expect(inputsOf(lab).some((input) => missionWon(bonus, input, 0))).toBe(true);
  });

  it.each(labs)("asks for something the three missions did not in %s", (_, lab, bonus) => {
    const inputs = inputsOf(lab);
    let input = startOf(lab);
    for (const mission of [0, 1, 2] as const) {
      expect(lab.missions[mission].goal).not.toEqual(bonus.missions[0].goal);
      // Some way of winning this mission leaves the bonus open,
      expect(inputs.some((at) => missionWon(lab, at, mission) && !missionWon(bonus, at, 0))).toBe(true);
      // and so does the way a child takes who follows the hints from star to star.
      input = follow(lab, mission, input);
      expect(missionWon(bonus, input, 0)).toBe(false);
    }
  });

  it.each(labs)("can be reached from wherever a child is in %s", (_, lab, bonus) => {
    const inputs = inputsOf(lab);
    const some = Array.from({ length: 24 }, (_, i) => inputs[Math.floor(((i + 0.5) / 24) * inputs.length)]);
    const after = ([0, 1, 2] as const).reduce<unknown>((input, mission) => follow(lab, mission, input), startOf(lab));
    for (const input of [startOf(lab), after, ...some, inputs.at(-1)]) expect(missionWon(bonus, follow(bonus, 0, input), 0)).toBe(true);
  });
});
