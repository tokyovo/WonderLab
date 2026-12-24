import { describe, expect, it } from "vitest";
import { LOCALES } from "../domain.ts";
import { WONDERS } from "../wonders/index.ts";
import { hintFor, isDeadEnd, type Hint } from "./hint.ts";
import { ENGINES, type Lab } from "./index.ts";

type AnyEngine = { start: (config: unknown) => unknown; inputs: (config: unknown) => Iterable<unknown> };
const engineOf = (lab: Lab) => ENGINES[lab.engine] as unknown as AnyEngine;

// Both sets of missions, as each reader meets them.
const labs = WONDERS.flatMap(({ slug, lab }): [string, Lab][] => [
  [slug, lab],
  ...(lab.kids ? [[`${slug} (kids)`, { ...lab, missions: lab.kids } as Lab] as [string, Lab]] : []),
]);

// Does what each hint says until there is nothing left to say.
function follow(lab: Lab, mission: 0 | 1 | 2, from: unknown, take: (hint: Hint) => unknown): readonly Hint[] {
  const hints: Hint[] = [];
  let input = from;
  for (let hint = hintFor(lab, input, mission); hint; hint = hintFor(lab, input, mission)) {
    hints.push(hint);
    if (hints.length > 400) throw new Error(`going round in circles: ${hint.gentle.en}`);
    input = take(hint);
  }
  return hints;
}

describe("hintFor", () => {
  it.each(labs)("leads to every star in %s", (_, lab) => {
    const start = engineOf(lab).start(lab.config);
    for (const mission of [0, 1, 2] as const) {
      const hints = [...follow(lab, mission, start, (hint) => hint.step), ...follow(lab, mission, start, (hint) => hint.done)];
      expect(hints.length).toBeGreaterThan(0);
      for (const { gentle, exact } of hints)
        for (const text of [gentle, exact])
          for (const locale of LOCALES) expect(text[locale]).toMatch(/^(?!.*(undefined|NaN|“”)).{8,}$/);
    }
  });

  it.each(labs)("leads out of wherever a child ends up in %s", (_, lab) => {
    const inputs = [...engineOf(lab).inputs(lab.config)];
    const some = Array.from({ length: 12 }, (_, i) => inputs[Math.floor(((i + 0.5) / 12) * inputs.length)]);
    for (const input of some) for (const mission of [0, 1, 2] as const) follow(lab, mission, input, (hint) => hint.done);
  });

  const find = (slug: string) => WONDERS.find((wonder) => wonder.slug === slug)?.lab as Lab;
  it("names a direction first and a number when asked again", () => {
    const hint = hintFor(find("why-popcorn-pops"), ENGINES.particles.start((find("why-popcorn-pops") as Extract<Lab, { engine: "particles" }>).config), 0);
    expect(hint?.gentle.en).toMatch(/^Try turning “.+” (up|down)/);
    expect(hint?.gentle.en).not.toMatch(/\d/);
    expect(hint?.exact.en).toMatch(/\d/);
  });

  it("sends a child who used too many checks back to the start", () => {
    const lab = find("why-dinosaurs-disappeared");
    expect(hintFor(lab, { slots: [0, 1, 2, null, null, null], checks: 1 }, 2)?.key).toBe("again");
    expect(hintFor(lab, { slots: [0, 1, 2, null, null, null], checks: 0 }, 0)?.key).toBe("check");
    expect(hintFor(lab, { slots: [0, 2, null, null, null, null], checks: 0 }, 0)?.gentle.en).toBe("Look again at box 2.");
  });
});

describe("isDeadEnd", () => {
  it("is true only at the last round with nothing won", () => {
    const lab = WONDERS.find((wonder) => wonder.slug === "vaccines-train-immunity")?.lab as Lab;
    expect(isDeadEnd(lab, { environment: 0, round: 10 })).toBe(true);
    expect(isDeadEnd(lab, { environment: 0, round: 9 })).toBe(false);
    expect(isDeadEnd(lab, { environment: 3, round: 10 })).toBe(false);
  });
});
