import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend } from "../kit.tsx";
import { interpolate, useLoop, useSpring } from "../motion.ts";
import { Cat, CatHead, House } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, Glow, hill, lerp, part, Piece, pulse, Stream, Tuft, Waves, Splash } from "./paint.tsx";
import { hue } from "./space.tsx";
import type { SceneProps } from "./types.ts";

// Simple drawings for any topic without a scene of its own. The first slider
// always changes the main part, and the result shows in the same place.
const DAY = { low: ["#8FA9C4", "#D9E3E6", "#F3E7CC"], good: ["#74C6EE", "#D2EFF5", "#FFEFC4"], high: ["#5F6A9C", "#D98A78", "#FFD08A"] } as const;

function Day({ mood }: Pick<SceneProps, "mood">) {
  return (
    <Backdrop id={`day-${mood}`} stops={DAY[mood]}>
      <Circle cx={312} cy={62} r={32} fill="#FFF3C4" opacity={0.6} /><Circle cx={312} cy={62} r={20} fill="#FFD75E" />
      <Cloud x={196} y={64} s={0.7} opacity={0.9} /><Path d={hill(214, 176, 206, 180, 212)} fill="#A9D3A0" />
    </Backdrop>
  );
}

export function Valley(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const loop = useLoop(!still, 4200);
  const water = useSpring(lerp(56, -34, level), still);
  const cloud = useSpring(lerp(0.6, 1.3, part(props, 0)), still);
  return (
    <>
      <Day mood={mood} />
      <Piece x={20} y={40} w={180} h={90} scale={cloud}><Cloud x={110} y={88} s={1.2} fill={blend("#FFFFFF", "#6F7C99", part(props, 0))} /></Piece>
      <Waves y={232} loop={loop} fill="#2F94C8" dy={water} />
      <Piece y={150}><Path d="M-500 170 H-2 Q52 172 78 214 Q110 272 180 274 Q250 272 282 214 Q308 172 362 170 H860 V302 H-500 Z" fill="#6BA765" /><Path d="M-500 194 H-2 Q48 196 70 236 Q104 290 180 292 Q256 290 290 236 Q312 196 362 194 H860 V302 H-500 Z" fill="#8A6A4C" /></Piece>
      <Piece y={110} h={90}><House x={36} y={174} s={1.1} /><Cat x={320} y={176} s={0.9} look={feel(mood, "sleepy", "happy", "shock")} /><Tuft x={74} y={194} /></Piece>
    </>
  );
}

export function Pressure(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const fizz = useLoop(!still, lerp(3800, 900, level));
  const cap = useSpring(mood === "high" ? -86 : 0, still, { tension: 90, friction: 6 });
  const swell = useSpring(lerp(0.94, 1.08, level), still);
  const needle = useSpring(lerp(-110, 110, level), still);
  return (
    <>
      <Day mood={mood} />
      <Piece y={240} h={60}><Path d={hill(262, 258, 260, 258, 262)} fill="#B9805B" /></Piece>
      <Piece x={60} y={76} w={150} h={204} pivot={[136, 270]} scaleX={swell}>
        <Path d="M118 92 H154 V124 Q190 142 190 176 V252 Q190 272 170 272 H102 Q82 272 82 252 V176 Q82 142 118 124 Z" fill="#E8F8FF" fillOpacity={0.75} stroke="#4F87A8" strokeWidth={4} />
        <Path d="M86 178 Q136 166 186 178 V250 Q186 268 168 268 H104 Q86 268 86 250 Z" fill={blend("#59C3E8", "#FF7B54", part(props, 0))} /><Path d="M96 176 V240" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        <Face x={136} y={214} s={24} look={feel(mood, "sleepy", "happy", "shock")} />
      </Piece>
      <Stream loop={fizz} count={14} show={lerp(2, 14, level)} clump={3} spread={[40, 30]} w={16} h={16} from={(i) => [118 + ((i * 37) % 40), 250]} to={(i) => [122 + ((i * 23) % 28), mood === "high" ? 40 : 184]}>{(i) => <Circle r={3 + (i % 4)} fill="#fff" fillOpacity={0.65} stroke="#fff" />}</Stream>
      <Piece x={104} y={64} w={64} h={36} dy={cap} rotate={mood === "high" ? 28 : 0}><Rect x={112} y={72} width={48} height={22} rx={6} fill="#E5383B" stroke="#7D1A22" strokeWidth={3} /></Piece>
      <Piece x={232} y={112} w={112} h={112}><Circle cx={288} cy={168} r={48} fill="#fff" stroke="#51607A" strokeWidth={6} /><Path d="M255 188 A38 38 0 0 1 262 141" stroke="#8ECAE6" strokeWidth={9} fill="none" /><Path d="M269 135 A38 38 0 0 1 307 135" stroke="#5CCB5F" strokeWidth={9} fill="none" /><Path d="M314 141 A38 38 0 0 1 321 188" stroke="#FF8A4C" strokeWidth={9} fill="none" /></Piece>
      <Piece x={248} y={128} w={80} h={80} rotate={needle}><Path d="M284 172 L288 136 L292 172 Z" fill="#E5383B" /><Circle cx={288} cy={168} r={7} fill="#1D2338" /></Piece>
      {mood === "high" && !still ? <Splash x={136} y={84} colors={["#fff", "#59C3E8", "#FFD166"]} reach={110} /> : null}
    </>
  );
}

