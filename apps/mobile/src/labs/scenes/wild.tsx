import { Animated } from "react-native";
import { Circle, ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import { blend, Layer, Repeat, Strip, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { CatHead, House } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, GECKO, Glow, lerp, part, Piece, SCENE_H, Splash, Stream, Waves } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

// Sliders: feet on the wall, hairs that grip.
export function Gecko(props: SceneProps) {
  const { mood, reducedMotion: still, touching: { held, tug, order } } = props;
  const feet = 1 + Math.round(part(props, 0, 1) * 3);
  const grip = part(props, 1);
  const loop = useLoop(!still, 3000);
  const flail = useLoop(!still, 700);
  const slip = useLoop(!still && mood === "low" && held === null, 2200);
  const { x: cx, y: cy } = GECKO;
  const skin = "#7CCB4E";
  const dark = "#3E7F2A";
  const hairs = Math.round(lerp(1, 17, grip));
  const drop: Num | undefined = mood === "low" ? (still ? undefined : interpolate(slip, [0, 0.72, 0.9, 1], [-8, 32, 32, -8])) : undefined;
  return (
    <>
      <Backdrop id="gecko-wall" stops={["#FBE3BC", "#F6CF9C", "#EDB980"]}>
        <G stroke="#DDA76C" strokeWidth={3} opacity={0.65}><Repeat><Path d="M0 60 H360 M0 120 H360 M0 180 H360 M0 240 H360 M60 0 V60 M180 0 V60 M300 0 V60 M120 60 V120 M240 60 V120 M60 120 V180 M180 120 V180 M300 120 V180 M120 180 V240 M240 180 V240 M60 240 V300 M180 240 V300 M300 240 V300" /></Repeat></G>
        <Path d="M276 -4 V22" stroke="#6B4226" strokeWidth={3} /><Path d="M250 40 Q256 20 276 20 Q296 20 302 40 Z" fill="#E5383B" /><Circle cx={276} cy={44} r={10} fill="#FFF3B0" />
      </Backdrop>
      <Glow id="gecko-lamp" x={276} y={48} r={70} color="#FFE8A3" opacity={0.7} />
      {mood === "low" ? <Piece x={70} y={60} w={130} h={210}><Path d="M90 76 v96 M100 84 v82 M166 76 v96 M176 86 v78" stroke="#C98B52" strokeWidth={4} strokeLinecap="round" strokeDasharray="20 9" /></Piece> : null}
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={drop} rotate={mood === "low" ? sway(flail, 3) : 0}>
        <Piece x={cx - 60} y={cy + 28} w={130} h={128} pivot={[cx, cy + 40]} rotate={sway(loop, mood === "high" ? 4 : 9)}>
          <Path d={mood === "high" ? `M${cx} ${cy + 38} Q${cx - 8} ${cy + 66} ${cx} ${cy + 92}` : `M${cx} ${cy + 38} Q${cx - 24} ${cy + 70} ${cx + 4} ${cy + 88} Q${cx + 24} ${cy + 100} ${cx + 28} ${cy + 80}`} stroke={dark} strokeWidth={17} fill="none" strokeLinecap="round" />
          <Path d={mood === "high" ? `M${cx} ${cy + 38} Q${cx - 8} ${cy + 66} ${cx} ${cy + 92}` : `M${cx} ${cy + 38} Q${cx - 24} ${cy + 70} ${cx + 4} ${cy + 88} Q${cx + 24} ${cy + 100} ${cx + 28} ${cy + 80}`} stroke={skin} strokeWidth={12} fill="none" strokeLinecap="round" />
          {mood === "high" ? <G><Path d={`M${cx} ${cy + 94} Q${cx + 34} ${cy + 92} ${cx + 30} ${cy + 120} Q${cx + 22} ${cy + 148} ${cx - 8} ${cy + 144} Q${cx - 34} ${cy + 138} ${cx - 28} ${cy + 112} Q${cx - 22} ${cy + 96} ${cx} ${cy + 94} Z`} fill="#FFB52E" stroke="#C4701A" strokeWidth={3} /><Path d={`M${cx - 22} ${cy + 112} Q${cx - 28} ${cy + 136} ${cx - 6} ${cy + 143} Q${cx - 20} ${cy + 130} ${cx - 22} ${cy + 112} Z`} fill="#F25C3A" opacity={0.7} /><Path d={`M${cx + 3} ${cy + 94} q14 -14 26 -4 q-12 12 -26 4 Z`} fill="#3F9A57" /></G> : null}
        </Piece>
        {GECKO.feet.map(([side, dy], i) => {
          const on = order.indexOf(i) < feet;
          const { x: fx, y: fy } = GECKO.foot(i, on);
          // A pulled leg stretches like gum and turns toward the finger.
          const pull = held === `foot-${i}` ? { scaleX: interpolate(tug.x, [-60, 0, 60], side === 1 ? [0.6, 1, 2] : [2, 1, 0.6]), rotate: interpolate(tug.y, [-60, 60], [-55 * side, 55 * side]) } : null;
          return (
            <Piece key={i} x={cx - 90} y={cy + dy - 46} w={180} h={92} pivot={[cx + side * 18, cy + dy]} rotate={on ? 0 : sway(flail, 14, i * 0.3)} {...pull}>
              <Path d={`M${cx + side * 14} ${cy + dy} Q${cx + side * 40} ${cy + dy + 10} ${fx} ${fy}`} stroke={dark} strokeWidth={15} fill="none" strokeLinecap="round" /><Path d={`M${cx + side * 14} ${cy + dy} Q${cx + side * 40} ${cy + dy + 10} ${fx} ${fy}`} stroke={skin} strokeWidth={10} fill="none" strokeLinecap="round" />
              {[-64, -32, 0, 32, 64].map((a) => { const r = ((a + (side === 1 ? 0 : 180)) * Math.PI) / 180; return <G key={a}><Path d={`M${fx} ${fy} L${fx + Math.cos(r) * 13} ${fy + Math.sin(r) * 13}`} stroke={dark} strokeWidth={5} /><Circle cx={fx + Math.cos(r) * 15} cy={fy + Math.sin(r) * 15} r={5.5} fill={on ? "#FFD166" : "#E9F2DC"} stroke={dark} strokeWidth={1.8} /></G>; })}
            </Piece>
          );
        })}
        <Piece x={cx - 40} y={cy - 96} w={80} h={146}>
          <Path d={`M${cx - 15} ${cy - 40} Q${cx - 28} ${cy} ${cx - 13} ${cy + 42} Q${cx} ${cy + 50} ${cx + 13} ${cy + 42} Q${cx + 28} ${cy} ${cx + 15} ${cy - 40} Z`} fill={skin} stroke={dark} strokeWidth={3} />
          <Path d={`M${cx - 26} ${cy - 62} Q${cx - 28} ${cy - 92} ${cx} ${cy - 93} Q${cx + 28} ${cy - 92} ${cx + 26} ${cy - 62} Q${cx + 20} ${cy - 40} ${cx} ${cy - 38} Q${cx - 20} ${cy - 40} ${cx - 26} ${cy - 62} Z`} fill={skin} stroke={dark} strokeWidth={3} />
          <G fill="#F3722C"><Circle cx={cx - 8} cy={cy - 18} r={4} /><Circle cx={cx + 9} cy={cy - 4} r={4.5} /><Circle cx={cx - 7} cy={cy + 12} r={4} /><Circle cx={cx + 5} cy={cy + 28} r={3.5} /></G>
          <Face x={cx} y={cy - 66} s={20} look={feel(mood, "shock", "happy", "happy")} />
        </Piece>
      </Layer>
      {/* A foot under the magnifier: more hairs touch the wall. */}
      <Piece x={226} y={136} w={130} h={150}>
        <Defs><ClipPath id="gecko-lens"><Circle cx={288} cy={200} r={49} /></ClipPath></Defs>
        <Path d="M322 238 L346 268" stroke="#6B4226" strokeWidth={11} strokeLinecap="round" /><Circle cx={288} cy={200} r={51} fill="#FFF7E6" stroke="#4A5A78" strokeWidth={6} />
        <G clipPath="url(#gecko-lens)"><Rect x={236} y={150} width={104} height={32} fill={skin} /><Path d="M236 182 q13 8 26 0 t26 0 t26 0 t26 0" fill={skin} stroke={dark} strokeWidth={3} /><Rect x={236} y={222} width={104} height={32} fill="#EDB980" /><Path d="M236 222 H340" stroke="#B97A45" strokeWidth={4} />
          {Array.from({ length: hairs }, (_, i) => { const x = 288 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 5.6; return <Path key={i} d={`M${x} 184 Q${x + 3} 204 ${x} 212 M${x} 212 l-3 9 M${x} 212 l3 9`} stroke={dark} strokeWidth={2} fill="none" strokeLinecap="round" />; })}
        </G>
      </Piece>
      {mood === "high" && !still ? <Splash x={cx} y={cy - 40} colors={["#FFD166", "#7CCB4E", "#FFB52E"]} reach={110} /> : null}
    </>
  );
}

// Sliders: warmth of the sea, high winds that tilt the storm, share over the sea.
export function Typhoon(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const warm = part(props, 0);
  const shear = part(props, 1);
  const sea = part(props, 2, 1);
  const loop = useLoop(!still, 4600);
  const steam = useLoop(!still, lerp(4200, 1700, warm));
  const jet = useLoop(!still, lerp(4200, 1100, shear));
  const spin = useLoop(!still, lerp(9000, 1700, level));
  const rain = useLoop(!still, 800);
  const place = useSpring(lerp(112, 0, sea), still, { friction: 9 });
  const size = useSpring({ good: 0.62, low: 0.86, high: 1.12 }[mood], still, { tension: 26, friction: 6 });
  const bend = useSpring(lerp(2, 30, level), still);
  const gloom = useGlide(level, still);
  const cloud = blend("#FFFFFF", "#B9C3DA", level);
  const typhoon = mood === "high";
  return (
    <>
      <Backdrop id="typhoon-day" stops={["#79C8EE", "#CBEAF3", "#F3F1DA"]} />
      <Backdrop id="typhoon-dark" stops={["#39436F", "#75829F", "#C9C6BC"]} opacity={gloom} />
      <Strip y={204} h={98} color={blend("#2070B0", "#1BB3A4", warm)} />
      <Strip y={214} h={3} color="#fff" opacity={0.6} /><Waves y={236} loop={loop} fill={blend("#1A5FA0", "#12A596", warm)} crest="#D9F1FA" phase={0.4} opacity={0.75} />
      {/* Warm, damp air rises from the sea and feeds the storm. */}
      <Stream loop={steam} count={9} show={lerp(1, 9, warm)} clump={3} spread={[84, 26]} w={24} h={44} drift={6} from={(i) => [104 + i * 36, 256]} to={(i) => [106 + i * 32, 166]} opacity={0.9}>{() => <Path d="M0 19 Q-9 9 0 0 T0 -16 M-6 -9 L0 -18 L7 -10" stroke="#FFE3B8" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</Stream>
      <Piece x={232} y={176} w={128} h={124}><Path d="M860 206 H362 Q304 202 280 226 Q256 250 238 302 H860 Z" fill="#7FBE6C" stroke="#E8D3A0" strokeWidth={6} /><House x={326} y={258} s={1.15} /><CatHead x={320} y={248} s={0.24} look={typhoon ? "worried" : "calm"} /></Piece>
      <Piece x={236} y={176} w={96} h={110} pivot={[280, 272]} rotate={bend}><Path d="M280 272 Q276 240 282 212" stroke="#8A5A3C" strokeWidth={7} fill="none" strokeLinecap="round" /><Path d="M282 212 q-26 -14 -36 8 q18 -8 36 -8 q-12 -26 6 -28 q-4 14 -6 28 q18 -22 34 -6 q-18 0 -34 6 q22 0 24 18 q-14 -12 -24 -18 Z" fill="#2F8A55" /></Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={place}>
        <Stream loop={rain} count={15} show={lerp(5, 15, level)} clump={5} spread={[104, 30]} w={8} h={18} from={(i) => [126 + (i % 2) * 14, 160]} to={(i) => [112 + (i % 2) * 14, 244]}>{() => <Path d="M1 -7 L-2 6" stroke="#E3F4FF" strokeWidth={3} strokeLinecap="round" />}</Stream>
        <Layer x={0} y={0} w={W} h={SCENE_H} scale={size} style={{ transformOrigin: "36% 45%" }}>
          {/* Three decks of cloud. High winds push the upper ones off the lower. */}
          {[0, 1, 2].map((deck) => <Deck key={deck} y={162 - deck * 27} r={78 + deck * 22} shift={deck * shear * 27} spin={spin} still={still} fill={blend(cloud, "#7382A8", (2 - deck) * 0.24)} eye={typhoon && deck === 2} whole={mood !== "good"} />)}
        </Layer>
      </Layer>
      <Piece x={6} y={184} w={34} h={112}>
        <Rect x={14} y={190} width={18} height={82} rx={9} fill="#fff" stroke="#33415E" strokeWidth={3} /><Circle cx={23} cy={276} r={14} fill="#E5383B" stroke="#33415E" strokeWidth={3} />
        <Path d={`M23 274 V${lerp(262, 200, warm)}`} stroke="#E5383B" strokeWidth={8} strokeLinecap="round" />
      </Piece>
      {/* On the near side the wind blows left to right: anticlockwise, seen from above. */}
      {typhoon ? <Stream loop={rain} count={6} clump={3} spread={[90, 46]} w={64} h={10} from={(i) => [-90, 196 + i * 40]} to={(i) => [450, 206 + i * 40]} opacity={0.75}>{() => <Path d="M-28 -2 L26 3" stroke="#fff" strokeWidth={3} strokeLinecap="round" />}</Stream> : null}
      <Stream loop={jet} count={2} show={lerp(1, 2, shear)} w={lerp(44, 92, shear)} h={16} from={(i) => [-60, 44 + (i % 3) * 14]} to={(i) => [430, 44 + (i % 3) * 14]}>{() => <Path d={`M${-lerp(16, 40, shear)} 0 H${lerp(14, 38, shear)} m-8 -5 l8 5 l-8 5`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</Stream>
    </>
  );
}

// One spiral deck, seen from the side and a little above. North of the equator
// storms turn anticlockwise.
function Deck({ y, r, shift, spin, still, fill, eye, whole }: { y: number; r: number; shift: number; spin: Animated.Value; still: boolean; fill: string; eye: boolean; whole: boolean }) {
  const dx = useSpring(shift, still);
  const flat = useSpring(0.4, true);
  const edge = blend(fill, "#5A688F", 0.4);
  if (!whole) return <Piece x={130 - r} y={y - 40} w={r * 2} h={74} dx={dx}><Cloud x={130 - r * 0.4} y={y} s={r / 110} fill={fill} /><Cloud x={130 + r * 0.4} y={y - 5} s={r / 100} fill={fill} /></Piece>;
  return (
    <Layer x={130 - r} y={y - r} w={r * 2} h={r * 2} dx={dx} scaleY={flat}>
      <Layer x={0} y={0} w={r * 2} h={r * 2} rotate={interpolate(spin, [0, 1], [360, 0])}>
        <Spiral r={r} fill={fill} edge={edge} eye={eye} />
      </Layer>
    </Layer>
  );
}

function Spiral({ r, fill, edge, eye }: { r: number; fill: string; edge: string; eye: boolean }) {
  const s = r / 100;
  return (
    <Piece x={0} y={0} w={r * 2} h={r * 2}>
      <G transform={`translate(${r} ${r}) scale(${s})`}>
        {[0, 90, 180, 270].map((d) => <Path key={d} transform={`rotate(${d})`} d="M0 -72 Q48 -84 78 -52 Q92 -34 96 -8 Q74 -46 34 -44 Z" fill={fill} stroke={edge} strokeWidth={3} strokeLinejoin="round" />)}
        <Circle r={73} fill={fill} />
        {[0, 90, 180, 270].map((d) => <Path key={d} transform={`rotate(${d})`} d="M14 -30 Q44 -30 58 -4 M20 -54 Q48 -48 66 -20" stroke={edge} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {eye ? <><Circle r={24} fill={edge} /><Circle r={18} fill="#1D3E74" /></> : null}
      </G>
    </Piece>
  );
}

// Sliders: land pushed up each year, rock worn away each year.
export function Mountain(props: SceneProps) {
  const { mood, band, level, reducedMotion: still } = props;
  const push = part(props, 0);
  const wear = part(props, 1);
  const loop = useLoop(!still, 3600);
  const shove = useLoop(!still, lerp(2600, 900, push));
  const fall = useLoop(!still, lerp(1500, 700, wear));
  const tumble = useLoop(!still, lerp(3600, 1400, wear));
  const tall = useSpring(lerp(0.42, 1, level), still, { tension: 22, friction: 6 });
  const cloud = useSpring(lerp(0.6, 1.15, wear), still);
  const over = useSpring(lerp(-40, 64, wear), still);
  const arrow = useSpring(lerp(0.25, 1.05, push), still);
  const wide = useSpring(lerp(0.86, 1.05, level), still);
  const big = level > 0.5;
  return (
    <>
      <Backdrop id="mountain-day" stops={["#6CBDEB", "#C6E8F4", "#FFEBC2"]}><Path d="M-10 214 L40 150 L84 196 L130 140 L190 214 Z M196 214 L262 138 L306 190 L336 158 L380 214 Z" fill="#A9C7D3" /></Backdrop>
      <Piece x={40} y={28} w={280} h={212} pivot={[180, 232]} scaleY={tall} scaleX={wide}>
        <Path d="M46 236 L108 148 L128 160 L178 46 L206 92 L222 84 L268 168 L282 162 L318 236 Z" fill="#8E7D8C" stroke="#564A5C" strokeWidth={3} strokeLinejoin="round" />
        <Path d="M178 46 L206 92 L222 84 L268 168 L282 162 L318 236 H214 Q226 160 178 46 Z" fill="#6F6072" />
        <Path d="M74 214 Q120 176 168 206 T262 196 T304 224 M96 186 Q132 152 172 176 T250 164" stroke="#C9A98F" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        {big ? <Path d="M178 46 L206 92 L222 84 L236 110 L218 122 L202 108 L188 128 L172 108 L156 122 L148 114 Z" fill="#fff" stroke="#C6D8E6" strokeWidth={2} /> : <Path d="M108 148 L128 160 L178 46 L206 92 L222 84 L250 134 Q220 120 196 138 Q170 116 146 142 Q124 140 108 148 Z" fill="#7DB56A" />}
      </Piece>
      <Piece x={130} y={150} w={100} h={74}><Face x={178} y={188} s={25} look={band === 0 ? "worried" : feel(mood, "worried", "happy", "shock")} ink="#241A2B" /></Piece>
      <Piece x={50} y={20} w={120} h={80} scale={cloud} dx={Animated.add(over, sway(loop, 4))}><Cloud x={106} y={66} s={1.1} fill={blend("#FFFFFF", "#7A88A8", wear)} /></Piece>
      <Stream loop={fall} count={16} show={wear * 16} clump={4} spread={[72, 34]} w={8} h={18} from={(i) => [112 + lerp(-40, 64, wear) + (i % 2) * 8, 84]} to={(i) => [104 + lerp(-40, 64, wear) + (i % 2) * 8, 200]}>{() => <Path d="M1 -7 L-1 6" stroke="#3E86C8" strokeWidth={3} strokeLinecap="round" />}</Stream>
      <Stream loop={tumble} count={5} show={wear * 5} w={20} h={20} from={(i) => [i % 2 ? 214 : 146, 146]} to={(i) => [i % 2 ? 300 + (i % 3) * 8 : 52 - (i % 3) * 8, 236]}>{(i) => <Path d="M-6 3 L-3 -6 L5 -5 L7 3 L0 7 Z" fill={i % 2 ? "#6F6072" : "#8E7D8C"} stroke="#3F3445" strokeWidth={1.5} />}</Stream>
      {/* Two lands push together. Shells show the rock was once sea floor. */}
      <Piece x={-20} y={222} w={208} h={78} dx={sway(shove, lerp(0, 4, push))}><Path d="M-500 230 H-20 Q90 220 182 238 L172 262 L184 302 H-500 Z" fill="#B97A4E" stroke="#6B4226" strokeWidth={3} /><Path d="M-500 252 H-20 Q90 242 174 258 M-500 276 H-20 Q90 268 176 280" stroke="#8E5C40" strokeWidth={5} fill="none" /><Path d="M26 268 a8 8 0 0 1 16 0 Z M112 252 a7 7 0 0 1 14 0 Z" fill="#FFF1D6" stroke="#8E5C40" strokeWidth={1.5} /></Piece>
      <Piece x={172} y={222} w={208} h={78} dx={sway(shove, -lerp(0, 4, push))}><Path d="M860 230 H380 Q270 220 182 238 L172 262 L184 302 H860 Z" fill="#D19A5C" stroke="#6B4226" strokeWidth={3} /><Path d="M860 252 H380 Q270 242 176 258 M860 276 H380 Q270 268 180 280" stroke="#A9703D" strokeWidth={5} fill="none" /><Path d="M306 268 a8 8 0 0 1 16 0 Z M226 254 a7 7 0 0 1 14 0 Z" fill="#FFF1D6" stroke="#8E5C40" strokeWidth={1.5} /></Piece>
      <Piece x={20} y={244} w={140} h={48} pivot={[20, 268]} scale={arrow}><Path d="M24 260 H110 V248 L148 268 L110 288 V276 H24 Z" fill="#FFD166" stroke="#7D4A12" strokeWidth={3} strokeLinejoin="round" /></Piece>
      <Piece x={200} y={244} w={140} h={48} pivot={[340, 268]} scale={arrow}><Path d="M336 260 H250 V248 L212 268 L250 288 V276 H336 Z" fill="#FFD166" stroke="#7D4A12" strokeWidth={3} strokeLinejoin="round" /></Piece>
      {mood === "high" ? <Piece x={200} y={40} w={150} h={50} dx={sway(loop, 7, 0.3)}><Cloud x={266} y={72} s={0.9} /></Piece> : null}
      {mood === "high" && !still ? <Splash x={180} y={90} colors={["#fff", "#C6D8E6", "#8E7D8C"]} reach={140} /> : null}
    </>
  );
}
