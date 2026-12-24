import { Animated } from "react-native";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend, Layer, Repeat, scatter, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, useValue } from "../motion.ts";
import { Cat, CatHead, House } from "./cast.tsx";
import { appear, Backdrop, Cloud, Face, feel, Glow, hill, hop, lerp, part, Piece, pulse, SCENE_H, Splash, Stars, Stream, travel } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

// Sliders: stuff inside the planet, width of the planet.
export function Planet(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const heavy = part(props, 0);
  const r = lerp(46, 250, part(props, 1) ** 0.8);
  const ground = 218;
  const squash = level > 0.8;
  const leap = useLoop(!still, lerp(3400, 900, level));
  const drift = useLoop(!still, 6000);
  const pull = useSpring(lerp(0.3, 1.25, level), still);
  const height = lerp(124, 0, Math.min(1, level * 1.15));
  const skin = blend("#F7C948", "#A8324E", heavy);
  const dark = blend(skin, "#2A1030", 0.4);
  const rocks = Math.round(lerp(7, 46, heavy));
  const spread = Math.min(r - 12, 170);
  return (
    <>
      <Backdrop id="planet-space" stops={["#1B1145", "#4A2570", "#8A3F7C"]}><Stars />
        <Circle cx={318} cy={64} r={20} fill="#7FD1C7" /><Path d="M290 70 Q318 82 346 58" stroke="#F6E7B0" strokeWidth={4} fill="none" strokeLinecap="round" />
      </Backdrop>
      <Piece y={150} h={150}>
        <Circle cx={180} cy={ground + r} r={r + 9} fill="#FFE3A3" opacity={0.22} />
        <Circle cx={180} cy={ground + r} r={r} fill={skin} stroke={dark} strokeWidth={3} />
        {/* More stuff inside shows as more rocks, packed closer. */}
        {Array.from({ length: rocks }, (_, i) => {
          const far = Math.sqrt((i + 0.5) / rocks) * spread;
          const x = 180 + Math.cos(i * 2.4) * far;
          const y = ground + Math.min(r, 90) + Math.sin(i * 2.4) * Math.min(r - 12, 74);
          return Math.hypot(x - 180, y - ground - r) < r - 9 ? <Ellipse key={i} cx={x} cy={y} rx={6 + (i % 3) * 1.5} ry={5 + (i % 2)} fill={dark} opacity={0.75} /> : null;
        })}
      </Piece>
      <Piece x={36} y={96} w={288} h={122} pivot={[180, 216]} scaleY={pull} opacity={lerp(0.35, 0.95, level)}>
        {[84, 276].map((x) => <Path key={x} d={`M${x - 6} 126 h12 v56 h12 l-18 30 l-18 -30 h12 Z`} fill="#FFD166" stroke="#9C6B12" strokeWidth={2} strokeLinejoin="round" />)}
      </Piece>
      {height > 40 ? <Piece x={130} y={70} w={100} h={150} opacity={0.6}><Path d="M150 206 V96 M210 206 V96" stroke="#fff" strokeWidth={2.5} strokeDasharray="3 9" strokeLinecap="round" /></Piece> : null}
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={hop(leap, height, still ? 0.5 : 0)}>
        <Piece x={120} y={118} w={120} h={104} pivot={[180, 219]} rotate={height > 40 ? sway(drift, 9) : 0}>
          <G transform={squash ? `translate(180 219) scale(1.4 0.52) translate(-180 -219)` : "translate(0 0)"}>
            <Path d="M160 200 q-8 20 2 20 h36 q10 0 2 -20 Z" fill="#EDEBFA" stroke="#8B84B0" strokeWidth={2} />
            <Path d="M161 186 Q152 206 162 214 H198 Q208 206 199 186 Z" fill="#F7F5FF" stroke="#8B84B0" strokeWidth={2} />
            <Path d={squash ? "M160 192 L140 212 M200 192 L220 212" : height > 40 ? "M160 190 L142 172 M200 190 L218 172" : "M160 192 L148 206 M200 192 L212 206"} stroke="#F7F5FF" strokeWidth={9} strokeLinecap="round" />
            <Rect x={172} y={196} width={16} height={9} rx={3} fill="#E94F37" />
            <CatHead x={180} y={167} s={1} look={squash ? "dizzy" : feel(mood, "happy", "calm", "worried")} />
            <Circle cx={180} cy={165} r={28} fill="#CFF1FF" opacity={0.15} /><Circle cx={180} cy={165} r={28} fill="none" stroke="#EAFBFF" strokeWidth={3} />
          </G>
        </Piece>
      </Layer>
    </>
  );
}

