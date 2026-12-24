import { memo } from "react";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { Art, Repeat, scatter, W, WIDE } from "../kit.tsx";
import { Shade } from "./paint.tsx";

export type LandProps = { readonly index: number };
// The chart covers all below 232. A picture has no chart and shows the rest.
const H = 250;
const pick = <T,>(list: readonly T[], index: number) => list[index % list.length] as T;

const BARK = [
  { base: "#CFC6B0", crack: "#A2967B", light: "#E6DFCC", lichen: "#B9CDB0", sky: "#BFE6F5", wood: "#8FBF86" },
  { base: "#35313A", crack: "#1C1920", light: "#4C4752", lichen: "#3F3B46", sky: "#A9A3A8", wood: "#6D6870" },
  { base: "#A98B6A", crack: "#7E6346", light: "#C4A885", lichen: "#A5BC86", sky: "#FFE7B8", wood: "#A6C77E" },
] as const;
const LICHEN = scatter(15, 296, 176, 41);
// One big tree trunk, close up. Soot kills the pale lichen and blackens the bark.
const Bark = memo(function Bark({ index }: LandProps) {
  const c = pick(BARK, index);
  return (
    <Art h={H}>
      <Rect {...WIDE} height={H} fill={c.sky} />
      <Path d="M0 250 V96 Q8 78 16 96 V250 Z M344 250 V84 Q352 66 360 84 V250 Z" fill={c.wood} />
      <Path d="M16 0 Q24 90 9 250 H351 Q336 90 344 0 Z" fill={c.base} stroke={c.crack} strokeWidth={4} />
      <G fill="none" strokeLinecap="round">
        <Path d="M52 -4 Q40 40 56 84 T50 254 M104 -4 Q116 60 100 110 T108 254 M158 -4 Q146 50 162 120 T154 254 M212 -4 Q226 70 208 130 T216 254 M262 -4 Q250 50 266 104 T258 254 M310 -4 Q320 70 306 130 T314 254" stroke={c.crack} strokeWidth={5} />
        <Path d="M78 10 V52 M80 120 V168 M130 40 V92 M184 14 V60 M186 150 V206 M236 66 V120 M288 20 V64 M286 150 V200 M34 130 V176 M130 170 V214" stroke={c.light} strokeWidth={6} />
      </G>
      <G fill={c.lichen} opacity={0.85}>{LICHEN.map(({ x, y, r }, i) => <Path key={i} transform={`translate(${32 + x} ${48 + y}) scale(${0.6 + r * 0.7})`} d="M-14 2 Q-16 -8 -6 -8 Q-2 -14 6 -9 Q16 -8 13 1 Q14 9 4 8 Q-4 13 -9 8 Q-15 8 -14 2 Z" />)}</G>
    </Art>
  );
});

const SALT = scatter(26, W - 40, 40, 13);
// Inside a wooden barrel of little fish. More salt gives clearer amber brine.
const Barrel = memo(function Barrel({ index }: LandProps) {
  const brine = pick(["#A7A06B", "#C08A4A", "#C9682B"], index);
  return (
    <Art h={H}>
      <Rect {...WIDE} height={H} fill="#7A4A2B" />
      <Repeat><Path d="M44 0 V250 M92 0 V250 M140 0 V250 M188 0 V250 M236 0 V250 M284 0 V250 M328 0 V250" stroke="#5C351C" strokeWidth={4} /></Repeat>
      <Rect {...WIDE} y={40} height={13} fill="#8D99AE" /><Rect {...WIDE} y={40} height={4} fill="#C3CBD8" />
      <Path d="M-500 74 H14 q28 -9 55 0 t55 0 t55 0 t55 0 t55 0 t57 0 H860 V250 H-500 Z" fill={brine} />
      <Path d="M-500 74 H14 q28 -9 55 0 t55 0 t55 0 t55 0 t55 0 t57 0 H860" stroke="#FFE3B0" strokeWidth={4} fill="none" opacity={0.7} />
      <G opacity={0.5}>
        {[[70, 116, 1], [178, 100, -1], [286, 122, 1], [120, 166, -1], [232, 160, 1], [60, 200, 1], [312, 188, -1], [172, 208, 1]].map(([x = 0, y = 0, s = 1], i) => (
          <G key={i} transform={`translate(${x} ${y}) scale(${s} 1)`}><Path d="M-28 0 Q-8 -13 20 0 L32 -9 V9 L20 0 Q-8 13 -28 0 Z" fill="#DCE6EA" stroke="#64767F" strokeWidth={2} /><Path d="M-14 -3 H14" stroke="#7FA0AE" strokeWidth={3} /><Circle cx={-19} cy={-2} r={2} fill="#22313A" /></G>
        ))}
      </G>
      {index % 3 ? <G fill="#fff">{SALT.slice(0, index % 3 === 1 ? 8 : 26).map(({ x, y, r }, i) => <Rect key={i} x={20 + x} y={index % 3 === 1 ? 210 + y * 0.4 : 184 + y} width={4 + r * 4} height={4 + r * 4} rx={1} />)}</G> : null}
    </Art>
  );
});

