import { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend, INK, Layer, W } from "../kit.tsx";
import { mapTo, sway, useGlide, useLoop, useSpring, type Num } from "../motion.ts";
import { Cat, CatHead, House } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, hill, lerp, part, Piece, pulse, SCENE_H, Splash, Shade, Stream, Waves, type Expression } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

function Fish({ x, y, s = 1, fill, look = "happy" }: { x: number; y: number; s?: number; fill: string; look?: Expression }) {
  const dark = blend(fill, INK, 0.35);
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Path d="M24 0 Q36 -18 46 -18 Q40 0 46 18 Q36 18 24 0 Z M-8 -20 Q6 -34 20 -26 L16 -14 Z" fill={dark} />
      <Path d="M-34 2 Q-22 -24 2 -23 Q24 -20 32 0 Q22 21 0 22 Q-24 20 -34 2 Z" fill={fill} stroke={dark} strokeWidth={2} />
      <Path d="M4 -4 Q18 -8 20 2 Q18 12 4 8 Z" fill={dark} opacity={0.7} />
      <Face x={-15} y={0} s={9} look={look} blush={blend(fill, "#ffffff", 0.35)} />
    </G>
  );
}

const Rain = ({ loop, x, y, w, drop, amount, color = "#4C8FD0" }: { loop: Num; x: number; y: number; w: number; drop: number; amount: number; color?: string }) => (
  <Stream loop={loop} count={15} show={amount * 15} clump={5} spread={[w * 0.8, 30]} w={8} h={18} from={(i) => [x + w * (0.45 + 0.1 * (i % 2)), y + 10]} to={(i) => [x - 8 + w * (0.45 + 0.1 * (i % 2)), y + drop - 10]}>
    {() => <Path d="M1 -7 L-1 5" stroke={color} strokeWidth={3} strokeLinecap="round" />}
  </Stream>
);