// Sliders: polar ice turned to gas, soil baked, air pumped into the dome.
export function Mars(props: SceneProps) {
  const { mood, band, reducedMotion: still } = props;
  const melted = part(props, 0);
  const baked = part(props, 1);
  const air = part(props, 2);
  const loop = useLoop(!still, 4200);
  const ice = useSpring(lerp(1, 0.12, melted), still);
  const dome = useSpring(lerp(0.78, 1.06, air), still);
  const haze = useGlide(melted * 0.35 + baked * 0.4, still);
  const blue = useGlide(air * 0.85, still);
  const home = mood === "good";
  return (
    <>
      <Backdrop id="mars-sky" stops={["#5E3A4E", "#C9805C", "#F2B98A"]}><Circle cx={296} cy={66} r={13} fill="#FFF6DD" /><Circle cx={296} cy={66} r={22} fill="#CFE4F2" opacity={0.35} />
        <Path d={hill(196, 168, 190, 158, 176, 196)} fill="#B5593A" />
      </Backdrop>
      <Backdrop id="mars-haze" stops={["#E9A57A", "#F7D3A8", "#F7C08F"]} opacity={haze} />
      <Piece x={0} y={128} w={150} h={70} pivot={[70, 182]} scale={ice}>
        <Path d="M12 184 Q20 146 46 150 Q62 126 86 146 Q116 142 130 184 Q70 196 12 184 Z" fill="#F4FBFF" /><Path d="M12 184 Q70 196 130 184 Q124 168 112 172 Q92 184 70 174 Q40 186 24 166 Z" fill="#BFDDF0" />
      </Piece>
      {melted > 0 ? <Stream loop={loop} count={6} show={Math.ceil(melted * 6)} clump={2} spread={[40, 22]} w={40} h={28} drift={6} from={(i) => [58 + ((i * 29) % 46), 162]} to={(i) => [50 + ((i * 41) % 66), 62]} opacity={0.8}>{(i) => <Cloud x={0} y={2} s={0.3 + (i % 3) * 0.07} fill="#fff" />}</Stream> : null}
      <Piece y={190} h={110}>
        <Path d={hill(214, 206, 216, 204, 212)} fill="#C9623C" /><Path d={hill(262, 250, 268, 256, 264)} fill="#A84A2D" />
        <Ellipse cx={44} cy={238} rx={24} ry={7} fill="#9A4228" /><Ellipse cx={330} cy={284} rx={26} ry={7} fill="#83371F" />
        <G opacity={baked}><Path d="M20 278 l20 -8 l16 10 l24 -10 M66 252 l16 8 l18 -8 M94 288 l18 -6 l16 8 M292 252 l16 -6 l20 8" stroke="#FFD166" strokeWidth={6} strokeLinecap="round" fill="none" /><Path d="M20 278 l20 -8 l16 10 l24 -10 M66 252 l16 8 l18 -8 M94 288 l18 -6 l16 8 M292 252 l16 -6 l20 8" stroke="#FF6B35" strokeWidth={2.5} strokeLinecap="round" fill="none" /></G>
      </Piece>
      {baked > 0 ? <Stream loop={loop} count={6} show={Math.ceil(baked * 6)} clump={2} spread={[40, 20]} w={40} h={26} drift={5} from={(i) => [48 + ((i * 53) % 50), 270]} to={(i) => [46 + ((i * 31) % 56), 176]} opacity={0.7}>{() => <Cloud x={0} y={2} s={0.32} fill="#FFE2C2" />}</Stream> : null}
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={blue}><Piece x={108} y={96} w={224} h={180} pivot={[220, 266]} scale={dome}><Path d="M126 266 A94 150 0 0 1 314 266 Z" fill="#7FD0F2" /></Piece></Layer>
      <Piece x={112} y={150} w={220} h={124}>
        {home ? <G><Path d="M268 266 V214 M268 238 q-20 -2 -22 -18 q18 0 22 14 M268 228 q18 -4 20 -20 q-18 2 -20 16" stroke="#2F8A55" strokeWidth={4} fill="#58B56A" /><Circle cx={268} cy={210} r={9} fill="#FFD166" /><Path d="M252 266 h32 l-4 -14 h-24 Z" fill="#D9603B" /><Path d="M146 266 q-6 -22 4 -34 q10 12 4 34 Z M156 266 q2 -16 14 -22 q0 16 -8 22 Z" fill="#58B56A" /></G> : null}
        {home ? <Cat x={212} y={266} s={1.15} look="happy" /> : (
          <G>
            <Path d="M192 266 V236 Q192 222 212 222 Q232 222 232 236 V266 Z" fill="#F7F5FF" stroke="#8B84B0" strokeWidth={2} /><Path d="M192 240 L178 256 M232 240 L246 256" stroke="#F7F5FF" strokeWidth={10} strokeLinecap="round" />
            <Rect x={203} y={238} width={18} height={11} rx={3} fill="#E94F37" />
            <CatHead x={212} y={203} s={1.05} look={band === 0 ? "worried" : "calm"} /><Circle cx={212} cy={201} r={31} fill="#CFF1FF" opacity={0.15} /><Circle cx={212} cy={201} r={31} fill="none" stroke="#FFD166" strokeWidth={4} />
          </G>
        )}
      </Piece>
      <Piece x={108} y={96} w={224} h={186} pivot={[220, 266]} scale={dome}>
        <Path d="M126 266 A94 150 0 0 1 314 266" fill="#fff" fillOpacity={0.07} stroke="#F4FBFF" strokeWidth={4} /><Path d="M172 266 Q174 160 220 117 Q266 160 268 266 M136 208 Q220 224 304 208" stroke="#F4FBFF" strokeWidth={2} fill="none" opacity={0.55} />
        <Path d="M146 200 Q154 160 178 138" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} /><Rect x={118} y={262} width={204} height={11} rx={5} fill="#E8E4F5" stroke="#8B84B0" strokeWidth={2} />
      </Piece>
      {air > 0 ? <Stream loop={loop} count={9} show={Math.ceil(air * 9)} clump={3} spread={[70, 20]} w={12} h={12} drift={5} from={(i) => [190 + i * 28, 250]} to={(i) => [204 + i * 14, 168]} opacity={0.9}>{() => <Circle r={4} fill="#fff" fillOpacity={0.6} stroke="#fff" />}</Stream> : null}
      {home && !still ? <Splash x={220} y={180} colors={["#58B56A", "#FFD166", "#7FD0F2"]} reach={100} /> : null}
    </>
  );
}

