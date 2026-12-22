import { Animated } from "react-native";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { Burst, Layer, scatter, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { Backdrop, Face, feel, Glow, hill, lerp, part, Piece, pulse, SCENE_H, Stars, Stream, type Expression } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

const COMB = Array.from({ length: 77 }, (_, i) => ({ x: (i % 11) * 38 + (Math.floor(i / 11) % 2 ? 19 : 0) - 10, y: Math.floor(i / 11) * 48 + 6, full: (i * 7) % 5 }));
const Bee = ({ look = "happy" }: { look?: Expression }) => (
  <G>
    <Ellipse cx={-17} cy={0} rx={15} ry={9} fill="#DDF3FF" stroke="#8FB9D0" strokeWidth={1.5} opacity={0.9} transform="rotate(28 -17 0)" /><Ellipse cx={17} cy={0} rx={15} ry={9} fill="#DDF3FF" stroke="#8FB9D0" strokeWidth={1.5} opacity={0.9} transform="rotate(-28 17 0)" />
    <Ellipse cy={11} rx={12} ry={19} fill="#FFC93C" stroke="#4A2B18" strokeWidth={2} /><Path d="M-11 5 Q0 10 11 5 M-12 13 Q0 18 12 13 M-9 22 Q0 26 9 22" stroke="#4A2B18" strokeWidth={4.5} fill="none" />
    <Path d="M-5 -22 Q-8 -32 -13 -32 M5 -22 Q8 -32 13 -32" stroke="#4A2B18" strokeWidth={2.5} strokeLinecap="round" fill="none" />
    <Circle cy={-13} r={12} fill="#FFD966" stroke="#4A2B18" strokeWidth={2} /><Face x={0} y={-13} s={9} look={look} />
  </G>
);
// Sliders: how long the waggle lasts, the turn from straight up in degrees.
export function BeeDance(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const time = part(props, 0);
  const angle = props.values[1] ?? 0;
  const run = lerp(34, 112, time);
  const loop = useLoop(!still, lerp(2600, 5200, time));
  const wag = useLoop(!still, 420);
  const turn = useSpring(angle, still, { friction: 9 });
  const n = 32;
  const steps = Array.from({ length: n + 1 }, (_, i) => i / n);
  // Up the middle, round the right side, up again, round the left.
  const spot = (s: number): readonly [number, number] => {
    const half = s < 0.5 ? s * 2 : s * 2 - 1;
    if (half < 0.6) return [0, run * (0.5 - half / 0.6)];
    const back = ((half - 0.6) / 0.4) * Math.PI;
    return [Math.sin(back) * 42 * (s < 0.5 ? 1 : -1), -Math.cos(back) * run * 0.5];
  };
  const path = (axis: 0 | 1) => interpolate(loop, steps, steps.map((s) => spot(s % 1)[axis]));
  const flowerAt = lerp(15, 30, time);
  const rad = ((angle - 90) * Math.PI) / 180;
  return (
    <>
      <Backdrop id="bee-comb" stops={["#F9B938", "#EE9B22", "#C96F16"]}>
        {COMB.map(({ x, y, full }, i) => <Path key={i} transform={`translate(${x} ${y})`} d="M0 -24 L18 -13 V11 L0 22 L-18 11 V-13 Z" fill={["#FFD56B", "#F7B53C", "#E8961F", "#FFCB52", "#D98016"][full] ?? "#F7B53C"} stroke="#A85A10" strokeWidth={2.5} />)}
      </Backdrop>
      <Layer x={150} y={158} w={0.01} h={0.01} rotate={turn}>
        <Piece x={-62} y={-84} w={124} h={168}>
          <Path d={`M0 ${-run / 2} C62 ${-run * 0.62} 62 ${run * 0.62} 0 ${run / 2} C-62 ${run * 0.62} -62 ${-run * 0.62} 0 ${-run / 2}`} stroke="#7A3E0C" strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" fill="none" opacity={0.6} />
          <Path d={`M0 ${run / 2} ${"q8 -4 0 -8 t0 -8 ".repeat(Math.max(1, Math.round(run / 16)))}`} stroke="#E5383B" strokeWidth={5} fill="none" strokeLinecap="round" /><Path d={`M-10 ${-run / 2 + 2} L0 ${-run / 2 - 13} L10 ${-run / 2 + 2} Z`} fill="#E5383B" />
        </Piece>
        <Layer x={0} y={0} w={0.01} h={0.01} dx={still ? undefined : path(0)} dy={still ? undefined : path(1)}>
          <Piece x={-36} y={-36} w={72} h={72} pivot={[0, -10]} rotate={sway(wag, 15)}><Bee look={feel(mood, "calm", "happy", "worried")} /></Piece>
        </Layer>
      </Layer>
      {([[44, 92, 118], [42, 226, 62], [256, 72, 236], [180, 270, 4]] as const).map(([x, y, facing], i) => (
        <Piece key={i} x={x - 34} y={y - 34} w={68} h={68} dy={sway(loop, 2, i * 0.3, 3)} scale={0.78}><G transform={`translate(${x} ${y}) rotate(${facing})`}><Bee look={feel(mood, "calm", "happy", "shock")} /></G></Piece>
      ))}
      {/* Outside: the same turn, measured from the Sun. */}
      <Piece x={250} y={180} w={110} h={120}>
        <Circle cx={306} cy={244} r={51} fill="#BFE8F7" stroke="#fff" strokeWidth={4} /><Path d="M259 262 A51 51 0 0 0 353 262 Q330 250 306 256 Q280 250 259 262 Z" fill="#8CCB72" />
        <Path d="M306 238 V210" stroke="#F2A516" strokeWidth={2.5} strokeDasharray="3 5" /><Path d={`M306 242 L${306 + Math.cos(rad) * flowerAt} ${242 + Math.sin(rad) * flowerAt}`} stroke="#E5383B" strokeWidth={3} strokeDasharray="4 4" />
        <Circle cx={306} cy={200} r={9} fill="#FFC93C" stroke="#fff" strokeWidth={2} /><Path d="M298 250 Q298 234 306 234 Q314 234 314 250 Z" fill="#B9742B" stroke="#7A3E0C" strokeWidth={1.5} /><Circle cx={306} cy={245} r={2.5} fill="#4A2B18" />
        <G transform={`translate(${306 + Math.cos(rad) * flowerAt} ${242 + Math.sin(rad) * flowerAt})`}>{[0, 72, 144, 216, 288].map((d) => <Ellipse key={d} transform={`rotate(${d})`} cy={-6} rx={4} ry={5.5} fill="#F25C8A" />)}<Circle r={3.5} fill="#FFE066" /></G>
      </Piece>
    </>
  );
}

const Bone = ({ side }: { side: 1 | -1 }) => (
    <G transform={side === 1 ? "translate(360 0) scale(-1 1)" : ""}>
      <Path d="M-6 118 H84 Q104 116 112 100 Q138 84 158 106 Q174 128 172 152 Q174 176 158 196 Q138 218 112 202 Q104 188 84 186 H-6 Z" fill="#FFF6E3" stroke="#B59E78" strokeWidth={3} />
      <Path d="M150 100 Q176 120 173 152 Q176 184 150 202 Q164 178 163 152 Q164 124 150 100 Z" fill="#9FD8EC" stroke="#5FA3BF" strokeWidth={2} /><Path d="M4 130 H78 Q96 128 108 114" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
    </G>
  );
// Sliders: the pull, minutes since the last pop.
export function Joint(props: SceneProps) {
  const { mood, band, reducedMotion: still } = props;
  const pull = part(props, 0);
  const ready = part(props, 1);
  const loop = useLoop(!still, 3600);
  const strain = useLoop(!still, 500);
  const gap = useSpring(lerp(2, 25, pull), still, { friction: 8 });
  const apart = Animated.multiply(gap, -1);
  const popped = mood === "good";
  const pop = useSpring(popped ? 1 : 0, still, { tension: 140, friction: 5 });
  const stretched = band === 1;
  const look: Expression = popped ? "happy" : stretched ? "worried" : "calm";
  const shiver = sway(strain, stretched ? 1.6 : 0, 0, 2);
  return (
    <>
      <Backdrop id="joint-skin" stops={["#FFC7A8", "#F79C86", "#DE6F6C"]}>
        <Path d="M0 74 Q90 56 180 46 Q270 56 360 74 V62 Q270 40 180 32 Q90 40 0 62 Z" fill="#F9B79C" /><Path d="M0 232 Q90 250 180 262 Q270 250 360 232 V246 Q270 268 180 278 Q90 268 0 246 Z" fill="#F9B79C" />
        <Path d="M20 100 q30 -10 60 -6 M280 94 q30 -2 60 6 M20 208 q30 8 60 6 M280 214 q30 0 60 -6" stroke="#C4504F" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      </Backdrop>
      <Piece x={70} y={56} w={220} h={200} scaleX={still ? undefined : pulse(loop, 0.01)}><Path d="M92 104 Q120 62 180 66 Q240 62 268 104 Q286 152 268 200 Q240 244 180 240 Q120 244 92 200 Q74 152 92 104 Z" fill="#FFE59A" stroke="#D9A03B" strokeWidth={5} /></Piece>
      {/* Gas slowly gets ready in the fluid between the bones. */}
      {scatter(Math.round(ready * 22), 1, 1, 19).map(({ x, y, r }, i) => <Piece key={i} x={150} y={70} w={60} h={164} dy={sway(loop, 4, r)}><Circle cx={164 + x * 32} cy={80 + y * 144} r={2 + r * 1.5} fill="#fff" stroke="#6FB4DC" strokeWidth={1.2} /></Piece>)}
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={Animated.add(apart, shiver)}><Piece y={80} w={190} h={144}><Bone side={-1} /><Face x={124} y={148} s={20} look={look} /></Piece></Layer>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={Animated.add(gap, shiver)}><Piece x={170} y={80} w={190} h={144}><Bone side={1} /><Face x={236} y={148} s={20} look={look} /></Piece></Layer>
      <Piece x={8} y={250} w={344} h={44} opacity={lerp(0.35, 1, pull)}>
        <Path d={`M${lerp(124, 96, pull)} 266 h${-lerp(24, 60, pull)} v-9 l-18 16 l18 16 v-9 h${lerp(24, 60, pull)} Z M${lerp(236, 264, pull)} 266 h${lerp(24, 60, pull)} v-9 l18 16 l-18 16 v-9 h${-lerp(24, 60, pull)} Z`} fill="#FFD166" stroke="#9C6B12" strokeWidth={2} strokeLinejoin="round" />
      </Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={pop}>
        <Piece x={90} y={62} w={180} h={180} pivot={[180, 152]} scale={pop} rotate={sway(loop, 4)}>
          <Path d="M180 70 L194 108 L228 84 L222 122 L262 124 L232 150 L264 176 L224 180 L232 220 L196 196 L180 234 L164 196 L128 220 L136 180 L96 176 L128 150 L98 124 L138 122 L132 84 L166 108 Z" fill="#FFF3A8" stroke="#F2A516" strokeWidth={4} strokeLinejoin="round" opacity={0.92} />
          <Circle cx={180} cy={152} r={34} fill="#D8F3FF" stroke="#4FA8D0" strokeWidth={4} /><Path d="M158 144 Q162 128 178 126" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><Face x={182} y={156} s={16} look="happy" />
        </Piece>
      </Layer>
      <Burst x={180} y={150} on={popped && !still} colors={["#FFF3A8", "#fff", "#8FD3F4"]} reach={120} count={14} />
    </>
  );
}

const FUR = Array.from({ length: 58 }, (_, i) => (i / 58) * Math.PI * 2);
// Sliders: hair length, how far the hairs stand up.
export function Hair(props: SceneProps) {
  const { mood, band, level, reducedMotion: still } = props;
  const length = lerp(4, 58, part(props, 0));
  const stand = part(props, 1);
  const cx = 180;
  const cy = 176;
  const r = 60;
  const shiver = useLoop(!still, 360);
  const loop = useLoop(!still, 3800);
  const snow = useLoop(!still, 5200);
  const cosy = mood === "good";
  const warm = useGlide(cosy ? 0.75 : band === 1 ? 0.25 : 0, still);
  const coat = useSpring((r + 6 + Math.max(4, length * lerp(0.2, 1, stand))) / 124, still);
  // Flat hairs lie along the skin; raised hairs point straight out.
  const lean = lerp(1.28, 0, stand);
  const hairs = FUR.map((a, i) => {
    const side = Math.cos(a) >= 0 ? 1 : -1;
    const out = a + side * lean;
    const l = length * (0.86 + (i % 3) * 0.1);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    return `M${x} ${y} Q${x + Math.cos(a + side * lean * 0.5) * l * 0.55} ${y + Math.sin(a + side * lean * 0.5) * l * 0.55} ${x + Math.cos(out) * l} ${y + Math.sin(out) * l}`;
  }).join(" ");
  return (
    <>
      <Backdrop id="hair-cold" stops={["#5F8FC4", "#A9CDEA", "#E9F4FC"]}>
        <Path d="M20 226 L62 140 L104 226 Z M262 226 L306 128 L350 226 Z" fill="#6E9DB5" /><Path d="M46 172 L62 140 L78 172 L66 166 Z M288 168 L306 128 L324 168 L308 160 Z" fill="#fff" /><Path d={hill(232, 218, 230, 216, 228)} fill="#F4FAFF" />
      </Backdrop>
      <Glow id="hair-warm" x={cx} y={cy} r={170} color="#FFB347" opacity={warm} />
      <Piece x={cx - 128} y={cy - 128} w={256} h={256} scale={coat}><Circle cx={cx} cy={cy} r={124} fill={cosy ? "#FFE7A8" : "#FFF7DC"} opacity={lerp(0.35, 0.75, level)} stroke="#FFC145" strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" /></Piece>
      <Piece y={246} h={54}><Path d={hill(270, 258, 256, 258, 268)} fill="#fff" /><Ellipse cx={cx} cy={264} rx={76} ry={9} fill="#C4DDF0" /></Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={sway(shiver, band === 0 ? 2.2 : 0)} scale={cosy ? pulse(loop, 0.015) : 1}>
        <Piece x={cx - 136} y={cy - 136} w={272} h={272}>
          <Path d="M146 232 v24 M214 232 v24" stroke="#A8622A" strokeWidth={15} strokeLinecap="round" />
          <Path d={hairs} stroke="#C97B2F" strokeWidth={7} strokeLinecap="round" fill="none" /><Path d={hairs} stroke="#F6A04D" strokeWidth={4} strokeLinecap="round" fill="none" />
          <Path d="M134 142 L132 100 L162 122 Z M226 142 L228 100 L198 122 Z" fill="#F6A04D" stroke="#C97B2F" strokeWidth={3} strokeLinejoin="round" /><Path d="M140 130 L139 112 L152 122 Z M220 130 L221 112 L208 122 Z" fill="#FFC7C7" />
          <Circle cx={cx} cy={cy} r={r} fill="#F6A04D" stroke="#C97B2F" strokeWidth={2} /><Ellipse cx={cx} cy={cy + 24} rx={34} ry={26} fill="#FFE3C2" />
          <Face x={cx} y={cy - 2} s={34} look={cosy ? "happy" : band === 0 ? "worried" : "calm"} blush={band === 0 ? "#8FB9F0" : "#FF8FA3"} />
        </Piece>
      </Layer>
      <Stream loop={snow} count={16} show={cosy ? 7 : 16} w={14} h={14} drift={9} from={(i) => [(i * 67) % 360, 30]} to={(i) => [((i * 67) % 360) - 24, 290]}>{(i) => <Circle r={2.5 + (i % 3)} fill="#fff" />}</Stream>
      {band === 0 ? <Piece x={70} y={120} w={220} h={80} dx={sway(shiver, 2, 0.5)}><Path d="M92 132 q-8 10 0 20 t0 20 M78 138 q-6 8 0 16 t0 14 M268 132 q8 10 0 20 t0 20 M282 138 q6 8 0 16 t0 14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></Piece> : null}
    </>
  );
}

const SLOTS = 8;
// Sliders: hours since waking up, spots that caffeine leaves open.
export function Brain(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const awake = part(props, 0);
  const open = part(props, 1, 1);
  const loop = useLoop(!still, 4200);
  const night = useGlide(awake ** 1.6, still);
  const sun = useSpring(awake ** 1.3, still, { friction: 9 });
  const plugs = Math.round((1 - open) * SLOTS * 0.5);
  const drops = Math.round(awake * 14);
  const filled = Math.min(SLOTS - plugs, Math.round(awake * (SLOTS - plugs)));
  const nod: Num | number = mood === "high" ? 11 : sway(loop, mood === "low" ? 4 : 2);
  return (
    <>
      <Backdrop id="brain-day" stops={["#8FD8F2", "#D9F2F3", "#FFEFC2"]} />
      <Backdrop id="brain-night" stops={["#191B4B", "#3D3580", "#7A5AA6"]} opacity={night}><Stars /></Backdrop>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={interpolate(sun, [0, 1], [0, 270])}><Piece x={270} y={36} w={76} h={76}><Circle cx={308} cy={74} r={33} fill="#FFF3C4" opacity={0.7} /><Circle cx={308} cy={74} r={22} fill="#FFD23F" /></Piece></Layer>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={interpolate(sun, [0, 1], [-120, 0])}><Piece x={276} y={36} w={66} h={66}><Path d="M318 44 A28 28 0 1 0 334 84 A24 24 0 0 1 318 44 Z" fill="#FFF3CF" /></Piece></Layer>
      <Piece x={76} y={52} w={208} h={176} rotate={nod} dy={sway(loop, 3, 0.2)}>
        <Path d="M100 156 Q80 142 92 120 Q88 96 114 90 Q124 66 152 74 Q172 58 194 72 Q224 62 236 86 Q264 92 262 118 Q280 138 260 158 Q256 184 226 182 Q206 200 180 190 Q152 202 134 184 Q104 184 100 156 Z" fill="#FF9FB0" stroke="#B84A68" strokeWidth={3.5} />
        <Path d="M180 74 Q174 88 182 100 M114 92 Q128 92 130 106 Q144 100 150 110 M236 88 Q222 92 222 106 Q208 100 202 112 M96 124 Q108 122 112 132 M262 122 Q250 122 246 132 M136 182 Q138 170 150 170 M224 180 Q220 168 208 170" stroke="#D8627F" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <Face x={180} y={138} s={31} look={feel(mood, "sleepy", "happy", "asleep")} />
        {mood === "high" ? <G><Path d="M118 98 Q146 44 214 62 Q256 62 262 104 Q250 92 232 84 Q180 62 118 98 Z" fill="#5C6BD6" stroke="#333E94" strokeWidth={3} /><Path d="M112 104 Q178 66 240 92" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /><Circle cx={264} cy={108} r={9} fill="#fff" /></G> : null}
      </Piece>
      {/* The sleepy stuff piles up. It only counts once it lands in a spot. */}
      <Piece x={30} y={226} w={300} h={64}>
        <Rect x={38} y={246} width={284} height={38} rx={19} fill="#FFD9E0" stroke="#B84A68" strokeWidth={3} />
        {Array.from({ length: SLOTS }, (_, i) => {
          const x = 60 + i * 34.3;
          const plug = i >= SLOTS - plugs;
          return (
            <G key={i}>
              <Circle cx={x} cy={265} r={12} fill="#8E3B58" />
              {plug ? <G transform={`translate(${x} 265) rotate(24)`}><Ellipse rx={11} ry={14} fill="#7A4A2E" stroke="#4A2B18" strokeWidth={2} /><Path d="M0 -12 Q5 -4 0 0 T0 12" stroke="#4A2B18" strokeWidth={2.5} fill="none" /></G> : i < filled ? <Drop x={x} y={265} s={1} /> : null}
            </G>
          );
        })}
      </Piece>
      {Array.from({ length: drops }, (_, i) => {
        const x = 26 + ((i * 89) % 308);
        const y = 60 + ((i * 47) % 160);
        return Math.abs(x - 180) < 92 && y < 200 ? null : <Piece key={i} x={x - 16} y={y - 16} w={32} h={32} dx={sway(loop, 9, i * 0.23)} dy={sway(loop, 7, i * 0.37)}><Drop x={x} y={y} s={0.8} /></Piece>;
      })}
      {mood === "high" ? <Stream loop={loop} count={3} w={34} h={34} from={() => [232, 120]} to={(i) => [280 + i * 14, 30]}>{(i) => <Path transform={`scale(${0.7 + i * 0.25})`} d="M-8 -9 H8 L-8 9 H8" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</Stream> : null}
      {mood === "good" ? <Piece x={60} y={50} w={240} h={150} opacity={pulse(loop, 0.3, 0, 2)}><Path d="M82 92 l-14 -8 M76 118 h-14 M272 92 l12 -8 M282 122 h12 M112 70 l-7 -12" stroke="#FFB52E" strokeWidth={5} strokeLinecap="round" /></Piece> : null}
    </>
  );
}
const Drop = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <G transform={`translate(${x} ${y}) scale(${s})`}><Circle r={11} fill="#9B7BE8" stroke="#5B3FA8" strokeWidth={2} /><Path d="M-4 -4 H4 L-4 4 H4" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></G>
);
