import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { Layer, W } from "../kit.tsx";
import { interpolate, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { Cat, CatHead } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, Glow, hop, lerp, part, Piece, pulse, SCENE_H, Splash, Shade, Stars, Stream, type Expression } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

// The chemical that says "go to sleep".
const Drop = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <G transform={`translate(${x} ${y}) scale(${s})`}><Circle r={11} fill="#9B7BE8" stroke="#5B3FA8" strokeWidth={2} /><Path d="M-4 -4 H4 L-4 4 H4" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></G>
);
const Brainy = ({ x, y, s, look }: { x: number; y: number; s: number; look: Expression }) => (
  <G transform={`translate(${x} ${y}) scale(${s}) translate(-180 -128)`}>
    <Path d="M100 156 Q80 142 92 120 Q88 96 114 90 Q124 66 152 74 Q172 58 194 72 Q224 62 236 86 Q264 92 262 118 Q280 138 260 158 Q256 184 226 182 Q206 200 180 190 Q152 202 134 184 Q104 184 100 156 Z" fill="#FF9FB0" stroke="#B84A68" strokeWidth={3.5} />
    <Path d="M180 74 Q174 88 182 100 M114 92 Q128 92 130 106 Q144 100 150 110 M236 88 Q222 92 222 106 Q208 100 202 112 M96 124 Q108 122 112 132 M262 122 Q250 122 246 132 M136 182 Q138 170 150 170 M224 180 Q220 168 208 170" stroke="#D8627F" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <Face x={180} y={138} s={31} look={look} />
  </G>
);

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
        <Brainy x={180} y={128} s={1} look={feel(mood, "sleepy", "happy", "asleep")} />
        {mood === "high" ? <G><Path d="M118 98 Q146 44 214 62 Q256 62 262 104 Q250 92 232 84 Q180 62 118 98 Z" fill="#5C6BD6" stroke="#333E94" strokeWidth={3} /><Path d="M112 104 Q178 66 240 92" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /><Circle cx={264} cy={108} r={9} fill="#fff" /></G> : null}
      </Piece>
      {/* The sleepy stuff piles up. It only counts once it lands in a spot. */}
      <Piece x={30} y={226} w={300} h={64}>
        <Rect x={38} y={246} width={284} height={38} rx={19} fill="#FFD9E0" stroke="#B84A68" strokeWidth={3} />
        {Array.from({ length: SLOTS }, (_, i) => {
          const x = 60 + i * 34.3;
          return (
            <G key={i}>
              <Circle cx={x} cy={265} r={12} fill="#8E3B58" />
              {i >= SLOTS - plugs ? <G transform={`translate(${x} 265) rotate(24)`}><Ellipse rx={11} ry={14} fill="#7A4A2E" stroke="#4A2B18" strokeWidth={2} /><Path d="M0 -12 Q5 -4 0 0 T0 12" stroke="#4A2B18" strokeWidth={2.5} fill="none" /></G> : i < filled ? <Drop x={x} y={265} s={1} /> : null}
            </G>
          );
        })}
      </Piece>
      {Array.from({ length: drops }, (_, i) => {
        const x = 26 + ((i * 89) % 308);
        const y = 60 + ((i * 47) % 160);
        return Math.abs(x - 180) < 92 && y < 200 ? null : <Piece key={i} x={x - 16} y={y - 16} w={32} h={32} dx={sway(loop, 9, i * 0.23)} dy={sway(loop, 7, i * 0.37)}><Drop x={x} y={y} s={0.8} /></Piece>;
      })}
      {mood === "high" ? <Snore loop={loop} x={232} y={120} /> : null}
      {mood === "good" ? <Piece x={60} y={50} w={240} h={150} opacity={pulse(loop, 0.3, 0, 2)}><Path d="M82 92 l-14 -8 M76 118 h-14 M272 92 l12 -8 M282 122 h12 M112 70 l-7 -12" stroke="#FFB52E" strokeWidth={5} strokeLinecap="round" /></Piece> : null}
    </>
  );
}

