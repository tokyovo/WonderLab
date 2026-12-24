import { memo, type ComponentType } from "react";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { Art, blend, clamp, Layer, Repeat, scatter, Strip, W, WIDE } from "../kit.tsx";
import { sway, useGlide, useReducedMotion, useSpring, type Num } from "../motion.ts";
import { House } from "./cast.tsx";
import { Cloud, Face, Glow, Piece, pulse, Shade } from "./paint.tsx";

type Look = "packed" | "loose" | "spread" | "burst";
type PlaceProps = { readonly heat: number; readonly stage: number; readonly look: Look; readonly color: string; readonly loop: Num; readonly reducedMotion: boolean };
export type GrainProps = { readonly index: number; readonly stage: number; readonly color: string; readonly reducedMotion: boolean };
export type ParticlePlace = {
  // Without one, the particles sit in the kitchen pot.
  readonly Back?: ComponentType<PlaceProps>;
  readonly Front?: ComponentType<PlaceProps>;
  // How many of the 24 particles to show, and their colour. Default: all, in the stage colour.
  readonly count?: (stage: number) => number;
  readonly grain?: string;
  // Draws one particle around (0, 0). Without it, a particle is a shiny ball.
  readonly Grain?: ComponentType<GrainProps>;
  // The furthest a particle may shake from its rest and stay inside the picture.
  readonly shake: number;
  // Where particle i of 24 rests.
  readonly home: (look: Look, i: number, stage: number) => readonly [number, number];
};
const H = 310;
const COUNT = 24;
const MID = { x: 156, y: 164 };
// Evenly filled oval, like the seeds of a sunflower. The order is mixed, so any
// smaller number of particles still spreads over the whole oval.
const seed = (i: number, rx: number, ry: number, x = MID.x, y = MID.y): readonly [number, number] => {
  const n = (i * 7 + 11) % COUNT;
  const r = Math.sqrt((n + 0.5) / COUNT);
  return [x + rx * r * Math.cos(n * 2.4), y + ry * r * Math.sin(n * 2.4)];
};

const STARS = scatter(34, W, H, 23);
const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
// The centre of a star: gravity squeezes the gas, and it lights up when hot.
const Star = memo(function Star({ heat, look, color, loop, reducedMotion: still }: PlaceProps) {
  const lit = useGlide(look === "burst" ? 1 : heat * 0.45, still);
  const rim = look === "loose" ? "#241A4A" : "#D1420F";
  const rays = useSpring(look === "burst" ? 1 : 0.6, still, { friction: 5 });
  return (
    <>
      <Night />
      <Glow id={`star-glow-${color.slice(1)}`} x={MID.x} y={MID.y} r={150} color={color} opacity={lit} scale={pulse(loop, 0.04)} />
      <Art x={MID.x - 132} y={MID.y - 132} w={264} h={264} origin={[-132, -132]} opacity={lit} scale={rays} rotate={sway(loop, 4)}>
        {RAYS.map((a) => <Path key={a} transform={`rotate(${a})`} d="M-12 -104 Q0 -112 0 -130 Q0 -112 12 -104 Z" fill="#FFE27A" />)}
      </Art>
      <Ball color={color} rim={rim} />
    </>
  );
});
const Ball = memo(function Ball({ color, rim }: { color: string; rim: string }) {
  return (
      <Art x={MID.x - 112} y={MID.y - 112} w={224} h={224} origin={[-112, -112]}>
        <Circle r={109} fill={blend(color, rim, 0.55)} /><Circle r={90} fill={blend(color, rim, 0.28)} /><Circle r={68} fill={color} /><Circle r={44} fill={blend(color, "#FFFFFF", 0.35)} />
        <Path d="M-86 -44 q18 -22 34 -8 M60 62 q20 -4 24 -26 M-70 62 q14 14 32 8 M48 -82 q22 8 26 26" stroke={blend(color, "#ffffff", 0.4)} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      </Art>
  );
});
const Night = memo(function Night() {
  return <Art h={H}><Shade id="star-space" stops={["#0B0F2E", "#231A52", "#3A2368"]} /><Rect {...WIDE} height={H} fill="url(#star-space)" /><G fill="#fff"><Repeat>{STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.7 + r * 1.2} opacity={0.4 + r * 0.5} />)}</Repeat></G></Art>;
});

