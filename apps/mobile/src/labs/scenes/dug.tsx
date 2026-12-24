import { Circle, Ellipse, G, Path } from "react-native-svg";
import { blend, Layer, useSpill, W } from "../kit.tsx";
import { sway, useGlide, useLoop, useSpring } from "../motion.ts";
import { Cat } from "./cast.tsx";
import { Backdrop, Cloud, feel, hill, lerp, part, Piece, SCENE_H, Splash, Stream, Tuft } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

const FURS = ["#F6A04D", "#B9BECB", "#F4D9B0", "#8C7A6B", "#E9874B"];
// Sliders: how deep the room is, air holes to the surface, people in the room.
export function Tunnel(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const roof = lerp(134, 208, part(props, 0));
  const holes = 1 + Math.round(part(props, 1) * 9);
  const crowd = 2 + Math.round(part(props, 2, 0) * 8);
  const loop = useLoop(!still, 3600);
  const air = useLoop(!still, lerp(3600, 1300, level));
  const stale = useGlide({ low: 0.34, good: 0.12, high: 0 }[mood], still);
  const holeX = (i: number) => (holes === 1 ? 180 : 58 + (i * 244) / (holes - 1));
  const fresh = Math.min(8, holes + 2);
  return (
    <>
      <Backdrop id="tunnel-day" stops={["#7CCBEF", "#D3EEF2", "#FFF0C9"]}><Circle cx={318} cy={58} r={20} fill="#FFD75E" /><Cloud x={214} y={66} s={0.7} /><Path d={hill(104, 90, 100, 86, 98)} fill="#A9D3A0" /></Backdrop>
      <Piece y={50} h={250}>
        <Path d="M36 104 V72 M330 104 V80" stroke="#7A5236" strokeWidth={8} /><Circle cx={36} cy={68} r={18} fill="#3F9A57" /><Circle cx={22} cy={78} r={12} fill="#4DAA5E" /><Circle cx={330} cy={76} r={15} fill="#3F9A57" />
        <Path d={hill(104, 100, 104, 100, 104)} fill="#6BA765" /><Path d={hill(114, 110, 114, 110, 114)} fill="#B8653C" /><Path d={hill(172, 164, 174, 162, 170)} fill="#9C5232" /><Path d={hill(234, 226, 238, 224, 232)} fill="#7E4129" />
        <G fill="#D99A6C" opacity={0.6}><Ellipse cx={22} cy={150} rx={9} ry={5} /><Ellipse cx={342} cy={196} rx={11} ry={6} /><Ellipse cx={20} cy={252} rx={12} ry={6} /><Ellipse cx={344} cy={274} rx={9} ry={5} /></G>
        {Array.from({ length: holes }, (_, i) => <G key={i}><Path d={`M${holeX(i)} 100 V${roof + 10}`} stroke="#5A2E1C" strokeWidth={15} /><Path d={`M${holeX(i)} 98 V${roof + 12}`} stroke="#CDEFF8" strokeWidth={9} /><Ellipse cx={holeX(i)} cy={100} rx={9} ry={3.5} fill="#3B2417" /></G>)}
        <Path d={`M30 ${roof + 72} V${roof + 34} Q32 ${roof} 74 ${roof} H286 Q328 ${roof} 330 ${roof + 34} V${roof + 72} Z`} fill={{ low: "#6B5A3C", good: "#7C6A5A", high: "#6E8E96" }[mood]} stroke="#4A2516" strokeWidth={4} strokeLinejoin="round" />
        <Path d={`M30 ${roof + 72} H330`} stroke="#4A2516" strokeWidth={6} />
        <Path d={`M52 ${roof + 40} V${roof + 26} M308 ${roof + 40} V${roof + 26}`} stroke="#4A2516" strokeWidth={3} /><Circle cx={52} cy={roof + 22} r={5} fill="#FFD166" /><Circle cx={308} cy={roof + 22} r={5} fill="#FFD166" />
      </Piece>
      <Piece y={92} h={28}><Tuft x={84} y={106} s={0.7} /><Tuft x={270} y={106} s={0.8} /><Tuft x={160} y={104} s={0.6} /></Piece>
      {Array.from({ length: crowd }, (_, i) => {
        const x = 180 + (i - (crowd - 1) / 2) * Math.min(38, 244 / crowd);
        return <Piece key={i} x={x - 22} y={roof + 24} w={46} h={50} dy={sway(loop, 1.5, i * 0.21)} rotate={mood === "low" ? (i % 2 ? 9 : -9) : 0}><Cat x={x} y={roof + 69} s={0.62} fill={FURS[i % 5] ?? "#F6A04D"} look={feel(mood, i % 3 === 1 ? "worried" : "sleepy", "happy", "happy")} /></Piece>;
      })}
      {/* Used air makes the room murky until fresh air comes down the holes. */}
      <Piece x={32} y={roof} w={296} h={70} opacity={stale}><Path d={`M34 ${roof + 68} V${roof + 34} Q36 ${roof + 4} 74 ${roof + 4} H286 Q324 ${roof + 4} 326 ${roof + 34} V${roof + 68} Z`} fill="#B59F54" /></Piece>
      <Stream loop={air} count={fresh} w={14} h={24} from={(i) => [holeX(i % holes), 88]} to={(i) => [holeX(i % holes), roof + 30]} opacity={mood === "low" ? 0.55 : 1}>{() => <Path d="M0 -10 V7 M-5 2 L0 9 L5 2" stroke="#2E9CC4" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</Stream>
      {mood === "high" ? <Piece x={50} y={roof + 6} w={260} h={30} dx={sway(loop, 14)}><Path d={`M70 ${roof + 22} h56 q12 0 10 -8 q-6 -6 -10 0 M190 ${roof + 26} h66 q12 0 10 -8 q-6 -6 -10 0`} stroke="#E9FBFF" strokeWidth={4} fill="none" strokeLinecap="round" /></Piece> : null}
    </>
  );
}

const TOWERS = [[92, 118, 0.62], [136, 104, 0.8], [180, 78, 1.1], [224, 104, 0.8], [268, 118, 0.62]] as const;
// Sliders: how steep the canal is, how deep its water is.
export function Canal(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const depth = lerp(12, 54, part(props, 1));
  const run = useLoop(!still, lerp(7500, 900, level));
  const loop = useLoop(!still, 3600);
  const bob = useLoop(!still, lerp(3600, 800, level));
  const tilt = useSpring(lerp(1, 13, part(props, 0)), still, { friction: 9 });
  const low = useSpring(54 - depth, still, { friction: 9 });
  const water = blend("#4FB6DC", "#A8764A", mood === "high" ? 0.6 : mood === "low" ? 0.3 : 0);
  const rice = { low: "#C9A94B", good: "#4FAF3B", high: "#9BAA4A" }[mood];
  const more = Math.ceil(useSpill() / 56);
  return (
    <>
      <Backdrop id="canal-dawn" stops={["#F9B27C", "#FFD9A3", "#FFF0CE"]}>
        <Circle cx={180} cy={104} r={62} fill="#FFF3C4" opacity={0.6} /><Circle cx={180} cy={104} r={42} fill="#FFDF7A" />
        {TOWERS.map(([x, y, s]) => <Path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -26 Q5 -18 7 -10 L12 -4 L11 4 L16 12 L15 20 L20 30 V90 H-20 V30 L-15 20 L-16 12 L-11 4 L-12 -4 L-7 -10 Q-5 -18 0 -26 Z" fill="#8C6A73" />)}
        <Path d="M48 150 H312 V176 H48 Z M30 164 H330 V184 H30 Z" fill="#7A5A66" /><Path d="M64 156 v18 M84 156 v18 M104 156 v18 M124 156 v18 M144 156 v18 M216 156 v18 M236 156 v18 M256 156 v18 M276 156 v18 M296 156 v18" stroke="#5F4452" strokeWidth={4} />
        <Path d={hill(178, 172, 182, 174, 180)} fill="#7FAE6B" />
      </Backdrop>
      {/* Water runs downhill to the right. */}
      <Layer x={0} y={0} w={W} h={SCENE_H} rotate={tilt} style={{ transformOrigin: "50% 74%" }}>
        <Layer x={-40 - more * 56} y={182} w={W + 80 + more * 112} h={70} style={{ overflow: "hidden" }}>
            <Piece x={1} y={0} w={W + 80 + more * 112} h={130} dy={low}>
              <Path d={`M-4 16 ${"q14 -7 28 0 t28 0 ".repeat(9 + more * 2)} V130 H-4 Z`} fill={water} /><Path d={`M-4 16 ${"q14 -7 28 0 t28 0 ".repeat(9 + more * 2)}`} stroke="#fff" strokeWidth={3} fill="none" />
            </Piece>
        </Layer>
        <Stream loop={run} count={8} clump={2} spread={[70, Math.max(0, depth - 14)]} w={lerp(26, 76, level)} h={8} from={() => [-80, 246 - (depth - 10) / 2]} to={() => [440, 246 - (depth - 10) / 2]}>{() => <Path d={`M${-lerp(7, 32, level)} 0 H${lerp(7, 32, level)}`} stroke="#E9FAFF" strokeWidth={3.5} strokeLinecap="round" />}</Stream>
        <Piece x={-60} y={238} w={480} h={160}>
          <Path d="M-500 250 H860 V400 H-500 Z" fill="#A8744A" /><Path d="M-500 252 H860" stroke="#7D4F2E" strokeWidth={6} /><Path d="M-20 274 h40 M60 284 h50 M150 272 h40 M230 286 h54 M320 274 h40" stroke="#8C5C38" strokeWidth={5} strokeLinecap="round" />
        </Piece>
        {/* Slow water drops its sand; fast water bites into the bank. */}
        {mood === "low" ? <Piece x={20} y={218} w={320} h={36}><Path d="M36 251 Q66 222 98 251 Z M126 251 Q164 216 204 251 Z M236 251 Q264 226 296 251 Z" fill="#EBC77F" stroke="#B98242" strokeWidth={2.5} /></Piece> : null}
        {mood === "high" ? <Piece x={20} y={240} w={330} h={44}><Path d="M40 250 Q54 276 74 252 Q92 280 112 250 Z M176 250 Q194 280 216 254 Q230 272 246 250 Z M296 250 Q310 274 328 250 Z" fill={water} stroke="#5A3520" strokeWidth={3} /></Piece> : null}
        {mood === "high" ? <Stream loop={run} count={8} clump={2} spread={[30, 14]} w={14} h={14} from={(i) => [56 + i * 74, 248]} to={(i) => [136 + i * 78, 208 - (i % 3) * 14]}>{(i) => <Path d="M-4 3 L-2 -4 L4 -3 L5 3 L0 5 Z" fill={i % 2 ? "#8C5C38" : "#5A3520"} />}</Stream> : null}
        <Layer x={0} y={0} w={W} h={SCENE_H} dy={low}>
          <Piece x={86} y={128} w={124} h={92} pivot={[146, 206]} dy={sway(bob, mood === "high" ? 6 : 2, 0, 2)} dx={sway(loop, mood === "low" ? 1 : 12)} rotate={sway(bob, mood === "high" ? 9 : 2)}>
            <Cat x={146} y={200} s={0.95} look={feel(mood, "sleepy", "happy", "shock")} /><Path d="M92 186 Q104 194 112 194 H184 Q194 194 204 184 Q200 214 176 216 H118 Q98 214 92 186 Z" fill="#8A5A3C" stroke="#55341E" strokeWidth={3} strokeLinejoin="round" /><Path d="M104 202 H192" stroke="#C98E5E" strokeWidth={3} />
          </Piece>
        </Layer>
      </Layer>
      {/* The rice field waits at the low end. */}
      <Piece x={262} y={214} w={98} h={86}><Path d="M270 302 Q276 262 300 260 H860 V302 Z" fill="#7D4F2E" /><Path d="M294 264 H860" stroke={mood === "low" ? "#C49A5F" : "#5FC0E8"} strokeWidth={7} />
        {[302, 320, 338, 354].map((x) => <Path key={x} d={mood === "good" ? `M${x} 262 Q${x - 3} 240 ${x - 9} 232 M${x} 262 V224 M${x} 262 Q${x + 3} 240 ${x + 9} 230` : `M${x} 262 Q${x - 3} 246 ${x - 11} 248 M${x} 262 V240 M${x} 262 Q${x + 3} 246 ${x + 11} 250`} stroke={rice} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
      </Piece>
      {mood === "high" && !still ? <Splash x={300} y={250} colors={["#fff", "#A8764A", "#4FB6DC"]} reach={90} /> : null}
    </>
  );
}
