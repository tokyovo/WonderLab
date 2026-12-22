import { memo } from "react";
import { Animated } from "react-native";
import { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { blend, Burst, INK, Layer, scatter, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { Cat, CatHead, Clock, House } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, hill, lerp, part, Piece, pulse, SCENE_H, Stream, travel, Tuft } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

const STARS = scatter(48, W, 230, 23);
const Stars = memo(function Stars({ max = W }: { max?: number }) {
  return (
    <G>
      {STARS.filter((s) => s.x < max).map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.6 + r * 1.1} fill={i % 5 ? "#fff" : "#FFE8A3"} opacity={0.5 + r * 0.4} />)}
    </G>
  );
});

function Glow({ id, x, y, r, color, ...motion }: { id: string; x: number; y: number; r: number; color: string; scale?: Num | number; opacity?: Num | number }) {
  return (
    <Piece x={x - r} y={y - r} w={r * 2} h={r * 2} {...motion}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity={0.95} />
          <Stop offset="0.35" stopColor={color} stopOpacity={0.45} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </Piece>
  );
}

// Sliders: speed, wing tilt, wing size.
export function Wing(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const speed = part(props, 0);
  const air = useLoop(!still, lerp(2600, 650, speed));
  const drift = useLoop(!still, lerp(15000, 4500, speed));
  const bob = useLoop(!still, 3200);
  const height = useGlide({ low: 48, good: 0, high: -50 }[mood], still, 900);
  const tilt = useSpring(-lerp(1, 24, part(props, 1)), still);
  const wing = useSpring(lerp(0.62, 1.3, part(props, 2)), still);
  const push = useSpring(lerp(0.35, 1.25, level), still);
  return (
    <>
      <Backdrop id="wing-sky" stops={["#5DB7EC", "#BFE6F8", "#FFF1CC"]}>
        <Circle cx={308} cy={50} r={34} fill="#FFF3C4" opacity={0.7} />
        <Circle cx={308} cy={50} r={22} fill="#FFD75E" />
        <Path d={hill(250, 234, 246, 230, 244)} fill="#8CC98A" />
        <Path d={hill(272, 258, 270, 262)} fill="#5FA763" />
        <House x={74} y={264} s={0.8} />
        <House x={100} y={268} s={0.6} roof="#3D7EA6" />
        <Path d="M250 270 v-9 M264 272 v-9 M320 268 v-8" stroke="#7A5236" strokeWidth={3} />
        <Path d="M250 266 l-9 0 l9 -20 l9 20 Z M264 268 l-8 0 l8 -17 l8 17 Z M320 264 l-9 0 l9 -20 l9 20 Z" fill="#2F7D4F" />
      </Backdrop>
      {([[40, 0.9], [88, 0.6], [190, 0.75]] as const).map(([y, s], i) => (
        <Piece key={i} x={W} y={y - 26} w={110} h={50} dx={travel(drift, i * 0.37 + 0.2, 60, -W - 170)} opacity={0.9}>
          <Cloud x={W + 54} y={y} s={s} />
        </Piece>
      ))}
      <Stream loop={air} count={8} w={60} h={6} from={(i) => [420, 74 + i * 22]} to={(i) => [-60, 74 + i * 22]} opacity={lerp(0.15, 0.95, speed)}>
        {() => <Path d={`M${-lerp(6, 28, speed)} 0 H${lerp(6, 28, speed)}`} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />}
      </Stream>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={Animated.add(height, sway(bob, 4))}>
        <Layer x={0} y={0} w={W} h={SCENE_H} rotate={tilt}>
          <Piece x={70} y={78} w={230} h={110}>
            <Path d="M88 142 L78 92 Q78 86 86 87 L104 90 L132 134 Z" fill="#E94F37" stroke="#8E2A1C" strokeWidth={2} strokeLinejoin="round" />
            <Path d="M86 148 Q110 126 160 124 L236 126 Q274 130 276 150 Q274 170 232 175 L160 174 Q112 170 86 148 Z" fill="#FFF7E8" stroke="#8A7F78" strokeWidth={2} />
            <Path d="M92 153 Q170 164 274 156 Q268 171 232 175 L160 174 Q116 170 92 153 Z" fill="#E94F37" />
            <Path d="M184 127 Q190 98 214 98 Q238 100 242 128 Z" fill="#BDE9FA" stroke="#5B7C8D" strokeWidth={2} />
            <CatHead x={213} y={121} s={0.8} look={feel(mood, "worried", "happy", "shock")} />
            <Path d="M182 127 H244 V136 H182 Z" fill="#FFF7E8" />
            {[118, 138, 158].map((x) => <Circle key={x} cx={x} cy={144} r={5.5} fill="#8FD3F4" stroke="#5B7C8D" strokeWidth={1.5} />)}
          </Piece>
          <Piece x={262} y={106} w={40} h={90} pivot={[280, 151]} scaleY={still ? undefined : sway(air, 1, 0.2, 3)}>
            <Ellipse cx={280} cy={151} rx={5} ry={38} fill="#5D6B7A" opacity={0.65} />
          </Piece>
          <Piece x={262} y={136} w={30} h={30}><Path d="M273 142 Q288 144 288 151 Q288 158 273 160 Z" fill="#FFC145" stroke="#9C6B12" strokeWidth={1.5} /></Piece>
          <Piece x={100} y={150} w={130} h={100} pivot={[178, 158]} scale={wing}>
            <Path d="M148 156 L208 156 Q214 157 211 164 L186 214 Q182 221 172 220 L150 218 Q142 217 144 208 Z" fill="#FFC145" stroke="#9C6B12" strokeWidth={2} strokeLinejoin="round" />
            <Path d="M208 158 L183 214" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
            <Path d="M149 200 L191 202" stroke="#E94F37" strokeWidth={7} />
          </Piece>
        </Layer>
        {/* The wing pushes air down, and the push grows with the lift. */}
        <Piece x={70} y={186} w={130} h={90} pivot={[150, 190]} scale={push} opacity={0.9}>
          <Path d="M186 206 Q158 208 146 246 M158 200 Q128 204 116 242 M130 196 Q104 200 92 232" stroke="#2E86C1" strokeWidth={5} fill="none" strokeLinecap="round" />
          <Path d="M136 240 L144 256 L155 243 Z M106 236 L113 252 L125 240 Z M82 227 L90 242 L101 230 Z" fill="#2E86C1" />
        </Piece>
      </Layer>
      {mood === "low" ? <Stream loop={bob} count={4} w={14} h={30} from={(i) => [90 + i * 44, 128]} to={(i) => [90 + i * 44, 78]} opacity={0.8}>{() => <Path d="M0 12 V-8" stroke="#fff" strokeWidth={4} strokeLinecap="round" />}</Stream> : null}
    </>
  );
}

