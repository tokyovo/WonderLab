/* eslint-disable react-hooks/refs -- throwaway: animation refs are read while drawing each frame */
// PROTOTYPE labs. Each reports finished missions as 0, 1 or 2.
import type { Locale } from "@wonderlab/shared";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { PanResponder, Pressable, Text, Vibration, View } from "react-native";
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect, Text as SvgText } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { liftsOff, litShare, newFlight, phaseOf, stepFlight, submerged, type Flight, type Material } from "./models.ts";

export type LabProps = { locale: Locale; accent: string; onMission: (index: 0 | 1 | 2) => void };
const W = 360;
const H = 330;

function useFrame(running: boolean, onFrame: (dt: number) => void) {
  const callback = useRef(onFrame);
  useEffect(() => {
    callback.current = onFrame;
  });
  useEffect(() => {
    if (!running) return;
    let id = 0;
    let last = 0;
    const loop = (now: number) => {
      if (last) callback.current(Math.min(0.05, (now - last) / 1000));
      last = now;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [running]);
}

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label} style={{ width: "100%", aspectRatio: W / H, borderRadius: 24, overflow: "hidden" }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</Svg>
    </View>
  );
}

function Status({ children }: { children: string }) {
  const { theme } = useApp();
  return (
    <Text testID="lab-status" accessibilityLiveRegion="polite" style={{ color: "#fff", fontSize: theme.size(18), fontWeight: "700", textAlign: "center", minHeight: theme.size(48) }}>
      {children}
    </Text>
  );
}

function Tap({ label, onPress, id, fill, disabled = false }: { label: string; onPress: () => void; id: string; fill?: string; disabled?: boolean }) {
  const { theme } = useApp();
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({ flexGrow: 1, minHeight: 52, minWidth: 52, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, alignItems: "center", justifyContent: "center", backgroundColor: fill ?? "rgba(255,255,255,0.18)", opacity: disabled ? 0.4 : 1, transform: [{ scale: pressed ? 0.94 : 1 }] })}
    >
      <Text style={{ color: fill ? "#1B1B2F" : "#fff", fontWeight: "800", fontSize: theme.size(16), textAlign: "center" }}>{label}</Text>
    </Pressable>
  );
}

function Stepper({ label, value, min, max, onChange, id, disabled = false }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; id: string; disabled?: boolean }) {
  const { theme } = useApp();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Text style={{ color: "#fff", flex: 1, fontSize: theme.size(16), fontWeight: "700" }}>{label}: {value}</Text>
      <View style={{ width: 60 }}><Tap id={`${id}-minus`} label="−" disabled={disabled || value <= min} onPress={() => onChange(value - 1)} /></View>
      <View style={{ width: 60 }}><Tap id={`${id}-plus`} label="+" disabled={disabled || value >= max} onPress={() => onChange(value + 1)} /></View>
    </View>
  );
}

function Penguin({ x, y, tilt = 0 }: { x: number; y: number; tilt?: number }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <Ellipse cx={0} cy={-13} rx={8} ry={13} fill="#22223B" />
      <Ellipse cx={0} cy={-10} rx={5} ry={9} fill="#fff" />
      <Circle cx={-2.6} cy={-20} r={1.5} fill="#fff" />
      <Circle cx={2.6} cy={-20} r={1.5} fill="#fff" />
      <Polygon points="-2,-18 2,-18 0,-14" fill="#F8961E" />
      <Ellipse cx={-4} cy={0} rx={4} ry={2} fill="#F8961E" />
      <Ellipse cx={4} cy={0} rx={4} ry={2} fill="#F8961E" />
    </G>
  );
}

const MATERIAL: Record<Material, { fill: string; en: string; vi: string }> = {
  ice: { fill: "#E8F7FF", en: "Ice", vi: "Băng" },
  wood: { fill: "#B08968", en: "Wood", vi: "Gỗ" },
  rock: { fill: "#7D8597", en: "Rock", vi: "Đá" },
};