export function Light(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const loop = useLoop(!still, 2400);
  const color = hue(part(props, 0));
  const beam = useSpring(lerp(0.3, 1.15, level), still);
  return (
    <>
      <Backdrop id="light-room" stops={["#1C1F4A", "#34376F", "#5A4E8C"]}><Path d="M-500 262 H860 V300 H-500 Z" fill="#23264F" /></Backdrop>
      <Glow id={`light-hit-${color.slice(1)}`} x={288} y={160} r={96} color={color} scale={beam} />
      <Piece x={90} y={90} w={230} h={140} pivot={[104, 160]} scaleY={beam} opacity={0.75}><Path d="M104 150 L312 104 V216 L104 170 Z" fill={color} /><Path d="M104 156 L312 140 V180 L104 164 Z" fill="#fff" opacity={0.55} /></Piece>
      <Stream loop={loop} count={6} w={16} h={16} from={() => [106, 160]} to={(i) => [300, 122 + i * 15]}>{() => <><Circle r={7} fill="#fff" /><Circle r={4.5} fill={color} /></>}</Stream>
      <Piece x={16} y={116} w={96} h={156}><Path d="M58 180 V262 M36 264 H80" stroke="#8C93BC" strokeWidth={8} strokeLinecap="round" /><Path d="M26 138 Q26 128 36 128 H72 L104 118 V202 L72 192 H36 Q26 192 26 182 Z" fill="#FFC145" stroke="#9C6B12" strokeWidth={3} strokeLinejoin="round" /></Piece>
      <Piece x={240} y={170} w={100} h={96}><Cat x={288} y={264} s={1.3} look={feel(mood, "sleepy", "happy", "shock")} /></Piece>
    </>
  );
}

export function Cutaway(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const loop = useLoop(!still, 3600);
  const deep = useSpring(lerp(0, 128, part(props, 0)), still, { friction: 9 });
  const wide = useSpring(lerp(0.75, 1.25, level), still);
  return (
    <>
      <Day mood={mood} />
      <Piece y={84}><Path d={hill(118, 106, 112, 104, 114)} fill="#6BA765" /><Path d={hill(130, 118, 124, 116, 126)} fill="#A9744E" /><Path d={hill(180, 170, 184, 168, 178)} fill="#8E5C40" /><Path d={hill(238, 228, 244, 226, 236)} fill="#6E4534" /><G fill="#C79A74" opacity={0.7}><Ellipse cx={40} cy={156} rx={11} ry={6} /><Ellipse cx={318} cy={206} rx={14} ry={7} /><Ellipse cx={62} cy={262} rx={13} ry={7} /><Ellipse cx={284} cy={146} rx={8} ry={5} /></G><House x={300} y={110} /></Piece>
      <Piece x={164} y={96} w={32} h={200}><Path d="M180 100 V290" stroke="#3B261E" strokeWidth={14} strokeLinecap="round" /></Piece>
      <Piece x={106} y={100} w={148} h={72} scaleX={wide} dy={deep}><Rect x={118} y={106} width={124} height={58} rx={29} fill="#3B261E" stroke="#FFD166" strokeWidth={3} /></Piece>
      <Piece x={130} y={100} w={100} h={72} dy={deep}><CatHead x={180} y={138} look={feel(mood, "calm", "happy", "shock")} /></Piece>
      <Glow id="cutaway-lamp" x={222} y={134} r={34} color="#FFD166" dy={deep} opacity={pulse(loop, 0.1)} />
    </>
  );
}