// How far the dough has risen in each stage, from 0 to 1.
const RISE = [0, 0.18, 0.85, 1, 1, 1] as const;
const crust = (stage: number) => 176 - 74 * (RISE[stage] ?? 1);
// A loaf cut open in its tin. Cold is a fridge, hot is an oven.
const LoafBack = memo(function LoafBack({ heat, stage, color, loop, reducedMotion: still }: PlaceProps) {
  const cold = useGlide(stage === 0 ? 1 : 0, still);
  const hot = useGlide(clamp((heat - 0.35) * 1.8, 0, 1), still);
  const rise = useSpring((264 - crust(stage)) / 162, still, { friction: 5 });
  const baked = stage >= 5;
  return (
    <>
      <Kitchen />
      {heat < 0.3 ? <Art h={H} opacity={cold}><Rect {...WIDE} height={H} fill="#CFEAF7" /><Path d="M-500 92 H860 M-500 286 H860" stroke="#8FBFD6" strokeWidth={6} /><Path d="M120 30 l10 10 m0 -10 l-10 10 M125 27 v16 M250 40 l10 10 m0 -10 l-10 10 M255 37 v16" stroke="#fff" strokeWidth={3} strokeLinecap="round" /></Art> : null}
      {heat > 0.3 ? <Art h={H} opacity={hot}><Shade id="loaf-oven" stops={["#5B2B22", "#A8431F", "#FF9A3D"]} /><Rect {...WIDE} height={H} fill="url(#loaf-oven)" /><Path d="M-500 288 H860" stroke="#2F1A18" strokeWidth={7} /><Path d="M12 300 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke="#FFD24A" strokeWidth={5} fill="none" strokeLinecap="round" /></Art> : null}
      <Piece x={34} y={90} w={244} h={178} pivot={[156, 264]} scaleY={rise}>
        <Path d="M76 262 L58 150 Q36 104 92 104 Q156 92 220 104 Q276 104 254 150 L236 262 Z" fill={color} stroke={baked ? "#8A4E1C" : blend(color, "#8A5A2B", 0.45)} strokeWidth={baked ? 8 : 4} strokeLinejoin="round" />
      </Piece>
      {baked ? <Art x={96} y={56} w={120} h={48} origin={[96, 56]} dy={sway(loop, 3)}><Path d="M124 98 q-10 -12 0 -20 t0 -18 M156 98 q-10 -12 0 -20 t0 -18 M188 98 q-10 -12 0 -20 t0 -18" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></Art> : null}
    </>
  );
});
const Kitchen = memo(function Kitchen() {
  return <Art h={H}><Rect {...WIDE} height={H} fill="#FFE9CB" /><Path d="M24 24 H96 V84 H24 Z" fill="#BFE6F5" stroke="#B98B5E" strokeWidth={6} /><Path d="M60 24 V84 M24 54 H96" stroke="#B98B5E" strokeWidth={4} /><Rect {...WIDE} y={284} height={26} fill="#B98B5E" /><Rect {...WIDE} y={284} height={6} fill="#DDB487" /></Art>;
});
const LoafFront = memo(function LoafFront({ stage }: PlaceProps) {
  const look = (["asleep", "sleepy", "happy", "dizzy", "dizzy", "happy"] as const)[stage] ?? "happy";
  return (
    <Art x={40} y={216} w={232} h={72} origin={[40, 216]}>
      <Path d="M48 222 H264 L252 278 Q250 284 242 284 H70 Q62 284 60 278 Z" fill="#7C8BA0" stroke="#4A586C" strokeWidth={4} strokeLinejoin="round" /><Path d="M44 222 H268" stroke="#A9B7C9" strokeWidth={9} strokeLinecap="round" /><Face x={156} y={250} s={17} look={look} />
    </Art>
  );
});

// One leaf on its twig. The sky goes from summer blue to autumn gold.
const Leaf = memo(function Leaf({ heat, color, reducedMotion: still }: PlaceProps) {
  const summer = useGlide(heat, still);
  return <><Season sky="#FFDDA6" far="#D98F3D" near="#B86A2B" /><Layer x={0} y={0} w={W} h={H} opacity={summer}><Season sky="#A8DDF0" far="#79B968" near="#4F9950" /></Layer><Blade color={color} /></>;
});
const Season = memo(function Season({ sky, far, near }: { sky: string; far: string; near: string }) {
  return (
    <>
      <Strip y={0} h={H} color={sky} /><Layer x={20} y={38} w={48} h={48} style={{ borderRadius: 99, backgroundColor: "#FFF1B8" }} />
      <Art y={222} h={88} origin={[0, 222]}><Path d="M-500 262 H0 Q90 226 180 250 T360 240 H860 V310 H-500 Z" fill={far} /><Path d="M-500 286 H0 Q120 262 220 280 T360 272 H860 V310 H-500 Z" fill={near} /></Art>
    </>
  );
});
const Blade = memo(function Blade({ color }: { color: string }) {
  const vein = blend(color, "#FFF6C8", 0.45);
  return (
    <Art x={12} y={26} w={286} h={250} origin={[12, 26]}>
      <Path d="M290 34 Q262 46 246 72" stroke="#6E4A2E" strokeWidth={11} fill="none" strokeLinecap="round" /><Path d="M250 68 Q238 82 228 98" stroke={blend(color, "#6E4A2E", 0.5)} strokeWidth={7} strokeLinecap="round" fill="none" />
      <Path d="M236 88 L222 78 L212 86 L196 70 L182 80 L162 68 L148 82 L126 76 L114 94 L92 94 L84 114 L64 120 L62 142 L46 154 L52 178 L40 194 L54 212 L48 238 L20 268 L58 262 L78 264 L94 254 L116 262 L132 250 L154 254 L168 238 L190 240 L202 222 L222 218 L228 198 L246 188 L244 168 L258 152 L248 134 L254 114 L240 106 Z" fill={color} stroke={blend(color, "#3A2A10", 0.4)} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M232 94 Q140 160 34 258 M190 124 L150 90 M190 124 L236 150 M150 154 L98 110 M150 154 L212 202 M108 190 L66 156 M108 190 L160 234" stroke={vein} strokeWidth={5} fill="none" strokeLinecap="round" />
    </Art>
  );
});

// A water bear in a drop of water on moss. Without water it folds up small.
const WaterBear = memo(function WaterBear({ heat, stage, color, loop, reducedMotion: still }: PlaceProps) {
  const plump = useSpring([0.5, 0.68, 0.88, 1][stage] ?? 1, still, { friction: 6 });
  const legs = useSpring([0, 0.35, 0.85, 1][stage] ?? 1, still, { friction: 6 });
  const drop = useGlide(clamp(heat * 1.2, 0, 1), still);
  const dark = blend(color, "#2C2440", 0.4);
  const walk = stage === 3 ? 7 : stage === 2 ? 2 : 0;
  return (
    <>
      <Moss />
      <Art x={6} y={34} w={284} h={236} origin={[6, 34]} opacity={drop} scale={pulse(loop, 0.01)}><Path d="M148 38 Q276 40 284 154 Q284 264 148 266 Q12 264 12 154 Q20 40 148 38 Z" fill="#BDEBFA" stroke="#fff" strokeWidth={5} opacity={0.8} /><Path d="M46 104 Q62 68 100 58" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></Art>
      <Layer x={0} y={0} w={W} h={H} scale={plump} style={{ transformOrigin: "43% 54%" }}>
        {[0, 1].map((pair) => (
          <Piece key={pair} x={54} y={204} w={190} h={52} pivot={[149, 204]} scaleY={legs} rotate={sway(loop, walk, pair / 2, 2)}>
            {[80 + pair * 38, 156 + pair * 38].map((x) => <G key={x}><Path d={`M${x - 13} 200 V232 Q${x} 246 ${x + 13} 232 V200 Z`} fill={color} stroke={dark} strokeWidth={3.5} /><Path d={`M${x - 8} 238 v8 M${x} 240 v9 M${x + 8} 238 v8`} stroke={dark} strokeWidth={3.5} strokeLinecap="round" /></G>)}
          </Piece>
        ))}
        <Piece x={196} y={98} w={94} h={104} pivot={[208, 155]} scale={legs}><Path d="M206 112 Q256 96 272 134 Q286 136 284 152 Q282 166 270 166 Q254 196 206 188 Z" fill={blend(color, "#ffffff", 0.18)} stroke={dark} strokeWidth={4} /><Ellipse cx={279} cy={151} rx={5} ry={8} fill={dark} /><Face x={244} y={142} s={17} look={stage === 3 ? "happy" : stage === 2 ? "sleepy" : "asleep"} /></Piece>
        <Art x={40} y={88} w={186} h={134} origin={[40, 88]}><Path d="M44 156 Q42 98 104 92 Q178 86 216 116 Q230 158 214 196 Q176 224 104 218 Q46 212 44 156 Z" fill={color} stroke={dark} strokeWidth={4.5} /><Path d="M92 96 Q80 156 94 216 M134 92 Q124 156 136 218 M178 98 Q170 156 178 212" stroke={dark} strokeWidth={3.5} fill="none" opacity={0.55} /></Art>
      </Layer>
    </>
  );
});
const BearFront = memo(function BearFront({ stage }: PlaceProps) {
  return stage === 0 ? <Art x={104} y={130} w={76} h={54} origin={[104, 130]}><Face x={142} y={156} s={15} look="asleep" /></Art> : null;
});
const TUFTS = scatter(26, 300, 34, 9);
const Moss = memo(function Moss() {
  return <Art h={H}><Shade id="bear-moss" stops={["#E9F3C9", "#BFDD94", "#7DB265"]} /><Rect {...WIDE} height={H} fill="url(#bear-moss)" /><Path d="M-500 262 H0 Q90 244 180 258 T360 250 H860 V310 H-500 Z" fill="#4F8F47" /><G stroke="#3B7238" strokeWidth={4} strokeLinecap="round" fill="none"><Repeat>{TUFTS.map(({ x, y, r }, i) => <Path key={i} d={`M${10 + x * 1.1} ${272 + y} q-2 -10 -8 -14 m8 14 q0 -12 1 -${Math.round(16 + r * 8)} m-1 0 m0 ${Math.round(16 + r * 8)} q3 -10 9 -13`} />)}</Repeat></G></Art>;
});

const POPPED = 3;
const KERNEL = "M0 -14 Q13 -6 11 6 Q8 14 0 14 Q-8 14 -11 6 Q-13 -6 0 -14 Z";
const PUFF = "M-6 -25 Q8 -33 15 -20 Q30 -20 28 -5 Q34 8 20 15 Q15 29 1 23 Q-13 31 -18 16 Q-33 12 -27 -3 Q-30 -19 -16 -18 Q-14 -24 -6 -25 Z";
// A kernel, and the lumpy white puff it turns into, with its broken shell showing.
const Corn = memo(function Corn({ index, stage, color, reducedMotion: still }: GrainProps) {
  const popped = stage >= POPPED;
  const open = useSpring(popped ? 1 : 0.35, still, { tension: 90 + (index % 5) * 25, friction: 5 });
  if (!popped)
    return (
      <Art x={-17} y={-17} w={34} h={34} origin={[-17, -17]}>
        <G transform={`rotate(${index * 47})`}><Path d={KERNEL} fill={color} stroke={blend(color, "#5B2B0E", 0.5)} strokeWidth={2.5} /><Path d="M-4 -9 Q-8 -3 -7 4" stroke="#FFF3C4" strokeWidth={3} strokeLinecap="round" fill="none" /><Path d="M0 -14 L4 -7 H-4 Z" fill="#FFF3C4" /></G>
      </Art>
    );
  return (
    <Art x={-36} y={-36} w={72} h={72} origin={[-36, -36]} scale={open}>
      <G transform={`rotate(${index * 67})`}>
        <Path d={PUFF} fill="#FFFDF4" stroke="#C99A4B" strokeWidth={2.5} strokeLinejoin="round" />
        <Path d="M-20 10 Q-8 20 -2 12 Q8 24 17 9 Q14 24 1 20 Q-13 27 -20 10 Z M12 -14 Q24 -14 23 -3 Q18 -8 12 -14 Z" fill="#F6DFA6" />
        <Path d="M-14 -11 Q-6 -5 -12 2 M9 -17 Q4 -9 12 -5 M4 9 Q10 4 17 6" stroke="#E0BE78" strokeWidth={2.5} strokeLinecap="round" fill="none" />
        <Path d="M-7 -3 Q0 -11 7 -3 Q5 5 -1 5 Q-7 4 -7 -3 Z" fill="#B8651B" /><Path d="M-3 -3 Q0 -6 4 -3" stroke="#F0A94A" strokeWidth={2} strokeLinecap="round" fill="none" />
      </G>
    </Art>
  );
});
// Kernels lie on the bottom of the pot. Popped, 16 fill it to the brim and 8 fly out.
const FLYING = [[34, 96], [66, 44], [104, 72], [128, 24], [170, 58], [206, 22], [262, 100], [30, 168]] as const;
function corn(look: Look, i: number): readonly [number, number] {
  if (look !== "burst") {
    const row = Math.floor(i / 8);
    return [76 + (i % 8) * 23 + (row % 2) * 6, 236 - row * 21];
  }
  const flying = i % 3 === 0 ? FLYING[i / 3] : undefined;
  if (flying) return flying;
  const n = i - Math.floor(i / 3) - 1;
  const row = Math.floor(n / 4);
  return [83 + (n % 4) * 48 + (row % 2) * 8, 224 - row * 40];
}

// Gravity pulls the gas in as the star forms.
const GATHER: Record<Look, number> = { loose: 96, packed: 96, spread: 74, burst: 62 };

export const PARTICLE_PLACES: Record<"star" | "loaf" | "leaf" | "waterbear" | "popcorn", ParticlePlace> = {
  popcorn: { Grain: Corn, shake: 5, home: corn },
  star: { Back: Star, shake: 20, home: (look, i) => seed(i, GATHER[look], GATHER[look]) },
  loaf: { Back: LoafBack, Front: LoafFront, shake: 5, count: (stage) => [5, 9, 24][stage] ?? 24, grain: "#FFF6DF", home: (_, i, stage) => seed(i, 78, (216 - crust(stage) - 12) / 2, 156, (216 + crust(stage)) / 2 + 4) },
  leaf: { Back: Leaf, shake: 4, count: (stage) => [0, 5, 14, 24][stage] ?? 24, grain: "#2E8B3A", home: (_, i) => seed(i, 82, 66, 152, 166) },
  waterbear: { Back: WaterBear, Front: BearFront, shake: 5, count: (stage) => [2, 6, 14, 22][stage] ?? 22, grain: "#8FE0FF", home: (_, i, stage) => { const s = [0.5, 0.68, 0.88, 1][stage] ?? 1; return seed(i, 70 * s, 48 * s, 155 - 22 * s, 167 - 11 * s); } },
};

// The top of the mix, half its width, and how far down a swirl may reach. All
// are in scene units.
export type MixSurface = { readonly y: number; readonly half: number; readonly depth?: number };
// `icons` are the ingredients dropped in so far.
export type MixPlace = { readonly Backdrop: ComponentType<{ readonly icons?: readonly string[] }>; readonly Contents: ComponentType<{ readonly color: string; readonly icons: readonly string[] }>; readonly surface: MixSurface };
const FLOOR = 250;
const HILLS = "M-500 214 H0 Q50 178 104 204 T214 198 T360 206 H860 V250 H-500 Z";
// The contents rock when something drops in. What spans the whole picture is
// drawn this much wider on both sides, so no edge ever shows.
const OVER = 30;

const PolarNight = memo(function PolarNight() {
  return <Art h={FLOOR}><Shade id="mix-polar" stops={["#070B26", "#16245A", "#2E4A86"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-polar)" /><G fill="#fff"><Repeat>{STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y * 0.6} r={0.7 + r * 1.2} opacity={0.4 + r * 0.5} />)}</Repeat></G><Path d={HILLS} fill="#DCE9F7" /><Path d="M-500 232 H0 Q90 212 180 228 T360 222 H860 V250 H-500 Z" fill="#B7CBE6" /><Path d="M296 214 l12 -30 l12 30 Z M314 220 l14 -38 l14 38 Z" fill="#1D3B4F" /><House x={54} y={216} s={0.8} /></Art>;
});
// The aurora takes the colour of the mix. With no mix it is as dark as the sky.
// With more than one gas, each one lights its own height: red on top, green in
// the middle, pink along the hem.
const Aurora = memo(function Aurora({ color, icons }: { color: string; icons: readonly string[] }) {
  const mixed = icons.includes("☀️") && icons.length > 2;
  const top = mixed && icons.includes("🎈") ? "#D7263D" : color;
  const middle = mixed && icons.includes("🫧") ? "#4DE38A" : color;
  const hem = mixed && icons.includes("🌬️") ? "#FF7FD0" : undefined;
  // Dark colours mean no aurora yet, so the rays stay dark as well.
  const dark = [1, 3, 5].every((at) => parseInt(color.slice(at, at + 2), 16) < 90);
  const glow = dark ? color : blend(color, "#ffffff", 0.3);
  return (
    <Art x={-OVER} y={20} w={W + OVER * 2} h={166} origin={[-OVER, 20]}>
      <Path d="M-500 72 H-4 Q44 34 92 66 T186 62 T280 54 T364 60 H860 V158 H364 Q320 126 280 152 T186 166 T92 160 T-4 172 H-500 Z" fill={top} opacity={mixed ? 0.8 : 0.55} /><Path d="M-500 104 H-4 Q44 70 92 100 T186 96 T280 88 T364 96 H860 V160 H364 Q320 130 280 156 T186 168 T92 162 T-4 174 H-500 Z" fill={middle} opacity={0.75} />
      <Path d="M20 72 V164 M50 58 V158 M80 66 V160 M112 74 V166 M146 74 V168 M178 66 V168 M210 54 V164 M244 52 V160 M278 56 V152 M310 66 V146 M340 66 V150" stroke={glow} strokeWidth={5} strokeLinecap="round" opacity={0.35} />
      <Path d="M-500 172 H-4 Q44 144 92 160 T186 166 T280 152 T364 158 H860" stroke={hem ?? glow} strokeWidth={hem ? 14 : 5} fill="none" opacity={0.8} />
    </Art>
  );
});

const LANTERNS = [[22, 47, "#FF6B4A"], [66, 62, "#FFC94D"], [112, 68, "#FF8FA3"], [248, 68, "#FFC94D"], [294, 62, "#FF6B4A"], [338, 47, "#FF8FA3"]] as const;
const Boat = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <G transform={`translate(${x} ${y}) scale(${s})`}><Ellipse cy={13} rx={34} ry={4} fill="#FFC94D" opacity={0.35} /><Path d="M-20 -4 V-18 Q0 -30 20 -18 V-4 Z" fill="#B9803F" stroke="#5B3420" strokeWidth={2.5} /><Path d="M-38 -7 Q-22 -1 0 -1 T38 -7 Q30 11 16 11 H-16 Q-30 11 -38 -7 Z" fill="#7A4628" stroke="#3E2115" strokeWidth={2.5} strokeLinejoin="round" /><Circle cx={29} cy={-15} r={5.5} fill="#FFD977" /><Path d="M29 -9 V-4" stroke="#3E2115" strokeWidth={2} /></G>
);
// A river on a festival night, with lanterns overhead and on the water.
const Festival = memo(function Festival() {
  return (
    <Art h={FLOOR}>
      <Shade id="mix-festival" stops={["#101A4C", "#47336F", "#B85F75"]} /><Rect {...WIDE} height={172} fill="url(#mix-festival)" />
      <G fill="#fff"><Repeat>{STARS.slice(0, 16).map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y * 0.34} r={0.7 + r} opacity={0.6} />)}</Repeat></G>
      <Path d="M-500 172 V142 H0 Q50 112 100 138 T200 132 T300 134 T360 128 H860 V172 Z" fill="#3A2B5E" />
      <Rect {...WIDE} y={166} height={FLOOR - 166} fill="#27346F" /><Path d="M8 186 h40 M296 182 h52 M70 206 h26 M268 214 h44 M20 236 h46 M306 240 h36" stroke="#5E6BB0" strokeWidth={3} strokeLinecap="round" />
      <Path d="M-740 28 Q-556 82 -372 28 Q-188 82 -4 28 Q180 82 364 28 Q548 82 732 28 Q916 82 1100 28" stroke="#E9C98F" strokeWidth={2.5} fill="none" />
      {LANTERNS.map(([x, y, fill]) => <G key={x}><Circle cx={x} cy={y} r={19} fill={fill} opacity={0.22} /><Ellipse cx={x} cy={y} rx={12} ry={10} fill={fill} /><Path d={`M${x - 5} ${y - 10} h10 M${x - 5} ${y + 10} h10 M${x} ${y + 11} v8`} stroke="#7A2F1C" strokeWidth={2.5} strokeLinecap="round" /></G>)}
      <Boat x={46} y={190} s={0.9} /><Boat x={318} y={196} s={0.8} />
      {[[24, 224], [74, 234], [292, 230], [338, 222]].map(([x = 0, y = 0]) => <G key={x}><Ellipse cx={x} cy={y + 3} rx={15} ry={4} fill="#FFC94D" opacity={0.35} /><Path d={`M${x - 10} ${y} q4 -9 6 -1 q4 -13 8 0 q2 -8 6 1 q-10 8 -20 0 Z`} fill="#FF9DB5" /><Circle cx={x} cy={y - 4} r={2.5} fill="#FFF0A8" /></G>)}
    </Art>
  );
});
// A paper firework shell resting in its launch tube. Both are cut open.
const Shell = memo(function Shell({ color }: { color: string }) {
  return (
    <Art x={84} y={70} w={192} h={180} origin={[84, 70]}>
      <Path d="M94 122 H266 V236 H94 Z" fill="#2B2238" /><Path d="M112 230 H248 V240 H112 Z" fill="#6E5A3C" />
      <Circle cx={180} cy={156} r={74} fill="#E9C48C" stroke="#A8763E" strokeWidth={4} /><Path d="M124 108 L236 108 M124 204 L236 204" stroke="#D9573F" strokeWidth={7} strokeLinecap="round" /><Circle cx={180} cy={156} r={62} fill={color} stroke="#A8763E" strokeWidth={4} />
      <Path d="M88 118 H106 V238 H88 Z M254 118 H272 V238 H254 Z" fill="#8A6B4A" stroke="#4E3825" strokeWidth={3} strokeLinejoin="round" /><Path d="M88 142 H106 M88 206 H106 M254 142 H272 M254 206 H272" stroke="#E0B04C" strokeWidth={7} />
      <Path d="M86 236 H274 V250 H86 Z" fill="#5E4129" stroke="#4E3825" strokeWidth={3} />
    </Art>
  );
});