export function IceLab({ locale, accent, onMission }: LabProps) {
  const vi = locale === "vi";
  const [size, setSize] = useState(2);
  const [penguins, setPenguins] = useState(1);
  const [material, setMaterial] = useState<Material>("ice");
  const [, redraw] = useState(0);
  const motion = useRef({ y: 0, v: 0, t: 0 });
  const w = 96 + size * 22;
  const h = 36 + size * 11;
  const share = submerged(material, size, penguins);
  const sunk = share > 1;
  const SEA_Y = 140;
  // y is the top of the block; it settles where the right share is under water.
  const rest = sunk ? H - 26 - h : SEA_Y - h * (1 - share);

  useFrame(true, (dt) => {
    const m = motion.current;
    if (m.t === 0) m.y = rest;
    m.t += dt;
    m.v += ((rest - m.y) * (sunk ? 9 : 45) - m.v * (sunk ? 5 : 5.5)) * dt;
    m.y += m.v * dt;
    redraw((n) => (n + 1) % 1e6);
  });

  // A mission counts once the reader has left the raft alone for a moment.
  useEffect(() => {
    const id = setTimeout(() => {
      if (material !== "ice") return;
      if (sunk) onMission(0);
      if (!sunk && penguins >= 10) {
        onMission(1);
        if (size === 3) onMission(2);
      }
    }, 900);
    return () => clearTimeout(id);
  }, [material, sunk, penguins, size, onMission]);

  const { y, t } = motion.current;
  const bob = Math.sin(t * 2) * 2.5;
  const top = (t === 0 ? rest : y) + (sunk ? 0 : bob);
  const left = (W - w) / 2;
  const gap = Math.min(20, (w - 16) / Math.max(1, penguins));
  const wave = (phase: number, base: number) => {
    let d = `M0 ${H} L0 ${base}`;
    for (let x = 0; x <= W; x += 12) d += ` L${x} ${base + Math.sin(x / 26 + t * 1.8 + phase) * 3.5}`;
    return `${d} L${W} ${H} Z`;
  };
  const percent = Math.round(Math.min(1, share) * 100);
  const status = sunk
    ? material === "rock" && penguins === 0
      ? vi ? "Ùm! Đá chìm ngay cả khi không chở ai." : "Plop! Rock sinks even with nobody on it."
      : vi ? "Ùm! Quá nặng. May mà chim cánh cụt bơi giỏi!" : "Splash! Too heavy. Lucky that penguins love to swim!"
    : vi ? `${percent}% nằm dưới nước` : `${percent}% is under the water`;
  return (
    <View style={{ gap: 12 }}>
      <Scene label={status}>
        <Rect width={W} height={H} fill="#BDE7FF" />
        <Circle cx={306} cy={42} r={20} fill="#FFE29A" />
        <Path d="M0 140 L50 84 L92 122 L136 96 L190 140 Z" fill="#fff" opacity={0.75} />
        <Path d={wave(2, SEA_Y - 5)} fill="#2F86B8" />
        <Rect x={left} y={top} width={w} height={h} rx={9} fill={MATERIAL[material].fill} />
        <Rect x={left} y={top} width={w} height={7} rx={4} fill="#fff" opacity={0.7} />
        {Array.from({ length: penguins }, (_, i) =>
          sunk ? (
            <Penguin key={i} x={24 + (i * (W - 48)) / Math.max(1, penguins - 1 || 1)} y={SEA_Y + 12 + Math.sin(t * 3 + i) * 4} tilt={Math.sin(t * 4 + i) * 14} />
          ) : (
            <Penguin key={i} x={W / 2 + (i - (penguins - 1) / 2) * gap} y={top + 2} tilt={Math.sin(t * 3 + i * 1.7) * 4} />
          ),
        )}
        <Path d={wave(0, SEA_Y)} fill="#1477B0" opacity={0.4} />
        <G transform={`translate(${((t * 26) % (W + 60)) - 30} 292)`}>
          <Ellipse cx={0} cy={0} rx={12} ry={6} fill="#FF9F68" />
          <Polygon points="-10,0 -20,-7 -20,7" fill="#FF9F68" />
          <Circle cx={6} cy={-1} r={1.6} fill="#22223B" />
        </G>
      </Scene>
      <Status>{status}</Status>
      <Tap id="lab-add" fill={accent} label={vi ? "🐧 Thêm một chú chim cánh cụt" : "🐧 Add a penguin"} disabled={penguins >= 14 || sunk} onPress={() => setPenguins((n) => n + 1)} />
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Tap id="lab-remove" label={vi ? "Bớt một chú" : "Take one off"} disabled={penguins === 0} onPress={() => setPenguins((n) => n - 1)} />
        <Tap id="lab-reset" label={vi ? "Làm lại" : "Start over"} onPress={() => { setPenguins(0); setMaterial("ice"); }} />
      </View>
      <Stepper id="lab-size" label={vi ? "Cỡ bè" : "Raft size"} value={size} min={1} max={6} onChange={setSize} />
      <View style={{ flexDirection: "row", gap: 8 }}>
        {(["ice", "wood", "rock"] as const).map((m) => (
          <Tap key={m} id={`lab-${m}`} label={MATERIAL[m][locale]} {...(m === material ? { fill: "#E8F7FF" } : {})} onPress={() => setMaterial(m)} />
        ))}
      </View>
    </View>
  );
}