// How deep each colour of sunlight goes, as a share of the slider's 80 metres.
const LIGHT = [["#FF4B4B", 0.12], ["#FF9F2E", 0.25], ["#FFE45C", 0.45], ["#4EDC8A", 0.8], ["#4FA8FF", 2.5]] as const;
const FADE = [[0, "#FF3B40"], [0.2, "#E23B3F"], [0.35, "#A9484A"], [0.5, "#5B4652"], [0.62, "#34415A"], [0.8, "#1D4A7C"], [1, "#173F70"]] as const;
// Sliders: how deep, how far away the fish is.
export function Ocean(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const depth = part(props, 0);
  const away = part(props, 1);
  const loop = useLoop(!still, 4200);
  const rise = useLoop(!still, 3400);
  const dark = useGlide(depth ** 0.7, still);
  const surface = useSpring(-lerp(0, 90, Math.min(1, depth * 3)), still, { friction: 9 });
  const floor = useSpring(lerp(70, 0, depth), still, { friction: 9 });
  const fishX = useSpring(lerp(0, 122, away), still, { friction: 9 });
  const fishSize = useSpring(lerp(1.15, 0.5, away), still);
  const i = Math.max(1, FADE.findIndex(([at]) => at >= level));
  const [a, from] = FADE[i - 1] ?? FADE[0];
  const [b, to] = FADE[i] ?? FADE[6];
  const color = blend(from, to, (level - a) / (b - a || 1));
  return (
    <>
      <Backdrop id="ocean-lit" stops={["#7FE0EE", "#33AFD8", "#1A7DB8"]} />
      <Backdrop id="ocean-deep" stops={["#1660A6", "#0B3A78", "#061D47"]} opacity={dark} />
      {LIGHT.map(([ray, reach], n) => {
        const length = Math.min(1, (0.5 * reach) / Math.max(0.01, depth));
        return <Ray key={ray} x={34 + n * 66} color={ray} length={length} still={still} />;
      })}
      <Piece x={-30} y={-6} w={W + 60} h={54} dy={surface} dx={sway(loop, 12)}>
        <Path d={`M-40 -10 H400 V24 ${"q-15 14 -30 0 t-30 0 ".repeat(7)} H-40 Z`} fill="#DDF8FF" />
        <Path d={`M400 26 ${"q-15 14 -30 0 t-30 0 ".repeat(7)}`} stroke="#fff" strokeWidth={4} fill="none" />
      </Piece>
      <Piece y={216} h={84} dy={floor}>
        <Path d={hill(270, 254, 272, 258, 268)} fill="#D9B77E" opacity={0.75} />
        <Path d="M40 272 q-14 -30 -4 -44 q6 14 8 24 q2 -26 14 -34 q2 24 -2 40 q10 -10 18 -10 q-4 20 -18 28 Z" fill="#7C5CA8" />
        <Path d="M300 274 v-24 M300 262 q-14 0 -14 -16 M300 256 q14 0 14 -18" stroke="#B0567E" strokeWidth={8} strokeLinecap="round" fill="none" />
        <Path d="M180 276 q-8 -14 2 -26 q10 -12 2 -26 M196 278 q-8 -12 0 -22 q8 -10 2 -20" stroke="#2F8F6B" strokeWidth={5} fill="none" strokeLinecap="round" />
      </Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={fishX} dy={sway(loop, 6, 0.3)}>
        <Piece x={128} y={114} w={110} h={76} scale={fishSize} rotate={sway(loop, 3, 0, 2)}><Fish x={178} y={152} s={1.1} fill={color} look={feel(mood, "worried", "calm", "happy")} /></Piece>
      </Layer>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={sway(loop, 5)}>
        <Piece x={0} y={96} w={136} h={118} rotate={-6}>
          <Path d="M34 164 L6 150 L2 166 L30 176 Z M32 178 L4 184 L10 198 L36 186 Z" fill="#FFC145" stroke="#9C6B12" strokeWidth={1.5} />
          <Path d="M28 172 Q36 150 66 154 L82 160 L78 184 Q46 194 28 172 Z" fill="#2B3A67" />
          <Rect x={40} y={136} width={32} height={18} rx={8} fill="#FFC145" stroke="#9C6B12" strokeWidth={2} />
          <Path d="M72 176 Q92 188 104 178" stroke="#2B3A67" strokeWidth={9} strokeLinecap="round" fill="none" />
          <CatHead x={92} y={148} s={1} look={feel(mood, "shock", "calm", "happy")} />
          <Circle cx={92} cy={147} r={29} fill="#DDF6FF" opacity={0.12} /><Circle cx={92} cy={147} r={29} fill="none" stroke="#EAFBFF" strokeWidth={3.5} />
          <Path d="M74 134 Q78 126 88 124" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" />
        </Piece>
      </Layer>
      <Stream loop={rise} count={6} w={16} h={16} drift={4} from={(n) => [84 + (n % 3) * 7, 112]} to={(n) => [80 + (n % 4) * 10, 8]}>
        {(n) => <Circle r={3 + (n % 3)} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={1.5} />}
      </Stream>
    </>
  );
}

function Ray({ x, color, length, still }: { x: number; color: string; length: number; still: boolean }) {
  const reach = useSpring(length, still, { friction: 9 });
  return (
    <Piece x={x - 24} y={0} w={78} h={290} pivot={[x, 0]} scaleY={reach} opacity={0.42}>
      <Path d={`M${x - 11} 0 H${x + 11} L${x + 26} 270 Q${x + 14} 292 ${x} 270 Z`} fill={color} />
    </Piece>
  );
}

