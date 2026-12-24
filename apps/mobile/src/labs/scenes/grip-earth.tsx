// What there is to grab on Earth: fire, water, rock and storms. Where a real
// disaster is close, the finger helps or measures.
import { t, type TuneScene } from "@wonderlab/shared";
import { Circle, G, Path, Rect } from "react-native-svg";
import { clamp } from "../kit.tsx";
import { useLoop, useSpring } from "../motion.ts";
import { Clock } from "./cast.tsx";
import { carry, onward, scrub, spin, stroke, tapOrFlick, type Point } from "./gestures.ts";
import { by, circle, DOWN, heap, LEFT, near, RIGHT, turned, UP } from "./grip-kit.tsx";
import type { Grip } from "./hands.tsx";
import { lerp, Piece, Stream } from "./paint.tsx";

// Back and forth, for a hint about rubbing.
const wipe = (at: Point, x: number): readonly Point[] => [by(at, x, 0), by(at, -x, 0), by(at, x, 0), by(at, -x, 0), at];
const Snowflake = ({ at }: { at: Point }) => (
  <Piece x={at.x - 24} y={at.y - 24} w={48} h={48}>
    <G transform={`translate(${at.x} ${at.y})`} stroke="#E4F6FF" strokeWidth={4} strokeLinecap="round" fill="none">{[0, 60, 120].map((d) => <Path key={d} transform={`rotate(${d})`} d="M0 -18 V18 M-5 -15 L0 -10 L5 -15 M-5 15 L0 10 L5 15" />)}</G>
  </Piece>
);

const MAGMA = { x: 180, y: 254 };
const [SAND, GAS] = [{ x: 42, y: 186 }, { x: 318, y: 186 }];
const volcano: Grip = {
  zones: (_, hand) => [
    {
      id: "magma", sliders: [1], at: { x: 180, y: 276 }, sign: "x", demo: wipe({ x: 180, y: 276 }, 44),
      say: t("Rub the magma to heat it, so it runs easily", "Xoa cho magma nóng lên để chảy loãng hơn"),
      hit: (p) => Math.abs(p.x - MAGMA.x) < 74 && p.y > 206, grab: scrub(38, () => void hand.step(1, -1)),
    },
    {
      id: "gas", sliders: [0], at: by(GAS, 0, 24), sign: "tap", demo: [by(GAS, 0, 24)],
      say: t("Tap to add gas, flick up to let some out", "Chạm để thêm khí, hất lên để khí thoát bớt"),
      hit: (p) => near(p, by(GAS, 0, 8), 46), grab: tapOrFlick(hand, 0),
    },
    heap(hand, "sand", 1, true, SAND, 260, t("Hold to add quartz. It makes magma sticky", "Giữ để thêm thạch anh cho magma đặc lại")),
  ],
  Extra: function Kitchen({ touching: { held }, still }) {
    const fall = useLoop(!still && held === "sand", 700);
    return (
      <>
        <Piece x={12} y={160} w={60} h={44}><Path d="M16 200 Q24 176 38 172 Q46 168 52 178 Q64 184 68 200 Z" fill="#F4EBDD" stroke="#8E7D6A" strokeWidth={2.5} strokeLinejoin="round" /><Path d="M34 188 h1 M46 184 h1 M52 194 h1 M28 195 h1 M41 196 h1" stroke="#8E7D6A" strokeWidth={3.5} strokeLinecap="round" /></Piece>
        <Piece x={288} y={160} w={60} h={50}><G fill="#FFF3D0" fillOpacity={0.85} stroke="#A07C3C" strokeWidth={2.2}><Circle cx={306} cy={194} r={10} /><Circle cx={328} cy={190} r={13} /><Circle cx={314} cy={174} r={8} /></G></Piece>
        {held === "sand" ? <Stream loop={fall} count={5} w={14} h={14} from={(i) => [SAND.x + i * 3, SAND.y]} to={(i) => [164 + i * 5, 246]}>{() => <Path d="M-5 2 L-2 -5 L4 -4 L5 3 L0 5 Z" fill="#F4EBDD" stroke="#8E7D6A" strokeWidth={1.5} />}</Stream> : null}
      </>
    );
  },
};

