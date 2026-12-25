import { LAUNCH_LIMITS, launchEngine, newFlight, stepFlight, type Flight, type LabOf, type LaunchConfig, type LaunchInput, type LaunchReading } from "@wonderlab/shared";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated } from "react-native";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Polygon, Rect, Stop } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { Art, Burst, Draggable, DragPad, formatNumber, LabButton, LabFrame, Layer, NIGHT, Repeat, say, scatter, Scene, Slider, Tag, useScale, W, WIDE, withUnit } from "./kit.tsx";
import { buzz, mapTo, sway, useLoop, useReducedMotion, useSpring, useValue } from "./motion.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";
import { higherThanLast } from "./words.ts";

const H = 340;
const PAD = 292;
const CX = 196;
const TANK = 25;
type Phase = "build" | "ignite" | "fly" | "stuck" | "done";

const world = (gravity: number) =>
  gravity < 3
    ? { sky: "#1B2040", haze: "#4A4E69", ground: "#ADB5BD", dark: "#868E96", clouds: false }
    : gravity < 6
      ? { sky: "#D98E5F", haze: "#F2C9A1", ground: "#B5532A", dark: "#8A3B1B", clouds: false }
      : { sky: "#5BB4EC", haze: "#CDEBFF", ground: "#5BA66A", dark: "#3E7F50", clouds: true };

const STARS = scatter(56, W, H, 23);

const Backdrop = memo(function Backdrop({ gravity }: { gravity: number }) {
  const look = world(gravity);
  return (
    <Art h={H}>
      <Defs>
        <LinearGradient id="launch-sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={look.sky} />
          <Stop offset="1" stopColor={look.haze} />
        </LinearGradient>
      </Defs>
      <Rect {...WIDE} height={H} fill="url(#launch-sky)" />
    </Art>
  );
});

const Space = memo(function Space({ dark }: { dark: Animated.AnimatedInterpolation<number> }) {
  return (
    <Art h={H} opacity={dark}>
      <Rect {...WIDE} height={H} fill="#0A0E2A" />
      <Repeat>{STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.7 + r * 1.2} fill={i % 7 ? "#fff" : "#FFD97D"} />)}</Repeat>
      <Circle cx={66} cy={70} r={22} fill="#E9ECEF" />
      <Circle cx={60} cy={64} r={5} fill="#CED4DA" />
      <Circle cx={74} cy={76} r={3.5} fill="#CED4DA" />
    </Art>
  );
});

function Clouds() {
  return (
    <G fill="#fff">
      {[[20, 20], [230, 70], [90, 130], [260, 190], [10, 210]].map(([x = 0, y = 0], i) => (
        <G key={i} opacity={0.92}>
          <Ellipse cx={x + 36} cy={y + 16} rx={36} ry={11} />
          <Ellipse cx={x + 28} cy={y + 9} rx={16} ry={12} />
          <Ellipse cx={x + 47} cy={y + 8} rx={18} ry={13} />
        </G>
      ))}
    </G>
  );
}

function RocketArt({ engines, tanks, accent }: { engines: number; tanks: number; accent: string }) {
  const body = 18 + tanks * TANK;
  return (
    <G>
      {Array.from({ length: engines }, (_, i) => {
        const x = (i - (engines - 1) / 2) * 17;
        return <Path key={i} d={`M${x - 5} 0 h10 l4 11 h-18 Z`} fill="#495057" stroke="#212529" strokeWidth={1.5} />;
      })}
      <Path d="M-20 -32 L-40 3 L-18 0 Z M20 -32 L40 3 L18 0 Z" fill={accent} stroke="#1D2338" strokeWidth={1.5} strokeLinejoin="round" />
      <Rect x={-21} y={-body} width={42} height={body} rx={4} fill="#F8F9FA" stroke="#1D2338" strokeWidth={1.5} />
      <Rect x={9} y={-body + 1} width={11} height={body - 2} fill="#CED4DA" opacity={0.7} />
      {Array.from({ length: tanks }, (_, i) => (
        <G key={i}>
          <Rect x={-15} y={-TANK * (i + 1) + 3} width={30} height={TANK - 6} rx={5} fill="#FFD166" stroke="#1D2338" strokeWidth={1.2} />
          <Path d={`M0 ${-TANK * i - 19} q6 7 0 12 q-6 -5 0 -12`} fill="#F3722C" />
        </G>
      ))}
      <Path d={`M-21 ${-body} Q-19 ${-body - 30} 0 ${-body - 45} Q19 ${-body - 30} 21 ${-body} Z`} fill={accent} stroke="#1D2338" strokeWidth={1.5} />
      <Circle cx={0} cy={-body - 10} r={9} fill="#9BE7FF" stroke="#1D2338" strokeWidth={2.5} />
      <Circle cx={-3} cy={-body - 10} r={1.6} fill="#1D2338" />
      <Circle cx={3} cy={-body - 10} r={1.6} fill="#1D2338" />
      <Path d={`M-3 ${-body - 6} q3 3 6 0`} stroke="#1D2338" strokeWidth={1.4} fill="none" />
    </G>
  );
}