// Sliders: rain upstream, sea tide, wetlands that soak water up.
export function River(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const rain = part(props, 0);
  const loop = useLoop(!still, 4200);
  const fall = useLoop(!still, 1100);
  const jump = useLoop(!still, 2600);
  const top = { low: 262, good: 236, high: 200 }[mood] - level * 8;
  const water = useSpring(top - 230, still, { tension: 20, friction: 6 });
  const tide = useSpring(lerp(34, -22, part(props, 1)), still, { friction: 9 });
  const reeds = useSpring(lerp(0.3, 1.2, part(props, 2)), still);
  const cloud = useSpring(lerp(0.55, 1.25, rain), still);
  return (
    <>
      <Backdrop id={`river-${mood}`} stops={mood === "high" ? ["#6C7F9C", "#A9BBC9", "#E2D8B8"] : ["#79C6EC", "#CDEBF5", "#FFEFC4"]}>
        <Path d="M-10 210 L34 116 L62 152 L92 96 L150 210 Z" fill="#7FA6A0" /><Path d="M-10 214 L20 160 L52 190 L84 150 L130 214 Z" fill="#5F8F7C" />
        <Path d={hill(206, 212, 210, 214, 226)} fill="#A8D08A" />
      </Backdrop>
      {/* The sea pushes in from the right. */}
      <Piece x={236} y={150} w={164} h={150} dy={tide} dx={sway(loop, 4)}>
        <Path d="M244 300 Q270 214 304 206 q12 -8 24 0 t24 0 t24 0 t24 0 V300 Z" fill="#2B8FC4" /><Path d="M262 236 Q280 212 304 206 q12 -8 24 0 t24 0 t24 0" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
      </Piece>
      <Rain loop={fall} x={42} y={74} w={78} drop={108} amount={rain} />
      <Piece x={0} y={14} w={170} h={90} scale={cloud} dx={sway(loop, 4)}><Cloud x={82} y={58} s={1.35} fill={blend("#FFFFFF", "#66748F", rain)} /></Piece>
      <Piece y={218} h={82}>
        <Path d={hill(262, 268, 272, 270, 280)} fill={mood === "low" ? "#D3AE72" : "#8A9A55"} />
        {mood === "low" ? <Path d="M30 280 l18 6 l10 -8 l20 10 M120 284 l16 -6 l14 10 l20 -6 M230 286 l14 -8 l16 8 l22 -4 M58 292 l-6 -10 M150 294 l4 -12" stroke="#94703F" strokeWidth={2.5} fill="none" strokeLinecap="round" /> : null}
      </Piece>
      <Piece x={4} y={176} w={150} h={104} pivot={[80, 276]} scaleY={reeds}>
        {[18, 40, 62, 84, 106, 128].map((x, i) => (
          <G key={x}><Path d={`M${x} 276 Q${x - 5} 240 ${x - 9} ${212 + (i % 3) * 8} M${x + 3} 276 Q${x + 5} 240 ${x + 10} ${206 + (i % 2) * 12} M${x + 1} 276 V${196 + (i % 3) * 6}`} stroke={i % 2 ? "#2F8A55" : "#46A565"} strokeWidth={4.5} fill="none" strokeLinecap="round" /><Rect x={x - 2} y={186 + (i % 3) * 6} width={6} height={17} rx={3} fill="#8A5A3C" /></G>
        ))}
      </Piece>
      <Piece x={168} y={46} w={126} h={240}>
        <Path d="M186 196 V280 M212 196 V280 M246 196 V280 M272 196 V280" stroke="#6B4226" strokeWidth={6} />
        <Path d="M190 268 L208 210 M196 254 H204 M193 240 h14" stroke="#8A5A3C" strokeWidth={3} />
        <Rect x={176} y={190} width={106} height={8} rx={3} fill="#8A5A3C" />
        <Rect x={186} y={146} width={86} height={46} fill="#F2D6A2" /><Path d="M186 158 h86 M186 170 h86" stroke="#D3AE72" strokeWidth={2} />
        <Rect x={216} y={158} width={24} height={34} fill="#6B4226" /><Rect x={193} y={158} width={16} height={14} fill="#FFD166" /><Rect x={248} y={158} width={16} height={14} fill="#FFD166" />
        <Path d="M172 148 Q200 112 229 106 Q258 112 288 148 Z" fill="#C98E3B" /><Path d="M184 144 l10 -14 M204 144 l8 -26 M229 144 v-34 M254 144 l-8 -26 M274 144 l-10 -14" stroke="#9C6B2B" strokeWidth={2} />
        {mood === "high" ? <Cat x={229} y={110} s={0.75} look="shock" /> : <Cat x={260} y={192} s={0.62} look={feel(mood, "sleepy", "happy", "shock")} />}
      </Piece>
      <Waves y={230} loop={loop} fill={mood === "low" ? "#C49A5F" : "#B07E48"} crest="#F0D3A0" dy={water} opacity={0.9} />
      {mood === "good" ? [70, 150, 316].map((x, i) => (
        <Piece key={x} x={x - 26} y={176} w={52} h={64} dy={sway(jump, 22, i * 0.33)} rotate={sway(jump, 26, i * 0.33 + 0.25)}><Fish x={x} y={214} s={0.48} fill={["#FF8A3D", "#5BB8E8", "#F2C230"][i] ?? "#FF8A3D"} /></Piece>
      )) : null}
      {mood === "low" ? <Piece x={110} y={250} w={66} h={44}><Ellipse cx={142} cy={284} rx={30} ry={7} fill="#7FB7C9" /><Fish x={140} y={274} s={0.42} fill="#FF8A3D" look="worried" /></Piece> : null}
      {mood === "high" ? (
        <Piece x={20} y={174} w={330} h={50} dx={sway(loop, 16)} dy={sway(loop, 5, 0.3, 2)}>
          <Path d="M50 196 q18 22 40 0 Z" fill="#D9603B" /><Path d="M46 196 h48" stroke="#8E2A1C" strokeWidth={4} strokeLinecap="round" />
          <Path d="M122 206 l22 -14 l8 12 l-22 12 Z" fill="#8A5A3C" /><Circle cx={308} cy={198} r={12} fill="#E94F37" /><Path d="M297 194 q11 6 22 0" stroke="#fff" strokeWidth={4} fill="none" />
        </Piece>
      ) : null}
      {mood === "high" && !still ? <Splash x={230} y={200} colors={["#E8C48D", "#B07E48", "#fff"]} reach={90} /> : null}
    </>
  );
}