const CELLS = [[48, 98, 15], [130, 78, 12], [214, 104, 16], [304, 82, 13], [88, 160, 14], [176, 148, 12], [268, 166, 15], [330, 138, 11], [36, 190, 11], [146, 200, 13], [226, 204, 11]] as const;
// Inside a blood vessel.
const Vessel = memo(function Vessel() {
  return (
    <Art h={H}>
      <Shade id="land-body" stops={["#FFB9AE", "#F58A84", "#E86F72"]} />
      <Rect {...WIDE} height={H} fill="url(#land-body)" />
      <Path d="M-500 0 H860 V48 H360 Q300 70 240 52 T120 54 T0 50 H-500 Z" fill="#C64553" /><Path d="M-500 50 H0 Q60 74 120 54 T240 52 T360 48 H860" stroke="#8F2637" strokeWidth={5} fill="none" />
      <Path d="M-500 250 V218 H0 Q60 204 120 216 T240 214 T360 218 H860 V250 Z" fill="#C64553" />
      <G opacity={0.4}>{CELLS.map(([x, y, r], i) => <G key={i}><Ellipse cx={x} cy={y} rx={r * 1.35} ry={r} fill="#D63A4C" /><Ellipse cx={x} cy={y} rx={r * 0.65} ry={r * 0.45} fill="#A5243A" /></G>)}</G>
    </Art>
  );
});

const Hand = ({ x, flip }: { x: number; flip: number }) => (
  <Path transform={`translate(${x} 232) scale(${flip} 1)`} d="M-34 24 V-44 Q-34 -54 -27 -54 Q-20 -54 -20 -44 V-92 Q-20 -102 -13 -102 Q-6 -102 -6 -92 V-106 Q-6 -116 1 -116 Q8 -116 8 -106 V-96 Q8 -106 15 -106 Q22 -106 22 -96 V-78 Q22 -87 28 -87 Q35 -87 35 -78 V-24 Q34 0 26 24 Z" fill="#F2BE97" stroke="#B9794F" strokeWidth={3.5} strokeLinejoin="round" />
);
// A playroom with the things that small hands touch.
const Playroom = memo(function Playroom() {
  return (
    <Art h={H}>
      <Rect {...WIDE} height={H} fill="#FFF1D2" />
      <Repeat><Path d="M30 0 V190 M90 0 V190 M150 0 V190 M210 0 V190 M270 0 V190 M330 0 V190" stroke="#FFE2A8" strokeWidth={12} /></Repeat>
      <Rect {...WIDE} y={188} height={44} fill="#D9A066" /><Rect {...WIDE} y={184} height={7} fill="#fff" />
      <Rect x={14} y={48} width={88} height={142} rx={5} fill="#6FB1D8" stroke="#3E7196" strokeWidth={4} /><Path d="M28 64 H88 V110 H28 Z M28 126 H88 V176 H28 Z" fill="#8CC6E6" stroke="#3E7196" strokeWidth={2.5} /><Circle cx={90} cy={118} r={7} fill="#FFD166" stroke="#A67410" strokeWidth={2.5} />
      <Rect x={238} y={132} width={108} height={9} rx={3} fill="#A86B3C" /><Path d="M250 141 v14 M334 141 v14" stroke="#A86B3C" strokeWidth={6} />
      <Rect x={248} y={106} width={26} height={26} rx={3} fill="#E5533D" /><Rect x={278} y={106} width={26} height={26} rx={3} fill="#4CB37A" /><Rect x={263} y={80} width={26} height={26} rx={3} fill="#4C8FD9" /><Circle cx={326} cy={117} r={15} fill="#F7B733" /><Path d="M312 112 Q326 122 340 112" stroke="#E5533D" strokeWidth={4} fill="none" />
      <Hand x={148} flip={1} /><Hand x={222} flip={-1} />
    </Art>
  );
});

// Where a grow lab happens. Each covers the picture above the chart.
export const GROW_PLACES = { bark: Bark, barrel: Barrel, body: Vessel, playroom: Playroom } as const;
export type GrowPlace = keyof typeof GROW_PLACES;