const SEASONS = { x: 182, y: 78 };
const MONTHS = ["#FFC93C", "#FFD766", "#FFE59A", "#DDEBCB", "#B9E0E2", "#93CDE8", "#70B4E0", "#5299D2", "#3B7DBE", "#2A63A5"];
const river: Grip = {
  zones: ({ fractions: [, tide = 0] }, hand) => {
    const moon = { x: 326, y: lerp(158, 66, tide) };
    return [
      {
        id: "reeds", sliders: [2], at: { x: 40, y: 252 }, sign: "x", demo: [{ x: 134, y: 252 }],
        say: t("Swipe right to plant thirsty reeds", "Vuốt sang phải trồng sậy giữ nước"),
        hit: (p) => p.x < 164 && p.y > 184, grab: stroke(hand, 2, RIGHT, 20),
      },
      {
        id: "season", sliders: [0], at: by(SEASONS, 30, 0), sign: "spin", demo: circle(SEASONS, 30).slice(1),
        say: t("Turn the wheel to the rainy months", "Xoay bánh xe đến mùa mưa"),
        hit: (p) => near(p, SEASONS, 46), grab: spin(hand, 0, SEASONS, 27),
      },
      {
        id: "moon", sliders: [1], at: moon, sign: "y", demo: [by(moon, 0, -50)],
        say: t("Lift the Moon to pull the tide up", "Nâng Mặt Trăng cho triều dâng"),
        hit: (p) => near(p, moon, 40), grab: carry(hand, 1, UP, 18.4),
      },
    ];
  },
  Extra: function SeasonsAndMoon({ values: [rain = 0], fractions: [, tide = 0], still }) {
    const turn = useSpring(rain * 27 - 135, still, { friction: 9 });
    const up = useSpring(lerp(158, 66, tide) - 66, still, { friction: 9 });
    const at = (step: number, r: number) => { const p = turned({ x: SEASONS.x, y: SEASONS.y - r }, SEASONS, step * 27 - 148.5); return `${p.x} ${p.y}`; };
    return (
      <>
        <Piece x={150} y={36} w={72} h={72}>
          <Circle cx={SEASONS.x} cy={SEASONS.y} r={32} fill="#fff" stroke="#33415E" strokeWidth={3} />
          {MONTHS.map((fill, i) => <Path key={fill} d={`M${at(i, 28)} A28 28 0 0 1 ${at(i + 1, 28)} L${at(i + 1, 15)} A15 15 0 0 0 ${at(i, 15)} Z`} fill={fill} />)}
          <Path d="M178 99 q4 -6 4 -9 q0 3 4 9 a4 4 0 0 1 -8 0 Z" fill="#2A63A5" />
        </Piece>
        <Piece x={150} y={36} w={72} h={72} rotate={turn}><Path d={`M${SEASONS.x - 5} ${SEASONS.y} L${SEASONS.x} ${SEASONS.y - 28} L${SEASONS.x + 5} ${SEASONS.y} Z`} fill="#E5383B" /><Circle cx={SEASONS.x} cy={SEASONS.y} r={6} fill="#E5383B" /></Piece>
        <Piece x={302} y={42} w={48} h={48} dy={up}><Circle cx={326} cy={66} r={21} fill="#FFFBE6" stroke="#A9A27E" strokeWidth={2.5} /><Circle cx={319} cy={58} r={4} fill="#E3DDBC" /><Circle cx={333} cy={74} r={5} fill="#E3DDBC" /><Circle cx={318} cy={75} r={3} fill="#E3DDBC" /></Piece>
      </>
    );
  },
};

// The storm keeps its place in the drawing: over the sea at 0, over land at 112.
const typhoon: Grip = {
  zones: ({ fractions: [, , sea = 1] }, hand) => {
    const storm = { x: 130 + lerp(112, 0, sea), y: 132 };
    return [
      {
        id: "sea", sliders: [0], at: { x: 150, y: 270 }, sign: "y", demo: [{ x: 150, y: 214 }],
        say: t("Stroke cool water up", "Vuốt nước mát dưới sâu lên"),
        hit: (p) => p.x > 44 && p.x < 236 && p.y > 208, grab: stroke(hand, 0, DOWN, 13),
      },
      {
        id: "wind", sliders: [1], at: { x: 44, y: 74 }, sign: "x", demo: [{ x: 190, y: 74 }],
        say: t("Swipe winds to tear it apart", "Vuốt gió cho bão tan ra"),
        hit: (p) => p.y < 90, grab: stroke(hand, 1, RIGHT, 18),
      },
      {
        id: "storm", sliders: [2], at: storm, sign: "x", demo: [by(storm, 70, 0)],
        say: t("Slide it off its warm sea", "Đẩy bão rời khỏi biển ấm"),
        hit: (p) => Math.abs(p.x - storm.x) < 84 && p.y < 200, grab: carry(hand, 2, LEFT, 11.2),
      },
    ];
  },
};

