import { ORBIT_STEP, orbitEngine, type LabOf, type OrbitView } from "@wonderlab/shared";
import { useEffect, useRef, type ReactNode } from "react";
import { Animated } from "react-native";
import { Circle, ClipPath, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { Art, blend, brighten, clamp, DragPad, LabButton, LabFrame, Layer, Reading, Repeat, Row, say, scatter, Scene, W, type Point } from "./kit.tsx";
import { buzz, interpolate, NATIVE, sway, useLoop, useReducedMotion, useValue } from "./motion.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 330;
const C: Point = { x: 226, y: 196 };
const R = 96;
const RAD = Math.PI / 180;
const wrap = (deg: number) => ((deg % 360) + 360) % 360;
// The difference between two angles, from -180 to 180.
const turnTo = (from: number, to: number) => wrap(to - from + 180) - 180;

// Season and tilt circle the Sun, and 0 degrees is drawn on its left: the axis
// leans right, so there the north pole leans toward the Sun.
const VIEWS: Record<OrbitView, { sunInside: boolean; back: string }> = {
  phase: { sunInside: false, back: "#141A3C" },
  tide: { sunInside: false, back: "#0E2747" },
  season: { sunInside: true, back: "#1D1B4B" },
  eclipse: { sunInside: false, back: "#110F26" },
  tilt: { sunInside: true, back: "#231942" },
};

const STARS = scatter(46, W, H, 11);

export function OrbitLab({ lab, locale, accent, onMission }: LabProps<LabOf<"orbit">>) {
  const { input, setInput, reading, reset } = useLab(orbitEngine, lab, onMission);
  const { view, arcs } = lab.config;
  const { sunInside, back } = VIEWS[view];
  const { deg } = reading;
  const reduced = useReducedMotion();
  const twinkle = useLoop(!reduced, 4200);
  const offset = sunInside ? 180 : 0;
  // Unwrapped screen angle, so the body never spins the long way round.
  const turn = useValue(deg + offset);
  const angle = useRef(deg + offset);
  const held = useRef(false);
  useEffect(() => {
    if (held.current) return;
    angle.current += turnTo(angle.current, deg + offset);
    const spring = Animated.spring(turn, { toValue: angle.current, tension: 90, friction: 9, useNativeDriver: NATIVE });
    spring.start();
    return () => spring.stop();
  }, [deg, offset, turn]);

  const place = (next: number) => {
    const snapped = wrap(Math.round(next / ORBIT_STEP) * ORBIT_STEP);
    if (snapped === deg) return;
    if (orbitEngine.read(lab.config, { deg: snapped }).arc !== reading.arc) buzz(10);
    setInput({ deg: snapped });
  };
  const follow = (p: Point) => {
    held.current = true;
    const pointed = Math.atan2(C.y - p.y, p.x - C.x) / RAD;
    angle.current += turnTo(angle.current, pointed);
    turn.setValue(angle.current);
    place(angle.current - offset);
  };
  const letGo = () => {
    held.current = false;
    angle.current += turnTo(angle.current, deg + offset);
    Animated.spring(turn, { toValue: angle.current, tension: 90, friction: 7, useNativeDriver: NATIVE }).start();
  };
  const step = (n: number) => () => place(input.deg + n * ORBIT_STEP);
  // A picture is less tall. It follows the Moon down, and the box goes along.
  const still = useStill();
  const top = still && (view === "eclipse" || Math.sin(deg * RAD) < -0.5) ? 64 : 30;
  const status = arcs[reading.arc]?.name[locale] ?? "";
  const clockwise = interpolate(turn, [0, 360], [360, 0]);
  const mover = sunInside
    ? view === "season" ? say(locale, "Drag the Earth", "Kéo Trái Đất") : say(locale, "Drag Saturn", "Kéo Sao Thổ")
    : say(locale, "Drag the Moon", "Kéo Mặt Trăng");
  const boxes =
    view === "eclipse"
      ? say(locale, "Top box: seen from Earth. Bottom box: most months the Moon misses.", "Ô trên: nhìn từ Trái Đất. Ô dưới: đa số tháng, Mặt Trăng đi lệch.")
      : view === "season" ? say(locale, "In the box: the north.", "Trong ô: bán cầu Bắc.")
      : view === "tilt" ? say(locale, "In the box: through a telescope.", "Trong ô: nhìn qua kính thiên văn.")
      : view === "tide" ? say(locale, "In the box: the beach.", "Trong ô: bãi biển.")
      : say(locale, "In the box: seen from Earth.", "Trong ô: nhìn từ Trái Đất.");
  const glow = <Halo x={sunInside ? C.x : 394} y={C.y} loop={twinkle} small={sunInside} />;

  return (
    <LabFrame
      locale={locale} status={status} statuses={arcs.map((arc) => arc.name[locale])} onReset={reset}
      scene={
        <>
          <Reading>{`👆 ${mover}. ${boxes}`}</Reading>
          <Scene
            height={H} keep={[top, 240]} background={back}
            label={`${status}. ${mover}. ${boxes} ${deg}°${view === "eclipse" ? say(locale, ". A side view shows the Moon's real path is tilted, so most months it misses the shadow", ". Hình nhìn ngang cho thấy đường đi thật của Mặt Trăng bị nghiêng, nên đa số các tháng nó đi lệch khỏi bóng") : ""}`}
            overlay={
              <DragPad
                testID="lab-body" h={H} onMove={follow} onEnd={letGo}
                claims={(p) => Math.abs(Math.hypot(p.x - C.x, p.y - C.y) - R) < 38}
                spoken={{ label: mover, value: status }} onAdjust={(d) => step(d * 3)()}
              />
            }
          >
            <Art h={H}>
              <Repeat>{STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.7 + r} fill={i % 6 ? "#fff" : "#FFE8A3"} opacity={0.75} />)}</Repeat>
            </Art>
            {glow}
            <Art h={H}>
              {sunInside ? null : <Path d={`M330 ${C.y - 40} H130 M322 ${C.y} H120 M330 ${C.y + 40} H130`} stroke="#FFD166" strokeWidth={2} strokeDasharray="2 12" strokeLinecap="round" opacity={0.6} />}
              <Circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="5 8" opacity={0.55} />
            </Art>
            {view === "tide" ? <Water deg={deg} turn={clockwise} /> : null}
            {view === "eclipse" ? <Shadow x={C.x} r={25} length={210} /> : null}
            {sunInside ? null : <Earth x={C.x} y={C.y} />}
            <Layer x={C.x} y={C.y} w={0.01} h={0.01} rotate={clockwise}>
              <Layer x={R} y={0} w={0.01} h={0.01} rotate={sunInside ? 0 : turn}>
                {view === "eclipse" ? <Shadow x={0} r={12} length={70} /> : null}
                <Art x={-30} y={-30} w={60} h={60} origin={[-30, -30]} scale={Animated.add(1, sway(twinkle, 0.05))}>
                  <Circle r={27} fill="#fff" opacity={0.12} />
                  <Circle r={27} fill="none" stroke={brighten(accent)} strokeWidth={2.5} strokeDasharray="4 5" />
                </Art>
                {sunInside ? null : <MoonBall r={14} />}
              </Layer>
              {sunInside ? (
                <>
                  <Layer x={R} y={0} w={0.01} h={0.01} rotate={turn}>
                    {view === "season" ? <LeaningEarth /> : <SmallSaturn />}
                  </Layer>
                  {/* Night is always on the side away from the Sun. */}
                  <Art x={R - 20} y={-20} w={40} h={40} origin={[-20, -20]}>
                    <Path d={view === "season" ? "M0 -17 A17 17 0 0 1 0 17 Z" : "M0 -13 A13 13 0 0 1 0 13 Z"} fill="#080B20" opacity={0.6} />
                  </Art>
        
        </>
            ) : (
              // A dot marks the one side that always faces Earth.
              <Layer x={R - 13.5} y={-2.5} w={5} h={5} style={{ borderRadius: 9, backgroundColor: "#EF476F" }} />
            )}
          </Layer>
          {view === "eclipse" ? <TiltedPath deg={deg} /> : null}
          <Inset y={top} view={view} deg={deg} lit={reading.lit} />
        </Scene>
        </>
      }
    >
      <Row>
        <LabButton testID="lab-back" icon="↻" label={say(locale, "Turn right", "Xoay phải")} onPress={step(-1)} onHold={step(-1)} />
        <LabButton testID="lab-forward" icon="↺" label={say(locale, "Turn left", "Xoay trái")} onPress={step(1)} onHold={step(1)} />
      </Row>
    </LabFrame>
  );
}