// How high the rocket is when a quarter of its fuel is left.
function burningKm(config: LaunchConfig, input: LaunchInput): number {
  let flight = newFlight(input);
  const spare = flight.fuel / 4;
  while (flight.fuel > spare) flight = stepFlight(config, input, flight, 0.05);
  return flight.h / 1000;
}

// Follows the altitude without redrawing the scene around it.
function Altitude({ km, from, locale }: { km: Animated.Value; from: number; locale: "en" | "vi" }) {
  const still = useStill();
  const [shown, setShown] = useState(Math.round(from));
  useEffect(() => {
    let last = 0;
    const id = km.addListener(({ value }) => {
      const now = Date.now();
      if (now - last < 90) return;
      last = now;
      setShown(Math.round(value));
    });
    return () => km.removeListener(id);
  }, [km]);
  return <Tag x={12} y={still ? 78 : 10} align="left" tone="dark" size={17}>{withUnit(formatNumber(shown, locale), "km")}</Tag>;
}

// The flight before this one, beside the meter: a dashed way up and an empty rocket where it ended.
const LastFlight = memo(function LastFlight({ y, ground }: { y: number; ground: number }) {
  const { theme } = useApp();
  const shape = `M302 ${y - 18} q9 8 9 19 l6 14 h-30 l6 -14 q0 -11 9 -19 Z`;
  const way = `M302 ${ground} V${y + 17}`;
  return (
    <Art x={284} y={0} w={36} h={H} origin={[284, 0]} opacity={theme.highContrast ? 1 : 0.8}>
      <G fill="none" strokeLinejoin="round" strokeLinecap="round">
        {ground > y + 17 ? <Path d={way} stroke={NIGHT} strokeWidth={6} /> : null}
        {ground > y + 17 ? <Path d={way} stroke="#fff" strokeWidth={2.5} strokeDasharray="5 6" /> : null}
        <Path d={shape} stroke={NIGHT} strokeWidth={6} />
        <Path d={shape} stroke="#fff" strokeWidth={2.5} />
        <Circle cx={302} cy={y - 2} r={3} stroke="#fff" strokeWidth={2} />
      </G>
    </Art>
  );
});

