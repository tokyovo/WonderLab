import { LOCALES, TOPICS, WIDGET_IDS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import {
  INITIAL_WIDGET_VALUES,
  WIDGET_COPY,
  WIDGET_SLIDERS,
  clampToSlider,
  moonScene,
  quakeScene,
  rocketScene,
  skyScene,
  sliderFraction,
  sliderValueAt,
  sliderValueText,
  stepSlider,
  widgetStatus,
  widgetTitle,
  type SliderSpec,
} from "./widgets.ts";

function spec(id: (typeof WIDGET_IDS)[number], index = 0): SliderSpec {
  const found = WIDGET_SLIDERS[id][index];
  if (!found) throw new Error(`no slider ${index} for ${id}`);
  return found;
}

describe("topic -> widget mapping", () => {
  it("matches the web: four topics carry a widget", () => {
    const withWidget = Object.fromEntries(
      TOPICS.filter((topic) => topic.widgetId !== null).map((topic) => [topic.slug, topic.widgetId]),
    );
    expect(withWidget).toEqual({
      "why-the-sky-is-blue": "sky-scattering",
      "how-do-rockets-launch": "rocket-thrust",
      "mid-autumn-moon-tides": "moon-tides",
      "why-do-earthquakes-happen": "plate-stress",
    });
  });

  it("has sliders and a title for every widget id", () => {
    for (const id of WIDGET_IDS) {
      expect(WIDGET_SLIDERS[id].length).toBeGreaterThan(0);
      for (const locale of LOCALES) expect(widgetTitle(id, locale).title).toBeTruthy();
    }
    expect(WIDGET_SLIDERS["rocket-thrust"].map((s) => s.name)).toEqual(["thrust", "mass"]);
  });
});

describe("defaults", () => {
  it("start from the web range values", () => {
    expect(INITIAL_WIDGET_VALUES).toEqual({ angle: 80, thrust: 60, mass: 40, phase: 0, stress: 20 });
    expect(spec("sky-scattering")).toMatchObject({ min: 5, max: 90 });
    expect(spec("rocket-thrust", 0)).toMatchObject({ min: 10, max: 100 });
    expect(spec("rocket-thrust", 1)).toMatchObject({ min: 10, max: 100 });
    expect(spec("moon-tides")).toMatchObject({ min: 0, max: 180 });
    expect(spec("plate-stress")).toMatchObject({ min: 0, max: 100 });
  });

  it("open each widget in its resting state", () => {
    expect(widgetStatus("sky-scattering", INITIAL_WIDGET_VALUES, "en")).toBe("Sun high: deep blue sky");
    expect(widgetStatus("rocket-thrust", INITIAL_WIDGET_VALUES, "en")).toBe("Climbing");
    expect(widgetStatus("moon-tides", INITIAL_WIDGET_VALUES, "en")).toBe("Spring tide");
    expect(widgetStatus("plate-stress", INITIAL_WIDGET_VALUES, "en")).toBe("Stuck");
  });
});

describe("scene thresholds (same as web)", () => {
  it("sky turns paler below 50 degrees and to sunset below 25", () => {
    expect(skyScene(50)).toMatchObject({ band: "high", sky: "#4F9BE0", beam: "#F6F0E6" });
    expect(skyScene(49)).toMatchObject({ band: "mid", sky: "#7EB6E8" });
    expect(skyScene(25).band).toBe("mid");
    expect(skyScene(24)).toMatchObject({ band: "sunset", sky: "#E07A5F", beam: "#F4A261" });
    expect(skyScene(80)).toMatchObject({ sunX: 216, sunY: 54 });
  });

  it("rocket climbs only when thrust beats 1.2 x mass, and lift caps at 70", () => {
    expect(rocketScene(48, 40).climbs).toBe(false);
    expect(rocketScene(49, 40)).toMatchObject({ climbs: true });
    expect(rocketScene(49, 40).lift).toBeCloseTo(1.4);
    expect(rocketScene(100, 10).lift).toBe(70);
    expect(rocketScene(10, 100).lift).toBe(0);
  });

  it("moon gives spring tides near new and full moon", () => {
    expect(moonScene(19)).toMatchObject({ spring: true, tide: 28 });
    expect(moonScene(20)).toMatchObject({ spring: false, tide: 14 });
    expect(moonScene(160).spring).toBe(false);
    expect(moonScene(161).spring).toBe(true);
    expect(moonScene(0).shadowX).toBe(178);
    expect(moonScene(180).shadowX).toBeCloseTo(142);
  });

  it("plates slip once stress passes 70", () => {
    expect(quakeScene(70)).toEqual({ slipped: false, leftX: 20, rightX: 160 });
    expect(quakeScene(71)).toEqual({ slipped: true, leftX: 28, rightX: 176 });
  });
});

describe("slider values", () => {
  const stress = spec("plate-stress");
  const angle = spec("sky-scattering");

  it("clamps and snaps to whole steps", () => {
    expect(clampToSlider(stress, -5)).toBe(0);
    expect(clampToSlider(stress, 140)).toBe(100);
    expect(clampToSlider(stress, 42.6)).toBe(43);
    expect(clampToSlider(angle, 2)).toBe(5);
    expect(clampToSlider(angle, Number.NaN)).toBe(80);
  });

  it("steps fine for screen readers and coarse for the buttons, within range", () => {
    expect(stepSlider(stress, 20, 1, "fine")).toBe(21);
    expect(stepSlider(stress, 20, 1, "coarse")).toBe(30);
    expect(stepSlider(stress, 95, 1, "coarse")).toBe(100);
    expect(stepSlider(stress, 5, -1, "coarse")).toBe(0);
    expect(stepSlider(angle, 7, -1, "coarse")).toBe(5);
  });

  it("crosses each threshold within a few button taps from the default", () => {
    let value = stress.initial;
    for (let tap = 0; tap < 6; tap += 1) value = stepSlider(stress, value, 1, "coarse");
    expect(quakeScene(value).slipped).toBe(true);
    let sun = angle.initial;
    for (let tap = 0; tap < 12; tap += 1) sun = stepSlider(angle, sun, -1, "coarse");
    expect(skyScene(sun).band).toBe("sunset");
    const phase = spec("moon-tides");
    expect(moonScene(stepSlider(phase, phase.initial, 1, "coarse") + 15).spring).toBe(false);
  });

  it("maps a touch on the track to a value", () => {
    expect(sliderValueAt(stress, 0, 200)).toBe(0);
    expect(sliderValueAt(stress, 100, 200)).toBe(50);
    expect(sliderValueAt(stress, 260, 200)).toBe(100);
    expect(sliderValueAt(stress, -10, 200)).toBe(0);
    expect(sliderValueAt(angle, 50, 0)).toBe(80);
    expect(sliderFraction(angle, 5)).toBe(0);
    expect(sliderFraction(angle, 90)).toBe(1);
  });

  it("formats values with their unit", () => {
    expect(sliderValueText(angle, 80)).toBe("80°");
    expect(sliderValueText(spec("moon-tides"), 90)).toBe("90°");
    expect(sliderValueText(stress, 20)).toBe("20");
  });
});

describe("EN/VI copy", () => {
  it("has the same keys and no empty strings in both languages", () => {
    expect(Object.keys(WIDGET_COPY.vi).sort()).toEqual(Object.keys(WIDGET_COPY.en).sort());
    for (const locale of LOCALES) {
      for (const value of Object.values(WIDGET_COPY[locale])) expect(value.trim()).not.toBe("");
    }
  });

  it("keeps the web wording and translates the rocket labels", () => {
    expect(widgetTitle("plate-stress", "vi").title).toBe("Ứng suất mảng và cú trượt");
    expect(widgetTitle("sky-scattering", "en").title).toBe("Noon to sunset scattering");
    expect(WIDGET_COPY.en).toMatchObject({ thrust: "Thrust", mass: "Mass" });
    expect(WIDGET_COPY.vi).toMatchObject({ thrust: "Lực đẩy", mass: "Khối lượng" });
  });

  it("reports state in the app language", () => {
    const slipped = { ...INITIAL_WIDGET_VALUES, stress: 80 };
    expect(widgetStatus("plate-stress", slipped, "en")).toBe("Slipped");
    expect(widgetStatus("plate-stress", slipped, "vi")).toBe("Đã trượt");
    const heavy = { ...INITIAL_WIDGET_VALUES, mass: 100 };
    expect(widgetStatus("rocket-thrust", heavy, "vi")).toBe("Quá nặng để leo");
    expect(widgetStatus("moon-tides", { ...INITIAL_WIDGET_VALUES, phase: 90 }, "vi")).toBe("Triều kém");
    expect(widgetStatus("sky-scattering", { ...INITIAL_WIDGET_VALUES, angle: 10 }, "vi")).toBe(
      "Hoàng hôn: ánh sáng đỏ ấm",
    );
  });
});