function Halo({ x, y, loop, small }: { x: number; y: number; loop: Animated.Value; small: boolean }) {
  const r = small ? 30 : 56;
  const id = small ? "orbit-sun-s" : "orbit-sun-l";
  return (
    <>
      <Art x={x - r * 1.8} y={y - r * 1.8} w={r * 3.6} h={r * 3.6} origin={[-r * 1.8, -r * 1.8]} scale={Animated.add(1, sway(loop, 0.05))}>
        <Circle r={r * 1.7} fill="#FFB703" opacity={0.14} />
        <Circle r={r * 1.35} fill="#FFB703" opacity={0.24} />
      </Art>
      <Art x={x - r} y={y - r} w={r * 2} h={r * 2} origin={[-r, -r]}>
        <Defs>
          <RadialGradient id={id} cx="0.4" cy="0.4" r="0.7">
            <Stop offset="0" stopColor="#FFF3B0" />
            <Stop offset="1" stopColor="#FB8500" />
          </RadialGradient>
        </Defs>
        <Circle r={r} fill={`url(#${id})`} />
      </Art>
    </>
  );
}

const LAND = "M-14 -12 q8 -8 15 -5 q4 6 -3 8 q-3 6 -8 5 q-6 -2 -4 -8 Z M4 2 q9 -4 13 2 q-1 10 -8 13 q-7 -5 -5 -15 Z M-16 6 q7 -1 8 5 q-1 6 -4 6 q-5 -5 -4 -11 Z";