const PEAKS = [[34, 88, 25], [116, 74, 27], [198, 94, 24]] as const;
// Limestone towers. Rain lowers the floor between them.
function karst(floor: number, carved: number): string {
  const lean = lerp(17, 6, carved);
  const edge = (x: number, y: number) => ` L${x} ${y}`;
  let d = `M-4 302 V${lerp(110, floor, 0.75)}`;
  for (const [x, top, half] of PEAKS)
    d += `${edge(x - half - lean, floor)} Q${x - half} ${floor - 6} ${x - half + 2} ${lerp(floor, top, 0.5)} Q${x - half} ${top + 6} ${x - 6} ${top} Q${x + half} ${top - 2} ${x + half - 1} ${lerp(floor, top, 0.45)} Q${x + half} ${floor - 6} ${x + half + lean} ${floor}`;
  return `${d} L262 ${floor + 4} Q284 ${floor + 30} 296 302 Z`;
}
// Sliders: valleys carved by rain, sea rise. The floor and the sea meet when
// the two shares add up to 220 of 240 metres, as in the wonder.
export function Islands(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const carved = part(props, 0);
  const risen = part(props, 1);
  const loop = useLoop(!still, 4600);
  const fall = useLoop(!still, 1000);
  const sea = useSpring(291 - 85 * risen - 230, still, { friction: 9 });
  const floor = 135 + 85 * carved;
  const flooded = mood !== "low";
  const walker = useSpring(floor - 112, still, { friction: 9 });
  return (
    <>
      <Backdrop id={`islands-${mood}`} stops={flooded ? ["#6CC5E8", "#C8EDF2", "#FFE9BF"] : ["#8FB6D8", "#DCE7E4", "#F6E3BB"]}>
        <Circle cx={300} cy={60} r={36} fill="#FFF3C4" opacity={0.7} /><Circle cx={300} cy={60} r={22} fill="#FFD75E" />
        <Path d="M0 300 V170 Q10 126 26 128 Q42 130 46 176 Q60 180 66 150 Q80 110 96 118 Q112 128 114 180 Q140 186 152 156 Q164 128 178 134 Q196 142 196 190 L236 196 Q246 150 262 152 Q280 156 280 202 H360 V300 Z" fill="#A7C9CC" />
      </Backdrop>
      <Waves y={230} loop={loop} fill="#1F9BA6" crest="#D9FBF5" dy={sea} />
      <Piece y={64} w={300} h={236}>
        <Path d={karst(floor, carved)} fill="#8E9A93" stroke="#55635F" strokeWidth={2.5} strokeLinejoin="round" />
        {PEAKS.map(([x, top, half], i) => (
          <G key={x}>
            <Path d={`M${x - half * 0.5} ${top + 24} V${lerp(top, floor, 0.75)} M${x + half * 0.35} ${top + 20} V${lerp(top, floor, 0.85)} M${x} ${top + 34} V${lerp(top, floor, 0.6)}`} stroke="#6E7C76" strokeWidth={3} strokeLinecap="round" />
            <Path d={`M${x - half - 1} ${top + 26} q-4 -14 8 -18 q2 -14 16 -12 q12 -10 20 2 q12 2 10 16 q4 8 -4 12 q-8 2 -12 -6 q-8 10 -16 0 q-8 12 -22 6 Z`} fill={i % 2 ? "#3F9A57" : "#4DAA5E"} />
          </G>
        ))}
        <Path d={`M52 ${floor + 2} h42 M134 ${floor + 2} h42 M216 ${floor + 3} h42`} stroke="#5FB05F" strokeWidth={7} strokeLinecap="round" />
      </Piece>
      <Rain loop={fall} x={24} y={36} w={210} drop={lerp(70, 150, carved)} amount={0.25 + carved * 0.75} />
      <Piece h={60} dx={sway(loop, 6)}><Cloud x={70} y={28} s={0.9 + carved * 0.3} fill="#EAF1F6" /><Cloud x={176} y={24} s={0.8 + carved * 0.4} fill="#D3DEE8" /></Piece>
      {flooded ? null : <Piece x={52} y={40} w={46} h={74} dy={walker}><Cat x={74} y={112} s={0.62} look="happy" /><Path d="M56 84 L74 68 L92 84 Q74 91 56 84 Z" fill="#E8C77A" stroke="#A98336" strokeWidth={1.5} /></Piece>}
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={sea}>
        <Piece x={262} y={142} w={98} h={104} dy={sway(loop, 3, 0, 2)} rotate={sway(loop, 3, 0.2)}>
          <Path d="M312 224 V150" stroke="#6B4226" strokeWidth={4} />
          <Path d="M308 152 Q276 176 272 214 Q290 220 308 216 Z M316 158 Q344 176 346 212 Q330 218 316 214 Z" fill="#D9482F" stroke="#8E2A1C" strokeWidth={2} />
          <Path d="M300 160 Q288 186 288 217 M308 180 L280 186 M308 198 L274 202 M326 166 Q332 190 330 215 M316 184 L342 188" stroke="#8E2A1C" strokeWidth={1.5} fill="none" />
          <Path d="M272 222 H352 Q346 242 330 243 H294 Q278 242 272 222 Z" fill="#8A5A3C" stroke="#55341E" strokeWidth={2} />
          {flooded ? <CatHead x={296} y={218} s={0.6} look="happy" /> : null}
        </Piece>
      </Layer>
      <Waves y={238} loop={loop} fill="#157F8C" crest="#A8EDE6" phase={0.5} swing={10} dy={sea} opacity={flooded ? 0.55 : 0} />
    </>
  );
}