const ocean: Grip = {
  zones: ({ fractions: [, away = 0] }, hand) => {
    const fish = { x: 178 + 122 * away, y: 152 };
    return [
      {
        id: "swim", sliders: [0], at: { x: 60, y: 206 }, sign: "y", demo: [{ x: 60, y: 150 }, { x: 60, y: 244 }],
        say: t("Stroke down, down, down to swim deeper", "Vuốt xuống, xuống nữa để bơi sâu hơn"),
        hit: (p) => p.x < 134 && p.y > 96 && p.y < 262, grab: stroke(hand, 0, DOWN, 5),
      },
      {
        id: "fish", sliders: [1], at: by(fish, 0, 26), sign: "x", demo: [by(fish, 60, 26)],
        say: t("Nudge the fish farther away", "Đẩy chú cá ra xa hơn"),
        hit: (p) => near(p, fish, 46), grab: carry(hand, 1, RIGHT, 6.4),
      },
    ];
  },
};

const [HEAT, FREEZE] = [{ x: 300, y: 60 }, { x: 240, y: 50 }];
const islands: Grip = {
  zones: ({ values: [, sea = 0], touching: { held } }, hand) => [
    {
      id: "rain", sliders: [0], at: { x: 116, y: 62 }, sign: "y", demo: [{ x: 116, y: 150 }],
      say: t("Stroke the rain down to carve valleys", "Vuốt mưa xuống khoét thung lũng"),
      hit: (p) => p.x < 216 && p.y > 20 && p.y < 140, grab: stroke(hand, 0, DOWN, 16),
    },
    heap(hand, "melt", 1, true, HEAT, 260, t("Hold the Sun: ice melts, the sea rises", "Giữ Mặt Trời: băng tan, biển dâng")),
    ...(sea > 0 || held === "freeze" ? [heap(hand, "freeze", 1, false, FREEZE, 260, t("Hold the snowflake to freeze water into ice", "Giữ bông tuyết để nước đóng băng lại"))] : []),
  ],
  Extra: ({ values: [, sea = 0], touching: { held } }) => (sea > 0 || held === "freeze" ? <Snowflake at={FREEZE} /> : null),
};

const PIPE = { x: 128, y: 116 };
const YEARS = { x: 42, y: 214 };
const lake: Grip = {
  zones: ({ fractions: [deep = 0] }, hand) => {
    const cup = { x: 204, y: 164 + 60 * deep };
    return [
      {
        id: "cup", sliders: [0], at: cup, sign: "y", demo: [by(cup, 0, deep > 0.5 ? -52 : 52)],
        say: t("Move the sampler to test the water", "Kéo ống lấy mẫu để đo nước"),
        hit: (p) => near(p, cup, 44), grab: carry(hand, 0, DOWN, 60 / 9),
      },
      {
        id: "pipe", sliders: [1], at: PIPE, sign: "minus", demo: [PIPE],
        say: t("Hold the pipe to let gas out safely", "Giữ ống dẫn để khí thoát ra an toàn"),
        hit: (p) => Math.abs(p.x - PIPE.x) < 26 && p.y > 88 && p.y < 230, grab: () => hand.keep(230, () => void hand.step(1, -1)),
      },
      {
        id: "years", sliders: [1], at: by(YEARS, 0, 34), sign: "plus", demo: [by(YEARS, 0, 34)],
        say: t("Hold the clock: years pass, gas seeps in", "Giữ đồng hồ: năm tháng trôi, khí thấm vào"),
        hit: (p) => near(p, by(YEARS, 0, 12), 46), grab: () => hand.keep(230, () => void hand.step(1, 1)),
      },
    ];
  },
  Extra: function Pipe({ values: [, gas = 1], touching: { held }, still }) {
    const flow = useLoop(!still && held === "pipe", 700);
    const turn = useSpring(gas * 60, still, { friction: 9 });
    return (
      <>
        <Piece x={104} y={92} w={48} h={140}><Path d="M128 228 V130" stroke="#33415E" strokeWidth={13} strokeLinecap="round" /><Path d="M128 228 V130" stroke="#C8D3E0" strokeWidth={7} strokeLinecap="round" /><Rect x={112} y={134} width={32} height={9} rx={4} fill="#FFC145" stroke="#9C6B12" strokeWidth={2} /></Piece>
        {held === "pipe" ? <Stream loop={flow} count={8} w={14} h={14} from={(i) => [126 + (i % 2) * 4, 124]} to={(i) => [96 + ((i * 23) % 66), 44 + (i % 3) * 12]}>{(i) => <Circle r={3 + (i % 3) * 1.5} fill="#fff" stroke="#9CCBE4" strokeWidth={1.5} />}</Stream> : null}
        <Piece x={14} y={186} w={56} h={56}><Clock x={YEARS.x} y={YEARS.y} r={22} share={0} rim="#33415E" /></Piece>
        <Piece x={14} y={186} w={56} h={56} rotate={turn}><Path d={`M${YEARS.x} ${YEARS.y + 3} V${YEARS.y - 15}`} stroke="#E5383B" strokeWidth={4} strokeLinecap="round" /></Piece>
      </>
    );
  },
};

