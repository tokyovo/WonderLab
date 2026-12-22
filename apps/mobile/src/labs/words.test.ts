import { LOCALES, SCALE_STEP, scaleRange, WONDERS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { describePower } from "./words.ts";

const labs = WONDERS.flatMap(({ slug, lab }) => (lab.engine === "scale" ? [{ slug, config: lab.config }] : []));

describe("describePower", () => {
  it("has scale wonders to check", () => expect(labs.length).toBeGreaterThan(0));

  it.each(labs)("never calls a size zero in $slug", ({ config }) => {
    const { min, max } = scaleRange(config);
    const powers = config.objects.map((object) => object.power);
    // Every stop of the zoom, which includes every mark on the ruler.
    for (let i = 0; i <= Math.round((max - min) / SCALE_STEP); i++) powers.push(min + i * SCALE_STEP);
    for (const locale of LOCALES)
      for (const power of powers) expect(describePower(config.measure, power, locale), `10^${power} ${locale}`).toMatch(/^[\d.,]*[1-9][\d.,]* \S/);
  });

  it("uses femtometres below a picometre", () => {
    expect(describePower("metres", -15, "en")).toBe("1 fm");
    expect(describePower("metres", -14.75, "vi")).toBe("1,8 fm");
  });
});