const HUES: readonly (readonly [number, string])[] = [[0, "#8B4DFF"], [0.14, "#5F62FF"], [0.3, "#2FB8F5"], [0.43, "#35CF6B"], [0.58, "#FFE045"], [0.7, "#FF9A1F"], [0.84, "#FF4A33"], [1, "#E3202B"]];
// The colour of light, from violet at 0 to red at 1.
export function hue(share: number): string {
  const i = Math.max(1, HUES.findIndex(([at]) => at >= share));
  const [a, from] = HUES[i - 1] ?? [0, "#8B4DFF"];
  const [b, to] = HUES[i] ?? [1, "#E3202B"];
  return blend(from, to, Math.min(1, Math.max(0, (share - a) / (b - a))));
}

const EYE = [236, 236] as const;
// Sliders: colour of the light, air to cross (the Sun sinks as it grows).
export function Sky(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const color = hue(part(props, 0));
  const low = part(props, 1);
  const loop = useLoop(!still, 3000);
  const turn = useSpring(-84 * low, still, { friction: 9 });
  const dusk = useGlide(low, still);
  const lost = { low: 0.06, good: 0.5, high: 1 }[mood];
  const [ex, ey] = EYE;
  return (
    <>
      <Backdrop id="sky-noon" stops={["#2F86D6", "#8CCBF2", "#E4F5FC"]} />
      <Backdrop id="sky-dusk" stops={["#4A3A78", "#E0704F", "#FFC36B"]} opacity={dusk} />
      <Piece>{scatter(46, W, 230, 5).map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={2 + r * 1.5} fill="#fff" opacity={0.28} />)}</Piece>
      <Layer x={ex} y={ey} w={0.01} h={0.01} rotate={turn}>
        <Piece x={-60} y={-250} w={120} h={250}>
          <Circle cy={-202} r={42} fill="#FFF3B0" opacity={0.35} />
          <Circle cy={-202} r={31} fill="#FFF3B0" opacity={0.5} />
          <Circle cy={-202} r={23} fill="#FFD23F" stroke="#FFF7D6" strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const strength = Math.max(0.05, 1 - lost * (i / 4));
            return (
              <G key={i} opacity={strength}>
                <Path d={`M0 ${-176 + i * 28} v28`} stroke="#fff" strokeWidth={15} opacity={0.75} />
                <Path d={`M0 ${-176 + i * 28} v28`} stroke={color} strokeWidth={9} />
              </G>
            );
          })}
        </Piece>
        <Stream loop={loop} count={5} w={18} h={18} from={() => [0, -176]} to={() => [0, lerp(-10, -90, lost)]}>
          {() => <><Circle r={8} fill="#fff" /><Circle r={5.5} fill={color} /></>}
        </Stream>
        {lost > 0.2 ? (
          <Stream loop={loop} count={mood === "high" ? 14 : 6} w={26} h={26} from={(i) => [0, -160 + ((i * 47) % 100)]} to={(i) => [(i % 2 ? 1 : -1) * (74 + ((i * 31) % 40)), -190 + ((i * 53) % 150)]}>
            {(i) => <><Path d={`M${i % 2 ? -12 : 12} 0 H0`} stroke={color} strokeWidth={4} strokeLinecap="round" /><Circle r={7.5} fill="#fff" /><Circle r={5} fill={color} /></>}
          </Stream>
        ) : null}
      </Layer>
      <Piece y={214} h={86}>
        <Path d={hill(260, 246, 242, 250)} fill="#4E9A5B" />
        <Path d={hill(284, 270, 278, 270)} fill="#357A47" />
        <Tuft x={60} y={262} /><Tuft x={320} y={262} s={0.9} />
      </Piece>
      <Glow id={`sky-hit-${color.slice(1)}`} x={ex} y={ey - 6} r={62} color={color} opacity={1 - lost} scale={pulse(loop, 0.06)} />
      <Piece x={180} y={170} w={112} h={110}>
        <Path d="M196 266 Q236 252 280 266 Q236 278 196 266 Z" fill="#E85D75" />
        <Cat x={ex} y={266} s={0.95} look={feel(mood, "happy", "calm", "shock")} />
        {mood === "high" ? null : (
          <>
            <Path d="M219 223 H253 Q253 235 244 235 Q237 235 236 227 Q235 235 228 235 Q219 235 219 223 Z" fill={INK} />
            <Path d="M224 226 l5 5 M241 226 l5 5" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
          </>
        )}
      </Piece>
    </>
  );
}

