import { Animated } from "react-native";
import { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend, Layer, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { Cat, CatHead } from "./cast.tsx";
import { appear, Backdrop, Cloud, Face, feel, Glow, hill, lerp, MUSCLE_HAND, part, Piece, pulse, SCENE_H, Splash, Stream } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

// The way blood takes from the heart to the cat: over an arch, then down.
const ARCH = "M150 122 A71 72 0 0 1 292 122 V168";
const archAt = (t: number): readonly [number, number] => {
  const turn = Math.PI * (1 - Math.min(1, t / 0.82));
  return [221 + Math.cos(turn) * 71, 122 - Math.sin(turn) * 72 + Math.max(0, t - 0.82) * 255];
};
const STEPS = Array.from({ length: 21 }, (_, i) => i / 20);
function along(loop: Num, start: number, axis: 0 | 1): Num {
  if (start === 0) return interpolate(loop, STEPS, STEPS.map((t) => archAt(t)[axis]));
  // Jump back to the heart between two stops, not across the picture.
  const end = STEPS.map((s) => [s * (1 - start), archAt(start + s * (1 - start))[axis]] as const);
  const fresh = STEPS.map((s) => [1 - start + 0.0001 + s * (start - 0.0001), archAt(s * start)[axis]] as const);
  const stops = [...end, ...fresh];
  return interpolate(loop, stops.map(([at]) => at), stops.map(([, value]) => value));
}

// Sliders: beats each minute, blood in each beat.
export function Heart(props: SceneProps) {
  const { mood, band, bandCount, level, reducedMotion: still, touching: { tug } } = props;
  const squeeze = part(props, 1);
  const rate = lerp(40, 180, part(props, 0));
  const beat = useLoop(!still, 60000 / rate);
  const flow = useLoop(!still, lerp(4200, 1100, level));
  const step = useLoop(!still, lerp(2600, 520, level));
  const size = useSpring(lerp(0.82, 1.12, squeeze), still);
  const kick = lerp(0.05, 0.15, squeeze);
  const run = mood === "high";
  const walk = mood === "good" && band === bandCount - 2;
  const cells = Math.round(lerp(4, 13, squeeze));
  const speed = run ? 1 : walk ? 0.45 : 0;
  return (
    <>
      <Backdrop id={`heart-${mood}`} stops={{ low: ["#8C9CC9", "#C9CFE6", "#E7DCE6"], good: ["#FFC9C4", "#FFE3D3", "#FFF3DC"], high: ["#FF8E7A", "#FFC08F", "#FFE3A8"] }[mood]}>
        <Path d={hill(270, 262, 266, 258, 262)} fill="#86C27C" />
      </Backdrop>
      <Glow id="heart-glow" x={128} y={166} r={122} color="#FF6B7D" scale={pulse(beat, kick)} opacity={0.5} />
      <Piece x={120} y={24} w={200} h={170}>
        <Path d={ARCH} stroke="#A31D35" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><Path d={ARCH} stroke="#F58A94" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </Piece>
      {Array.from({ length: cells }, (_, i) => (
        <Piece key={i} x={-8} y={-8} w={16} h={16} dx={along(flow, i / cells, 0)} dy={along(flow, i / cells, 1)} opacity={appear(flow, i / cells)}><Circle r={6.5} fill="#D7263D" stroke="#8C1427" strokeWidth={1.5} /><Circle r={2.5} fill="#F58A94" /></Piece>
      ))}
      <Layer x={0} y={0} w={W} h={SCENE_H} style={{ transformOrigin: "35.5% 56%" }} scale={Animated.multiply(size, interpolate(tug.x, [0, 1], [1, 0.84]))}>
        {/* A quick squeeze, then a rest, once for each beat. */}
        <Piece x={36} y={72} w={184} h={196} pivot={[128, 170]} scale={interpolate(beat, [0, 0.14, 0.32, 0.5, 1], [1, 1 - kick, 1 + kick * 0.5, 1, 1])}>
          <Path d="M92 116 Q88 88 108 86 M150 112 V92" stroke="#A31D35" strokeWidth={18} strokeLinecap="round" fill="none" /><Path d="M92 116 Q88 88 108 86" stroke="#4D7FC4" strokeWidth={12} strokeLinecap="round" fill="none" />
          <Path d="M128 132 Q108 100 76 112 Q46 126 54 166 Q66 218 128 250 Q190 218 202 166 Q210 126 180 112 Q148 100 128 132 Z" fill="#E8354F" stroke="#96152B" strokeWidth={4} strokeLinejoin="round" />
          <Path d="M70 150 Q70 128 90 126" stroke="#FF98A4" strokeWidth={9} strokeLinecap="round" fill="none" /><Path d="M152 226 Q180 206 186 176 M140 216 Q160 204 166 190" stroke="#B51E38" strokeWidth={5} strokeLinecap="round" fill="none" />
          <Face x={128} y={168} s={30} look={feel(mood, "sleepy", "happy", "shock")} blush="#FFB0B8" />
        </Piece>
      </Layer>
      {speed > 0 ? <Stream loop={step} count={4} w={40} h={6} from={(i) => [380, 206 + i * 19]} to={(i) => [214, 206 + i * 19]} opacity={speed}>{() => <Path d="M-14 0 H14" stroke="#fff" strokeWidth={4} strokeLinecap="round" />}</Stream> : null}
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={sway(step, speed * 6, 0, 2)} rotate={0}>
        <Piece x={236} y={176} w={118} h={104} pivot={[292, 268]} rotate={run ? 12 : walk ? 4 : 0}>
          {run || walk ? <Path d={run ? "M282 252 L256 262 M300 252 L326 244 M284 236 L262 226 M302 234 L324 222" : "M284 252 L276 270 M300 252 L308 270"} stroke="#C97B2F" strokeWidth={10} strokeLinecap="round" /> : null}
          <Cat x={292} y={run ? 260 : 270} s={1.25} look={mood === "low" ? "dizzy" : run ? "happy" : walk ? "happy" : "calm"} />
          {mood === "good" && !walk ? <Path d="M292 262 L268 254 V240 L292 248 L316 240 V254 Z" fill="#3D7EA6" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /> : null}
          {run ? <G><Path d="M272 204 Q292 194 312 204" stroke="#E5383B" strokeWidth={7} strokeLinecap="round" fill="none" /><Path d="M326 200 q5 7 0 11 q-5 -4 0 -11 M334 218 q5 7 0 11 q-5 -4 0 -11" fill="#6FC3E8" /></G> : null}
        </Piece>
      </Layer>
    </>
  );
}

const FIBERS = Array.from({ length: 19 }, (_, i) => {
  const ring = i === 0 ? 0 : i < 7 ? 1 : 2;
  const a = ring === 1 ? (i * Math.PI) / 3 : (i * Math.PI) / 6;
  return { x: Math.cos(a) * ring * 19, y: Math.sin(a) * ring * 19 };
});
// Sliders: muscle teams the brain wakes, size of each fiber.
export function Muscle(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const teams = part(props, 0);
  const loop = useLoop(!still, 3200);
  const spark = useLoop(!still, lerp(2400, 900, teams));
  const strain = useLoop(!still, 480);
  const arms = useSpring(lerp(0.55, 1.35, level), still, { tension: 90, friction: 5 });
  // The hands rise with the effort, so the finger can lift the load.
  const top = mood === "low" ? 138 : 116;
  const hand = MUSCLE_HAND(teams);
  const lift = useSpring(hand - 112, still, { tension: 120, friction: 8 });
  const reach = useSpring((206 - hand) / (206 - top), still, { tension: 120, friction: 8 });
  const lit = Math.round(lerp(2, 19, teams));
  const fat = lerp(6, 10, part(props, 1));
  return (
    <>
      <Backdrop id="muscle-gym" stops={["#BFE3C4", "#E3F1CF", "#FFF1CC"]}>
        <Path d="M-500 254 H860 V300 H-500 Z" fill="#C98B5E" /><Path d="M-500 254 H860" stroke="#8C5937" strokeWidth={4} /><Path d="M210 254 v-22 h-6 v-16 h6 v-6 h8 v44 M242 254 v-44 h8 v6 h6 v16 h-6 v22 M218 224 h24" fill="#51607A" stroke="#51607A" strokeWidth={5} strokeLinejoin="round" />
      </Backdrop>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={sway(strain, mood === "high" ? 1.4 : 0)}>
        <Layer x={0} y={0} w={W} h={SCENE_H} dy={Animated.add(lift, sway(loop, 2.5))}>
          <Piece x={22} y={34} w={160} h={82}>
            {mood === "low" ? <G><Ellipse cx={102} cy={96} rx={13} ry={17} fill="#FFF6E3" stroke="#C9AE72" strokeWidth={2.5} /><Path d="M94 90 q3 -8 8 -8" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" /></G> : null}
            {mood === "good" ? <G><Path d="M70 112 V74 Q70 54 102 54 Q134 54 134 74 V112 Z" fill="#3D7EC8" stroke="#1F4A80" strokeWidth={3} /><Path d="M88 56 Q88 42 102 42 Q116 42 116 56" stroke="#1F4A80" strokeWidth={5} fill="none" /><Rect x={80} y={84} width={44} height={22} rx={5} fill="#5FA3E6" stroke="#1F4A80" strokeWidth={2.5} /><Path d="M98 94 h8" stroke="#FFD166" strokeWidth={5} strokeLinecap="round" /></G> : null}
            {mood === "high" ? <G><Rect x={36} y={44} width={132} height={69} rx={4} fill="#D69A5B" stroke="#7A4A2E" strokeWidth={4} /><Path d="M36 66 H168 M92 44 V66 H112 V44" stroke="#7A4A2E" strokeWidth={3} fill="#F0D3A0" /><Face x={102} y={88} s={16} look="asleep" /></G> : null}
          </Piece>
        </Layer>
        <Piece x={12} y={106} w={180} h={110} pivot={[102, 206]} scaleY={reach}>
          <Path d={mood === "low" ? "M84 206 Q58 196 72 168 L92 138 M120 206 Q146 196 132 168 L112 138" : "M82 206 Q40 190 48 158 L66 116 M122 206 Q164 190 156 158 L138 116"} stroke="#C97B2F" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Path d={mood === "low" ? "M84 206 Q58 196 72 168 L92 138 M120 206 Q146 196 132 168 L112 138" : "M82 206 Q40 190 48 158 L66 116 M122 206 Q164 190 156 158 L138 116"} stroke="#F6A04D" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Piece>
        <Piece x={12} y={160} w={180} h={106}>
          <Cat x={102} y={258} s={1.45} look={feel(mood, "calm", "happy", "worried")} />
          <Path d="M80 190 Q102 180 124 190" stroke="#E5383B" strokeWidth={7} fill="none" strokeLinecap="round" />
        </Piece>
        {[54, 150].map((x) => <Piece key={x} x={x - 30} y={148} w={60} h={60} scale={arms}><Ellipse cx={x} cy={178} rx={17} ry={21} fill="#F6A04D" stroke="#C97B2F" strokeWidth={2.5} /><Path d={`M${x - 7} 170 Q${x} 162 ${x + 8} 168`} stroke="#FFD9A8" strokeWidth={4} strokeLinecap="round" fill="none" /></Piece>)}
      </Layer>
      {/* Inside the muscle: awake fibers glow, and each one can be thick or thin. */}
      <Piece x={214} y={80} w={136} h={136}>
        <Circle cx={282} cy={148} r={62} fill="#7D1A2C" stroke="#fff" strokeWidth={5} />
        {FIBERS.map(({ x, y }, i) => <G key={i}><Circle cx={282 + x} cy={148 + y} r={fat} fill={i < lit ? "#FF5A5F" : "#A8525E"} stroke={i < lit ? "#FFD166" : "#7D1A2C"} strokeWidth={2.2} /></G>)}
      </Piece>
      <Piece x={196} y={44} w={100} h={74}><Path d="M226 58 Q256 54 262 92" stroke="#F2A516" strokeWidth={4} strokeDasharray="3 8" strokeLinecap="round" fill="none" /><Path transform="translate(212 62) scale(0.17) translate(-180 -130)" d="M100 156 Q80 142 92 120 Q88 96 114 90 Q124 66 152 74 Q172 58 194 72 Q224 62 236 86 Q264 92 262 118 Q280 138 260 158 Q256 184 226 182 Q206 200 180 190 Q152 202 134 184 Q104 184 100 156 Z" fill="#FF9FB0" stroke="#B84A68" strokeWidth={12} /></Piece>
      <Stream loop={spark} count={4} show={Math.ceil(teams * 4)} w={20} h={20} from={() => [226, 60]} to={(i) => [252 + i * 9, 104]}>{() => <Path d="M2 -9 L-5 1 H0 L-2 9 L6 -2 H1 Z" fill="#FFD23F" stroke="#9C6B12" />}</Stream>
      {mood === "high" && !still ? <Splash x={102} y={80} colors={["#FFD166", "#FF5A5F", "#fff"]} reach={110} /> : null}
    </>
  );
}

const LIDS = "M50 174 Q104 104 170 104 Q236 104 290 174 Q236 240 170 240 Q104 240 50 174 Z";
// Sliders: light around you, pupil width.
export function Eye(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const light = part(props, 0);
  const loop = useLoop(!still, 3600);
  const pupil = useSpring(lerp(0.36, 1, part(props, 1)), still);
  const day = useGlide(light ** 0.4, still);
  const lamp = useSpring(lerp(0.35, 1.25, light), still);
  const seen = { low: 0.8 - level * 0.9, good: 0, high: 0.62 + (level - 0.66) * 0.7 }[mood];
  return (
    <>
      <Backdrop id="eye-dark" stops={["#1B2150", "#343A78", "#51508E"]} />
      <Backdrop id="eye-light" stops={["#8FD6F5", "#D9F1F3", "#FFF0C2"]} opacity={day} />
      <Glow id="eye-lamp" x={306} y={62} r={104} color="#FFF3B0" scale={lamp} />
      <Piece x={266} y={-4} w={80} h={100}><Path d="M306 -4 V26" stroke="#51607A" strokeWidth={5} /><Path d="M292 40 Q290 24 306 24 Q322 24 320 40 Z" fill="#51607A" /><Circle cx={306} cy={58} r={22} fill={blend("#C9C39A", "#FFF6B8", light)} stroke="#9C8A3C" strokeWidth={2.5} /></Piece>
      <Piece x={42} y={98} w={256} h={150}>
        <Path d={LIDS} fill="#fff" /><Circle cx={170} cy={172} r={59} fill="#4B8F3C" /><Circle cx={170} cy={172} r={50} fill="#79C255" />{Array.from({ length: 20 }, (_, i) => <Path key={i} transform={`rotate(${i * 18} 170 172)`} d="M170 118 V140" stroke="#4B8F3C" strokeWidth={4} strokeLinecap="round" />)}
      </Piece>
      <Piece x={122} y={124} w={96} h={96} pivot={[170, 172]} scale={pupil}><Circle cx={170} cy={172} r={45} fill="#14142B" /></Piece>
      <Piece x={140} y={138} w={34} h={34}><Circle cx={156} cy={156} r={10} fill="#fff" /></Piece>
      {/* The lids close in when the light dazzles. */}
      {mood === "high" ? <Piece x={42} y={98} w={256} h={150}><Path d="M50 174 Q104 104 170 104 Q236 104 290 174 Q236 146 170 146 Q104 146 50 174 Z M50 174 Q104 240 170 240 Q236 240 290 174 Q236 208 170 208 Q104 208 50 174 Z" fill="#F3B98B" stroke="#8C4F2E" strokeWidth={4} strokeLinejoin="round" /></Piece> : null}
      <Piece x={30} y={72} w={284} h={186}><Path d={LIDS} fill="none" stroke="#6B3A22" strokeWidth={7} strokeLinejoin="round" /><Path d="M74 144 l-14 -13 M102 122 l-10 -17 M136 108 l-4 -20 M206 108 l5 -20 M238 122 l11 -16 M266 144 l14 -12" stroke="#6B3A22" strokeWidth={6} strokeLinecap="round" /></Piece>
      <Stream loop={loop} count={6} show={Math.max(1, light * 6)} w={16} h={16} from={(i) => [290 - (i % 3) * 6, 74]} to={(i) => [176 + (i % 4) * 9, 158]}>{() => <><Circle r={6} fill="#fff" /><Circle r={4} fill="#FFD23F" /></>}</Stream>
      {/* What this eye sees. */}
      <Piece x={4} y={196} w={104} h={102}>
        <Defs><ClipPath id="eye-view"><Rect x={10} y={204} width={90} height={88} rx={16} /></ClipPath></Defs>
        <G clipPath="url(#eye-view)"><Rect x={10} y={204} width={90} height={88} fill="#8FD6F5" /><Cloud x={34} y={222} s={0.4} /><Path d="M10 270 Q54 256 100 270 V292 H10 Z" fill="#6FB865" /><CatHead x={55} y={256} s={0.95} look={feel(mood, "calm", "happy", "calm")} />{mood === "good" ? null : <Rect x={10} y={204} width={90} height={88} fill={mood === "low" ? "#0C1030" : "#FFFDF0"} opacity={Math.min(0.92, Math.max(0.35, seen))} />}</G>
        <Rect x={10} y={204} width={90} height={88} rx={16} fill="none" stroke="#fff" strokeWidth={5} />
      </Piece>
    </>
  );
}