type Launch = { kind: "build" } | { kind: "stuck" } | { kind: "flying" } | { kind: "done"; km: number };
const STARS = Array.from({ length: 46 }, (_, i) => [(i * 97) % W, (i * 61) % H, 0.7 + (i % 3) * 0.5] as const);

export function RocketLab({ locale, accent, onMission }: LabProps) {
  const vi = locale === "vi";
  const [engines, setEngines] = useState(1);
  const [tanks, setTanks] = useState(1);
  const [launch, setLaunch] = useState<Launch>({ kind: "build" });
  const [, redraw] = useState(0);
  const flight = useRef<Flight>(newFlight(1));
  const clock = useRef(0);
  const moving = launch.kind === "flying" || launch.kind === "stuck";

  useFrame(moving, (dt) => {
    clock.current += dt;
    if (launch.kind === "stuck") {
      if (clock.current > 1.8) setLaunch({ kind: "done", km: 0 });
    } else {
      // Time runs faster once the rocket has cleared the pad.
      let left = dt * Math.min(34, 5 + clock.current * 12);
      while (left > 0 && flight.current.v >= 0) {
        flight.current = stepFlight(flight.current, engines, tanks, Math.min(0.05, left));
        left -= 0.05;
      }
      if (flight.current.v < 0) {
        const km = Math.round(flight.current.h / 1000);
        setLaunch({ kind: "done", km });
        onMission(0);
        if (km >= 100) {
          onMission(1);
          if (engines + tanks === 4) onMission(2);
          Vibration.vibrate(60);
        }
      }
    }
    redraw((n) => (n + 1) % 1e6);
  });

  const start = () => {
    clock.current = 0;
    flight.current = newFlight(tanks);
    Vibration.vibrate(30);
    setLaunch({ kind: liftsOff(engines, tanks) ? "flying" : "stuck" });
  };
  const change = (set: (n: number) => void) => (n: number) => {
    set(n);
    flight.current = newFlight(tanks);
    setLaunch({ kind: "build" });
  };

  const km = launch.kind === "build" ? 0 : flight.current.h / 1000;
  const burning = launch.kind === "stuck" || (launch.kind === "flying" && flight.current.fuel > 0);
  const shake = burning ? Math.sin(clock.current * 70) * 1.8 : 0;
  const bodyH = 34 + tanks * 20;
  // The rocket climbs on screen first, then the world moves past it.
  const rise = Math.min(80, km * 40);
  const baseY = 270 - rise;
  const groundY = 270 + Math.max(0, km - 2) * 34;
  const dark = Math.min(1, km / 70);
  const spaceY = baseY - (100 - km) * 5;
  const meter = (value: number) => 306 - (Math.min(190, value) / 190) * 280;
  const status =
    launch.kind === "build"
      ? vi ? "Chọn động cơ và nhiên liệu, rồi phóng!" : "Pick engines and fuel, then launch!"
      : launch.kind === "stuck"
        ? vi ? "Gầm... rung... cố lên..." : "Roar... shake... come on..."
        : launch.kind === "flying"
          ? `${Math.round(km)} km`
          : launch.km === 0
            ? vi ? "Quá nặng để cất cánh! Thử thêm động cơ hoặc bớt nhiên liệu." : "Too heavy to lift off! Try more engines or less fuel."
            : launch.km >= 100
              ? vi ? `${launch.km} km! Bạn đã tới vũ trụ!` : `${launch.km} km! You reached space!`
              : vi ? `Bay cao ${launch.km} km. Vũ trụ bắt đầu ở 100 km.` : `You flew ${launch.km} km high. Space starts at 100 km.`;
  const nozzles = Array.from({ length: engines }, (_, i) => (i - (engines - 1) / 2) * 15);
  const flame = 26 + Math.sin(clock.current * 40) * 7;
  return (
    <View style={{ gap: 12 }}>
      <Scene label={status}>
        <Rect width={W} height={H} fill="#7CC6F2" />
        <Rect width={W} height={H} fill="#0B1030" opacity={dark} />
        {STARS.map(([x, y, r], i) => (
          <Circle key={i} cx={x} cy={(y + km * 2.2) % H} r={r} fill="#fff" opacity={dark} />
        ))}
        {[8, 12, 17].map((c, i) => (
          <G key={c} transform={`translate(${70 + i * 95} ${baseY - (c - km) * 26})`}>
            <Ellipse cx={0} cy={0} rx={34} ry={11} fill="#fff" opacity={0.85} />
            <Ellipse cx={10} cy={-8} rx={18} ry={11} fill="#fff" opacity={0.85} />
          </G>
        ))}
        {spaceY > -20 && spaceY < H + 20 ? (
          <G>
            <Line x1={0} x2={W} y1={spaceY} y2={spaceY} stroke={accent} strokeWidth={3} strokeDasharray="10 7" />
            <SvgText x={18} y={spaceY - 8} fill={accent} fontSize={15} fontWeight="bold">{vi ? "VŨ TRỤ 100 km" : "SPACE 100 km"}</SvgText>
          </G>
        ) : null}
        <Rect x={0} y={groundY} width={W} height={H} fill="#5BA66A" />
        <Rect x={128} y={groundY - 5} width={104} height={10} fill="#6C757D" />
        <G transform={`translate(${W / 2 + shake} ${baseY - 12})`}>
          {burning ? nozzles.map((x) => (
            <G key={x}>
              <Polygon points={`${x - 6},8 ${x + 6},8 ${x},${8 + flame}`} fill="#FF7B00" />
              <Polygon points={`${x - 3},8 ${x + 3},8 ${x},${8 + flame * 0.6}`} fill="#FFE66D" />
            </G>
          )) : null}
          {nozzles.map((x) => <Polygon key={x} points={`${x - 4},0 ${x + 4},0 ${x + 6},9 ${x - 6},9`} fill="#495057" />)}
          <Polygon points={`-18,-26 -36,4 -18,0`} fill={accent} />
          <Polygon points={`18,-26 36,4 18,0`} fill={accent} />
          <Rect x={-20} y={-bodyH} width={40} height={bodyH} rx={5} fill="#F8F9FA" />
          {Array.from({ length: tanks }, (_, i) => <Rect key={i} x={-20} y={-20 * (i + 1) - 2} width={40} height={3} fill="#CED4DA" />)}
          <Path d={`M-20 ${-bodyH + 2} Q-18 ${-bodyH - 30} 0 ${-bodyH - 42} Q18 ${-bodyH - 30} 20 ${-bodyH + 2} Z`} fill={accent} />
          <Circle cx={0} cy={-bodyH + 14} r={9} fill="#4CC9F0" stroke="#495057" strokeWidth={3} />
        </G>
        <Rect x={332} y={26} width={10} height={280} rx={5} fill="#fff" opacity={0.35} />
        <Line x1={324} x2={350} y1={meter(100)} y2={meter(100)} stroke={accent} strokeWidth={4} />
        <Circle cx={337} cy={meter(km)} r={9} fill={accent} stroke="#fff" strokeWidth={3} />
      </Scene>
      <Status>{status}</Status>
      <Tap id="lab-launch" fill={accent} label={vi ? "🚀 PHÓNG!" : "🚀 LAUNCH!"} disabled={moving} onPress={start} />
      <Stepper id="lab-engines" label={vi ? "Động cơ" : "Engines"} value={engines} min={1} max={3} disabled={moving} onChange={change(setEngines)} />
      <Stepper id="lab-tanks" label={vi ? "Bình nhiên liệu" : "Fuel tanks"} value={tanks} min={1} max={4} disabled={moving} onChange={change(setTanks)} />
    </View>
  );
}