const Snore = ({ loop, x, y }: { loop: Num; x: number; y: number }) => (
  <Stream loop={loop} count={3} w={34} h={34} from={() => [x, y]} to={(i) => [x + 48 + i * 14, y - 90]}>{(i) => <Path transform={`scale(${0.7 + i * 0.25})`} d="M-8 -9 H8 L-8 9 H8" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</Stream>
);

// Sliders: hours since waking up, hours slept last night.
export function Sleep(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const awake = part(props, 0);
  const slept = part(props, 1);
  const loop = useLoop(!still, 4200);
  const bounce = useLoop(!still, 1000);
  const night = useGlide(awake ** 1.5, still);
  const sky = useSpring(awake, still, { friction: 9 });
  const drops = Math.round(lerp(1, 18, level));
  const charge = lerp(8, 62, slept);
  const bed = mood === "high";
  return (
    <>
      <Backdrop id="sleep-day" stops={["#FFE0B8", "#FFD2B0", "#F9BFA6"]} />
      <Backdrop id="sleep-night" stops={["#2A2A66", "#46407F", "#6B5796"]} opacity={night} />
      {/* The Sun sinks and the Moon climbs behind the window. */}
      <Layer x={118} y={42} w={124} h={92} style={{ overflow: "hidden", borderRadius: 12, backgroundColor: "#8FD6F5" }}>
        <Layer x={-118} y={-42} w={W} h={SCENE_H}>
          <Piece x={118} y={42} w={124} h={92} opacity={night}><Shade id="sleep-window" stops={["#10143F", "#3A3A86"]} /><Rect x={118} y={42} width={124} height={92} fill="url(#sleep-window)" /><Circle cx={136} cy={62} r={2} fill="#fff" /><Circle cx={222} cy={58} r={2.4} fill="#fff" /><Circle cx={156} cy={112} r={1.8} fill="#fff" /><Circle cx={226} cy={104} r={2} fill="#fff" /></Piece>
          <Piece x={150} y={56} w={60} h={60} dy={interpolate(sky, [0, 0.75, 1], [0, 84, 110])}><Circle cx={180} cy={86} r={22} fill="#FFD23F" stroke="#FFF0B8" strokeWidth={5} /></Piece>
          <Piece x={150} y={52} w={62} h={62} dy={interpolate(sky, [0, 0.4, 1], [-92, -80, 0])}><Path d="M186 60 A24 24 0 1 0 202 96 A21 21 0 0 1 186 60 Z" fill="#FFF3CF" /></Piece>
        </Layer>
      </Layer>
      <Piece x={106} y={32} w={148} h={116}><Rect x={118} y={42} width={124} height={92} rx={12} fill="none" stroke="#A9714B" strokeWidth={8} /><Path d="M180 42 V134 M118 88 H242" stroke="#A9714B" strokeWidth={5} /><Path d="M110 138 H250" stroke="#8C5937" strokeWidth={9} strokeLinecap="round" /></Piece>
      <Piece x={70} y={156} w={232} h={144}>
        <Path d="M66 300 H300" stroke="#8C5937" strokeWidth={2} /><Path d="M84 178 V292 M292 214 V292" stroke="#8C5937" strokeWidth={11} strokeLinecap="round" /><Rect x={84} y={240} width={208} height={36} rx={10} fill="#FFF6E8" stroke="#C9A98F" strokeWidth={3} /><Path d="M92 236 Q92 214 118 216 H138 Q152 218 150 240 H92 Z" fill="#fff" stroke="#C9A98F" strokeWidth={3} />
      </Piece>
      {bed ? (
        <Piece x={84} y={170} w={214} h={110} scaleY={pulse(loop, 0.02)}>
          <CatHead x={126} y={218} s={1.15} look="asleep" />
          <Path d="M146 236 Q156 204 198 206 Q256 206 288 238 V272 H140 Z" fill="#5C6BD6" stroke="#333E94" strokeWidth={3} strokeLinejoin="round" /><Path d="M146 238 Q176 226 288 244" stroke="#C9D0FF" strokeWidth={9} fill="none" strokeLinecap="round" /><G fill="#FFD166"><Circle cx={196} cy={222} r={4} /><Circle cx={232} cy={230} r={4} /><Circle cx={212} cy={258} r={4} /><Circle cx={262} cy={260} r={4} /></G>
          <Path d="M104 208 Q118 176 150 190 Q160 196 158 210 Q134 196 104 208 Z" fill="#E5383B" stroke="#8C1F22" strokeWidth={2.5} /><Circle cx={161} cy={212} r={6} fill="#fff" />
        </Piece>
      ) : (
        <Layer x={0} y={0} w={W} h={SCENE_H} dy={hop(bounce, mood === "good" ? 44 : 0)}><Piece x={156} y={146} w={96} h={100} rotate={sway(loop, mood === "good" ? 7 : 3)}><Cat x={200} y={242} s={1.3} look={mood === "good" ? "happy" : "sleepy"} />{mood === "low" ? <Path d="M186 180 l12 5 M216 180 l-12 5" stroke="#5A2A12" strokeWidth={3.5} strokeLinecap="round" /> : null}</Piece></Layer>
      )}
      {bed ? <Snore loop={loop} x={152} y={186} /> : null}
      {/* Left: the sleepy chemical. Right: how well last night filled the battery. */}
      <Piece x={6} y={148} w={72} h={140}>
        <Rect x={22} y={150} width={40} height={14} rx={5} fill="#A9714B" /><Rect x={14} y={162} width={56} height={118} rx={14} fill="#fff" fillOpacity={0.55} stroke="#fff" strokeWidth={4} />
        {Array.from({ length: drops }, (_, i) => <Drop key={i} x={26 + (i % 3) * 16} y={270 - Math.floor(i / 3) * 17 - (i % 3 === 1 ? 5 : 0)} s={0.72} />)}
      </Piece>
      <Piece x={304} y={190} w={50} h={100}><Rect x={320} y={196} width={18} height={9} rx={3} fill="#51607A" /><Rect x={310} y={204} width={38} height={78} rx={9} fill="#fff" stroke="#51607A" strokeWidth={5} /><Rect x={316} y={274 - charge} width={26} height={charge} rx={4} fill={slept < 0.3 ? "#FF6B4A" : slept < 0.55 ? "#FFC93C" : "#5CCB5F"} /><Path d="M331 226 L321 246 H329 L326 262 L338 240 H330 Z" fill="#fff" stroke="#51607A" strokeWidth={1.5} /></Piece>
    </>
  );
}

const Star = ({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) => <Path transform={`translate(${x} ${y}) scale(${r / 10})`} d="M0 -10 L3 -3.5 L10 -3 L4.5 2 L6.5 9 L0 5 L-6.5 9 L-4.5 2 L-10 -3 L-3 -3.5 Z" fill={fill} stroke="#9C6B12" strokeWidth={1.4} strokeLinejoin="round" />;
// Sliders: days since the last practice, times practised, gap between practices.
export function Memory(props: SceneProps) {
  const { mood, band, level, reducedMotion: still } = props;
  const days = part(props, 0);
  const times = 1 + Math.round(part(props, 1) * 5);
  const gap = lerp(13, 27, part(props, 2));
  const loop = useLoop(!still, 4000);
  const spark = useLoop(!still, lerp(2600, 1000, level));
  const clear = useGlide({ low: band === 0 ? 0.12 : 0.5, good: 1, high: 1 }[mood], still);
  const got = mood !== "low";
  const last = 30 + (times - 1) * gap;
  const today = last + lerp(24, 330 - last, days);
  const wire = lerp(2, 15, part(props, 1));
  return (
    <>
      <Backdrop id={`memory-${got ? "clear" : "fog"}`} stops={got ? ["#FFD9E4", "#FFE8CF", "#FFF6D9"] : ["#AEB4D6", "#CDD0E4", "#E6E1E8"]} />
      {got ? <Glow id="memory-glow" x={252} y={108} r={118} color="#FFD166" opacity={0.75} scale={pulse(loop, 0.05)} /> : null}
      <Piece x={4} y={104} w={164} h={132} rotate={sway(loop, 2.5)}><Brainy x={84} y={170} s={0.8} look={band === 0 ? "worried" : got ? "happy" : "calm"} /></Piece>
      <Piece x={140} y={34} w={214} h={164}>
        <Circle cx={158} cy={178} r={6} fill="#fff" /><Circle cx={174} cy={160} r={9} fill="#fff" />
        <Path d="M190 146 Q164 136 176 110 Q166 78 200 72 Q214 40 252 50 Q290 36 308 66 Q346 74 338 110 Q350 142 314 150 Q290 172 256 160 Q216 174 190 146 Z" fill="#fff" stroke="#C9C3DB" strokeWidth={3} />
      </Piece>
      {/* The memory: a day at the beach with a red kite. */}
      <Piece x={186} y={56} w={140} h={102} opacity={clear}>
        <Rect x={196} y={66} width={120} height={82} rx={12} fill="#8FD6F5" /><Path d="M196 116 H316 V136 Q316 148 304 148 H208 Q196 148 196 136 Z" fill="#F5DCA0" /><Path d="M196 112 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V122 H196 Z" fill="#3BA3CF" />
        <Path d="M282 70 L298 86 L284 104 L268 86 Z" fill="#E5383B" stroke="#8C1F22" strokeWidth={2} /><Path d="M284 104 Q276 114 258 118" stroke="#8C1F22" strokeWidth={2} fill="none" /><CatHead x={234} y={122} s={0.85} look="happy" />
      </Piece>
      {band === 0 ? <Piece x={216} y={60} w={80} h={92} dy={sway(loop, 4)}><Path d="M238 88 Q238 68 257 68 Q276 68 276 86 Q276 100 257 106 V118" stroke="#8B84B0" strokeWidth={11} fill="none" strokeLinecap="round" /><Circle cx={257} cy={138} r={7} fill="#8B84B0" /></Piece> : null}
      {band === 1 && !got ? <Piece x={180} y={50} w={150} h={110} dx={sway(loop, 8)} opacity={0.85}><Cloud x={226} y={92} s={0.95} fill="#EDEBF5" /><Cloud x={286} y={128} s={0.9} fill="#F6F4FA" /></Piece> : null}
      {/* Each practice makes the link between brain cells stronger. */}
      <Piece x={166} y={182} w={190} h={54}>
        <Path d="M196 210 Q230 192 260 210 T326 208" stroke="#8B5CC7" strokeWidth={wire} fill="none" strokeLinecap="round" />
        {[190, 330].map((x) => <G key={x}><Path d={`M${x} 209 l-16 -14 M${x} 209 l-18 6 M${x} 209 l-4 20 M${x} 209 l16 -16 M${x} 209 l17 9`} stroke="#6B3FA8" strokeWidth={5} strokeLinecap="round" /><Circle cx={x} cy={209} r={12} fill="#B388F0" stroke="#6B3FA8" strokeWidth={2.5} /></G>)}
      </Piece>
      <Stream loop={spark} count={3} w={14} h={14} from={() => [200, 206]} to={() => [322, 206]} opacity={lerp(0.2, 1, level)}>{() => <Circle r={5} fill="#FFE066" stroke="#F2A516" strokeWidth={1.5} />}</Stream>
      {/* A star for each practice, then the days until today. */}
      <Piece y={240} h={60}>
        <Path d="M-500 276 H860 V300 H-500 Z" fill="#B7D9A0" /><Path d="M14 276 H350" stroke="#6B8F55" strokeWidth={5} strokeLinecap="round" />
        <Path d={`M${last + 14} 266 H${Math.max(last + 15, today - 16)}`} stroke="#8B84B0" strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" />
        {Array.from({ length: times }, (_, i) => <Star key={i} x={30 + i * gap} y={264} r={11} fill="#FFD23F" />)}
        <CatHead x={today} y={262} s={0.66} look={band === 0 ? "worried" : got ? "happy" : "calm"} />
      </Piece>
      {got && !still ? <Splash x={256} y={110} colors={["#FFD166", "#E5383B", "#8FD6F5"]} reach={110} /> : null}
    </>
  );
}