const tunnel: Grip = {
  zones: ({ fractions: [deep = 0] }, hand) => {
    const roof = lerp(134, 208, deep);
    const floor = { x: 180, y: Math.min(284, roof + 78) };
    return [
      {
        id: "dig", sliders: [0], at: floor, sign: "y", demo: [by(floor, 0, -30), floor],
        say: t("Dig! Stroke down again and again", "Đào nào! Vuốt xuống thật nhiều lần"),
        hit: (p) => p.y > roof + 60, grab: stroke(hand, 0, DOWN, 12),
      },
      {
        id: "hole", sliders: [1], at: { x: 214, y: 110 }, sign: "tap", demo: [{ x: 214, y: 110 }],
        say: t("Tap: open a hole. Flick up: close", "Chạm: mở lỗ. Hất lên: đóng bớt"),
        hit: (p) => p.y > 74 && p.y <= roof - 4, grab: tapOrFlick(hand, 1),
      },
      {
        id: "people", sliders: [2], at: { x: 180, y: roof + 16 }, sign: "tap", demo: [{ x: 180, y: roof + 16 }],
        say: t("Tap: a friend comes. Flick up: goes", "Chạm: thêm bạn. Hất lên: bớt bạn"),
        hit: (p) => p.y > roof - 4, grab: tapOrFlick(hand, 2),
      },
    ];
  },
};

const [FILL, DRAIN] = [{ x: 34, y: 70 }, { x: 326, y: 70 }];
const bucket = "M-18 -14 H18 L13 14 Q0 19 -13 14 Z";
const canal: Grip = {
  zones: ({ fractions: [drop = 0] }, hand) => {
    const end = turned({ x: 26, y: 262 }, { x: 180, y: 222 }, lerp(1, 13, drop));
    return [
      {
        id: "tilt", sliders: [0], at: end, sign: "y", demo: [by(end, 0, -44)],
        say: t("Lift this end to make the canal steeper", "Nâng đầu này lên để con kênh dốc hơn"),
        hit: (p) => p.x < 110 && p.y > 168, grab: carry(hand, 0, UP, 5),
      },
      heap(hand, "fill", 1, true, FILL, 320, t("Hold to pour in river water", "Giữ để đổ thêm nước sông vào")),
      heap(hand, "drain", 1, false, DRAIN, 320, t("Hold to scoop water out", "Giữ để múc bớt nước ra")),
    ];
  },
  Extra: function Buckets({ touching: { held }, still }) {
    const fall = useLoop(!still && (held === "fill" || held === "drain"), 700);
    const [a, b] = held === "fill" ? [{ x: 60, y: 74 }, { x: 96, y: 196 }] : [{ x: 262, y: 220 }, { x: 306, y: 78 }];
    return (
      <>
        {[FILL, DRAIN].map((at, i) => (
          <Piece key={i} x={at.x - 28} y={at.y - 32} w={56} h={56} rotate={held === "fill" && i === 0 ? 38 : 0}>
            <G transform={`translate(${at.x} ${at.y - 4})`}><Path d="M-17 -14 Q0 -36 17 -14" stroke="#55341E" strokeWidth={3} fill="none" /><Path d={bucket} fill="#A8744A" stroke="#55341E" strokeWidth={2.5} strokeLinejoin="round" />{i === 0 ? <Path d="M-16 -12 H16 L15 -5 H-15 Z" fill="#5FC0E8" /> : <Path d="M-15 -4 H15" stroke="#55341E" strokeWidth={2} />}</G>
          </Piece>
        ))}
        {held === "fill" || held === "drain" ? <Stream key={held} loop={fall} count={6} w={14} h={16} from={(i) => [a.x + i * 2, a.y]} to={(i) => [b.x + i * 4, b.y]}>{() => <Path d="M0 -7 Q6 2 0 6 Q-6 2 0 -7 Z" fill="#5FC0E8" stroke="#fff" strokeWidth={1.2} />}</Stream> : null}
      </>
    );
  },
};