const ROCK = [128, 156] as const;
// Sliders: rock size, speed.
export function Meteor(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const size = part(props, 0);
  const speed = part(props, 1);
  const flicker = useLoop(!still, lerp(900, 380, speed));
  const drift = useLoop(!still, 2600);
  const rock = useSpring(lerp(0.34, 1.25, size), still);
  const length = useSpring(lerp(0.3, 1.05, speed), still);
  const width = useSpring(lerp(0.3, 1.15, size), still);
  const heat = useSpring({ low: 0.3, good: 0.95, high: 1.9 }[mood], still);
  const lit = useGlide({ low: 0, good: 0.3, high: 0.85 }[mood], still, 300);
  const [x, y] = ROCK;
  return (
    <>
      <Backdrop id="meteor-night" stops={["#0B1033", "#232A63", "#5A4A8C"]}>
        <Stars />
        <Circle cx={48} cy={48} r={17} fill="#FFF3CF" /><Circle cx={55} cy={43} r={15} fill="#141A45" />
      </Backdrop>
      <Backdrop id="meteor-flash" stops={["#7A3B7E", "#F0774F", "#FFD98A"]} opacity={lit} />
      <Glow id={`meteor-glow-${mood}`} x={x} y={y} r={92} color={{ low: "#B9E3FF", good: "#FFB03B", high: "#FFF6C9" }[mood]} scale={heat} />
      <Layer x={x} y={y} w={0.01} h={0.01} rotate={-38}>
        <Layer x={0} y={0} w={0.01} h={0.01} scaleX={length} scaleY={width}>
          <Piece x={-34} y={-44} w={290} h={88} pivot={[0, 0]} scaleY={pulse(flicker, 0.09, 0, 2)} opacity={mood === "low" ? 0.6 : 1}>
            <Path d="M-30 0 Q-22 -40 16 -40 Q110 -30 250 0 Q110 30 16 40 Q-22 40 -30 0 Z" fill={mood === "low" ? "#7FB6E8" : "#FF6B35"} opacity={0.75} />
            <Path d="M-24 0 Q-16 -30 16 -29 Q90 -22 200 -4 Q120 6 176 12 Q80 24 16 29 Q-16 30 -24 0 Z" fill={mood === "low" ? "#B9E3FF" : "#FFB52E"} />
            <Path d="M-18 0 Q-10 -20 16 -19 Q70 -12 128 0 Q70 12 16 19 Q-10 20 -18 0 Z" fill="#FFFBE0" />
          </Piece>
        </Layer>
        <Stream loop={flicker} count={9} show={mood === "low" ? 3 : 9} w={12} h={12} from={(i) => [10, (i % 5) * 9 - 18]} to={(i) => [lerp(70, 230, speed), ((i * 37) % 80) - 40]}>
          {(i) => <Circle r={2 + (i % 3)} fill={i % 2 ? "#FFE8A3" : "#FF9F45"} />}
        </Stream>
      </Layer>
      <Piece x={x - 34} y={y - 34} w={68} h={68} scale={rock} dx={sway(flicker, 1.5, 0, 3)} dy={sway(flicker, 1.5, 0.3, 4)}>
        <Path d={`M${x - 26} ${y + 4} l4 -20 l15 -11 l19 2 l13 13 l2 18 l-12 17 l-20 5 l-16 -8 Z`} fill="#7B5B57" stroke="#3D2A33" strokeWidth={2.5} strokeLinejoin="round" />
        <Path d={`M${x - 26} ${y + 4} l5 14 l16 8 l20 -5 l5 -8 Q${x} ${y + 24} ${x - 26} ${y + 4} Z`} fill="#FF9F45" opacity={0.85} />
        <Circle cx={x + 12} cy={y - 16} r={4} fill="#5C403F" /><Circle cx={x - 12} cy={y - 17} r={2.5} fill="#5C403F" />
        <Face x={x} y={y - 1} s={15} look={feel(mood, "calm", "happy", "shock")} />
      </Piece>
      <Piece y={216} h={84}>
        <Path d={hill(248, 234, 248, 236, 246)} fill="#26305E" />
        <Path d={hill(274, 260, 270, 264)} fill="#182048" />
        <Path d="M252 270 L280 230 L312 270 Z" fill="#E4572E" /><Path d="M280 230 L273 270 L291 270 Z" fill="#FFD98A" />
        <Cat x={222} y={272} s={0.7} look={feel(mood, "asleep", "happy", "shock")} />
      </Piece>
      <Burst x={x} y={y} on={mood === "high" && !still} colors={["#FFF6C9", "#FFB52E", "#FF6B35"]} reach={130} size={11} count={14} />
    </>
  );
}