const PHASE_NAME = {
  new: { en: "New Moon", vi: "Trăng mới (không trăng)" },
  crescent: { en: "Crescent Moon", vi: "Trăng lưỡi liềm" },
  half: { en: "Half Moon", vi: "Trăng bán nguyệt" },
  gibbous: { en: "More than half", vi: "Trăng khuyết" },
  full: { en: "Full Moon", vi: "Trăng tròn" },
} as const;

// The bright part as seen from Earth: a lit half disc plus or minus an ellipse.
function litPath(deg: number, r: number): string {
  const waxing = deg <= 180;
  const k = Math.cos((deg * Math.PI) / 180);
  const outer = waxing ? 1 : 0;
  const inner = (k > 0) === waxing ? 0 : 1;
  return `M0 ${-r} A${r} ${r} 0 0 ${outer} 0 ${r} A${Math.max(0.01, Math.abs(k) * r)} ${r} 0 0 ${inner} 0 ${-r} Z`;
}

const EARTH = { x: 150, y: 212 };
const ORBIT = 88;

export function MoonLab({ locale, onMission }: LabProps) {
  const vi = locale === "vi";
  const [deg, setDeg] = useState(52);
  const [width, setWidth] = useState(W);
  const box = useRef(W);
  const angle = useRef(52);
  const settle = useCallback(() => {
    const phase = phaseOf(angle.current);
    if (phase === "full") onMission(0);
    if (phase === "half") onMission(1);
    if (phase === "new") onMission(2);
  }, [onMission]);
  const settleRef = useRef(settle);
  useEffect(() => {
    settleRef.current = settle;
  }, [settle]);
  const move = (next: number) => {
    angle.current = (next + 360) % 360;
    setDeg(angle.current);
  };
  const [pan] = useState(() => {
    const drag = (x: number, y: number) => {
      const s = W / box.current;
      // The Sun is on the left; anticlockwise on screen means down first.
      const dx = x * s - EARTH.x;
      const dy = y * s - EARTH.y;
      angle.current = (Math.atan2(dy, -dx) * 180 / Math.PI + 360) % 360;
      setDeg(angle.current);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => drag(e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderMove: (e) => drag(e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderRelease: () => settleRef.current(),
    });
  });
  const rad = (deg * Math.PI) / 180;
  const mx = EARTH.x - Math.cos(rad) * ORBIT;
  const my = EARTH.y + Math.sin(rad) * ORBIT;
  const phase = phaseOf(deg);
  const status = `${PHASE_NAME[phase][locale]}. ${vi ? `Ta thấy ${Math.round(litShare(deg) * 100)}% được chiếu sáng.` : `We see ${Math.round(litShare(deg) * 100)}% lit up.`}`;
  return (
    <View style={{ gap: 12 }}>
      <View {...pan.panHandlers} testID="lab-moon" onLayout={(e) => { box.current = e.nativeEvent.layout.width; setWidth(box.current); }} style={{ width: "100%", height: (width * H) / W }}>
        <View pointerEvents="none">
          <Scene label={status}>
            <Rect width={W} height={H} fill="#0B1030" />
            {STARS.map(([x, y, r], i) => <Circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.6} />)}
            <Circle cx={-22} cy={EARTH.y} r={56} fill="#FFD166" />
            {[-60, -20, 20, 60].map((d) => <Line key={d} x1={40} x2={300} y1={EARTH.y + d} y2={EARTH.y + d} stroke="#FFD166" strokeWidth={2} strokeDasharray="4 12" opacity={0.45} />)}
            <Circle cx={EARTH.x} cy={EARTH.y} r={ORBIT} stroke="#fff" strokeWidth={2} strokeDasharray="3 8" fill="none" opacity={0.5} />
            <Circle cx={EARTH.x} cy={EARTH.y} r={24} fill="#1D6FA3" />
            <Path d={`M${EARTH.x} ${EARTH.y - 24} A24 24 0 0 0 ${EARTH.x} ${EARTH.y + 24} Z`} fill="#52B2E8" />
            <Path d={`M${EARTH.x - 14} ${EARTH.y - 8} q8 -8 14 0 q-2 10 -10 8 z`} fill="#6FCF97" />
            <Circle cx={mx} cy={my} r={24} fill="#fff" opacity={0.14} />
            <Circle cx={mx} cy={my} r={15} fill="#3B3F5C" />
            <Path d={`M${mx} ${my - 15} A15 15 0 0 0 ${mx} ${my + 15} Z`} fill="#FFF6DC" />
            <Rect x={214} y={8} width={138} height={98} rx={16} fill="#050816" stroke="#8D99AE" strokeWidth={2} />
            <G transform="translate(283 48)">
              <Circle cx={0} cy={0} r={32} fill="#23263D" />
              <Path d={litPath(deg, 32)} fill="#FFF6DC" />
            </G>
            <SvgText x={283} y={99} textAnchor="middle" fill="#fff" fontSize={12.5}>{vi ? "Nhìn từ Trái Đất" : "Seen from Earth"}</SvgText>
          </Scene>
        </View>
      </View>
      <Status>{status}</Status>
      <Text style={{ color: "#fff", textAlign: "center", opacity: 0.85 }}>{vi ? "Dùng ngón tay kéo Mặt Trăng quanh Trái Đất. Hình không đúng tỉ lệ." : "Drag the Moon around the Earth with your finger. Not to scale."}</Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Tap id="lab-moon-back" label={vi ? "◀ Lùi" : "◀ Back"} onPress={() => { move(deg - 15); settle(); }} />
        <Tap id="lab-moon-next" label={vi ? "Tới ▶" : "Forward ▶"} onPress={() => { move(deg + 15); settle(); }} />
      </View>
    </View>
  );
}
