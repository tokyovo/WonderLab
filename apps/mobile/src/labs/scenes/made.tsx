import { useEffect } from "react";
import { Animated } from "react-native";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend, Layer, W } from "../kit.tsx";
import { interpolate, NATIVE, sway, useGlide, useLoop, useSpring, useValue } from "../motion.ts";
import { Cat, CatHead, House } from "./cast.tsx";
import { Backdrop, Cloud, Face, feel, Glow, hill, lerp, part, Piece, pulse, SCENE_H, Splash, Stream, Waves } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

// Both sides of the cloud's face, so the ice never hides it.
const ICE_BITS = [[92, 82], [262, 88], [120, 112], [236, 66], [66, 112], [290, 112], [132, 66], [248, 112], [106, 60], [272, 64], [84, 126], [310, 126]] as const;
// Sliders: wind blowing up, ice bits in the cloud.
export function Lightning(props: SceneProps) {
  const { mood, level, reducedMotion: still, touching: { tug } } = props;
  const wind = part(props, 0);
  const ice = part(props, 1);
  const lift = useLoop(!still, lerp(3600, 1000, wind));
  const jostle = useLoop(!still, lerp(3000, 1100, wind));
  const slow = useLoop(!still, 2600);
  const gloom = useGlide(level, still);
  const bolt = useSpring(mood === "high" ? 1 : 0, still, { tension: 120, friction: 7 });
  const charges = Math.round(lerp(1, 9, level));
  return (
    <>
      <Backdrop id="bolt-dusk" stops={["#5C6FA8", "#A9B4D6", "#F2CFA8"]} />
      <Backdrop id="bolt-night" stops={["#14163A", "#33346B", "#6A4F86"]} opacity={gloom} />
      <Piece x={0} y={6} w={W} h={166} dx={tug.x} dy={sway(slow, 3)}>
        <G transform="translate(0 -24)">
        <Path d="M54 170 Q18 168 24 136 Q28 112 56 114 Q48 76 88 70 Q110 66 122 78 Q144 34 194 42 Q232 46 240 80 Q282 62 304 92 Q316 108 308 122 Q342 126 338 150 Q334 172 300 172 Z" fill={blend("#F3F6FD", "#59618F", level)} stroke={blend("#B9C2DC", "#343A66", level)} strokeWidth={3} />
        <Path d="M54 170 Q24 168 26 142 Q90 160 180 152 Q270 160 336 142 Q340 170 300 172 Z" fill={blend("#CDD5EA", "#3D4475", level)} />
        <Face x={180} y={128} s={22} look={feel(mood, "sleepy", "worried", "shock")} ink={level > 0.5 ? "#12142F" : "#2B2F55"} />
        {/* Light bits carry plus to the top. Heavy ones keep minus at the bottom. */}
        {Array.from({ length: charges }, (_, i) => {
          const x = 180 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 26;
          const top = 66 + Math.abs(x - 180) * 0.3;
          return <G key={i}><Circle cx={x} cy={top} r={9} fill="#FF6B5E" /><Path d={`M${x - 5} ${top} h10 M${x} ${top - 5} v10`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /><Circle cx={x} cy={162} r={9} fill="#3FA2F7" /><Path d={`M${x - 5} 162 h10`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></G>;
        })}
        </G>
      </Piece>
      <Stream loop={lift} count={5} show={wind * 5} w={22} h={40} from={(i) => [66 + ((i * 97) % 230), 252]} to={(i) => [72 + ((i * 97) % 220), 72]} opacity={0.85}>
        {() => <Path d="M0 17 V-14 M-8 -5 L0 -15 L8 -5" stroke="#E9FBFF" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </Stream>
      {ICE_BITS.slice(0, Math.round(ice * 12)).map(([x, y], i) => (
        <Piece key={i} x={x - 10} y={y - 10} w={20} h={20} dx={Animated.add(tug.x, sway(jostle, 11, i * 0.37, 1 + (i % 2)))} dy={sway(jostle, 9, i * 0.21, 2)} rotate={sway(jostle, 40, i * 0.3)}>
          <Path transform={`translate(${x} ${y})`} d="M0 -8 L7 -3 L5 6 L-4 7 L-8 -1 Z" fill="#E2F7FF" stroke="#6FB4DC" strokeWidth={1.5} />
        </Piece>
      ))}
      <Piece y={214} h={86}>
        <Path d={hill(268, 250, 262, 246, 258)} fill="#33485F" /><Path d={hill(286, 276, 284, 272, 280)} fill="#22344A" />
        <House x={222} y={274} s={1.25} wall="#F2D6A2" lit={mood === "high" ? "#FFF6C9" : "#FFD166"} /><Path d="M222 236 V218" stroke="#C9CEDD" strokeWidth={4} strokeLinecap="round" />
        <CatHead x={215} y={263} s={0.26} look="shock" />
        <Path d="M84 276 v-22" stroke="#4A352B" strokeWidth={7} /><Circle cx={84} cy={242} r={20} fill="#2D6A56" /><Circle cx={70} cy={252} r={12} fill="#2D6A56" />
      </Piece>
      {mood === "good" ? <Piece x={150} y={142} w={80} h={36} opacity={Animated.add(0.6, sway(slow, 0.4, 0, 2))}><Path d="M170 146 l6 10 l-8 2 l6 12 M204 146 l-6 9 l9 3 l-5 11" stroke="#FFF3A8" strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Piece> : null}
      <Layer x={0} y={0} w={W} h={SCENE_H} opacity={bolt}>
        <Glow id="bolt-glow" x={216} y={196} r={118} color="#FFF3A8" scale={pulse(slow, 0.08)} />
        <Piece x={80} y={134} w={220} h={90} pivot={[190, 138]} scaleY={bolt}>
          <Path d="M172 138 L214 138 L202 162 L228 160 L212 184 L232 182 L222 220 L198 190 L212 192 L176 172 L196 168 Z" fill="#FFE14D" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" /><Path d="M184 170 L152 180 L160 190 L122 206 L128 214 L98 220 M226 162 L252 170 L246 182 L274 192 L270 204" stroke="#FFF3A8" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Piece>
      </Layer>
      {mood === "high" && !still ? <Splash x={222} y={218} colors={["#FFE14D", "#fff", "#9AD4FF"]} reach={80} /> : null}
    </>
  );
}

const Clip = ({ x, y, turn = 0, color }: { x: number; y: number; turn?: number; color: string }) => (
  <Path transform={`translate(${x} ${y}) rotate(${turn})`} d="M-4 8 V-7 A5 5 0 0 1 6 -7 V9 A3.5 3.5 0 0 1 -1 9 V-4" stroke={color} strokeWidth={2.8} fill="none" strokeLinecap="round" />
);
const CLIP_COLORS = ["#E94F37", "#2E86C1", "#F2A516", "#3F9A57", "#8B5CC7"];
// Sliders: strength of the magnet, distance to the clips.
export function Magnet(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const strong = part(props, 0);
  const loop = useLoop(!still, 3200);
  const tremble = useLoop(!still, 700);
  const lift = lerp(-4, -86, part(props, 1));
  const height = useSpring(lift, still, { friction: 7 });
  const grown = lerp(0.78, 1.12, strong);
  const size = useSpring(grown, still);
  const held = { low: 0, good: 6, high: 18 }[mood];
  return (
    <>
      <Backdrop id="magnet-room" stops={["#FCE8D0", "#F9D3B4", "#F2B99B"]}>
        <Path d="M24 60 h84 v74 h-84 Z" fill="#BFE6F5" stroke="#B9805B" strokeWidth={6} /><Path d="M66 60 v74 M24 97 h84" stroke="#B9805B" strokeWidth={4} /><Cloud x={62} y={88} s={0.5} />
        <Path d="M-500 262 H860 V300 H-500 Z" fill="#A9714B" /><Path d="M-500 262 H860" stroke="#7A4A2E" strokeWidth={5} /><Path d="M20 282 h90 M150 290 h110 M280 278 h60" stroke="#8C5937" strokeWidth={3} strokeLinecap="round" />
        <Cat x={316} y={264} s={1.05} look={feel(mood, "sleepy", "happy", "shock")} />
      </Backdrop>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={height}>
        <Piece x={174} y={-60} w={12} h={210}><Path d={`M180 -60 V${245 - 128 * grown}`} stroke="#8C6A52" strokeWidth={5} /></Piece>
        <Piece x={84} y={96} w={192} h={156} pivot={[180, 240]} scale={size}>
          {Array.from({ length: 1 + Math.round(strong * 3) }, (_, i) => <Path key={i} d={`M${150 - i * 14} ${236 - i * 6} Q180 ${252 + i * 3} ${210 + i * 14} ${236 - i * 6}`} stroke="#8B5CC7" strokeWidth={2.5} strokeDasharray="3 7" strokeLinecap="round" fill="none" opacity={0.75} />)}
          <Path d="M126 232 V166 A54 54 0 0 1 234 166 V232 H202 V168 A22 22 0 0 0 158 168 V232 Z" fill="#E5383B" stroke="#7D1A22" strokeWidth={3} strokeLinejoin="round" />
          <Path d="M126 212 H158 V232 H126 Z M202 212 H234 V232 H202 Z" fill="#E9EDF3" stroke="#7D1A22" strokeWidth={3} /><Path d="M137 196 V166 A43 43 0 0 1 160 128" stroke="#FF8A86" strokeWidth={6} fill="none" strokeLinecap="round" />
          <Face x={180} y={133} s={17} look={feel(mood, "sleepy", "happy", "happy")} />
        </Piece>
        {Array.from({ length: held }, (_, i) => <Held key={i} i={i} from={-lift} still={still} />)}
      </Layer>
      <Piece x={90} y={228} w={180} h={40} dx={sway(tremble, mood === "low" && level > 0.12 ? 1.2 : 0)}>
        {Array.from({ length: 22 - held }, (_, i) => <Clip key={i} x={106 + ((i * 61) % 148)} y={256 - (i % 3) * 6} turn={(i * 67) % 180} color={CLIP_COLORS[i % 5] ?? "#E94F37"} />)}
      </Piece>
      {strong > 0.6 ? <Glow id="magnet-glow" x={180} y={246} r={50} color="#C7A6F2" opacity={0.5} scale={pulse(loop, 0.1)} /> : null}
    </>
  );
}

function Held({ i, from, still }: { i: number; from: number; still: boolean }) {
  const jump = useValue(still ? 1 : 0);
  useEffect(() => {
    const leap = Animated.spring(jump, { toValue: 1, tension: 60, friction: 6, delay: still ? 0 : i * 22, useNativeDriver: NATIVE });
    leap.start();
    return () => leap.stop();
  }, [jump, still, i]);
  const side = i % 2 ? 1 : -1;
  const x = 180 + side * (38 + ((i >> 1) % 3) * 9 - 9);
  const y = 242 + Math.floor((i >> 1) / 3) * 13;
  return <Piece x={x - 12} y={y - 14} w={24} h={28} scale={jump} dy={interpolate(jump, [0, 1], [from, 0])}><Clip x={x} y={y} turn={side * ((i * 23) % 40)} color={CLIP_COLORS[i % 5] ?? "#E94F37"} /></Piece>;
}

// Sliders: gap between the supports, thickness of the plank, children in the middle.
export function Bridge(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const half = lerp(62, 132, part(props, 0));
  const thick = lerp(6, 25, part(props, 1));
  const crowd = 1 + Math.round(part(props, 2, 0) * 4);
  const loop = useLoop(!still, 4200);
  const bounce = useLoop(!still, 900);
  const sag = { good: 1 + level * 4, low: 14, high: 44 }[mood];
  const top = 170;
  // The plank bends evenly, so the middle sits lowest.
  const at = (x: number) => top + sag * (1 - ((x - 180) / half) ** 2);
  const color = mood === "high" ? "#C98147" : "#D69A5B";
  const jiggle = { good: 0, low: 3, high: 1.5 }[mood];
  return (
    <>
      <Backdrop id="bridge-day" stops={["#79C9EF", "#D3EEF4", "#FDEFC8"]}>
        <Circle cx={310} cy={62} r={22} fill="#FFD75E" /><Cloud x={84} y={78} s={0.8} /><Cloud x={214} y={62} s={0.6} />
        <Path d={hill(168, 140, 160, 146, 170)} fill="#A9D3A0" /><Path d={hill(196, 184, 200, 184, 192)} fill="#7FBE7C" />
      </Backdrop>
      <Waves y={252} loop={loop} fill="#3BA3CF" crest="#E3F8FF" />
      <Piece x={14} y={222} w={60} h={50} dx={Animated.add(130, sway(loop, 12))} dy={sway(loop, 2, 0.2, 2)}><Path d="M24 252 Q24 266 42 266 Q62 266 62 248 Q50 254 46 246 Q24 242 24 252 Z" fill="#FFD23F" /><Circle cx={34} cy={241} r={9} fill="#FFD23F" /><Path d="M26 241 l-8 3 l8 3 Z" fill="#F3722C" /><Circle cx={32} cy={239} r={1.6} fill="#1D2338" /></Piece>
      {/* Stone piers slide with the gap. */}
      <Piece x={0} y={150} h={150}>
        {[-1, 1].map((side) => {
          const x = 180 + side * (half + 18);
          return <G key={side}><Path d={`M${x - 22} ${top + thick + 2} H${x + 22} L${x + 28} 302 H${x - 28} Z`} fill="#A7A3AD" stroke="#66616F" strokeWidth={2.5} /><Path d={`M${x - 24} 218 h46 M${x - 26} 246 h50 M${x - 2} 200 v18 M${x + 8} 218 v28 M${x - 12} 218 v28`} stroke="#807B89" strokeWidth={2.5} /><Path d={`M${x - 26} ${top + thick + 4} q26 -12 52 0 Z`} fill="#5FA763" /></G>;
        })}
      </Piece>
      <Layer x={0} y={0} w={W} h={SCENE_H} dy={sway(bounce, jiggle)}>
        <Piece y={130} h={130}>
          <Path d={`M${180 - half - 38} ${top} H${180 - half} Q180 ${top + sag * 2} ${180 + half} ${top} H${180 + half + 38} V${top + thick} H${180 + half} Q180 ${top + thick + sag * 2} ${180 - half} ${top + thick} H${180 - half - 38} Z`} fill={color} stroke="#7A4A2E" strokeWidth={2.5} strokeLinejoin="round" />
          <Path d={`M${180 - half} ${top + thick * 0.5} Q180 ${top + thick * 0.5 + sag * 2} ${180 + half} ${top + thick * 0.5}`} stroke="#A9703D" strokeWidth={2} strokeDasharray="22 9" fill="none" />
          {mood === "high" ? <Path d={`M172 ${at(172) + thick} l5 -${thick * 0.6} l5 ${thick * 0.3} l4 -${thick * 0.5} M196 ${at(196) + thick} l3 -${thick * 0.5}`} stroke="#4A2B18" strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
        </Piece>
      </Layer>
      {Array.from({ length: crowd }, (_, i) => {
        const x = 180 + (i - (crowd - 1) / 2) * Math.min(30, (half * 1.7) / crowd);
        return <Piece key={i} x={x - 30} y={at(x) - 52} w={60} h={56} dy={sway(bounce, jiggle * 1.6, i * 0.12)} rotate={sway(bounce, jiggle, i * 0.2)}><Cat x={x} y={at(x) + 1} s={0.72} fill={["#F6A04D", "#B9BECB", "#F4D9B0", "#8C7A6B", "#E9874B"][i] ?? "#F6A04D"} look={feel(mood, "worried", "happy", "shock")} /></Piece>;
      })}
      {mood === "high" ? <Stream loop={bounce} count={5} w={10} h={10} from={(i) => [160 + i * 11, top + sag + thick]} to={(i) => [152 + i * 14, 270]}>{() => <Path d="M-3 -3 L4 -1 L0 4 Z" fill="#A9703D" />}</Stream> : null}
    </>
  );
}

// Sliders: slope of the ramp, water in the sand.
export function Pyramid(props: SceneProps) {
  const { mood, level, reducedMotion: still } = props;
  const wet = part(props, 1, 0);
  const heave = useLoop(!still, { good: 900, low: 1500, high: 420 }[mood]);
  const slide = useLoop(!still && mood !== "high", mood === "good" ? 5200 : 11000);
  const tilt = useSpring(-lerp(3, 21, part(props, 0)), still, { friction: 9 });
  const pile = useSpring(lerp(1.15, 0.12, wet), still);
  const team = Math.round(lerp(3, 7, level));
  const dry = "#EBC77F";
  const damp = blend(dry, "#A8763F", wet);
  return (
    <>
      <Backdrop id="pyramid-day" stops={["#F6B96B", "#FBDDA0", "#FFF0CC"]}>
        <Circle cx={300} cy={74} r={40} fill="#FFF3C4" opacity={0.7} /><Circle cx={300} cy={74} r={26} fill="#FFCE4A" />
        <Path d="M20 236 L124 96 L228 236 Z" fill="#D9A455" /><Path d="M124 96 L228 236 H146 Z" fill="#B98242" /><Path d="M112 112 L124 96 L136 112 L146 126 H102 Z" fill="#FBF0D4" />
        <Path d="M56 188 h72 M74 164 h54 M38 212 h96 M90 142 h38" stroke="#B98242" strokeWidth={2} opacity={0.7} />
        <Path d={hill(228, 216, 226, 212, 222)} fill="#E8BE74" />
      </Backdrop>
      <Layer x={18} y={262} w={0.01} h={0.01} rotate={tilt}>
        <Piece x={-60} y={0} w={460} h={190}>
          <Rect x={-60} y={0} width={460} height={190} fill="#C99650" /><Rect x={-60} y={0} width={460} height={13} fill={damp} />
          <Path d="M-40 40 h60 M60 40 h70 M170 40 h60 M270 40 h70 M-10 72 h70 M100 72 h60 M200 72 h70 M310 72 h50" stroke="#AD7A3A" strokeWidth={3} strokeLinecap="round" />
          {wet > 0 ? <Path d="M10 6 h8 M50 8 h10 M96 5 h8 M140 8 h10 M190 6 h8 M236 8 h10 M286 5 h8" stroke="#6FC3E8" strokeWidth={4} strokeLinecap="round" opacity={wet} /> : null}
        </Piece>
        <Layer x={0} y={0} w={0.01} h={0.01} dx={mood === "high" ? sway(heave, 1.5) : interpolate(slide, [0, 0.94, 0.95, 1], [-6, 44, 44, -6])}>
          <Piece x={16} y={-124} w={104} h={128}>
            <Path d="M20 -8 H92 Q102 -8 104 -18" stroke="#7A4A2E" strokeWidth={7} fill="none" strokeLinecap="round" /><Path d="M30 -14 h54" stroke="#9C6B2B" strokeWidth={5} />
            <Rect x={28} y={-62} width={58} height={46} rx={3} fill="#F0DDB4" stroke="#A98336" strokeWidth={2.5} /><Path d="M86 -62 l0 46 M36 -50 h16 M58 -34 h18" stroke="#C9AE72" strokeWidth={3} strokeLinecap="round" />
            <Face x={56} y={-40} s={14} look={feel(mood, "calm", "happy", "asleep")} />
            {/* One worker wets the sand just ahead of the runners. */}
            <Cat x={50} y={-61} s={0.72} fill="#F4D9B0" look={feel(mood, "calm", "happy", "worried")} />
            <G transform={`translate(80 -80) rotate(${lerp(0, 62, wet)})`}><Path d="M-11 -12 Q-15 14 0 16 Q15 14 11 -12 L8 -16 H-8 Z" fill="#D9603B" stroke="#8E2A1C" strokeWidth={2} /><Path d="M-12 -4 H12" stroke="#FFE0A8" strokeWidth={3.5} /></G>
          </Piece>
          {wet > 0 ? <Stream loop={heave} count={8} show={Math.ceil(wet * 8)} clump={2} spread={[8, 16]} w={8} h={14} from={(i) => [98 + (i % 3) * 3, -76]} to={(i) => [106 + ((i * 7) % 14), -8]}>{() => <Path d="M0 -6 Q5 2 0 5 Q-5 2 0 -6 Z" fill="#4FB0E0" />}</Stream> : null}
          <Piece x={88} y={-42} w={60} h={46} pivot={[108, 1]} scale={pile}><Path d="M92 1 Q100 -34 114 -32 Q126 -26 144 1 Z" fill={blend("#E0B566", "#A8763F", wet)} stroke="#B98242" strokeWidth={2} /></Piece>
          <Piece x={100} y={-30} w={250} h={16}><Path d={`M104 -14 L${142 + (team - 1) * 24 + 10} -22`} stroke="#8A5A3C" strokeWidth={3.5} /></Piece>
          {Array.from({ length: team }, (_, i) => (
            <Piece key={i} x={118 + i * 24} y={-48} w={52} h={52} pivot={[144 + i * 24, 0]} rotate={mood === "high" ? 16 : 7} dx={sway(heave, mood === "high" ? 2 : 1.5, i * 0.1)} dy={sway(heave, 1.5, i * 0.17, 2)}>
              <Cat x={142 + i * 24} y={1} s={0.66} look={feel(mood, "worried", "happy", "dizzy")} fill={["#F6A04D", "#B9BECB", "#F4D9B0", "#8C7A6B"][i % 4] ?? "#F6A04D"} />
            </Piece>
          ))}
        </Layer>
      </Layer>
    </>
  );
}

// Sliders: front hand moves, length of the pole, space between the hands.
export function Puppet(props: SceneProps) {
  const { mood, level, reducedMotion: still, touching: { held, tug } } = props;
  const loop = useLoop(!still, 4200);
  const beat = useLoop(!still && held !== "shake", { low: 3400, good: 1700, high: 1000 }[mood]);
  const splash = useLoop(!still, 900);
  const reach = lerp(150, 232, part(props, 1));
  const hands = lerp(20, 78, part(props, 2));
  const shove = useSpring(lerp(0.4, 1.05, part(props, 0)), still);
  const swing = useSpring(lerp(1.5, 17, level), still);
  const rear = 44;
  // A finger on the front hand rocks the pole itself.
  const tilt = Animated.add(Animated.multiply(swing, sway(beat, 1, 0.12)), interpolate(tug.y, [-60, 60], [-20, 20]));
  const tip = useSpring(reach - 232, still, { friction: 9 });
  return (
    <>
      <Backdrop id="puppet-stage" stops={["#7A1F3D", "#C2453F", "#F2A65A"]}>
        <Path d="M112 66 Q236 34 372 62 L364 92 Q236 70 122 92 Z" fill="#A6332B" stroke="#6E1A1A" strokeWidth={3} /><Path d="M112 66 q-14 2 -20 -12 q16 6 24 -2 Z" fill="#FFD166" /><Path d="M130 90 V206 M350 88 V206" stroke="#6E1A1A" strokeWidth={9} />
        {[164, 212, 262, 312].map((x) => <G key={x}><Path d={`M${x} 78 v16`} stroke="#6E1A1A" strokeWidth={2} /><Ellipse cx={x} cy={104} rx={10} ry={12} fill="#FFD166" /><Path d={`M${x - 6} 117 h12`} stroke="#E4572E" strokeWidth={4} /></G>)}
      </Backdrop>
      <Waves y={196} loop={loop} fill="#2F8F83" crest="#BFF0DD" />
      <Piece x={0} y={100} w={84} h={150}>
        <CatHead x={34} y={148} s={1.05} look={feel(mood, "sleepy", "happy", "shock")} /><Path d="M12 174 Q34 164 56 174 L62 250 H6 Z" fill="#33415E" /><Path d="M20 184 Q24 200 40 209 M50 182 L62 202" stroke="#F6A04D" strokeWidth={9} strokeLinecap="round" fill="none" />
      </Piece>
      {/* Rear hand holds still; the front hand turns the pole around it. */}
      <Layer x={rear} y={212} w={0.01} h={0.01} rotate={tilt}>
        <Piece x={-14} y={-8} w={reach + 26} h={16}><Path d={`M-8 0 H${reach + 4}`} stroke="#6B4226" strokeWidth={8} strokeLinecap="round" /><Path d={`M-6 -1.5 H${reach}`} stroke="#D6A35C" strokeWidth={4} strokeLinecap="round" /></Piece>
        <Piece x={-14} y={-16} w={28} h={32}><Ellipse rx={9} ry={12} fill="#F6A04D" stroke="#A8622A" strokeWidth={2} /></Piece>
        <Piece x={hands - 16} y={-18} w={32} h={34}><Ellipse cx={hands} cy={0} rx={10} ry={13} fill="#F6A04D" stroke="#A8622A" strokeWidth={2} /><Path d={`M${hands - 4} -10 v9 M${hands + 3} -10 v9`} stroke="#A8622A" strokeWidth={2} strokeLinecap="round" /></Piece>
        <Layer x={232} y={-4} w={0.01} h={0.01} dx={tip} rotate={Animated.multiply(tilt, mood === "high" ? 1.6 : 0.4)}>
          <Piece x={-46} y={-116} w={92} h={122} pivot={[0, 0]}>
            <Path d="M-22 0 Q-26 -34 -14 -50 H14 Q26 -34 22 0 Z" fill="#E5383B" stroke="#7D1A22" strokeWidth={2.5} /><Path d="M-6 -50 V-4 H6 V-50 Z" fill="#FFD9A8" /><Path d="M-24 -8 H24" stroke="#FFD166" strokeWidth={6} />
            <Path d={mood === "low" ? "M-16 -42 L-30 -18 M16 -42 L30 -18" : "M-16 -42 L-36 -62 M16 -42 L36 -62"} stroke="#FFD9A8" strokeWidth={9} strokeLinecap="round" />
            <Circle cy={-70} r={24} fill="#FFD9A8" stroke="#A8622A" strokeWidth={2} /><Path d="M-10 -92 Q0 -112 10 -92 Z" fill="#24130F" /><Circle cy={-101} r={5} fill="#24130F" /><Path d="M-23 -76 q-6 -4 -3 -10 q6 0 7 6 M23 -76 q6 -4 3 -10 q-6 0 -7 6" fill="#24130F" />
            <Face x={0} y={-70} s={16} look={feel(mood, "sleepy", "happy", "dizzy")} blush="#FF6B5E" />
          </Piece>
        </Layer>
      </Layer>
      <Waves y={214} loop={loop} fill="#1F6F6B" crest="#8FDCC8" phase={0.4} opacity={0.62} />
      {mood === "high" ? <Piece x={rear + reach - 84} y={150} w={168} h={66} pivot={[rear + reach, 212]} scaleY={pulse(splash, 0.22)}><Path transform={`translate(${rear + reach} 212)`} d="M-74 0 Q-72 -34 -58 -52 Q-54 -26 -40 -20 Q-40 -44 -28 -60 Q-22 -34 0 -22 Q20 -34 28 -60 Q40 -44 40 -20 Q56 -26 58 -52 Q72 -34 74 0 Z" fill="#BFF0F5" stroke="#fff" strokeWidth={3} strokeLinejoin="round" opacity={0.88} /></Piece> : null}
      {mood === "low" ? null : <Stream loop={splash} count={8} show={mood === "high" ? 8 : 3} w={16} h={20} from={(i) => [rear + reach + ((i * 13) % 30) - 15, 206]} to={(i) => [rear + reach + (i % 2 ? 1 : -1) * (20 + ((i * 29) % 70)), mood === "high" ? 74 + ((i * 23) % 70) : 170]}>{(i) => <Path d="M0 -8 Q7 2 0 7 Q-7 2 0 -8 Z" fill={i % 3 ? "#BFF0F5" : "#fff"} />}</Stream>}
      {mood === "high" && !still ? <Splash x={rear + reach} y={202} colors={["#fff", "#BFF0F5", "#5FC9B8"]} reach={120} size={13} /> : null}
      <Piece x={104} y={92} w={30} h={112}>{[108, 114, 120, 126].map((x) => <Path key={x} d={`M${x} 94 V200`} stroke="#C9B458" strokeWidth={4.5} strokeLinecap="round" />)}<Path d="M104 116 h27 M104 170 h27" stroke="#8A7A2E" strokeWidth={3} /></Piece>
      {/* The arrow grows with the push of the front hand. */}
      <Piece x={rear + hands - 16} y={228} w={32} h={64} pivot={[rear + hands, 260]} scaleY={shove}><Path d={`M${rear + hands} 232 l10 13 h-6 v30 h6 l-10 13 l-10 -13 h6 v-30 h-6 Z`} fill="#FFD166" stroke="#7D4A12" strokeWidth={2} strokeLinejoin="round" /></Piece>
    </>
  );
}