function Earth({ x, y }: Point) {
  return (
    <Art x={x - 27} y={y - 27} w={54} h={54} origin={[-27, -27]}>
      <Circle r={25} fill="#2E86DE" />
      <Path d={LAND} fill="#58B368" />
      <Path d="M0 -25 A25 25 0 0 0 0 25 Z" fill="#060A1F" opacity={0.6} />
      <Circle r={25} fill="none" stroke="#9BD7FF" strokeWidth={2} />
    </Art>
  );
}

function MoonBall({ r }: { r: number }) {
  return (
    <Art x={-r} y={-r} w={r * 2} h={r * 2} origin={[-r, -r]}>
      <Circle r={r} fill="#454B6B" />
      <Path d={`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z`} fill="#FFF8DC" />
      <Circle cx={5} cy={-5} r={2.4} fill="#E0D6AE" />
      <Circle cx={7} cy={4} r={1.8} fill="#E0D6AE" />
    </Art>
  );
}

function Shadow({ x, r, length }: { x: number; r: number; length: number }) {
  const y = x === 0 ? 0 : C.y;
  return (
    <Art x={x - length} y={y - r} w={length} h={r * 2} origin={[-length, -r]}>
      <Path d={`M0 ${-r} L${-length} ${-r * 0.35} V${r * 0.35} L0 ${r} Z`} fill="#000" opacity={0.55} />
    </Art>
  );
}

// Sun and Moon pull together at 0 and 180 degrees, so the bulge is largest there.
const pull = (deg: number) => (1 + Math.cos(2 * deg * RAD)) / 2;

function Water({ deg, turn }: { deg: number; turn: Animated.AnimatedInterpolation<number> }) {
  const stretch = 7 + pull(deg) * 12;
  return (
    <Art x={C.x - 50} y={C.y - 50} w={100} h={100} origin={[-50, -50]} rotate={turn}>
      <Ellipse rx={27 + stretch} ry={29 - stretch * 0.12} fill="#48CAE4" opacity={0.85} />
      <Ellipse rx={27 + stretch} ry={29 - stretch * 0.12} fill="none" stroke="#CAF0F8" strokeWidth={2} />
    </Art>
  );
}

