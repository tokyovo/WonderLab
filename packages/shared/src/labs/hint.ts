import { ARRANGE_MIN } from "./arrange.ts";
import { FLOAT_LIMITS } from "./float.ts";
import { ENGINES, type EngineId, type Lab, type LabInput, type LabOf } from "./index.ts";
import { LAUNCH_LIMITS } from "./launch.ts";
import { formatStep, withUnit } from "./numbers.ts";
import { ORBIT_STEP } from "./orbit.ts";
import { SCALE_STEP, scaleRange } from "./scale.ts";
import { range, type Text } from "./types.ts";
import { WAVE_STRENGTH } from "./waves.ts";

// The next useful move for a mission. It is worked out only when a child asks.
export type Hint<Input = unknown> = {
  // Names the move. While it stays the same, asking again asks for more.
  readonly key: string;
  readonly gentle: Text;
  readonly exact: Text;
  // The input after one small step this way, and after doing all that `exact` says.
  readonly step: Input;
  readonly done: Input;
};

type Finder<E extends EngineId> = (lab: LabOf<E>, input: LabInput<E>, wins: (input: LabInput<E>) => boolean, goal: LabOf<E>["missions"][number]["goal"]) => Hint<LabInput<E>> | null;

const both = (en: string, vi: string): Text => ({ en, vi });
// "Air to cross: 1 at noon, 38 at sunset" is a label. A sentence needs only its start.
const short = (name: string) => (name.split(/[:(]/)[0] ?? name).trim();
const quoted = (name: Text): Text => both(`“${short(name.en)}”`, `“${short(name.vi)}”`);
const named = ({ icon, name }: { readonly icon: string; readonly name: Text }): Text => both(`${icon} ${name.en}`, `${icon} ${name.vi}`);
const spoken = (name: Text): Text => both(name.en.replace(/[.!]+$/, ""), name.vi.replace(/[.!]+$/, ""));

// A thing the child can set, and how far apart two of its values are.
type Lever = { readonly stops: readonly number[]; readonly far: (from: number, to: number) => number };
const steps = (min: number, max: number, step: number): Lever => ({ stops: [...range(min, max, step)], far: (from, to) => Math.abs(to - from) / step });
const choices = (count: number): Lever => ({ stops: [...range(0, count - 1)], far: (from, to) => (from === to ? 0 : 1) });

// The nearest winning setting: as few levers as possible, then as few steps.
function nearest(levers: readonly Lever[], from: readonly number[], wins: (values: readonly number[]) => boolean): readonly number[] | null {
  let best: readonly number[] | null = null;
  let cost = Infinity;
  const values = [...from];
  const search = (first: number, left: number, spent: number) => {
    if (left === 0) {
      if (spent < cost && wins(values)) {
        cost = spent;
        best = [...values];
      }
      return;
    }
    for (let i = first; i <= levers.length - left; i++) {
      const { stops, far } = levers[i] as Lever;
      const start = from[i] as number;
      for (const stop of stops) {
        if (stop === start) continue;
        values[i] = stop;
        search(i + 1, left - 1, spent + far(start, stop));
      }
      values[i] = start;
    }
  };
  for (let count = 1; count <= levers.length && best === null; count++) search(0, count, 0);
  return best;
}

const toward = (from: number, to: number, step: number) => (Math.abs(to - from) <= step ? to : Number((from + Math.sign(to - from) * step).toFixed(6)));

type SliderSpec = { readonly name: Text; readonly unit: string; readonly min: number; readonly max: number; readonly step: number };
function sliderWords(slider: SliderSpec, from: number, to: number): { readonly gentle: Text; readonly exact: Text } {
  const name = quoted(slider.name);
  const up = to > from;
  const little = Math.abs(to - from) <= (slider.max - slider.min) / 8;
  const value = (locale: "en" | "vi") => withUnit(formatStep(to, slider.step, locale), slider.unit);
  return {
    gentle: both(
      `Try turning ${name.en} ${up ? "up" : "down"}${little ? " a little" : ""}.`,
      `Thử ${up ? "tăng" : "giảm"} ${name.vi}${little ? " một chút" : ""} nhé.`,
    ),
    exact: both(`Turn ${name.en} ${up ? "up" : "down"} to ${value("en")}.`, `${up ? "Tăng" : "Giảm"} ${name.vi} ${up ? "lên" : "xuống"} ${value("vi")} nhé.`),
  };
}

const FINDERS: { readonly [E in EngineId]: Finder<E> } = {
  tune({ config }, { values }, wins) {
    const target = nearest(config.sliders.map((s) => steps(s.min, s.max, s.step)), values, (next) => wins({ values: next }));
    if (!target) return null;
    // Start with the slider that has furthest to go.
    const moves = config.sliders.map((s, i) => Math.abs((target[i] ?? 0) - (values[i] ?? 0)) / (s.max - s.min));
    const at = moves.indexOf(Math.max(...moves));
    const slider = config.sliders[at];
    const from = values[at];
    const to = target[at];
    if (!slider || from === undefined || to === undefined) return null;
    const put = (value: number) => ({ values: values.map((old, i) => (i === at ? value : old)) });
    return { key: `slider-${at}-${to > from}`, ...sliderWords(slider, from, to), step: put(toward(from, to, slider.step)), done: put(to) };
  },

  waves({ config }, input, wins) {
    const { rate } = config;
    const target = nearest(
      [steps(rate.min, rate.max, rate.step), steps(WAVE_STRENGTH.min, WAVE_STRENGTH.max, 1)],
      [input.rate, input.strength],
      ([r = 0, strength = 0]) => wins({ rate: r, strength }),
    );
    if (!target) return null;
    const [to = 0, strength = 0] = target;
    if (to !== input.rate)
      return { key: `rate-${to > input.rate}`, ...sliderWords(rate, input.rate, to), step: { ...input, rate: toward(input.rate, to, rate.step) }, done: { ...input, rate: to } };
    const more = strength > input.strength;
    const times = Math.abs(strength - input.strength);
    const button = more ? both("“Stronger”", "“Mạnh hơn”") : both("“Weaker”", "“Yếu hơn”");
    return {
      key: `strength-${more}`,
      gentle: both(`Now try pressing ${button.en}.`, `Giờ thử bấm ${button.vi} nhé.`),
      exact: both(`Press ${button.en} ${times === 1 ? "once" : `${times} times`}.`, `Bấm ${button.vi} ${times} lần nhé.`),
      step: { ...input, strength: toward(input.strength, strength, 1) },
      done: { ...input, strength },
    };
  },

  particles({ config: { control } }, { value }, wins) {
    const to = nearest([steps(control.min, control.max, control.step)], [value], ([next = 0]) => wins({ value: next }))?.[0];
    return to === undefined ? null : { key: `value-${to > value}`, ...sliderWords(control, value, to), step: { value: toward(value, to, control.step) }, done: { value: to } };
  },

  float({ config }, input, wins) {
    const target = nearest(
      [choices(config.materials.length), steps(1, FLOAT_LIMITS.cubicMetres, 1), steps(0, FLOAT_LIMITS.cargo, 1)],
      [input.material, input.cubicMetres, input.cargo],
      ([material = 0, cubicMetres = 0, cargo = 0]) => wins({ material, cubicMetres, cargo }),
    );
    if (!target) return null;
    const [material = 0, cubicMetres = 0, cargo = 0] = target;
    // Cargo comes last, because nothing more can be loaded onto something sunk.
    if (material !== input.material) {
      const name = config.materials[material]?.name ?? both("", "");
      const done = { ...input, material };
      return { key: `material-${material}`, gentle: both("Try something else to float on.", "Thử đổi sang vật nổi khác nhé."), exact: both(`Try “${name.en}”.`, `Thử “${name.vi}” nhé.`), step: done, done };
    }
    if (cubicMetres !== input.cubicMetres) {
      const bigger = cubicMetres > input.cubicMetres;
      return {
        key: `size-${bigger}`,
        gentle: both(`Try making it ${bigger ? "bigger" : "smaller"}.`, `Thử làm nó ${bigger ? "to" : "nhỏ"} hơn nhé.`),
        exact: both(`Set Size to ${cubicMetres} m³.`, `Chỉnh Kích cỡ thành ${cubicMetres} m³ nhé.`),
        step: { ...input, cubicMetres: toward(input.cubicMetres, cubicMetres, 1) },
        done: { ...input, cubicMetres },
      };
    }
    const more = cargo > input.cargo;
    const { icon } = config.cargo;
    return {
      key: `cargo-${more}`,
      gentle: more ? both(`Try adding more ${icon}.`, `Thử thêm ${icon} nữa nhé.`) : both(`Try taking some ${icon} off.`, `Thử bớt ${icon} đi nhé.`),
      exact: both(`Make it ${cargo} × ${icon}.`, `Cho đủ ${cargo} × ${icon} nhé.`),
      step: { ...input, cargo: toward(input.cargo, cargo, 1) },
      done: { ...input, cargo },
    };
  },

  launch(_, input, wins) {
    const flown = { engines: input.engines, tanks: input.tanks, launched: true };
    if (!input.launched && wins(flown)) {
      const text = both("This one looks ready. Press LAUNCH!", "Tên lửa sẵn sàng rồi. Bấm PHÓNG!");
      return { key: "launch", gentle: text, exact: text, step: flown, done: flown };
    }
    const target = nearest(
      [steps(1, LAUNCH_LIMITS.engines, 1), steps(1, LAUNCH_LIMITS.tanks, 1)],
      [input.engines, input.tanks],
      ([engines = 0, tanks = 0]) => wins({ engines, tanks, launched: true }),
    );
    if (!target) return null;
    const [engines = 0, tanks = 0] = target;
    const exact = both(
      `Build it with ${engines} ${engines === 1 ? "engine" : "engines"} and ${tanks} fuel ${tanks === 1 ? "tank" : "tanks"}.`,
      `Lắp ${engines} động cơ và ${tanks} bình nhiên liệu nhé.`,
    );
    const done = { engines, tanks, launched: false };
    if (engines !== input.engines) {
      const more = engines > input.engines;
      return {
        key: `engines-${more}`,
        gentle: more ? both("Try adding an engine.", "Thử lắp thêm một động cơ nhé.") : both("Try taking an engine off.", "Thử bớt một động cơ nhé."),
        exact,
        step: { engines: toward(input.engines, engines, 1), tanks: input.tanks, launched: false },
        done,
      };
    }
    const more = tanks > input.tanks;
    return {
      key: `tanks-${more}`,
      gentle: more ? both("Try adding a fuel tank.", "Thử lắp thêm một bình nhiên liệu nhé.") : both("Try taking a fuel tank off.", "Thử bớt một bình nhiên liệu nhé."),
      exact,
      step: { engines, tanks: toward(input.tanks, tanks, 1), launched: false },
      done,
    };
  },

  orbit(lab, { deg }, wins) {
    const wrap = (value: number) => ((value % 360) + 360) % 360;
    for (let turn = ORBIT_STEP; turn <= 180; turn += ORBIT_STEP)
      for (const way of [1, -1]) {
        const to = wrap(deg + way * turn);
        if (!wins({ deg: to })) continue;
        const left = way > 0;
        const arc = spoken(lab.config.arcs[ENGINES.orbit.read(lab.config, { deg: to }).arc]?.name ?? both("", ""));
        return {
          key: `turn-${left}`,
          gentle: both(`Try turning it ${left ? "left" : "right"}.`, `Thử xoay sang ${left ? "trái" : "phải"} nhé.`),
          exact: both(`Turn it ${left ? "left" : "right"} until you read “${arc.en}”.`, `Xoay sang ${left ? "trái" : "phải"} đến khi thấy dòng “${arc.vi}” nhé.`),
          step: { deg: wrap(deg + way * ORBIT_STEP) },
          done: { deg: to },
        };
      }
    return null;
  },

  mix({ config }, { added }, _, goal) {
    const needs = config.results[goal.index]?.needs ?? [];
    const extra = added.find((i) => !needs.includes(i));
    const missing = needs.find((i) => !added.includes(i));
    const at = extra ?? missing;
    const thing = at === undefined ? undefined : config.ingredients[at];
    if (at === undefined || !thing) return null;
    const name = named(thing);
    const done = { added: extra === undefined ? [...added, at] : added.filter((i) => i !== at) };
    if (extra !== undefined)
      return { key: `out-${added.length}`, gentle: both("Try taking something out.", "Thử lấy bớt thứ gì đó ra nhé."), exact: both(`Take out ${name.en}.`, `Lấy ${name.vi} ra nhé.`), step: done, done };
    const left = needs.length - added.length;
    return {
      key: `in-${added.length}`,
      gentle: both(`Try putting in ${left === 1 ? "1 more thing" : `${left} ${added.length ? "more things" : "things"}`}.`, `Thử thả ${added.length ? "thêm " : ""}${left} thứ vào nhé.`),
      exact: both(`Put in ${name.en}.`, `Thả ${name.vi} vào nhé.`),
      step: done,
      done,
    };
  },

  grow({ config }, input, wins) {
    const rounds = [...range(0, config.rounds)];
    const first = (environment: number) => rounds.filter((round) => wins({ environment, round })).sort((a, b) => Math.abs(a - input.round) - Math.abs(b - input.round))[0];
    const here = first(input.environment);
    if (here !== undefined) {
      const later = here > input.round;
      const when = both(`${config.roundName.en}\u00A0${here}`, `${config.roundName.vi}\u00A0${here}`);
      return {
        key: `round-${later}`,
        gentle: later ? both("Good choice! Let more time pass.", "Chọn đúng rồi! Cho thời gian trôi tiếp nhé.") : both("Try going back in time.", "Thử quay ngược thời gian nhé."),
        exact: later ? both(`Keep going to ${when.en}.`, `Cứ tiếp tục đến ${when.vi} nhé.`) : both(`Go back to ${when.en}.`, `Quay lại ${when.vi} nhé.`),
        step: { ...input, round: toward(input.round, here, 1) },
        done: { ...input, round: here },
      };
    }
    const start = (environment: number) => rounds.find((round) => wins({ environment, round })) ?? Infinity;
    const others = config.environments.map((_, i) => i).filter((i) => start(i) < Infinity).sort((a, b) => start(a) - start(b));
    const environment = others[0];
    const place = environment === undefined ? undefined : config.environments[environment];
    if (environment === undefined || !place) return null;
    const name = named(place);
    const done = { environment, round: 0 };
    return {
      key: `place-${environment}`,
      gentle: both("Try a different choice below, then let time pass.", "Thử chọn ô khác bên dưới, rồi cho thời gian trôi nhé."),
      exact: both(`Choose “${name.en}”, then let time pass.`, `Chọn “${name.vi}”, rồi cho thời gian trôi nhé.`),
      step: done,
      done,
    };
  },

  arrange({ config }, { slots, checks }, wins, goal) {
    const order = config.mode === "order";
    const answers = config.mode === "order" ? config.items.map((_, i) => i) : config.items.map((item) => item.bin);
    const checked = { slots, checks: checks + 1 };
    if (slots.filter((slot) => slot !== null).length >= ARRANGE_MIN && wins(checked)) {
      const text = both("Looks good! Press Check.", "Ổn rồi đó! Bấm Kiểm tra nhé.");
      return { key: "check", gentle: text, exact: text, step: checked, done: checked };
    }
    // Too many checks for this mission, so only a fresh start can win it.
    if (goal.kind === "all" && checks >= (goal.maxChecks ?? Infinity)) {
      const text = both("Press ↺ to start again. This mission counts your checks.", "Bấm ↺ để làm lại từ đầu. Nhiệm vụ này đếm số lần kiểm tra đó.");
      const done = ENGINES.arrange.start(config);
      return { key: "again", gentle: text, exact: text, step: done, done };
    }
    const wrong = slots.findIndex((slot, i) => slot !== null && slot !== answers[i]);
    const at = wrong >= 0 ? wrong : slots.indexOf(null);
    const answer = answers[at];
    if (at < 0 || answer === undefined) return null;
    // In a row, a slot is a box. With baskets, a slot is an item.
    const item = config.items[wrong >= 0 && order ? (slots[at] ?? 0) : at];
    if (!item) return null;
    const name = named(item);
    const box = both(`box ${at + 1}`, `ô ${at + 1}`);
    if (order) {
      const right = config.items[at];
      if (!right) return null;
      const next = slots.map((slot, i) => (i === at ? answer : slot === answer ? (wrong >= 0 ? (slots[at] ?? null) : null) : slot));
      const done = { slots: next, checks };
      return {
        key: `slot-${at}-${wrong >= 0}`,
        gentle: wrong >= 0 ? both(`Look again at ${box.en}.`, `Xem lại ${box.vi} nhé.`) : both(`What belongs in ${box.en}?`, `Thẻ nào hợp với ${box.vi} nhỉ?`),
        exact: both(`Put “${named(right).en}” in ${box.en}.`, `Đặt “${named(right).vi}” vào ${box.vi} nhé.`),
        step: done,
        done,
      };
    }
    const bin = config.bins[answer] ?? both("", "");
    const done = { slots: slots.map((slot, i) => (i === at ? answer : slot)), checks };
    return {
      key: `slot-${at}-${wrong >= 0}`,
      gentle: wrong >= 0 ? both(`Look again at “${name.en}”.`, `Xem lại “${name.vi}” nhé.`) : both(`Where does “${name.en}” go?`, `“${name.vi}” thuộc giỏ nào nhỉ?`),
      exact: both(`“${name.en}” goes in “${bin.en}”.`, `“${name.vi}” vào giỏ “${bin.vi}” nhé.`),
      step: done,
      done,
    };
  },

  scale({ config }, { power }, wins, goal) {
    const { min, max } = scaleRange(config);
    const to = nearest([steps(min, max, SCALE_STEP)], [power], ([next = 0]) => wins({ power: next }))?.[0];
    if (to === undefined) return null;
    const bigger = to > power;
    const button = config.measure === "metres" ? (bigger ? both("bigger", "lớn hơn") : both("smaller", "nhỏ hơn")) : bigger ? both("longer", "lâu hơn") : both("shorter", "ngắn hơn");
    const line = config.objects.map((object, i) => ({ object, i })).sort((a, b) => a.object.power - b.object.power);
    const at = line.findIndex(({ i }) => i === goal.index);
    const [before, after] = [line[at - 1], line[at + 1]].map((near) => near && named(near.object));
    return {
      key: `zoom-${bigger}`,
      gentle: both(`Try going ${button.en}.`, `Thử đi về phía ${button.vi} nhé.`),
      exact:
        before && after
          ? both(`Go ${button.en}. Look between ${before.en} and ${after.en}.`, `Đi về phía ${button.vi}. Tìm giữa ${before.vi} và ${after.vi} nhé.`)
          : both(`Go ${button.en}, all the way to the end.`, `Đi về phía ${button.vi}, đến tận cùng nhé.`),
      step: { power: toward(power, to, SCALE_STEP) },
      done: { power: to },
    };
  },
};

// null when this input already wins the mission.
export function hintFor(lab: Lab, input: unknown, mission: 0 | 1 | 2): Hint | null {
  // The engine, config, goal and input come from the same lab, which the union cannot express.
  const engine = ENGINES[lab.engine] as unknown as { read: (config: unknown, input: unknown) => unknown; met: (goal: unknown, reading: unknown) => boolean };
  const find = FINDERS[lab.engine] as unknown as (lab: Lab, input: unknown, wins: (input: unknown) => boolean, goal: unknown) => Hint | null;
  const { goal } = lab.missions[mission];
  const wins = (next: unknown) => engine.met(goal, engine.read(lab.config, next));
  return wins(input) ? null : find(lab, input, wins, goal);
}

// A growing lab stops at its last round. True there if no mission is won, so
// the child needs to hear what to try next.
export function isDeadEnd(lab: Lab, input: unknown): boolean {
  if (lab.engine !== "grow") return false;
  const { round } = input as LabInput<"grow">;
  return round >= lab.config.rounds && ([0, 1, 2] as const).every((i) => !growWins(lab, input as LabInput<"grow">, i));
}
const growWins = (lab: LabOf<"grow">, input: LabInput<"grow">, i: 0 | 1 | 2) => ENGINES.grow.met(lab.missions[i].goal, ENGINES.grow.read(lab.config, input));