const Daydream = memo(function Daydream() {
  return <Art h={FLOOR}><Shade id="mix-dream" stops={["#D9CCFF", "#F3D9F2", "#FFE8D2"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-dream)" /><Cloud x={52} y={46} s={0.9} opacity={0.8} /><Cloud x={312} y={70} s={1} opacity={0.8} /><Cloud x={40} y={202} s={1} opacity={0.6} /><Cloud x={326} y={212} s={0.8} opacity={0.6} /></Art>;
});
const Mind = memo(function Mind({ color }: { color: string }) {
  const fold = blend(color, "#3A1838", 0.35);
  return <Art x={56} y={30} w={248} h={212} origin={[56, 30]}><G transform="translate(180 128) scale(1.18) translate(-180 -128) translate(0 12)"><Path d="M100 156 Q80 142 92 120 Q88 96 114 90 Q124 66 152 74 Q172 58 194 72 Q224 62 236 86 Q264 92 262 118 Q280 138 260 158 Q256 184 226 182 Q206 200 180 190 Q152 202 134 184 Q104 184 100 156 Z" fill={blend(color, "#FF9FB0", 0.35)} stroke={fold} strokeWidth={4} /><Path d="M180 74 Q174 88 182 100 M114 92 Q128 92 130 106 Q144 100 150 110 M236 88 Q222 92 222 106 Q208 100 202 112 M96 124 Q108 122 112 132 M262 122 Q250 122 246 132 M136 182 Q138 170 150 170 M224 180 Q220 168 208 170" stroke={fold} strokeWidth={4.5} fill="none" strokeLinecap="round" /></G></Art>;
});

const Antarctica = memo(function Antarctica() {
  return <Art h={FLOOR}><Shade id="mix-polar-day" stops={["#8CC4E8", "#D5EDF7", "#F3FAFC"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-polar-day)" /><Path d="M-500 112 H0 L52 58 L92 96 L150 42 L214 104 L268 60 L312 94 L360 70 H860 V250 H-500 Z" fill="#9DB4CB" /><Path d="M52 58 L38 74 L54 72 L66 80 L70 74 Z M150 42 L130 62 L148 60 L162 72 L172 62 Z M268 60 L252 74 L268 72 L282 82 L284 72 Z" fill="#fff" /></Art>;
});
// A glacier. The hidden pool inside it leaks out at the front.
const Glacier = memo(function Glacier({ color }: { color: string }) {
  return (
    <Art x={-OVER} y={86} w={W + OVER * 2} h={FLOOR - 86} origin={[-OVER, 86]}>
      <Path d="M-500 104 H0 Q60 88 130 98 T262 96 Q296 100 300 130 L312 214 H860 V250 H-500 Z" fill="#EAF6FC" /><Path d="M-500 104 H0 Q60 88 130 98 T262 96 Q296 100 300 130 L304 158 Q240 128 160 130 T0 134 H-500 Z" fill="#fff" />
      <Path d="M40 142 V228 M286 140 L292 200 M92 226 L84 244 M250 214 L258 240" stroke="#A9D0E4" strokeWidth={5} strokeLinecap="round" />
      <Path d="M62 178 Q72 140 160 138 Q246 136 262 168 Q272 186 300 180 Q312 196 316 218 Q340 222 360 220 H860 V240 H360 Q300 244 294 214 Q256 224 180 222 Q70 220 62 178 Z" fill={color} stroke={blend(color, "#23465C", 0.35)} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M94 172 Q118 152 164 152 M306 194 Q312 214 330 226" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      <Path d="M-500 238 H0 Q120 226 220 236 T360 238 H860 V250 H-500 Z" fill="#C6DCE8" />
    </Art>
  );
});

const LeafInside = memo(function LeafInside() {
  return <Art h={FLOOR}><Rect {...WIDE} height={FLOOR} fill="#4F8F3F" /><G fill="#8CC96B" stroke="#CFE9A8" strokeWidth={6}><Repeat>{[[-46, -60], [70, -58], [192, -46], [314, -60], [-52, 74], [308, 74], [-48, 194], [72, 236], [194, 238], [312, 194]].map(([x, y], i) => <Rect key={i} x={x} y={y} width={112} height={112} rx={24} />)}</Repeat></G><G fill="#3F8B3A"><Repeat>{[[30, 26], [120, 20], [246, 24], [334, 24], [22, 110], [18, 164], [340, 110], [338, 160], [26, 226], [338, 226]].map(([x, y], i) => <Ellipse key={i} cx={x} cy={y} rx={12} ry={8} />)}</Repeat></G></Art>;
});
const LeafCell = memo(function LeafCell({ color }: { color: string }) {
  return <Art x={56} y={52} w={248} h={188} origin={[56, 52]}><Rect x={64} y={60} width={232} height={172} rx={34} fill={color} stroke="#E4F4C2" strokeWidth={11} /><Rect x={70} y={66} width={220} height={160} rx={29} fill="none" stroke={blend(color, "#1E4D1E", 0.4)} strokeWidth={3} /><G fill="#3E9A3B" stroke="#23672A" strokeWidth={3}>{[[104, 92], [150, 84], [248, 90], [94, 196], [146, 210], [214, 210], [264, 186]].map(([x, y], i) => <G key={i}><Ellipse cx={x} cy={y} rx={18} ry={10} /><Path d={`M${(x ?? 0) - 9} ${y} h18`} stroke="#A9DB7C" /></G>)}</G></Art>;
});

// The sea under an open sky. Night falls when the moon is dropped in.
const SeaSky = memo(function SeaSky({ icons }: { icons?: readonly string[] }) {
  const still = useReducedMotion();
  const night = useGlide(!icons || icons.includes("🌙") ? 1 : 0, still, 900);
  return (
    <>
      <Art h={FLOOR}><Shade id="mix-sea-day" stops={["#5FB8E8", "#BFE6F2", "#FFF0CC"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-sea-day)" /><Circle cx={296} cy={42} r={22} fill="#FFD75E" /><Cloud x={84} y={46} s={0.8} /><Cloud x={206} y={64} s={0.6} /></Art>
      <Art h={FLOOR} opacity={night}><Shade id="mix-sea-night" stops={["#050A22", "#101C4A", "#24386E"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-sea-night)" /><G fill="#fff"><Repeat>{STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y * 0.36} r={0.7 + r * 1.2} opacity={0.4 + r * 0.5} />)}</Repeat></G><Path d="M302 22 A24 24 0 1 0 316 62 A20 20 0 0 1 302 22 Z" fill="#FFF3CF" /></Art>
    </>
  );
});
const SWELL = "t52 0 ".repeat(27);
const Sea = memo(function Sea({ color }: { color: string }) {
  const crest = blend(color, "#ffffff", 0.45);
  const deep = blend(color, "#050A22", 0.45);
  return (
    <Art x={-OVER} y={92} w={W + OVER * 2} h={FLOOR - 92} origin={[-OVER, 92]}>
      <Path d={`M-550 112 q26 -10 52 0 ${SWELL} V250 H-550 Z`} fill={color} /><Path d={`M-550 112 q26 -10 52 0 ${SWELL}`} stroke={crest} strokeWidth={4} fill="none" />
      <Path d="M-500 200 H-30 Q60 178 150 200 T330 196 T390 200 H860 V250 H-500 Z" fill={deep} opacity={0.75} />
      <Path d="M20 148 q16 -8 32 0 M300 142 q18 -8 36 0 M44 184 q14 -7 28 0 M282 180 q16 -8 32 0 M150 226 q18 -8 36 0" stroke={crest} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
    </Art>
  );
});

const Belly = memo(function Belly() {
  return <Art h={FLOOR}><Shade id="mix-belly" stops={["#FFD9C7", "#FBB9A6", "#F09A8C"]} /><Rect {...WIDE} height={FLOOR} fill="url(#mix-belly)" /><Path d="M-500 60 H-10 Q40 74 44 126 T-10 214 H-500 Z M860 40 H370 Q318 66 322 126 T370 220 H860 Z" fill="#E7877E" opacity={0.6} /><Path d="M30 250 q0 -20 24 -20 h40 q18 0 18 20 M250 250 q0 -16 20 -16 h46 q18 0 18 16" stroke="#D9736C" strokeWidth={14} fill="none" strokeLinecap="round" /></Art>;
});
// The stomach, cut open. Food comes in at the top and leaves at the lower left.
const Stomach = memo(function Stomach({ color }: { color: string }) {
  const juice = blend(color, "#7A3A20", 0.18);
  return (
    <Art x={12} y={0} w={264} h={250} origin={[48, 0]}>
      <Path d="M190 -10 V34 Q192 58 214 52 Q286 34 296 108 Q302 190 236 222 Q176 246 124 214 Q98 200 86 216 L82 256 H54 V214 Q58 178 96 172 Q132 166 144 128 Q158 90 154 40 V-10 Z" fill="#F0768A" stroke="#A8324C" strokeWidth={5} strokeLinejoin="round" />
      <Path d="M172 60 Q188 74 214 68 Q270 52 280 110 Q284 180 230 206 Q178 228 134 200 Q112 186 96 192 Q144 178 158 134 Q170 98 172 60 Z" fill="#FFD3D0" />
      <Path d="M156 130 Q220 120 279 128 Q278 180 230 206 Q178 228 134 200 Q118 190 104 190 Q142 174 156 130 Z" fill={color} /><Path d="M156 130 Q220 120 279 128" stroke={juice} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M196 84 q12 8 24 0 t24 0 M170 12 V44" stroke="#F0A3A8" strokeWidth={6} fill="none" strokeLinecap="round" />
    </Art>
  );
});

export const MIX_PLACES: Record<"sky" | "shell" | "brain" | "ice" | "leafcell" | "nightsea" | "stomach", MixPlace> = {
  sky: { Backdrop: PolarNight, Contents: Aurora, surface: { y: 92, half: 130, depth: 84 } },
  shell: { Backdrop: Festival, Contents: Shell, surface: { y: 116, half: 58, depth: 80 } },
  brain: { Backdrop: Daydream, Contents: Mind, surface: { y: 106, half: 84, depth: 96 } },
  ice: { Backdrop: Antarctica, Contents: Glacier, surface: { y: 144, half: 88, depth: 72 } },
  leafcell: { Backdrop: LeafInside, Contents: LeafCell, surface: { y: 108, half: 92, depth: 104 } },
  nightsea: { Backdrop: SeaSky, Contents: Sea, surface: { y: 114, half: 130, depth: 120 } },
  stomach: { Backdrop: Belly, Contents: Stomach, surface: { y: 132, half: 42, depth: 78 } },
};