// Sliders: distance from the edge, time on the ship.
export function BlackHole(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const far = part(props, 0);
  const spin = useLoop(!still, 9000);
  const tick = useLoop(!still, 10000);
  const ship = useSpring(lerp(-8, 116, far), still, { friction: 9 });
  // Whole laps, so the hands meet at 12 when the loop starts again.
  const laps = Math.round(lerp(10, 2, Math.min(1, far) ** 0.42));
  const pages = { low: 0, good: 2, high: 6 }[mood];
  const hand = (r: number) => <Path d={`M0 ${r * 0.12} V${-r * 0.68}`} stroke="#E63946" strokeWidth={r * 0.15} strokeLinecap="round" />;
  return (
    <>
      <Backdrop id="hole-space" stops={["#120B2E", "#2A1650", "#0D0A24"]}>
        <Stars />
        <G fill="none" stroke="#8C6FD6" strokeWidth={1.4} opacity={0.4}>
          {[74, 96, 124, 158].map((r) => <Ellipse key={r} cx={96} cy={150} rx={r} ry={r * 0.86} />)}
        </G>
      </Backdrop>
      <Glow id="hole-glow" x={96} y={150} r={92} color="#FF7A2F" scale={pulse(spin, 0.05, 0, 3)} />
      <Piece x={16} y={70} w={160} h={160} rotate={interpolate(spin, [0, 1], [0, 360])}>
        <Circle cx={96} cy={150} r={54} fill="none" stroke="#FFB347" strokeWidth={13} opacity={0.85} />
        <Path d="M96 91 a59 59 0 0 1 56 41 M96 209 a59 59 0 0 1 -58 -48 M52 122 a52 52 0 0 1 28 -21" stroke="#FFF0B8" strokeWidth={4} fill="none" strokeLinecap="round" />
        <Path d="M147 168 a54 54 0 0 1 -36 34 M42 158 a54 54 0 0 1 10 -38" stroke="#E4502B" strokeWidth={5} fill="none" strokeLinecap="round" />
      </Piece>
      <Piece x={0} y={100} w={200} h={100} rotate={-10}>
        <Circle cx={96} cy={150} r={44} fill="#05030F" stroke="#FFF3C9" strokeWidth={2.5} />
        <Path d="M10 150 Q14 166 96 168 Q178 166 182 150 Q160 158 96 158 Q32 158 10 150 Z" fill="#FFB347" />
        <Path d="M22 154 Q60 164 96 164 Q140 164 170 154 Q140 160 96 160 Q54 160 22 154 Z" fill="#FFF6D6" />
      </Piece>
      {/* Home, far away from the strong pull. */}
      <Piece x={236} y={0} w={124} h={112}>
        <Circle cx={318} cy={26} r={48} fill="#8FD3F4" opacity={0.2} />
        <Circle cx={318} cy={26} r={42} fill="#2E8BC8" />
        <Path d="M290 10 q14 -12 26 -4 q2 14 -10 18 q-4 10 -14 6 Z M322 34 q18 -8 32 4 q-4 16 -18 22 q-16 -4 -14 -26 Z" fill="#69B96B" />
        <CatHead x={302} y={48} s={0.8} look={feel(mood, "happy", "sleepy", "asleep")} />
        <Clock x={260} y={26} r={20} share={0} rim="#2E8BC8" />
      </Piece>
      <Piece x={240} y={6} w={40} h={40} rotate={interpolate(tick, [0, 1], [0, 360 * laps])}><G transform="translate(260 26)">{hand(20)}</G></Piece>
      {/* One torn-off page for each day gone by at home. */}
      <Piece x={236} y={66} w={124} h={54}>
        {Array.from({ length: pages }, (_, i) => (
          <G key={i} transform={`translate(${pages > 2 ? 256 + i * 17 : 292 + i * 24} ${96 + (i % 2) * 7}) rotate(${((i * 47) % 34) - 17})`}>
            <Rect x={-9} y={-10} width={18} height={20} rx={2} fill="#fff" stroke="#B9B3CE" /><Rect x={-9} y={-10} width={18} height={6} rx={2} fill="#E63946" />
            <Path d="M-5 1 H5 M-5 5 H2" stroke="#8A86A8" strokeWidth={1.6} />
          </G>
        ))}
      </Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={ship} dy={sway(tick, 5, 0, 3)}>
        <Piece x={164} y={128} w={78} h={110}>
          <Path d="M176 186 q-10 8 -8 20 l16 -6 Z M230 186 q10 8 8 20 l-16 -6 Z" fill="#E63946" />
          <Path d="M203 130 Q232 152 228 198 H178 Q174 152 203 130 Z" fill="#F4F1FF" stroke="#6C6393" strokeWidth={2} />
          <Path d="M203 130 Q215 139 221 152 H185 Q191 139 203 130 Z" fill="#E63946" />
          <Circle cx={203} cy={173} r={17} fill="#8FD3F4" stroke="#6C6393" strokeWidth={2.5} />
          <CatHead x={203} y={176} s={0.62} look={far < 0.25 ? "shock" : "happy"} />
          <Path d="M192 200 h22 l-4 8 h-14 Z" fill="#6C6393" />
        </Piece>
        <Stream loop={spin} count={2} w={16} h={26} from={() => [203, 212]} to={() => [203, 226]}>{() => <Path d="M-6 -10 Q0 16 6 -10 Z" fill="#FFB52E" />}</Stream>
        <Piece x={178} y={226} w={50} h={50}><Clock x={203} y={251} r={20} share={part(props, 1)} rim="#E08A1E" /></Piece>
        <Piece x={183} y={231} w={40} h={40} rotate={interpolate(tick, [0, 1], [0, 360])}><G transform="translate(203 251)">{hand(20)}</G></Piece>
      </Layer>
    </>
  );
}

