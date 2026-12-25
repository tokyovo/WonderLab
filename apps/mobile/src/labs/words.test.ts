import { launchEngine, LOCALES, mixEngine, SCALE_STEP, scaleRange, WONDERS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { describePower, formatStep, higherThanLast, mixHint, widest, withUnit } from "./words.ts";

const labs = WONDERS.flatMap(({ slug, lab }) => (lab.engine === "scale" ? [{ slug, config: lab.config }] : []));

describe("describePower", () => {
  it("has scale wonders to check", () => expect(labs.length).toBeGreaterThan(0));

  it.each(labs)("never calls a size zero in $slug", ({ config }) => {
    const { min, max } = scaleRange(config);
    const powers = config.objects.map((object) => object.power);
    // Every stop of the zoom, which includes every mark on the ruler.
    for (let i = 0; i <= Math.round((max - min) / SCALE_STEP); i++) powers.push(min + i * SCALE_STEP);
    for (const locale of LOCALES)
      for (const power of powers) expect(describePower(config.measure, power, locale), `10^${power} ${locale}`).toMatch(/^[\d.,]*[1-9][\d.,]*\u00A0\S/);
  });

  it("uses femtometres below a picometre", () => {
    expect(describePower("metres", -15, "en")).toBe("1\u00A0fm");
    expect(describePower("metres", -14.75, "vi")).toBe("1,8\u00A0fm");
  });
});

describe("widest", () => {
  const sliders = WONDERS.flatMap(({ slug, lab }) =>
    lab.engine === "tune" ? lab.config.sliders.map((s) => ({ slug, ...s }))
    : lab.engine === "waves" ? [{ slug, ...lab.config.rate }]
    : lab.engine === "particles" ? [{ slug, ...lab.config.control }]
    : [],
  );

  it.each(sliders)("keeps room for every value of a slider in $slug", ({ min, max, step, unit }) => {
    for (const locale of LOCALES) {
      const show = (value: number) => withUnit(formatStep(value, step, locale), unit);
      const room = widest(min, max, step, show).length;
      for (let i = 0; i <= Math.round((max - min) / step); i++) expect(show(min + i * step).length).toBeLessThanOrEqual(room);
    }
  });
});

describe("mixHint", () => {
  const word = { en: "x", vi: "x" };
  const result = (needs: number[]) => ({ needs, name: word, effect: "calm" as const, color: "#fff" });
  const config = { vessel: "pot" as const, baseColor: "#fff", ingredients: [0, 1, 2, 3, 4].map(() => ({ icon: "x", name: word })), results: [result([0, 1, 2])], otherwise: word };

  it("counts what is right, what is missing and what does not belong", () => {
    expect(mixHint(config, [0, 1], "en")).toBe("Getting closer: 2 of 3 right!");
    expect(mixHint(config, [0, 1, 2, 3], "vi")).toBe("Sắp được rồi! Bỏ bớt 1 thứ nhé.");
    expect(mixHint(config, [0, 3], "en")).toBe("1 of 3 right, but 1 does not belong.");
    expect(mixHint(config, [3, 4], "en")).toBe("");
  });

  it("measures against the nearest result, not the first", () => {
    expect(mixHint({ ...config, results: [result([0, 1, 2]), result([3])] }, [3, 4], "en")).toBe("So close! Take 1 out.");
  });

  it("helps with every wrong mix that shares something with a result", () => {
    for (const { slug, lab } of WONDERS) {
      if (lab.engine !== "mix") continue;
      const useful = new Set(lab.config.results.flatMap((r) => r.needs));
      for (const { added } of mixEngine.inputs(lab.config))
        if (mixEngine.read(lab.config, { added }).result < 0 && added.some((i) => useful.has(i))) expect(mixHint(lab.config, added, "vi"), `${slug} ${added}`).not.toBe("");
    }
  });
});

describe("higherThanLast", () => {
  it("says which way the new flight went", () => {
    expect(higherThanLast(72, 42, "en")).toBe("higher than last time");
    expect(higherThanLast(0, 42, "en")).toBe("lower than last time");
    expect(higherThanLast(72, 42, "vi")).toBe("cao hơn lần trước");
    expect(higherThanLast(42, 72, "vi")).toBe("thấp hơn lần trước");
  });

  it("calls two flights equal when a child reads the same number twice", () => {
    const [two, three] = [2, 3].map((engines) => launchEngine.read({ gravity: 9.81, payloadKg: 12_000, spaceKm: 100 }, { engines, tanks: 1, launched: true }).peakKm);
    expect(three).not.toBe(two);
    expect(higherThanLast(three ?? 0, two ?? 0, "en")).toBe("as high as last time");
    expect(higherThanLast(three ?? 0, two ?? 0, "vi")).toBe("cao bằng lần trước");
  });
});