// Seen from the side, the Moon's real path leans. In most months it passes over
// or under the shadows (the pale Moon). The scene itself shows a month when it lines up.
function TiltedPath({ deg }: { deg: number }) {
  const along = Math.cos(deg * RAD) * 40;
  const lean = Math.cos(deg * RAD) * 17;
  return (
    <Art x={10} y={222} w={108} h={76} origin={[-54, -38]}>
      <Rect x={-52} y={-36} width={104} height={72} rx={16} fill="#1B1B45" stroke="#fff" strokeWidth={2.5} />
      <Path d="M0 -7 L-50 -4 V4 L0 7 Z" fill="#000" opacity={0.7} />
      <Path d="M-46 0 H50" stroke="#FFD166" strokeWidth={1.5} strokeDasharray="2 5" />
      <Path d="M-43 18 L43 -18" stroke="#C8B6FF" strokeWidth={2.5} strokeLinecap="round" />
      <Path d="M50 -9 A9 9 0 0 0 50 9 Z" fill="#FFB703" />
      <Circle r={8} fill="#2E86DE" stroke="#9BD7FF" strokeWidth={1.5} />
      <Circle cx={along} cy={-lean} r={5} fill="#FFF8DC" stroke="#454B6B" strokeWidth={1.5} />
    </Art>
  );
}

function LeaningEarth() {
  return (
    <Art x={-28} y={-28} w={56} h={56} origin={[-28, -28]}>
      <G transform="rotate(23.5)">
        <Path d="M0 -27 V27" stroke="#EF476F" strokeWidth={3} strokeLinecap="round" />
        <Circle r={17} fill="#2E86DE" />
        <G transform="scale(0.66)"><Path d={LAND} fill="#58B368" /></G>
        <Path d="M-7 -15.5 Q0 -19 7 -15.5 Q0 -11 -7 -15.5 Z" fill="#fff" />
        <Path d="M-17 0 H17" stroke="#fff" strokeWidth={1.2} strokeDasharray="3 3" />
      </G>
    </Art>
  );
}

function SmallSaturn() {
  return (
    <Art x={-28} y={-28} w={56} h={56} origin={[-28, -28]}>
      <G transform="rotate(26.7)">
        <Path d="M-25 0 A25 7 0 0 1 25 0" stroke="#E9C46A" strokeWidth={4} fill="none" />
        <Circle r={13} fill="#F4A261" />
        <Path d="M-12.5 -3 Q0 1 12.5 -3" stroke="#E76F51" strokeWidth={2} fill="none" />
        <Path d="M-25 0 A25 7 0 0 0 25 0" stroke="#FFE8A3" strokeWidth={4} fill="none" />
      </G>
    </Art>
  );
}

// The bright part of the Moon seen from the north of Earth: half a disc, plus
// or minus half an ellipse.
export function litPath(deg: number, r: number): string {
  const waxing = deg <= 180;
  const k = Math.cos(deg * RAD);
  return `M0 ${-r} A${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r} A${Math.max(0.01, Math.abs(k) * r)} ${r} 0 0 ${k > 0 === waxing ? 0 : 1} 0 ${-r} Z`;
}

function Inset({ y, view, deg, lit }: { y: number; view: OrbitView; deg: number; lit: number }) {
  const pictures: Record<OrbitView, () => ReactNode> = {
    phase: () => <PhaseView deg={deg} lit={lit} />,
    eclipse: () => <EclipseView deg={deg} lit={lit} />,
    tide: () => <BeachView deg={deg} />,
    season: () => <SeasonView deg={deg} lit={lit} />,
    tilt: () => <RingView deg={deg} />,
  };
  return (
    <Art x={10} y={y} w={108} h={128}>
      <Defs>
        <ClipPath id="orbit-inset"><Rect x={2} y={2} width={104} height={124} rx={22} /></ClipPath>
      </Defs>
      <G clipPath="url(#orbit-inset)">{pictures[view]()}</G>
      <Rect x={2} y={2} width={104} height={124} rx={22} fill="none" stroke="#fff" strokeWidth={3} />
    </Art>
  );
}