const ICE = Array.from({ length: 20 }, (_, i) => ({ phase: (i * 0.618) % 1, reach: 104 + ((i * 29) % 44), size: 5 + ((i * 7) % 6) }));
const AROUND = Array.from({ length: 33 }, (_, i) => i / 32);
// Sliders: speed of the bobbing, time for one lap.
export function Rings(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const lap = useLoop(!still, lerp(5200, 12500, part(props, 1)));
  const hop = useLoop(!still, lerp(4200, 900, part(props, 0)));
  const puff = level;
  const spread = useSpring(lerp(0.4, 62, puff), still);
  const haze = useSpring(lerp(0.12, 1.5, puff), still);
  const slab = lerp(7, 62, puff);
  return (
    <>
      <Backdrop id="rings-space" stops={["#1A1440", "#3B2A6B", "#1D1642"]}><Stars /></Backdrop>
      <Layer x={0} y={0} w={W} h={SCENE_H} rotate={-9}>
        <Piece y={60} h={150} pivot={[180, 134]} scaleY={haze} opacity={0.38}>
          <Ellipse cx={180} cy={134} rx={164} ry={42} fill="#CFE3FF" /><Ellipse cx={180} cy={134} rx={146} ry={28} fill="#F3E6C8" />
        </Piece>
        <Piece y={104} h={60}><Path d="M22 134 A158 17 0 0 1 338 134" stroke="#EAD7AE" strokeWidth={7} fill="none" /><Path d="M46 134 A134 12 0 0 1 314 134" stroke="#B99B74" strokeWidth={5} fill="none" /></Piece>
        <Piece x={112} y={66} w={136} h={136}>
          <Circle cx={180} cy={134} r={63} fill="#F2C879" />
          <Path d="M121 112 Q180 124 239 112 Q243 124 243 128 Q180 142 117 128 Q118 118 121 112 Z" fill="#E3A857" />
          <Path d="M123 160 Q180 172 237 160 Q230 176 218 184 Q180 192 142 184 Q130 176 123 160 Z" fill="#DB9A4A" />
          <Path d="M134 91 Q180 100 226 91 Q218 82 208 78 Q180 84 152 78 Q142 82 134 91 Z" fill="#FBE0A6" />
          <Path d="M180 71 A63 63 0 0 1 180 197 A84 84 0 0 0 180 71 Z" fill="#7A4A2B" opacity={0.16} />
          <Face x={180} y={108} s={24} look={feel(mood, "worried", "happy", "dizzy")} />
        </Piece>
        <Piece y={118} h={60}>
          <Path d="M22 134 A158 17 0 0 0 338 134" stroke="#FFF0CC" strokeWidth={7} fill="none" />
          <Path d="M46 134 A134 12 0 0 0 314 134" stroke="#CDAF85" strokeWidth={5} fill="none" />
        </Piece>
        {ICE.map(({ phase, reach, size }, i) => {
          const sin = (s: number) => Math.sin((s + phase) * Math.PI * 2);
          const cos = (s: number) => Math.cos((s + phase) * Math.PI * 2);
          return (
            <Piece
              key={i} x={180 - size} y={134 - size} w={size * 2} h={size * 2}
              dx={sway(lap, reach, phase + 0.25)}
              dy={Animated.add(sway(lap, reach * 0.11, phase), Animated.multiply(spread, sway(hop, 1, phase * 3)))}
              opacity={interpolate(lap, AROUND, AROUND.map((s) => (sin(s) < 0 && Math.abs(cos(s) * reach) < 62 ? 0 : 1)))}
            >
              <Path transform={`translate(180 134) scale(${size / 10})`} d="M-8 -2 L-2 -8 L6 -6 L9 1 L3 8 L-6 6 Z" fill={i % 3 ? "#EAF6FF" : "#BFE0F7"} stroke="#7FA3C4" strokeWidth={1.5} />
            </Piece>
          );
        })}
      </Layer>
      {/* Close-up: the ring beside a three-storey house. */}
      <Piece x={258} y={202} w={98} h={98}>
        <Circle cx={306} cy={250} r={43} fill="#120D33" stroke="#FFF0CC" strokeWidth={4} />
        <Rect x={270} y={250 - slab / 2} width={72} height={slab} rx={Math.min(12, slab / 2)} fill="#CFE3FF" opacity={0.85} />
        {scatter(14, 60, 1, 9).map(({ x, y, r }, i) => <Circle key={i} cx={276 + x} cy={250 + (y - 0.5) * (slab - 5)} r={1.8 + r * 2} fill="#fff" stroke="#8FB0D0" strokeWidth={0.8} />)}
        <Rect x={300} y={242} width={12} height={12} fill="#E4572E" /><Path d="M297 243 L306 235 L315 243 Z" fill="#8E2A1C" />
        <Path d="M302 246 h3 M307 246 h3 M302 250 h3 M307 250 h3" stroke="#FFE08A" strokeWidth={2} />
      </Piece>
    </>
  );
}