// Sliders: air to cross, how wobbly it is, how wide the dot looks.
export function Twinkle(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const air = part(props, 0);
  const wobble = part(props, 1);
  const wide = part(props, 2, 0);
  const flow = useLoop(!still, lerp(9000, 2600, wobble));
  // Under three changes a second, so nobody's eyes are harmed.
  const flash = useLoop(!still, mood === "high" ? 1900 : 2600);
  const shake = { good: 0, low: 0.16, high: 0.34 }[mood];
  const bend = mood === "good" ? air * 2 : lerp(3, 17, air * 0.4 + wobble * 0.6);
  const sheets = Math.ceil(air * 6);
  const r = lerp(9, 31, wide);
  let ray = "M180 96";
  for (let i = 0; i < 6; i++) ray += ` q${i % 2 ? -bend : bend} 12 0 24`;
  const sparkle = (fill: string, size: number) => <Path d={`M180 ${76 - size} Q${180 + size * 0.14} ${76 - size * 0.14} ${180 + size} 76 Q${180 + size * 0.14} ${76 + size * 0.14} 180 ${76 + size} Q${180 - size * 0.14} ${76 + size * 0.14} ${180 - size} 76 Q${180 - size * 0.14} ${76 - size * 0.14} 180 ${76 - size} Z`} fill={fill} />;
  return (
    <>
      <Backdrop id="twinkle-night" stops={["#0A0F2E", "#1C2560", "#3F3B86"]}><Stars /></Backdrop>
      {Array.from({ length: sheets }, (_, i) => {
        const y = 226 - i * 19;
        const a = lerp(2, 9, wobble);
        return (
          <Piece key={i} x={-60} y={y - 14} w={W + 120} h={34} dx={sway(flow, lerp(6, 44, wobble), i * 0.31)}>
            <Path d={`M-610 ${y} ${`q15 ${-a * 2} 30 0 t30 0 `.repeat(27)} v14 ${`q-15 ${a * 2} -30 0 t-30 0 `.repeat(27)} Z`} fill={i % 2 ? "#8FB8F0" : "#B7A5F0"} opacity={0.34} />
          </Piece>
        );
      })}
      <Piece x={140} y={90} w={80} h={160} opacity={0.9}><Path d={ray} stroke="#FFF3C4" strokeWidth={lerp(3, 9, wide)} fill="none" strokeLinecap="round" /></Piece>
      <Glow id="twinkle-glow" x={180} y={76} r={66} color="#FFE8A3" scale={pulse(flash, shake)} opacity={0.75} />
      {mood === "high" ? (
        <>
          <Piece x={110} y={6} w={140} h={140} opacity={Animated.add(0.5, sway(flash, 0.5, 0, 2))} rotate={sway(flash, 10)}>{sparkle("#FF5D5D", 58)}</Piece>
          <Piece x={110} y={6} w={140} h={140} opacity={Animated.add(0.5, sway(flash, 0.5, 0.5, 2))} rotate={sway(flash, 10, 0.5)}>{sparkle("#58A6FF", 58)}</Piece>
        </>
      ) : null}
      <Piece x={120} y={16} w={120} h={120} scale={pulse(flash, shake, 0.2, 2)} dx={sway(flash, shake * 16, 0, 3)}>
        {mood === "good" ? null : sparkle("#FFF6D0", r + 22)}
        <Circle cx={180} cy={76} r={r} fill={wide > 0.25 ? "#F2C48A" : "#FFFBEA"} />
        {wide > 0.25 ? <Path d={`M${180 - r * 0.93} ${76 - r * 0.36} H${180 + r * 0.93} M${180 - r * 0.96} ${76 + r * 0.28} H${180 + r * 0.96}`} stroke="#B9744A" strokeWidth={r * 0.24} /> : null}
        {r > 14 ? <Face x={180} y={76} s={r * 0.5} look={feel(mood, "happy", "calm", "dizzy")} /> : null}
      </Piece>
      <Piece y={222} h={78}>
        <Path d={hill(276, 262, 254, 258, 272)} fill="#232B5C" /><Path d={hill(292, 284, 280, 288, 282)} fill="#171D45" />
        <G transform="translate(180 250) rotate(0)"><Path d="M-7 -16 h14 v26 h-14 Z" fill="#FFC145" stroke="#9C6B12" strokeWidth={2} /><Path d="M-10 -20 h20 v7 h-20 Z" fill="#E94F37" /><Path d="M0 10 L-12 32 M0 10 L12 32" stroke="#9C6B12" strokeWidth={4} strokeLinecap="round" /></G>
        <Cat x={216} y={284} s={0.85} look={feel(mood, "happy", "calm", "shock")} />
      </Piece>
    </>
  );
}