export function Balance(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const tilt = useSpring(lerp(-15, 15, level), still, { friction: 4 });
  return (
    <>
      <Day mood={mood} />
      <Piece y={230} h={70}><Path d={hill(258, 250, 254, 250, 256)} fill="#6BA765" /><Tuft x={40} y={258} /><Tuft x={320} y={258} /></Piece>
      <Piece x={140} y={186} w={80} h={76}><Path d="M180 190 L212 256 H148 Z" fill="#E5383B" stroke="#7D1A22" strokeWidth={3} strokeLinejoin="round" /></Piece>
      <Piece x={20} y={84} w={320} h={216} pivot={[180, 190]} rotate={tilt}><Rect x={36} y={184} width={288} height={12} rx={6} fill="#D69A5B" stroke="#7A4A2E" strokeWidth={2.5} /><Cat x={76} y={184} s={1.1} look={feel(mood, "shock", "happy", "calm")} fill="#B9BECB" /></Piece>
      <Piece x={20} y={74} w={320} h={226} pivot={[180, 190]} rotate={tilt}><Cat x={280} y={184} s={lerp(0.8, 1.45, part(props, 0))} look={feel(mood, "calm", "happy", "shock")} /></Piece>
    </>
  );
}

export function Flow(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const loop = useLoop(!still, 4200);
  const spin = useLoop(!still, lerp(9000, 1600, level));
  const run = useLoop(!still, lerp(1500, 600, level));
  const stream = useSpring(lerp(0.35, 1.5, part(props, 0)), still);
  const pool = useSpring(lerp(24, -22, level), still);
  return (
    <>
      <Day mood={mood} />
      <Piece y={96}><Path d="M-500 112 H112 V302 H-500 Z" fill="#8A6A4C" /><Path d="M-500 104 H118 V120 H-500 Z" fill="#6BA765" /><Path d={hill(292, 290, 288, 286, 284)} fill="#8A6A4C" /></Piece>
      <Piece x={96} y={98} w={60} h={180} pivot={[122, 110]} scaleX={stream}><Path d="M98 104 Q138 104 138 142 V272 H108 V146 Q108 124 98 122 Z" fill="#59B8E6" /><Path d="M124 128 V268" stroke="#fff" strokeWidth={4} strokeDasharray="22 12" strokeLinecap="round" /></Piece>
      <Stream loop={run} count={5} w={10} h={14} from={(i) => [112 + i * 5, 120]} to={(i) => [108 + i * 8, 262]}>{() => <Path d="M0 -6 Q5 2 0 5 Q-5 2 0 -6 Z" fill="#fff" />}</Stream>
      <Piece x={136} y={130} w={130} h={130} rotate={interpolate(spin, [0, 1], [360, 0])}><Circle cx={201} cy={195} r={48} fill="none" stroke="#8A5A3C" strokeWidth={9} /><Path d="M201 136 V254 M142 195 H260 M159 153 L243 237 M243 153 L159 237" stroke="#6B4226" strokeWidth={7} strokeLinecap="round" /></Piece>
      <Piece x={10} y={30} w={90} h={80}><Cat x={50} y={106} s={1} look={feel(mood, "sleepy", "happy", "shock")} /></Piece>
      <Waves y={262} loop={loop} fill="#2F94C8" dy={pool} opacity={0.85} />
    </>
  );
}

export function Body(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const loop = useLoop(!still, lerp(3200, 900, level));
  const glow = useSpring(lerp(0.5, 1.4, level), still);
  const core = useSpring(lerp(0.65, 1.3, part(props, 0)), still);
  return (
    <>
      <Day mood={mood} />
      <Piece y={230} h={70}><Path d={hill(262, 254, 258, 252, 260)} fill="#6BA765" /></Piece>
      <Glow id={`body-glow-${mood}`} x={174} y={196} r={110} color={{ low: "#8ECAE6", good: "#FFD166", high: "#FF6B4A" }[mood]} scale={glow} />
      <Piece x={90} y={60} w={190} h={210} scale={pulse(loop, 0.02)}><Cat x={174} y={264} s={3} look={feel(mood, "sleepy", "happy", "dizzy")} /></Piece>
      <Piece x={140} y={200} w={68} h={60} scale={core}><Path d="M174 250 Q148 230 152 216 Q158 204 174 216 Q190 204 196 216 Q200 230 174 250 Z" fill="#E5383B" stroke="#fff" strokeWidth={3} /></Piece>
      <Stream loop={loop} count={6} show={lerp(1, 6, level)} w={16} h={16} from={(i) => [130 + ((i * 31) % 90), 120]} to={(i) => [70 + ((i * 53) % 220), 34]}>{() => <Path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#FFF3A8" stroke="#F2A516" />}</Stream>
    </>
  );
}
