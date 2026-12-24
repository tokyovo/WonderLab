import type { Locale, WidgetId } from "@wonderlab/shared";

// Pure logic for the topic micro-widgets, ported from apps/web/src/widgets.tsx.
// The scene math (colours, positions, thresholds) matches the web exactly; the
// React Native drawing lives in widget-view.tsx. A topic opts in through
// topic.widgetId, so the topic -> widget mapping comes from @wonderlab/shared.

export const WIDGET_COPY = {
  en: {
    sky: "Noon to sunset scattering",
    skyHint: "Move the sun down. The light path through air grows, blue scatters away, and the beam warms.",
    rocket: "Thrust versus mass",
    rocketHint: "Raise thrust or lower mass. The rocket climbs when thrust beats weight.",
    moon: "Moon phase and tide",
    moonHint: "Turn the dial. Full and new moon line up with the Sun and make stronger spring tides.",
    quake: "Plate stress and slip",
    quakeHint: "Push until stress beats friction. The plates stick, then slip.",
    climb: "Climbing",
    tooHeavy: "Too heavy to climb",
    spring: "Spring tide",
    neap: "Neap tide",
    stuck: "Stuck",
    slipped: "Slipped",
    // Mobile only: the web sky scene has no status line and its sliders are
    // unlabelled or English-only ("Thrust", "Mass").
    skyHigh: "Sun high: deep blue sky",
    skyMid: "Sun lower: paler blue sky",
    skySunset: "Sunset: warm red light",
    sunHeight: "Sun height",
    thrust: "Thrust",
    mass: "Mass",
    phase: "Moon phase",
    stress: "Plate stress",
    decrease: "decrease",
    increase: "increase",
  },
  vi: {
    sky: "Tán xạ từ trưa đến hoàng hôn",
    skyHint: "Hạ mặt trời xuống. Đường sáng xuyên không khí dài ra, ánh xanh tán xạ mất, chùm sáng ấm dần.",
    rocket: "Lực đẩy so với khối lượng",
    rocketHint: "Tăng lực đẩy hoặc giảm khối lượng. Tên lửa leo khi lực đẩy thắng trọng lượng.",
    moon: "Pha trăng và thủy triều",
    moonHint: "Xoay mặt số. Rằm và sóc thẳng hàng với Mặt Trời và tạo triều cường.",
    quake: "Ứng suất mảng và cú trượt",
    quakeHint: "Đẩy đến khi ứng suất thắng ma sát. Các mảng dính rồi trượt.",
    climb: "Đang leo",
    tooHeavy: "Quá nặng để leo",
    spring: "Triều cường",
    neap: "Triều kém",
    stuck: "Đang kẹt",
    slipped: "Đã trượt",
    skyHigh: "Mặt trời cao: trời xanh thẫm",
    skyMid: "Mặt trời thấp dần: trời xanh nhạt",
    skySunset: "Hoàng hôn: ánh sáng đỏ ấm",
    sunHeight: "Độ cao mặt trời",
    thrust: "Lực đẩy",
    mass: "Khối lượng",
    phase: "Pha trăng",
    stress: "Ứng suất mảng",
    decrease: "giảm",
    increase: "tăng",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type WidgetCopy = (typeof WIDGET_COPY)["en"];

export type SliderName = "angle" | "thrust" | "mass" | "phase" | "stress";

export type SliderSpec = {
  readonly name: SliderName;
  readonly min: number;
  readonly max: number;
  readonly initial: number;
  // A drag or a screen reader's swipe moves by `step`; the minus / plus
  // buttons move by the coarser `buttonStep` so a few taps cross a threshold.
  readonly step: number;
  readonly buttonStep: number;
  readonly unit: "°" | "";
  readonly label: keyof WidgetCopy;
};

const ANGLE: SliderSpec = { name: "angle", min: 5, max: 90, initial: 80, step: 1, buttonStep: 5, unit: "°", label: "sunHeight" };
const THRUST: SliderSpec = { name: "thrust", min: 10, max: 100, initial: 60, step: 1, buttonStep: 10, unit: "", label: "thrust" };
const MASS: SliderSpec = { name: "mass", min: 10, max: 100, initial: 40, step: 1, buttonStep: 10, unit: "", label: "mass" };
const PHASE: SliderSpec = { name: "phase", min: 0, max: 180, initial: 0, step: 1, buttonStep: 15, unit: "°", label: "phase" };
const STRESS: SliderSpec = { name: "stress", min: 0, max: 100, initial: 20, step: 1, buttonStep: 10, unit: "", label: "stress" };

// Ranges and starting values are the web <input type="range"> attributes.
export const WIDGET_SLIDERS: Readonly<Record<WidgetId, readonly SliderSpec[]>> = {
  "sky-scattering": [ANGLE],
  "rocket-thrust": [THRUST, MASS],
  "moon-tides": [PHASE],
  "plate-stress": [STRESS],
};

export type WidgetValues = Readonly<Record<SliderName, number>>;

export const INITIAL_WIDGET_VALUES: WidgetValues = {
  angle: ANGLE.initial,
  thrust: THRUST.initial,
  mass: MASS.initial,
  phase: PHASE.initial,
  stress: STRESS.initial,
};

export function widgetTitle(id: WidgetId, locale: Locale): { readonly title: string; readonly hint: string } {
  const t = WIDGET_COPY[locale];
  switch (id) {
    case "sky-scattering":
      return { title: t.sky, hint: t.skyHint };
    case "rocket-thrust":
      return { title: t.rocket, hint: t.rocketHint };
    case "moon-tides":
      return { title: t.moon, hint: t.moonHint };
    case "plate-stress":
      return { title: t.quake, hint: t.quakeHint };
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

// Clamp to [min, max] and snap to the slider's step from min.
export function clampToSlider(spec: SliderSpec, value: number): number {
  if (!Number.isFinite(value)) return spec.initial;
  const snapped = spec.min + Math.round((value - spec.min) / spec.step) * spec.step;
  return Math.min(spec.max, Math.max(spec.min, snapped));
}

export function stepSlider(spec: SliderSpec, value: number, direction: 1 | -1, size: "fine" | "coarse"): number {
  return clampToSlider(spec, value + direction * (size === "fine" ? spec.step : spec.buttonStep));
}

// Position along a track of `width` (touch x from its left edge) to a value.
export function sliderValueAt(spec: SliderSpec, x: number, width: number): number {
  if (!(width > 0)) return spec.initial;
  const ratio = Math.min(1, Math.max(0, x / width));
  return clampToSlider(spec, spec.min + ratio * (spec.max - spec.min));
}

export function sliderFraction(spec: SliderSpec, value: number): number {
  return (clampToSlider(spec, value) - spec.min) / (spec.max - spec.min);
}

export function sliderValueText(spec: SliderSpec, value: number): string {
  return `${clampToSlider(spec, value)}${spec.unit}`;
}

export function skyScene(angle: number) {
  const sunset = angle < 25;
  const band = sunset ? "sunset" : angle < 50 ? "mid" : "high";
  return {
    band,
    sky: sunset ? "#E07A5F" : angle < 50 ? "#7EB6E8" : "#4F9BE0",
    sunX: 40 + angle * 2.2,
    sunY: 150 - angle * 1.2,
    beam: sunset ? "#F4A261" : "#F6F0E6",
  } as const;
}

export function rocketScene(thrust: number, mass: number) {
  const weight = mass * 1.2;
  const climbs = thrust > weight;
  return { weight, climbs, lift: climbs ? Math.min(70, (thrust - weight) * 1.4) : 0 } as const;
}

export function moonScene(phase: number) {
  const spring = phase < 20 || phase > 160;
  const tide = spring ? 28 : 14;
  return { spring, tide, shadowX: 160 + Math.cos((phase * Math.PI) / 180) * 18 } as const;
}

export function quakeScene(stress: number) {
  const slipped = stress > 70;
  return { slipped, leftX: slipped ? 28 : 20, rightX: slipped ? 176 : 160 } as const;
}

// The one-line state readout under each scene (web draws it inside the SVG).
export function widgetStatus(id: WidgetId, values: WidgetValues, locale: Locale): string {
  const t = WIDGET_COPY[locale];
  switch (id) {
    case "sky-scattering": {
      const { band } = skyScene(values.angle);
      return band === "sunset" ? t.skySunset : band === "mid" ? t.skyMid : t.skyHigh;
    }
    case "rocket-thrust":
      return rocketScene(values.thrust, values.mass).climbs ? t.climb : t.tooHeavy;
    case "moon-tides":
      return moonScene(values.phase).spring ? t.spring : t.neap;
    case "plate-stress":
      return quakeScene(values.stress).slipped ? t.slipped : t.stuck;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}