// Sliders: rough ground below, wind belts on each side.
export function Storm(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const rough = part(props, 0, 0);
  const wind = part(props, 1);
  const belt = useLoop(!still, lerp(9000, 2400, wind));
  const spin = useLoop(!still, lerp(8000, 2600, wind));
  const size = useSpring(lerp(0.36, 1.2, level), still, { tension: 30, friction: 6 });
  const flat = useValue(0.61);
  const rock = useSpring(lerp(104, 0, rough), still);
  const red = blend("#E9B48C", "#D3402B", level);
  return (
    <>
      <Backdrop id="storm-jupiter" stops={["#E9D3B4", "#C98B62", "#F3E3C8", "#D79A6C", "#F0D9B5", "#B87650"]}>
        <Repeat><Path d={"M0 52 " + "q30 -12 60 0 t60 0 ".repeat(3) + "V78 " + "q-30 12 -60 0 t-60 0 ".repeat(3) + "Z"} fill="#B9744A" opacity={0.7} /></Repeat>
        <Repeat><Path d={"M0 236 " + "q30 12 60 0 t60 0 ".repeat(3) + "V262 " + "q-30 -10 -60 0 t-60 0 ".repeat(3) + "Z"} fill="#A9623E" opacity={0.7} /></Repeat>
      </Backdrop>
      {/* The belts blow opposite ways, and roll the storm like a ball between two hands. */}
      <Stream loop={belt} count={5} w={lerp(50, 110, wind)} h={14} from={(i) => [-70, 222 + (i % 3) * 15]} to={(i) => [430, 222 + (i % 3) * 15]} opacity={lerp(0.45, 1, wind)}>
        {() => <Path d={`M${-lerp(20, 48, wind)} 0 H${lerp(16, 44, wind)} m-9 -5 l9 5 l-9 5`} stroke="#FFF8E8" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </Stream>
      <Stream loop={belt} count={5} w={lerp(50, 110, wind)} h={14} from={(i) => [430, 58 + (i % 3) * 17]} to={(i) => [-70, 58 + (i % 3) * 17]} opacity={lerp(0.45, 1, wind)}>
        {() => <Path d={`M${lerp(20, 48, wind)} 0 H${-lerp(16, 44, wind)} m9 -5 l-9 5 l9 5`} stroke="#FFF8E8" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </Stream>
      <Layer x={0} y={0} w={W} h={SCENE_H} style={{ transformOrigin: "50% 50%" }} scale={size}>
        <Piece x={50} y={60} w={260} h={180} opacity={mood === "low" ? 0.55 : 1}><Ellipse cx={180} cy={150} rx={122} ry={76} fill="#FFF1D8" opacity={0.9} /><Ellipse cx={180} cy={150} rx={110} ry={67} fill={red} /></Piece>
        <Layer x={0} y={0} w={W} h={SCENE_H} scaleY={flat}>
          {/* Winds go anticlockwise around this southern storm. */}
          <Piece x={70} y={40} w={220} h={220} rotate={interpolate(spin, [0, 1], [360, 0])}>
            <G fill="none" strokeLinecap="round" stroke={blend(red, "#5A1410", 0.4)} strokeWidth={7}>
              <Path d="M180 52 A98 98 0 0 0 86 124 M180 248 A98 98 0 0 0 274 176" /><Path d="M254 100 A86 86 0 0 0 206 68 M106 200 A86 86 0 0 0 154 232" stroke="#FFD9B0" />
              <Path d="M116 118 A72 72 0 0 0 128 200 M244 182 A72 72 0 0 0 232 100" /><Path d="M156 206 A60 60 0 0 0 214 200 M204 94 A60 60 0 0 0 146 100" stroke="#FFD9B0" strokeWidth={5} />
            </G>
          </Piece>
        </Layer>
        <Piece x={130} y={62} w={100} h={134}>
          <Ellipse cx={180} cy={150} rx={42} ry={30} fill={blend(red, "#FFFFFF", 0.15)} />
          <Face x={180} y={147} s={25} look={feel(mood, "dizzy", "calm", "happy")} />
          {mood === "high" ? <Path d="M150 106 L146 74 L163 88 L180 68 L197 88 L214 74 L210 106 Q180 114 150 106 Z" fill="#FFD166" stroke="#9C6B12" strokeWidth={2.5} strokeLinejoin="round" /> : null}
        </Piece>
      </Layer>
      <Piece y={176} h={124} dy={rock}>
        <Path d={RIDGE} fill="#6B4A44" stroke="#3E2927" strokeWidth={3} strokeLinejoin="round" />
        <Path d="M22 206 L30 240 L18 262 M72 196 L80 240 L66 264 M184 200 L190 244 M296 192 L302 244 L290 266" stroke="#8D6860" strokeWidth={4} fill="none" strokeLinecap="round" />
      </Piece>
    </>
  );
}

// The same jagged rocks again on both sides of the picture.
const RIDGE = `M-720 302 ${[-720, -360, 0, 360, 720].map((at) => [[22, 206], [44, 240], [72, 196], [98, 244], [126, 212], [150, 250], [184, 200], [214, 246], [240, 208], [268, 248], [296, 192], [324, 240], [346, 212], [361, 237]].map(([x = 0, y = 0]) => `L${at + x} ${y}`).join(" ")).join(" ")} V302 Z`;
const POPS = scatter(6, 1, 1, 3);
// Sliders: gas in the magma, how sticky it is.
export function Volcano(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const gas = part(props, 0);
  const thick = part(props, 1);
  const loop = useLoop(!still, 4200);
  const rise = useLoop(!still, lerp(1500, 4200, thick));
  const pop = useLoop(!still, 1500);
  const lava = blend("#FFB52E", "#B3202C", thick);
  const hot = blend("#FFF0A8", "#FF6B35", thick);
  const boom = useSpring(mood === "high" ? 1 : 0, still, { tension: 22, friction: 5 });
  const river = useGlide(mood === "good" ? 1 : 0, still, 900);
  const gloom = useGlide(mood === "high" ? 1 : mood === "low" ? 0.35 : 0, still);
  const swell = useSpring(lerp(0.85, 1.2, level), still);
  return (
    <>
      <Backdrop id="volcano-day" stops={["#6DB9E8", "#CBE7EE", "#FFE2B0"]} />
      <Backdrop id="volcano-dark" stops={["#2B2440", "#6E3B4C", "#E07B4C"]} opacity={gloom} />
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={interpolate(boom, [0, 0.15, 1], [0, 1, 1], true)}>
        <Piece x={50} y={-30} w={260} h={150} pivot={[180, 116]} scale={boom}>
          <Path d="M160 118 Q168 84 146 70 Q104 78 92 48 Q64 26 96 6 Q104 -26 146 -18 Q180 -36 214 -18 Q258 -26 264 8 Q298 28 268 50 Q254 78 214 70 Q192 84 200 118 Z" fill="#5D5468" />
          <Path d="M168 118 Q176 82 158 60 Q124 62 120 38 Q108 14 140 8 Q176 -12 214 8 Q246 18 236 42 Q230 62 204 60 Q184 82 192 118 Z" fill="#7C7288" />
          <Path d="M172 118 Q180 84 172 58 Q184 48 190 60 Q184 88 189 118 Z" fill="#FF8A3D" /><Path d="M118 20 l12 14 l-9 4 l14 16 M252 16 l-12 14 l9 4 l-12 16" stroke="#FFF3B0" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </Piece>
      </Layer>
      {mood === "high" ? <Stream loop={pop} count={8} clump={2} spread={[34, 18]} w={26} h={22} from={(i) => [150 + i * 20, 104]} to={(i) => [60 + ((i * 110) % 270), -24]}>{(i) => <Cloud x={0} y={2} s={0.24 + (i % 3) * 0.05} fill="#8E839B" />}</Stream> : null}
      {mood === "low" ? POPS.map(({ x, r }, i) => (
        <Layer key={i} x={171} y={106} w={18} h={18} style={{ borderRadius: 9, backgroundColor: i % 2 ? lava : hot }} dx={travel(pop, i / 6, 0, (i % 2 ? 1 : -1) * (24 + x * 70))} dy={hop(pop, 44 + r * 46, i / 6)} scale={0.6 + r * 0.7} opacity={appear(pop, i / 6)} />
      )) : null}
      <Piece y={96} h={204}>
        <Path d={hill(262, 254, 258, 250, 262)} fill="#6FAE67" />
        <Path d="M22 302 Q92 232 146 116 Q162 124 180 122 Q198 124 214 116 Q268 232 338 302 Z" fill="#7A5548" stroke="#4B322C" strokeWidth={3} strokeLinejoin="round" />
        <Path d="M146 116 Q162 124 180 122 Q198 124 214 116 L234 158 Q218 150 206 162 Q192 148 178 164 Q164 150 150 162 Q138 152 126 158 Z" fill="#5E4038" />
        <House x={332} y={264} s={0.62} /><House x={28} y={266} s={0.55} roof="#3D7EA6" />
      </Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={river}>
        <Piece x={44} y={112} w={276} h={188}>
          <Path d="M150 122 Q136 168 112 196 Q96 232 60 262 Q44 280 52 302 H92 Q92 268 118 244 Q138 212 146 188 Q160 150 168 124 Z M194 124 Q202 162 222 190 Q234 226 262 250 Q286 272 280 302 H318 Q314 262 286 238 Q258 204 248 176 Q226 146 212 120 Z" fill={lava} />
          <Path d="M158 130 Q148 176 126 210 Q104 246 74 284 M204 130 Q216 172 238 204 Q264 240 298 284" stroke={hot} strokeWidth={7} strokeLinecap="round" strokeDasharray="26 14" fill="none" />
        </Piece>
      </Layer>
      <Piece x={96} y={104} w={168} h={196} pivot={[180, 256]}><Path d="M168 124 Q166 176 170 214 H190 Q194 176 192 124 Z" fill={lava} stroke="#4B322C" strokeWidth={2.5} /><Ellipse cx={180} cy={122} rx={27} ry={6} fill={hot} /></Piece>
      <Piece x={84} y={196} w={192} h={104} pivot={[180, 254]} scale={swell}>
        <Path d="M170 210 Q172 220 150 222 Q112 226 112 254 Q114 288 180 288 Q246 288 248 254 Q248 226 210 222 Q188 220 190 210 Z" fill={lava} stroke="#4B322C" strokeWidth={3} />
        <Path d="M126 250 Q132 232 158 232" stroke={hot} strokeWidth={6} strokeLinecap="round" fill="none" />
        {/* Sticky magma has slow, heavy folds. */}
        {thick > 0.3 ? <Path d="M128 268 q12 -8 24 0 t24 0 t24 0 t24 0 M146 280 q10 -6 20 0 t20 0 t20 0" stroke="#6E0F1C" strokeWidth={lerp(1, 5, thick)} strokeLinecap="round" fill="none" opacity={0.7} /> : null}
      </Piece>
      <Stream loop={rise} count={12} show={Math.max(1, gas * 12)} clump={3} spread={[10, 38]} w={18} h={18} from={(i) => [140 + ((i * 37) % 80), 262]} to={(i) => [178 + (i % 2) * 4, mood === "high" ? 226 : 134]}>{(i) => <Circle r={3.5 + (i % 3) * 1.6} fill="#FFF3D0" fillOpacity={0.65} stroke="#fff" strokeWidth={1.5} />}</Stream>
      {mood === "high" ? null : <Piece x={130} y={216} w={100} h={68}><Face x={180} y={248} s={25} look={mood === "good" ? "calm" : "happy"} ink="#24130F" /></Piece>}
      {mood === "high" && !still ? <Splash x={180} y={116} colors={["#FFB52E", "#E4572E", "#5D5468"]} reach={170} size={14} /> : null}
      <Glow id="volcano-glow" x={180} y={118} r={60} color="#FF9F45" opacity={mood === "good" ? 0.45 : 0.75} scale={pulse(loop, 0.08, 0, 2)} />
    </>
  );
}
