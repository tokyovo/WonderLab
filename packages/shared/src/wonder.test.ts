import { describe, expect, it } from "vitest";
import { getTopicBySlug } from "./catalog.ts";
import { ENGINES, labIssues, launchEngine, type Engine, type Lab } from "./labs/index.ts";
import { answerReview, dueReviews, parseReviews, startReview } from "./review.ts";
import { t, togetherFor, wonderIssues } from "./wonder.ts";
import { WONDERS } from "./wonders/index.ts";

const mission = <G>(goal: G) => ({ text: t("a", "b"), goal });

describe("every wonder", () => {
  it.each(WONDERS.map((wonder) => [wonder.slug, wonder] as const))("%s can be played and won", (_, wonder) => {
    expect(wonderIssues(wonder)).toEqual([]);
    expect(getTopicBySlug(wonder.slug)).toBeDefined();
  });
});

describe("what to try together", () => {
  // The line for children at the end may still name a grown-up.
  const asks = /(with|ask) a grown-up|(cùng|nhờ) người lớn/i;
  const withoutChildrenLine = (text: string) => text.replace(/(Children:|Trẻ em )[^.]*\.$/, "");

  it.each(WONDERS.map((wonder) => [wonder.slug, wonder] as const))("%s never sends a grown-up to a grown-up", (_, wonder) => {
    for (const level of ["adult", "deep_dive"] as const)
      for (const text of Object.values(togetherFor(wonder, level))) expect(withoutChildrenLine(text)).not.toMatch(asks);
  });

  it("keeps the grown-up in for children", () => {
    const rocket = WONDERS.find((wonder) => wonder.slug === "how-do-rockets-launch")!;
    for (const level of ["kids", "explorer"] as const) expect(togetherFor(rocket, level).en).toMatch(asks);
  });
});

// Every setting a reader can reach. An arrange lab lists only answers filled in
// from the start, so there each filled place must hold its right answer.
function reachable(lab: Lab, shot: unknown): boolean {
  if (lab.engine === "arrange") {
    const { config } = lab;
    const { slots } = shot as { readonly slots: readonly (number | null)[] };
    const answers = config.mode === "order" ? config.items.map((_, i) => i) : config.items.map((item) => item.bin);
    return slots.length === answers.length && slots.some((slot) => slot !== null) && slots.every((slot, i) => slot === null || slot === answers[i]);
  }
  const engine = ENGINES[lab.engine] as unknown as Engine<unknown, unknown, unknown, unknown>;
  const wanted = JSON.stringify(shot);
  return [...engine.inputs(lab.config)].some((input) => JSON.stringify(input) === wanted);
}

describe("every story picture", () => {
  it.each(WONDERS.map((wonder) => [wonder.slug, wonder] as const))("%s shows its lab at settings a reader can reach", (_, { lab, story }) => {
    const shots = lab.shots ?? [];
    expect(shots.length).toBe(story.length);
    expect(shots.filter((shot) => shot !== null && !reachable(lab, shot))).toEqual([]);
    expect(shots.filter((shot, i) => shot !== null && JSON.stringify(shot) === JSON.stringify(shots[i - 1]))).toEqual([]);
  });
});

describe("labIssues", () => {
  const lab = (goals: [number, number, number]): Lab => ({
    engine: "launch",
    config: { gravity: 9.81, payloadKg: 12_000, spaceKm: 100 },
    missions: [
      mission({ kind: "reach", km: goals[0] }),
      mission({ kind: "reach", km: goals[1] }),
      mission({ kind: "reach", km: goals[2] }),
    ],
  });
  it("accepts winnable missions and names the one nobody can win", () => {
    expect(labIssues(lab([40, 70, 100]))).toEqual([]);
    expect(labIssues(lab([40, 9000, 100]))).toEqual(["mission 2 cannot be won"]);
  });
  it("names a mission that is already won", () => {
    const sunk: Lab = {
      engine: "float",
      config: {
        liquid: { name: t("a", "b"), kgPerM3: 1000 },
        materials: [{ name: t("a", "b"), kgPerM3: 900, color: "#fff" }],
        cargo: { name: t("a", "b"), icon: "x", kg: 30 },
        start: { material: 0, cubicMetres: 1, cargo: 9 },
      },
      missions: [mission({ kind: "sink" }), mission({ kind: "carry", count: 3 }), mission({ kind: "carry", count: 9 })],
    };
    expect(labIssues(sunk)).toEqual(["mission 1 is won at the start"]);
  });
});

describe("launch", () => {
  const config = { gravity: 9.81, payloadKg: 12_000, spaceKm: 100 };
  const fly = (engines: number, tanks: number) => launchEngine.read(config, { engines, tanks, launched: true });
  it("cannot lift two tanks on one engine, and reaches space with two of each", () => {
    expect(fly(1, 2).liftsOff).toBe(false);
    expect(fly(2, 2).peakKm).toBeGreaterThan(100);
    expect(fly(3, 1).peakKm).toBeLessThan(100);
  });
});

describe("review", () => {
  it("waits longer after each right answer and returns tomorrow after a wrong one", () => {
    let cards = startReview([], "why-ice-floats", 100);
    expect(dueReviews(cards, 100)).toEqual([]);
    expect(dueReviews(cards, 101)).toHaveLength(1);
    cards = answerReview(cards, "why-ice-floats", true, 101);
    expect(cards[0]?.dueDay).toBe(104);
    cards = answerReview(cards, "why-ice-floats", false, 104);
    expect(cards[0]?.dueDay).toBe(105);
  });
  it("does not restart a wonder that is already in review", () => {
    const cards = startReview([], "why-ice-floats", 100);
    expect(startReview(cards, "why-ice-floats", 200)).toBe(cards);
  });
  it("keeps valid stored cards and drops broken ones", () => {
    const good = { slug: "why-ice-floats", box: 1, dueDay: 5 };
    expect(parseReviews([good, good, { slug: "x y", box: 0, dueDay: 1 }, { ...good, slug: "a", box: 9 }, null])).toEqual([good]);
    expect(parseReviews("nope")).toEqual([]);
  });
});