const PUMP = { x: 338, y: 196 };
const PUSH = 34;
const [COLD, VALVE] = [{ x: 34, y: 66 }, { x: 220, y: 92 }];
const mars: Grip = {
  // A way back shows only when there is something to undo.
  zones: ({ values: [ice = 0, soil = 0, air = 0], touching: { held } }, hand) => [
    {
      id: "ice", sliders: [0], at: { x: 72, y: 170 }, sign: "x", demo: wipe({ x: 72, y: 170 }, 36),
      say: t("Rub the ice until it melts", "Xoa cho lớp băng tan ra"),
      hit: (p) => p.x < 138 && p.y > 126 && p.y < 206, grab: scrub(36, () => void hand.step(0, 1)),
    },
    {
      id: "soil", sliders: [1], at: { x: 62, y: 264 }, sign: "x", demo: wipe({ x: 62, y: 264 }, 36),
      say: t("Rub the soil to bake it", "Xoa cho đất đỏ nóng lên"),
      hit: (p) => p.x < 122 && p.y >= 216, grab: scrub(36, () => void hand.step(1, 1)),
    },
    {
      id: "pump", sliders: [2], at: PUMP, loose: true, sign: "y", demo: [by(PUMP, 0, PUSH), PUMP, by(PUMP, 0, PUSH), PUMP],
      say: t("Pump! Down, up, down, up", "Bơm nào! Xuống, lên, xuống, lên"),
      hit: (p) => p.x > 306 && p.y > 160,
      grab: (from) => {
        const stroke = onward(DOWN, 22, () => void hand.step(2, 2))(from);
        return {
          move: (p) => {
            stroke.move?.(p);
            hand.tug(0, clamp(p.y - from.y, 0, PUSH));
          },
          end: hand.letGo,
        };
      },
    },
    ...(ice + soil > 0 || held === "cold" ? [{ ...heap(hand, "cold", 0, false, COLD, 170, t("Hold the snowflake to cool Mars down again", "Giữ bông tuyết để Sao Hỏa lạnh trở lại")), sliders: [0, 1], grab: () => hand.keep(170, () => void (hand.step(0, -1), hand.step(1, -1))) }] : []),
    ...(air > 0 || held === "valve" ? [heap(hand, "valve", 2, false, VALVE, 120, t("Hold the valve to let air out", "Giữ cái van để xả bớt không khí"))] : []),
  ],
  Extra: ({ values: [ice = 0, soil = 0], touching: { tug, held } }) => (
    <>
      {ice + soil > 0 || held === "cold" ? <Snowflake at={COLD} /> : null}
      <Piece x={314} y={226} w={46} h={66}><Path d="M326 276 H306" stroke="#33415E" strokeWidth={7} strokeLinecap="round" /><Rect x={326} y={236} width={24} height={48} rx={5} fill="#E94F37" stroke="#33415E" strokeWidth={3} /><Path d="M318 286 H358" stroke="#33415E" strokeWidth={6} strokeLinecap="round" /></Piece>
      <Piece x={314} y={186} w={46} h={56} dy={tug.y}><Path d="M338 198 V240" stroke="#C8D3E0" strokeWidth={6} /><Path d="M322 196 H354" stroke="#33415E" strokeWidth={9} strokeLinecap="round" /></Piece>
    </>
  ),
};

export const EARTH: Partial<Record<TuneScene, Grip>> = { volcano, river, typhoon, ocean, islands, lake, tunnel, canal, mars };