function Moon({ deg, dark = "#3A4063", bright = "#FFF8DC" }: { deg: number; dark?: string; bright?: string }) {
  return (
    <G transform="translate(54 50)">
      <Circle r={35} fill={dark} />
      <Path d={litPath(deg, 35)} fill={bright} />
      <G fill="#8D8A70" opacity={0.35}>
        <Circle cx={-10} cy={-12} r={8} />
        <Circle cx={12} cy={-4} r={6} />
        <Circle cx={-4} cy={14} r={9} />
        <Circle cx={18} cy={14} r={4} />
      </G>
    </G>
  );
}

const Village = ({ color }: { color: string }) => (
  <G>
    <Path d="M0 108 Q30 96 58 106 T110 102 V130 H0 Z" fill={color} />
    <Path d="M66 106 v-12 l10 -8 l10 8 v12 Z" fill="#1D2338" />
    <Rect x={73} y={97} width={6} height={6} fill="#FFD166" />
    <Circle cx={26} cy={92} r={4} fill="#1D2338" />
    <Path d="M22 108 V98 q4 -4 8 0 v10 Z" fill="#1D2338" />
    <Circle cx={36} cy={97} r={3} fill="#1D2338" />
    <Path d="M33 108 V102 q3 -3 6 0 v6 Z" fill="#1D2338" />
  </G>
);

function PhaseView({ deg, lit }: { deg: number; lit: number }) {
  return (
    <G>
      <Rect width={108} height={128} fill={blend("#0B1030", "#34427A", lit)} />
      <Circle cx={54} cy={50} r={44} fill="#FFF8DC" opacity={lit * 0.16} />
      <Moon deg={deg} />
      <Village color={blend("#10172E", "#3D4F7C", lit)} />
    </G>
  );
}

function EclipseView({ deg, lit }: { deg: number; lit: number }) {
  const fromSun = turnTo(0, deg);
  const fromFull = turnTo(180, deg);
  if (Math.abs(fromSun) <= 25) {
    const cover = 1 - Math.min(1, Math.abs(fromSun) / 18);
    return (
      <G>
        <Rect width={108} height={128} fill={blend("#7CC6F2", "#101536", cover ** 2)} />
        <G transform="translate(54 50)">
          <Circle r={44} fill="#fff" opacity={cover > 0.95 ? 0.35 : 0} />
          <Circle r={29} fill="#FFC633" />
          <Circle cx={-fromSun * 3.4} r={30} fill={cover > 0 ? "#0B0E22" : "#9CC9E6"} opacity={cover > 0 ? 1 : 0.35} />
        </G>
        <Village color={blend("#5BA66A", "#10172E", cover)} />
      </G>
    );
  }
  const red = clamp(1 - (Math.abs(fromFull) - 4) / 10, 0, 1);
  return (
    <G>
      <Rect width={108} height={128} fill="#101536" />
      <Moon deg={deg} bright={blend("#FFF8DC", "#C4452D", red)} dark={blend("#3A4063", "#7A2218", red)} />
      <Village color={blend("#10172E", "#3D4F7C", lit * (1 - red))} />
    </G>
  );
}

function BeachView({ deg }: { deg: number }) {
  const range = 8 + pull(deg) * 22;
  const high = 78 - range;
  const low = 78 + range * 0.8;
  return (
    <G>
      <Rect width={108} height={128} fill="#BDE7FF" />
      <Circle cx={84} cy={24} r={10} fill="#FFD97D" />
      <Path d="M108 30 L70 52 L38 100 L20 128 H108 Z" fill="#F2D49B" />
      <Path d={`M0 ${low} q14 -5 27 0 t27 0 L30 128 H0 Z`} fill="#1477B0" />
      <Path d={`M0 ${high} q14 -5 27 0 t27 0 L${46 - range * 0.5} ${low} H0 Z`} fill="#48CAE4" opacity={0.55} />
      <Path d={`M4 ${high} h52 M4 ${low} h38`} stroke="#fff" strokeWidth={2.5} strokeDasharray="5 4" />
      <Path d={`M12 ${high - 2} h26 l-5 8 h-16 Z M24 ${high - 2} v-18 l12 14 Z`} fill="#EF476F" />
      <Path d="M94 34 q-2 -18 -14 -16 q8 4 10 16 M94 34 q0 -20 12 -18 q-8 6 -9 18" fill="#3E9B57" />
      <Path d="M94 34 V58" stroke="#8A5A34" strokeWidth={4} />
    </G>
  );
}