// Sliders: how deep the water sample is, gas in each litre.
export function Lake(props: SceneProps) {
  const { mood, reducedMotion: still } = props;
  const deep = part(props, 0);
  const gas = Math.round(lerp(3, 16, part(props, 1)));
  const loop = useLoop(!still, 4800);
  const fizz = useLoop(!still, mood === "high" ? 900 : 2600);
  const lens = useSpring(lerp(0, 60, deep), still, { friction: 9 });
  const squeeze = useSpring(lerp(1.35, 0.98, deep), still);
  const blast = useSpring(mood === "high" ? 1 : 0, still, { tension: 26, friction: 5 });
  const fog = useGlide(mood === "high" ? 1 : 0, still, 1400);
  const bubble = { good: 2.2, low: 3.6, high: 6 }[mood];
  return (
    <>
      <Backdrop id={`lake-${mood}`} stops={mood === "high" ? ["#4B5B86", "#9AA9C4", "#E6E1D0"] : ["#74C3EA", "#C9EAF3", "#FBEFC9"]}>
        <Path d="M-10 150 L50 66 L92 108 L150 70 L210 110 L268 58 L372 156 V300 H-10 Z" fill="#7CA58E" />
      </Backdrop>
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={mapTo(blast, [0, 0.2, 1], [0, 1, 1])}>
        <Piece x={90} y={-6} w={180} h={150} pivot={[180, 132]} scaleY={blast} scaleX={pulse(fizz, 0.04)}>
          <Path d="M160 140 Q168 70 142 40 Q104 44 108 18 Q124 -6 152 6 Q180 -14 208 6 Q240 -6 252 18 Q254 44 218 40 Q194 70 202 140 Z" fill="#EFF8FC" stroke="#B9D3E0" strokeWidth={2.5} />
          <Path d="M172 138 Q178 74 166 34 M190 138 Q186 80 198 40" stroke="#BFE0EE" strokeWidth={5} fill="none" strokeLinecap="round" />
        </Piece>
      </Layer>
      <Piece y={96}>
        <Path d="M-4 134 Q30 120 62 128 Q74 132 84 170 Q104 250 180 256 Q256 250 276 170 Q286 132 298 128 Q330 120 364 134 V302 H-4 Z" fill="#8A6A54" />
        <Path d="M-4 134 Q30 120 62 128 Q74 132 80 156 Q50 140 -4 150 Z M364 134 Q330 120 298 128 Q286 132 280 156 Q310 140 364 150 Z" fill="#5FA763" />
        <Path d="M20 190 l22 8 M50 240 l24 -6 M30 276 l26 6 M330 196 l-22 8 M310 246 l-24 -4 M334 280 l-26 4 M150 282 l20 -6 l22 8" stroke="#6B4E3C" strokeWidth={4} strokeLinecap="round" fill="none" />
        <Shade id="lake-water" stops={["#46B4DA", "#1B6CA8", "#0C356B"]} />
        <Path d="M70 142 Q80 150 84 170 Q104 250 180 256 Q256 250 276 170 Q280 150 290 142 Q180 134 70 142 Z" fill="url(#lake-water)" />
        <Ellipse cx={180} cy={142} rx={110} ry={7} fill="#A8E4F5" />
      </Piece>
      <Piece x={88} y={140} w={80} h={60} scale={pulse(fizz, mood === "high" ? 0.08 : 0.02)}><Face x={126} y={166} s={17} ink="#062347" look={feel(mood, "worried", "asleep", "shock")} /></Piece>
      {mood === "high" ? (
        <Stream loop={fizz} count={14} clump={3} spread={[34, 30]} w={18} h={18} from={(i) => [180 + (i % 3) * 6, 240]} to={(i) => [178 + ((i * 3) % 4) * 4, 140]}>{(i) => <Circle r={4 + (i % 4)} fill="#fff" fillOpacity={0.6} stroke="#fff" strokeWidth={1.5} />}</Stream>
      ) : null}
      {/* A close look at the water at this depth. The deeper, the harder the squeeze. */}
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={lens}>
        <Piece x={146} y={118} w={116} h={92}>
          <Defs><ClipPath id="lake-lens"><Circle cx={204} cy={164} r={27} /></ClipPath></Defs>
          <Circle cx={204} cy={164} r={29} fill={mood === "high" ? "#58BCE0" : "#1E77B5"} stroke="#FFD166" strokeWidth={5} />
          <G clipPath="url(#lake-lens)">
            {Array.from({ length: gas }, (_, i) => <Circle key={i} cx={204 + 23 * Math.sqrt((i + 0.5) / gas) * Math.cos(i * 2.4)} cy={164 + 23 * Math.sqrt((i + 0.5) / gas) * Math.sin(i * 2.4)} r={bubble * (0.7 + (i % 3) * 0.25)} fill={mood === "good" ? "#A7DDF5" : "#fff"} fillOpacity={mood === "high" ? 0.75 : 0.9} stroke="#fff" strokeWidth={mood === "high" ? 1.5 : 0} />)}
          </G>
        </Piece>
        <Piece x={140} y={100} w={128} h={128} scale={squeeze} opacity={lerp(0.35, 1, deep)}>
          {[0, 90, 180, 270].map((d) => <Path key={d} transform={`rotate(${d + 45} 204 164)`} d="M201 104 h6 v12 h7 l-10 12 l-10 -12 h7 Z" fill="#FFD166" stroke="#9C6B12" strokeWidth={1.2} />)}
        </Piece>
      </Layer>
      {/* Heavy gas spills over the rim and hugs the ground. */}
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={fog}>
        <Piece x={-20} y={84} w={400} h={80} dx={sway(loop, 9)} opacity={0.88}>
          <Cloud x={20} y={132} s={1.1} fill="#F4F8FA" /><Cloud x={92} y={122} s={1.2} fill="#fff" /><Cloud x={272} y={122} s={1.25} fill="#fff" /><Cloud x={342} y={132} s={1.1} fill="#F4F8FA" />
        </Piece>
      </Layer>
      {mood === "high" && !still ? <Splash x={180} y={130} colors={["#fff", "#BFE8F7", "#7CCBE8"]} reach={140} size={13} /> : null}
    </>
  );
}