export function LaunchLab({ lab, locale, accent, onMission }: LabProps<LabOf<"launch">>) {
  const { input, setInput, reading, finish, reset } = useLab(launchEngine, lab, onMission, { settle: false });
  const { config } = lab;
  const reduced = useReducedMotion();
  const [acted, setPhase] = useState<Phase>("build");
  // A picture catches the rocket while it burns.
  const still = useStill();
  const caught = useMemo(() => (still && input.launched && reading.liftsOff ? burningKm(config, input) : 0), [still, config, input, reading]);
  const [last, setLast] = useState<LaunchReading | null>(null);
  const phase: Phase = !still ? acted : !input.launched ? "build" : reading.liftsOff ? "fly" : "stuck";
  const km = useValue(caught);
  const fuel = useValue(1);
  const frame = useRef(0);
  const { engines, tanks } = input;
  const space = config.spaceKm;
  const burning = phase === "ignite" || phase === "stuck" || phase === "fly";
  const moving = burning;
  const shake = useLoop(burning && !reduced, 150);
  const drift = useLoop(phase === "done" && !reduced, 3600);
  const slump = useSpring(phase === "done" && !reading.liftsOff ? 9 : 0, reduced, { tension: 40, friction: 3 });
  const chute = useSpring(phase === "done" && reading.liftsOff && reading.peakKm < space ? 1 : 0, reduced, { tension: 60, friction: 5 });

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  useEffect(() => stop, [stop]);

  const keep = () => {
    if (phase === "done") setLast(reading);
  };
  const land = () => {
    keep();
    stop();
    km.setValue(0);
    fuel.setValue(1);
    setPhase("build");
  };
  const change = (next: Partial<LaunchInput>) => {
    if (moving) return;
    land();
    setInput({ ...input, ...next, launched: false });
  };
  const launch = () => {
    if (moving) return;
    keep();
    stop();
    km.setValue(0);
    const go = { engines, tanks, launched: true };
    setInput(go);
    buzz(30);
    const { liftsOff } = launchEngine.read(config, go);
    // The engine flies the whole trip first; the scene then replays it in a few seconds.
    const path: Flight[] = [newFlight(go)];
    if (liftsOff) {
      let flight = path[0] as Flight;
      do {
        flight = stepFlight(config, go, flight, 0.05);
        path.push(flight);
      } while (flight.v > 0 && path.length < 60_000);
    }
    setPhase(liftsOff ? "ignite" : "stuck");
    const ignite = reduced ? 200 : 700;
    const total = reduced ? 1400 : liftsOff ? ignite + 5200 : 1900;
    let began = 0;
    let flying = false;
    const tick = (now: number) => {
      began ||= now;
      const t = now - began;
      if (t >= total) {
        const end = path[path.length - 1] as Flight;
        km.setValue(end.h / 1000);
        fuel.setValue(end.fuel / (path[0]?.fuel || 1));
        setPhase("done");
        buzz(liftsOff ? 60 : 20);
        finish(go);
        return;
      }
      if (liftsOff && t > ignite) {
        if (!flying) {
          flying = true;
          setPhase("fly");
        }
        // Slow at first, so lift-off is worth watching.
        const at = path[Math.floor(((t - ignite) / (total - ignite)) ** 1.7 * (path.length - 1))] as Flight;
        km.setValue(at.h / 1000);
        fuel.setValue(at.fuel / (path[0]?.fuel || 1));
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const peak = Math.round(reading.peakKm);
  const far = withUnit(formatNumber(peak, locale), "km");
  const edge = withUnit(formatNumber(space, locale), "km");
  const ready = say(locale, "Build your rocket, then launch it!", "Lắp tên lửa rồi phóng thôi!");
  const stuck = say(locale, "Pfff. Too heavy to leave the ground! Add an engine or take off fuel.", "Xì... Nặng quá, không nhấc nổi! Thêm động cơ hoặc bớt nhiên liệu nhé.");
  const compared = last ? higherThanLast(reading.peakKm, last.peakKm, locale) : null;
  const short = (high: string) =>
    compared
      ? say(locale, `You flew ${high}, ${compared}. Space starts at ${edge}.`, `Bạn bay được ${high}, ${compared}. Vũ trụ bắt đầu ở ${edge}.`)
      : say(locale, `You flew ${high} high. Space starts at ${edge}.`, `Bạn bay cao ${high}. Vũ trụ bắt đầu ở ${edge}.`);
  const top = compared ? `${far}, ${compared}` : far;
  const status =
    phase === "build"
      ? ready
      : phase === "stuck"
        ? say(locale, "ROAR... shake... come on...", "Gầm... rung... cố lên nào...")
        : phase === "ignite"
          ? say(locale, "3... 2... 1...", "3... 2... 1...")
          : phase === "fly"
            ? say(locale, "We have lift-off!", "Bay lên rồi!")
            : !reading.liftsOff
              ? stuck
              : peak >= space
                ? say(locale, `You reached space! ${top}.`, `Bạn đã tới vũ trụ! ${top}.`)
                : short(far);

  const look = world(config.gravity);
  // The rocket climbs on screen first. Then the world slides down past it.
  const rise = mapTo(km, [0, space * 0.03, space * 0.3], [0, -60, -84]);
  const groundDrop = mapTo(km, [0, space * 0.02, space * 0.1], [0, 20, 190]);
  const meterY = (value: number) => PAD - 6 - (Math.min(value, space * 1.6) / (space * 1.6)) * 250;
  const nozzles = Array.from({ length: engines }, (_, i) => (i - (engines - 1) / 2) * 17);
  const body = 18 + tanks * TANK;
  const partSize = { w: 58, h: 58 };
  return (
    <LabFrame
      locale={locale} status={status} statuses={[ready, stuck, short(edge)]}
      onReset={() => {
        land();
        setLast(null);
        reset();
      }}
      scene={
        <Scene
          height={H} keep={[72, 240]} background={phase === "build" ? look.sky : NIGHT}
          label={`${status} ${say(locale, `Engines: ${engines}. Fuel tanks: ${tanks}.`, `Động cơ: ${engines}. Bình nhiên liệu: ${tanks}.`)}${last ? ` ${say(locale, "Last time", "Lần trước")}: ${withUnit(formatNumber(Math.round(last.peakKm), locale), "km")}.` : ""}`}
          overlay={
            moving ? null : (
              <>
                {phase === "done" && reading.liftsOff ? null : <DragPad
                  x={CX - 44} y={PAD - body - 50} w={88} h={body + 66}
                  onStart={(p) => {
                    buzz(8);
                    if (p.y > PAD - 6) change({ engines: Math.max(1, engines - 1) });
                    else if (p.y > PAD - body) change({ tanks: Math.max(1, tanks - 1) });
                  }}
                  onMove={() => undefined}
                />}
                <Draggable testID="lab-part-tank" x={14} y={138} {...partSize} disabled={tanks >= LAUNCH_LIMITS.tanks} label={say(locale, "Add a fuel tank", "Thêm bình nhiên liệu")} onTap={() => change({ tanks: Math.min(LAUNCH_LIMITS.tanks, tanks + 1) })} onDrop={(p) => { const hit = p.x > 110; if (hit) change({ tanks: tanks + 1 }); return hit; }}>
                  <Part kind="tank" />
                </Draggable>
                <Draggable testID="lab-part-engine" x={14} y={210} {...partSize} disabled={engines >= LAUNCH_LIMITS.engines} label={say(locale, "Add an engine", "Thêm động cơ")} onTap={() => change({ engines: Math.min(LAUNCH_LIMITS.engines, engines + 1) })} onDrop={(p) => { const hit = p.x > 110; if (hit) change({ engines: engines + 1 }); return hit; }}>
                  <Part kind="engine" />
                </Draggable>
              </>
            )
          }
        >
          <Backdrop gravity={config.gravity} />
          {look.clouds ? (
            <Art y={-260} h={260} dy={mapTo(km, [space * 0.03, space * 0.4], [0, 640])}>
              <Repeat><Clouds /></Repeat>
            </Art>
          ) : null}
          <Space dark={mapTo(km, [0, space * 0.35, space * 0.85], [look.clouds ? 0 : 0.25, 0.25, 1])} />
          {/* Wherever a flight ends, this label rests above or below the parts to drag. */}
          <Layer x={0} y={-20} w={W} h={40} dy={mapTo(km, [space * 0.45, space, space * 1.2, space * 1.35, space * 1.7], [-60, 60, 110, 300, 460])}>
            <Art h={4}><Path d="M-501 2 H860" stroke="#FFD166" strokeWidth={4} strokeDasharray="12 9" /></Art>
            <Tag x={12} y={8} w={220} align="left" tone="dark">{say(locale, `Space: ${edge}`, `Vũ trụ: ${edge}`)}</Tag>
          </Layer>
          <Art y={PAD - 40} h={H - PAD + 240} dy={groundDrop}>
            <Path d="M-500 60 H0 Q70 26 150 46 T360 34 H860 V300 H-500 Z" fill={look.dark} />
            <Path d="M-500 66 H0 Q120 48 220 58 T360 54 H860 V300 H-500 Z" fill={look.ground} />
            <Rect x={286} y={-44 + 20} width={10} height={80} fill="#868E96" />
            <Path d={`M286 -24 l10 14 l-10 14 l10 14 l-10 14 l10 14`} stroke="#495057" strokeWidth={2} fill="none" />
            <Rect x={136} y={51} width={120} height={9} rx={3} fill="#6C757D" />
            <Rect x={150} y={60} width={92} height={13} fill="#495057" />
          </Art>
          <Smoke on={burning} loop={shake} big={phase === "stuck"} drop={groundDrop} />
          <Layer x={CX} y={PAD} w={1} h={1} dy={rise}>
            <Art x={-70} y={-body - 150} w={140} h={120} origin={[-70, -120]} scale={chute} opacity={mapTo(chute, [0, 0.2, 1], [0, 1, 1])}>
              <Path d="M-52 -62 L0 0 L52 -62 M-20 -64 L0 0 L20 -64" stroke="#fff" strokeWidth={1.5} fill="none" />
              <Path d="M-54 -60 Q-52 -112 0 -114 Q52 -112 54 -60 Q40 -70 27 -60 Q13 -70 0 -60 Q-13 -70 -27 -60 Q-40 -70 -54 -60 Z" fill={accent} stroke="#fff" strokeWidth={2} />
              <Path d="M-27 -60 Q-24 -100 0 -114 Q24 -100 27 -60 Q13 -70 0 -60 Q-13 -70 -27 -60 Z" fill="#fff" opacity={0.85} />
            </Art>
            <Layer x={0} y={0} w={1} h={1} dx={burning ? sway(shake, phase === "stuck" ? 3 : 1.4) : sway(drift, 5)} rotate={phase === "done" ? Animated.add(slump, sway(drift, reading.liftsOff ? 4 : 0, 0.25)) : 0}>
              {burning
                ? nozzles.map((x, i) => (
                    <Art key={i} x={x - 12} y={-6} w={24} h={62} origin={[-12, 0]} scaleY={Animated.add(1, sway(shake, 0.2, i * 0.3))} opacity={phase === "fly" ? mapTo(fuel, [0, 0.02], [0, 1]) : 1}>
                      <Polygon points="-9,8 9,8 0,58" fill="#F3722C" />
                      <Polygon points="-6,8 6,8 0,42" fill="#FFD166" />
                      <Polygon points="-3,8 3,8 0,26" fill="#fff" />
                    </Art>
                  ))
                : null}
              <Art x={-50} y={-170} w={100} h={190} origin={[-50, -182]}>
                <RocketArt engines={engines} tanks={tanks} accent={accent} />
              </Art>
            </Layer>
          </Layer>
          <Burst x={CX} y={120} on={phase === "done" && peak >= space && !reduced} colors={["#FFD166", "#EF476F", "#06D6A0", "#fff"]} reach={130} size={11} count={16} />
          <Art x={318} y={16} w={36} h={PAD} origin={[318, 16]}>
            <Rect x={332} y={meterY(space * 1.6)} width={9} height={250} rx={4.5} fill="#fff" opacity={0.5} />
            <Path d={`M322 ${meterY(space)} h29`} stroke="#FFD166" strokeWidth={5} strokeLinecap="round" />
          </Art>
          {last ? <LastFlight y={meterY(last.peakKm)} ground={meterY(0)} /> : null}
          <Layer x={327} y={meterY(0) - 10} w={19} h={19} dy={mapTo(km, [0, space * 1.6], [0, -250])} style={{ borderRadius: 99, backgroundColor: accent, borderWidth: 3, borderColor: "#fff" }} />
          <Altitude km={km} from={caught} locale={locale} />
        </Scene>
      }
    >
      <LabButton testID="lab-launch" icon="🚀" label={say(locale, "LAUNCH!", "PHÓNG!")} fill={accent} disabled={moving} onPress={launch} />
      <Slider id="lab-engines" locale={locale} accent={accent} disabled={moving} name={say(locale, "Engines", "Động cơ")} text={String(engines)} value={engines} min={1} max={LAUNCH_LIMITS.engines} step={1} onChange={(n) => change({ engines: n })} />
      <Slider id="lab-tanks" locale={locale} accent={accent} disabled={moving} name={say(locale, "Fuel tanks", "Bình nhiên liệu")} text={String(tanks)} value={tanks} min={1} max={LAUNCH_LIMITS.tanks} step={1} onChange={(n) => change({ tanks: n })} />
    </LabFrame>
  );
}

function Part({ kind }: { kind: "tank" | "engine" }) {
  const k = useScale();
  return (
    <Svg width={58 * k} height={58 * k} viewBox="0 0 58 58">
      <Rect x={2} y={2} width={54} height={54} rx={16} fill="#fff" opacity={0.92} stroke="#1D2338" strokeWidth={2} strokeDasharray="5 4" />
      {kind === "tank" ? (
        <G>
          <Rect x={14} y={14} width={30} height={30} rx={8} fill="#FFD166" stroke="#1D2338" strokeWidth={2} />
          <Path d="M29 18 q9 11 0 20 q-9 -9 0 -20" fill="#F3722C" />
        </G>
      ) : (
        <G>
          <Path d="M22 13 h14 l7 17 h-28 Z" fill="#495057" stroke="#1D2338" strokeWidth={2} />
          <Polygon points="19,32 39,32 29,51" fill="#F3722C" />
          <Polygon points="24,32 34,32 29,43" fill="#FFD166" />
        </G>
      )}
    </Svg>
  );
}

function Smoke({ on, loop, big, drop }: { on: boolean; loop: Animated.Value; big: boolean; drop: Animated.AnimatedInterpolation<number> }) {
  if (!on) return null;
  return (
    <Layer x={CX} y={PAD + 8} w={1} h={1} dy={drop}>
      {Array.from({ length: big ? 10 : 7 }, (_, i) => {
        const side = i % 2 ? 1 : -1;
        const size = (big ? 34 : 24) + (i % 3) * 8;
        return (
          <Layer
            key={i} x={side * (18 + i * 9) - size / 2} y={-size / 2} w={size} h={size}
            style={{ borderRadius: 99, backgroundColor: big ? "#ADB5BD" : "#F1F3F5" }}
            scale={Animated.add(1, sway(loop, 0.12, i * 0.21))} opacity={0.85}
          />
        );
      })}
    </Layer>
  );
}