function SeasonView({ deg, lit }: { deg: number; lit: number }) {
  const autumn = deg > 45 && deg < 135;
  const spring = deg > 225 && deg < 315;
  const winter = deg >= 135 && deg <= 225;
  const leaf = autumn ? "#E76F51" : spring ? "#F7A8C4" : "#3E9B57";
  return (
    <G>
      <Rect width={108} height={128} fill={blend("#7CC6F2", "#C9D6E8", lit)} />
      <Circle cx={84} cy={20 + lit * 34} r={13} fill="#FFD166" />
      <Path d="M0 98 Q50 82 108 98 V130 H0 Z" fill={winter ? "#fff" : autumn ? "#D9A65A" : "#7BC47F"} />
      <Path d="M46 104 V66 M46 82 L30 64 M46 76 L64 56 M46 70 L42 46" stroke="#6B4226" strokeWidth={6} strokeLinecap="round" />
      {winter ? (
        <G fill="#fff">
          {[[14, 20], [40, 14], [66, 30], [22, 50], [92, 62], [78, 78], [12, 78]].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={2.6} />)}
          <Path d="M27 60 l8 6 M60 52 l8 6 M38 44 h9" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <Circle cx={84} cy={102} r={9} /><Circle cx={84} cy={89} r={6.5} />
          <Path d="M84 90 l8 1 l-8 1 Z" fill="#F3722C" />
        </G>
      ) : (
        <G fill={leaf}>
          <Circle cx={30} cy={56} r={16} /><Circle cx={62} cy={48} r={17} /><Circle cx={44} cy={38} r={18} /><Circle cx={48} cy={60} r={13} />
          {autumn ? <G><Path d="M14 92 l5 -4 l3 5 Z M70 96 l6 -3 l1 6 Z M84 74 l6 -3 l1 6 Z" /></G> : null}
          {spring ? <G fill="#EF476F"><Circle cx={20} cy={102} r={3} /><Circle cx={76} cy={106} r={3} /><Circle cx={90} cy={100} r={3} /></G> : null}
        </G>
      )}
    </G>
  );
}

function RingView({ deg }: { deg: number }) {
  // Rings open widest when a pole leans at the Sun, and vanish edge-on.
  const open = Math.cos(deg * RAD) * Math.sin(26.7 * RAD);
  const ry = Math.max(0.6, Math.abs(open) * 46);
  const front = open >= 0 ? 1 : 0;
  const ring = (rx: number, y: number, width: number, color: string, sweep: number) => (
    <Path d={`M${-rx} 0 A${rx} ${y} 0 0 ${sweep} ${rx} 0`} stroke={color} strokeWidth={width} fill="none" />
  );
  const thick = 1.2 + Math.abs(open) * 14;
  const half = (sweep: number) => (
    <G>
      {ring(45, ry, thick, "#E9C46A", sweep)}
      {ring(36, ry * 0.8, thick * 0.8, "#C99A4B", sweep)}
    </G>
  );
  return (
    <G>
      <Rect width={108} height={128} fill="#0B0820" />
      <Circle cx={20} cy={24} r={1.4} fill="#fff" /><Circle cx={88} cy={34} r={1.8} fill="#fff" /><Circle cx={30} cy={106} r={1.6} fill="#fff" /><Circle cx={80} cy={112} r={1.2} fill="#fff" />
      <G transform="translate(54 64)">
        {half(front)}
        <Circle r={25} fill="#F4B26B" />
        <Path d="M-24 -7 Q0 -2 24 -7 M-24.500 4 Q0 9 24.500 4" stroke="#DB8A4B" strokeWidth={4} fill="none" />
        <Path d="M0 -25 A25 25 0 0 0 0 25 A34 34 0 0 1 0 -25 Z" fill="#fff" opacity={0.12} />
        {half(1 - front)}
      </G>
    </G>
  );
}