// Sliders: water from the stream, stirring the mud, the gap in the mud wall.
export function Terraces(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const flow = part(props, 0);
  const stir = part(props, 1);
  const gap = part(props, 2);
  const loop = useLoop(!still, 4400);
  const run = useLoop(!still, 800);
  const walk = useLoop(!still, lerp(7000, 2400, stir));
  const water = useSpring({ low: 26, good: 6, high: -16 }[mood] - level * 4, still, { tension: 24, friction: 6 });
  const spout = useSpring(lerp(0.25, 1.35, flow), still);
  const leak = useSpring(lerp(0.15, 1.2, gap), still);
  const rice = { low: "#C9A94B", good: "#54B435", high: "#6FA04A" }[mood];
  const mud = blend("#8FC1CC", "#9A6B42", 0.25 + stir * 0.7);
  return (
    <>
      <Backdrop id="terraces-sky" stops={["#7CC9EE", "#D6EFEF", "#FFE8B5"]}>
        <Path d="M-10 170 L60 70 L120 130 L190 52 L270 128 L320 84 L376 170 V300 H-10 Z" fill="#8FBFA2" />
        {[[110, "#5BA05F"], [134, "#6DB35F"], [158, "#4E9A5B"], [182, "#7CBF5E"]].map(([y, fill], i) => (
          <G key={y}><Path d={hill(Number(y) + 16, Number(y) + 2, Number(y) + 12, Number(y) - 4 + i * 2, Number(y) + 10)} fill={fill as string} /><Path d={hill(Number(y) + 16, Number(y) + 2, Number(y) + 12, Number(y) - 4 + i * 2, Number(y) + 10)} fill="none" stroke="#E9F6D2" strokeWidth={3} opacity={0.75} /></G>
        ))}
        <House x={300} y={142} s={0.8} wall="#D9B77E" roof="#8A5A3C" />
      </Backdrop>
      <Piece y={196} h={104}><Path d="M-4 212 H40 Q48 212 48 222 V268 H298 V222 Q300 208 318 208 Q336 208 338 222 L346 302 H-4 Z" fill="#8A5A3C" /><Path d="M48 262 H298 V276 H48 Z" fill="#6B4226" /><Path d="M-4 212 H42 V222 H-4 Z" fill="#5FA763" /></Piece>
      <Layer x={49} y={196} w={248} h={74} style={{ overflow: "hidden" }}>
        <Layer x={-49} y={-196} w={W} h={SCENE_H}>
          <Piece x={40} y={150} w={270} h={120}>
            {[72, 96, 120, 226, 250, 274].map((x, i) => (
              <Path key={x} d={mood === "low" ? `M${x} 264 Q${x - 2} 246 ${x - 15} 246 M${x} 264 Q${x + 2} 240 ${x + 15} 248 M${x} 264 V244` : `M${x} 264 Q${x - 4} 230 ${x - 12} ${218 + (i % 2) * 5} M${x} 264 Q${x + 4} 228 ${x + 12} ${214 + (i % 3) * 5} M${x} 264 V${202 + (i % 2) * 5}`} stroke={rice} strokeWidth={5} fill="none" strokeLinecap="round" />
            ))}
          </Piece>
        </Layer>
      </Layer>
      <Layer x={0} y={0} w={W} h={SCENE_H} dx={sway(walk, lerp(6, 34, stir))} dy={sway(walk, 2.5, 0, 4)}><Buffalo look={feel(mood, "worried", "happy", "shock")} /></Layer>
      <Layer x={48} y={160} w={250} h={110} style={{ overflow: "hidden" }}>
        <Layer x={-48} y={-160} w={W} h={SCENE_H}><Waves y={238} loop={loop} fill={mud} crest="#EAF9FA" swing={9} dy={water} opacity={0.82} /></Layer>
      </Layer>
      {mood === "low" ? <Piece x={48} y={254} w={250} h={16}><Path d="M64 268 l16 -8 l14 8 l18 -7 M150 266 l14 -6 l14 8 M206 268 l16 -8 l18 7 l14 -6" stroke="#5A3520" strokeWidth={2.5} fill="none" /></Piece> : null}
      <Piece x={0} y={160} w={100} h={96} pivot={[50, 172]} scaleX={spout}><Path d="M42 172 Q66 172 66 200 V250 H44 V204 Q44 190 32 190 Z" fill="#5FC0E8" opacity={0.9} /><Path d="M52 180 Q58 188 57 246" stroke="#fff" strokeWidth={3} fill="none" opacity={0.8} /></Piece>
      <Piece x={0} y={156} w={56} h={34}><Path d="M-4 166 H46 V182 H-4 Z" fill="#B7C45A" stroke="#76803A" strokeWidth={2} /><Path d="M14 166 v16 M36 166 v16" stroke="#76803A" strokeWidth={2.5} /></Piece>
      <Piece x={290} y={200} w={70} h={100} pivot={[318, 214]} scaleX={leak} scaleY={leak} opacity={Math.min(1, gap * 5)}>
        <Path d="M300 204 H336 L330 226 H306 Z" fill="#F5E4BE" /><Path d="M306 222 Q334 214 346 244 L352 302 H332 L328 252 Q322 238 306 236 Z" fill={mud} /><Path d="M330 232 Q340 250 343 296" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} />
      </Piece>
      {mood === "high" ? (
        <>
          <Piece x={284} y={200} w={76} h={100} dx={sway(run, 1.5, 0, 2)}><Path d="M288 206 Q330 196 350 226 L358 302 H336 Q336 236 288 224 Z" fill={mud} /><Path d="M300 208 Q334 208 346 250 M316 216 Q334 230 340 290" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /><Path d="M318 262 l10 12 l-6 12 l12 12" stroke="#4A2B18" strokeWidth={3} fill="none" /></Piece>
          <Stream loop={run} count={8} clump={2} spread={[14, 16]} w={12} h={12} from={(i) => [318 + (i % 3) * 7, 212]} to={(i) => [328 + ((i * 11) % 24), 290]}>{(i) => <Circle r={3 + (i % 3)} fill={i % 2 ? "#fff" : mud} />}</Stream>
        </>
      ) : null}
    </>
  );
}

function Buffalo({ look }: { look: Expression }) {
  return (
    <Piece x={124} y={164} w={110} h={104}>
      <Path d="M148 226 V264 M162 230 V264 M190 230 V264 M206 226 V264" stroke="#4B4A5A" strokeWidth={9} strokeLinecap="round" />
      <Path d="M140 216 Q138 194 168 194 H200 Q218 196 214 224 Q212 240 176 240 Q144 240 140 216 Z" fill="#66657A" stroke="#3E3D4C" strokeWidth={2} />
      <Path d="M214 204 Q226 214 222 234" stroke="#3E3D4C" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M132 196 Q120 176 134 170 Q130 184 142 190 Z M164 196 Q178 178 166 170 Q168 184 154 190 Z" fill="#EADFC4" stroke="#8C8068" strokeWidth={1.5} />
      <Path d="M130 200 Q132 186 148 186 Q164 186 166 200 L162 220 Q158 230 148 230 Q138 230 134 220 Z" fill="#7B7A90" stroke="#3E3D4C" strokeWidth={2} />
      <Path d="M130 200 l-9 4 l8 6 Z M166 200 l9 4 l-8 6 Z" fill="#66657A" />
      <Ellipse cx={148} cy={221} rx={11} ry={8} fill="#B9A9A9" />
      <Face x={148} y={206} s={14} look={look} />
    </Piece>
  );
}
