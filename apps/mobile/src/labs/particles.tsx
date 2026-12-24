import { particlesEngine, type LabOf, type ParticlesConfig } from "@wonderlab/shared";
import { memo, useEffect, useMemo, useRef } from "react";
import { Animated, View } from "react-native";
import { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { Art, blend, clamp, DragPad, Emoji, formatStep, LabButton, LabFrame, Layer, Repeat, Row, say, scatter, Scene, Slider, snap, Tag, useScale, W, WIDE, widest, withUnit } from "./kit.tsx";
import { buzz, mapTo, NATIVE, sway, useLoop, useReducedMotion, useSpring, useValue } from "./motion.ts";
import { PARTICLE_PLACES, type ParticlePlace } from "./scenes/places.tsx";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 310;
const COUNT = 24;
const SIZE = 25;
const BOX = { left: 56, right: 262, top: 74, bottom: 250 };
const GAUGE = { x: 322, top: 40, bottom: 262 };
type Look = ParticlesConfig["stages"][number]["look"];

// Particles in one team shake together, so only the teams move while the lab idles.
const TEAMS = Array.from({ length: 8 }, (_, team) => Array.from({ length: COUNT / 8 }, (_, i) => team + i * 8));

const loose = scatter(COUNT, 1, 1, 5);
const spread = scatter(COUNT, 1, 1, 99);
// Where each particle rests for a look, in scene units.
function home(look: Look, i: number): readonly [number, number] {
  const width = BOX.right - BOX.left;
  if (look === "packed") {
    const row = Math.floor(i / 6);
    return [BOX.left + width / 2 + ((i % 6) - 2.5) * 27 + (row % 2 ? 6 : -6), BOX.bottom - 16 - row * 25];
  }
  if (look === "loose") {
    const row = Math.floor(i / 7);
    return [BOX.left + 20 + (i % 7) * 28 + (loose[i]?.x ?? 0) * 12 - (row % 2) * 8, BOX.bottom - 14 - row * 21 - (loose[i]?.y ?? 0) * 7];
  }
  if (look === "spread")
    return [BOX.left + 22 + (((i % 6) + 0.2 + (spread[i]?.x ?? 0) * 0.6) / 6) * (width - 36), BOX.top + 26 + ((Math.floor(i / 6) + 0.2 + (spread[i]?.y ?? 0) * 0.6) / 4) * (BOX.bottom - BOX.top - 46)];
  // Thrown clear of the open pot.
  const angle = Math.PI * (0.1 + (0.8 * i) / (COUNT - 1));
  const far = 60 + (spread[i]?.r ?? 0) * 96;
  return [clamp((BOX.left + BOX.right) / 2 - Math.cos(angle) * far * 1.25, 18, 292), clamp(BOX.top + 74 - Math.sin(angle) * far, 18, 250)];
}
const JITTER: Record<Look, { size: number; lap: number }> = {
  packed: { size: 1.6, lap: 420 },
  loose: { size: 7, lap: 1700 },
  spread: { size: 24, lap: 1500 },
  burst: { size: 13, lap: 800 },
};

export function ParticlesLab({ lab, locale, accent, onMission }: LabProps<LabOf<"particles">>) {
  const { input, setInput, reading, reset } = useLab(particlesEngine, lab, onMission);
  const { config } = lab;
  const { control, stages } = config;
  const reduced = useReducedMotion();
  const stage = stages[reading.stage];
  const look = stage?.look ?? "packed";
  const color = stage?.color ?? "#A2D2FF";
  const heat = (input.value - control.min) / (control.max - control.min);
  const place = config.place ? PARTICLE_PLACES[config.place] : undefined;
  const { size, lap } = JITTER[look];
  const loopA = useLoop(!reduced, Math.round(lap * (1.25 - heat * 0.4)));
  const loopB = useLoop(!reduced, Math.round(lap * 1.37 * (1.25 - heat * 0.4)));
  const wiggle = useSpring(Math.min(size * (0.75 + heat * 0.5), place?.shake ?? Infinity), reduced);
  const lid = useSpring(look === "burst" ? 1 : 0, reduced, { tension: 50, friction: 4 });
  const mercury = useSpring(heat, reduced, { tension: 90, friction: 10 });
  const show = (value: number) => withUnit(formatStep(value, control.step, locale), control.unit);
  const shown = show(input.value);
  const status = stage?.name[locale] ?? "";
  const still = useStill();
  const thermal = control.unit.includes("°");
  const set = (value: number) => {
    if (value === input.value) return;
    if (particlesEngine.read(config, { value }).stage !== reading.stage) buzz(18);
    setInput({ value });
  };
  // Long ranges move several steps at a time, so holding a button feels lively.
  const stride = control.step * Math.max(1, Math.round((control.max - control.min) / control.step / 36));
  const nudge = (direction: 1 | -1) => () => set(snap(clamp(input.value + direction * stride, control.min, control.max), control.min, control.max, control.step));
  const about = { heat: Math.round(heat * 12) / 12, stage: reading.stage, look, color, loop: loopA, reducedMotion: reduced };
  return (
    <LabFrame
      locale={locale} status={status} statuses={stages.map((one) => one.name[locale])} onReset={reset}
      scene={
        <Scene
          height={H} keep={[32, 240]} background="#FFE9CF"
          label={`${status}. ${control.name[locale]}: ${shown}`}
          overlay={
            <DragPad
              testID="lab-gauge" x={286} w={W - 286} h={H}
              onMove={(p) => set(snap(control.min + clamp((GAUGE.bottom - p.y) / (GAUGE.bottom - GAUGE.top), 0, 1) * (control.max - control.min), control.min, control.max, control.step))}
            />
          }
        >
          {place?.Back ? <place.Back {...about} /> : (
            <>
              <Kitchen thermal={thermal} />
              <Flames heat={about.heat} loop={loopA} thermal={thermal} />
              <Pot color={color} look={place ? "packed" : look} />
            </>
          )}
          {TEAMS.map((members, team) => (
            <Team key={team} team={team} members={members} look={look} stage={reading.stage} place={place} color={place?.grain ?? color} a={loopA} b={loopB} wiggle={wiggle} reduced={reduced} />
          ))}
          {place?.Back ? (place.Front ? <place.Front {...about} /> : null) : (
            <>
              <PotFront thermal={thermal} />
              <Lid lift={lid} />
            </>
          )}
          <Gauge config={config} />
          <Layer x={GAUGE.x - 17} y={GAUGE.bottom - 17} w={34} h={34} dy={mapTo(mercury, [0, 1], [0, GAUGE.top - GAUGE.bottom])} style={{ borderRadius: 99, backgroundColor: "#fff", borderWidth: 5, borderColor: accent }} />
          <Tag x={12} y={still ? 38 : 10} w={200} align="left" tone="dark" size={17}>{shown}</Tag>
        </Scene>
      }
    >
      <Row>
        <LabButton testID="lab-less" icon={thermal ? "❄️" : "➖"} label={thermal ? say(locale, "Cool it", "Làm lạnh") : say(locale, "Less", "Bớt")} fill="#BDE7FF" disabled={input.value <= control.min} onPress={nudge(-1)} onHold={nudge(-1)} />
        <LabButton testID="lab-more" icon={thermal ? "🔥" : "➕"} label={thermal ? say(locale, "Heat it", "Đun nóng") : say(locale, "More", "Thêm")} fill="#FFB38A" disabled={input.value >= control.max} onPress={nudge(1)} onHold={nudge(1)} />
      </Row>
      <Slider id="lab-value" locale={locale} accent={accent} name={control.name[locale]} text={shown} widestText={widest(control.min, control.max, control.step, show)} value={input.value} min={control.min} max={control.max} step={control.step} onChange={set} />
    </LabFrame>
  );
}

type TeamProps = { stage: number; place: ParticlePlace | undefined; look: Look; color: string; reduced: boolean; team: number; members: readonly number[]; a: Animated.Value; b: Animated.Value; wiggle: Animated.Value };
const Team = memo(function Team({ team, members, stage, place, look, color, a, b, wiggle, reduced }: TeamProps) {
  const shake = useMemo(
    () => ({ dx: Animated.multiply(sway(a, 1, team * 0.37), wiggle), dy: Animated.multiply(sway(b, 0.8, team * 0.61), wiggle) }),
    [a, b, wiggle, team],
  );
  return (
    <Layer x={0} y={0} w={W} h={H} {...shake}>
      {members.map((i) => <Particle key={i} index={i} look={look} stage={stage} place={place} color={color} reduced={reduced} />)}
    </Layer>
  );
});

const Particle = memo(function Particle({ index, stage, place, look, color, reduced }: { index: number; stage: number; place: ParticlePlace | undefined; look: Look; color: string; reduced: boolean }) {
  const k = useScale();
  const [x, y] = place ? place.home(look, index, stage) : home(look, index);
  const size = useSpring(index < (place?.count?.(stage) ?? COUNT) ? 1 : 0, reduced, { tension: 60, friction: 7 });
  const px = useValue(x);
  const py = useValue(y);
  const first = useRef(true);
  useEffect(() => {
    if (first.current || reduced) {
      first.current = false;
      px.setValue(x);
      py.setValue(y);
      return;
    }
    const lively = { tension: look === "burst" ? 70 : 24 + (index % 5) * 6, friction: look === "packed" ? 8 : 6, useNativeDriver: NATIVE };
    const go = Animated.parallel([Animated.spring(px, { toValue: x, ...lively }), Animated.spring(py, { toValue: y, ...lively })]);
    go.start();
    return () => go.stop();
  }, [x, y, look, index, reduced, px, py]);
  if (place?.Grain) return <Layer x={0} y={0} w={0} h={0} dx={px} dy={py} scale={size}><place.Grain index={index} stage={stage} color={color} reducedMotion={reduced} /></Layer>;
  const shine = blend(color, "#ffffff", 0.55);
  return (
    <Layer
      x={-SIZE / 2} y={-SIZE / 2} w={SIZE} h={SIZE}
      dx={px} dy={py} scale={size}
      style={{ borderRadius: 99, backgroundColor: color, borderWidth: 2, borderColor: blend(color, "#1D2338", 0.35) }}
    >
      <View style={{ position: "absolute", left: 4 * k, top: 3 * k, width: 8 * k, height: 6 * k, borderRadius: 99, backgroundColor: shine }} />
    </Layer>
  );
});

const LabWall = () => (
  <G>
    <Rect x={14} y={62} width={26} height={7} rx={3} fill="#8A5A44" />
    <Path d="M18 62 v-24 h6 v24 Z M29 62 v-16 h7 v16 Z" fill="#F4A261" />
    <Path d="M-500 210 H860 V290 H-500 Z" fill="#8CC8C3" opacity={0.7} />
  </G>
);

const Kitchen = memo(function Kitchen({ thermal }: { thermal: boolean }) {
  return (
    <Art h={H}>
      <Defs>
        <LinearGradient id="particles-wall" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={thermal ? "#FFF3E0" : "#E6F6F5"} />
          <Stop offset="1" stopColor={thermal ? "#FFD9B0" : "#A9DAD6"} />
        </LinearGradient>
      </Defs>
      <Rect {...WIDE} height={H} fill="url(#particles-wall)" />
      {thermal ? <Repeat><Path d="M0 60 H360 M0 120 H360 M0 180 H360 M0 240 H360 M60 0 V60 M180 0 V60 M300 0 V60 M0 60 M120 60 V120 M240 60 V120 M60 120 V180 M180 120 V180 M300 120 V180 M120 180 V240 M240 180 V240" stroke="#fff" strokeWidth={3} opacity={0.6} /></Repeat> : <LabWall />}
      <Rect {...WIDE} y={286} height={24} fill="#8A5A44" />
      <Rect {...WIDE} y={286} height={5} fill="#B07D62" />
      {thermal ? <Rect x={84} y={278} width={150} height={12} rx={5} fill="#343A40" /> : <Rect x={70} y={256} width={178} height={32} rx={8} fill="#577590" />}
    </Art>
  );
});

const Flames = memo(function Flames({ heat, loop, thermal }: { heat: number; loop: Animated.Value; thermal: boolean }) {
  if (!thermal) return null;
  if (heat < 0.2)
    return (
      <>
        {[96, 128, 160, 192, 224].map((x, i) => <Emoji key={x} x={x} y={270} size={17} dy={sway(loop, 1.5, i * 0.2)}>❄️</Emoji>)}
      </>
    );
  const tall = 0.35 + heat * 0.85;
  return (
    <>
      {[100, 130, 160, 190, 220].map((x, i) => (
        <Art key={x} x={x - 13} y={254} w={26} h={28} scaleY={Animated.add(tall, sway(loop, 0.14, i * 0.23))} dy={mapTo(loop, [0, 1], [14 - tall * 14, 14 - tall * 14])}>
          <Path d="M13 0 Q26 14 20 24 Q13 30 6 24 Q0 14 13 0 Z" fill="#F3722C" />
          <Path d="M13 10 Q20 18 17 25 Q13 28 9 25 Q6 18 13 10 Z" fill="#FFD166" />
        </Art>
      ))}
    </>
  );
});

const Lid = memo(function Lid({ lift }: { lift: Animated.Value }) {
  return (
    <Art x={48} y={BOX.top - 34} w={222} h={34} origin={[0, 0]} dy={mapTo(lift, [0, 1], [0, -36])} dx={mapTo(lift, [0, 1], [0, 46])} rotate={mapTo(lift, [0, 1], [0, 24])}>
      <Rect x={6} y={16} width={210} height={13} rx={6} fill="#577590" />
      <Rect x={6} y={16} width={210} height={5} rx={2.5} fill="#A9C1D3" />
      <Circle cx={111} cy={10} r={8} fill="#EF476F" />
    </Art>
  );
});

const Pot = memo(function Pot({ color, look }: { color: string; look: Look }) {
  const depth = look === "loose" ? 92 : look === "packed" ? 0 : 0;
  return (
    <Art x={40} y={64} w={238} h={196}>
      <Path d="M10 10 H228 V168 Q228 190 206 190 H32 Q10 190 10 168 Z" fill="#fff" opacity={0.75} />
      {depth ? <Path d={`M14 ${186 - depth} q26 -8 52 0 t52 0 t52 0 t54 0 V168 Q224 186 206 186 H32 Q14 186 14 168 Z`} fill={color} opacity={0.35} /> : null}
      {look === "spread" || look === "burst" ? <Path d="M14 10 H224 V168 Q224 186 206 186 H32 Q14 186 14 168 Z" fill={color} opacity={0.18} /> : null}
    </Art>
  );
});

const PotFront = memo(function PotFront({ thermal }: { thermal: boolean }) {
  return (
    <Art x={20} y={64} w={278} h={196} origin={[-20, 0]}>
      <Path d="M10 8 V168 Q10 190 32 190 H206 Q228 190 228 168 V8" fill="none" stroke="#577590" strokeWidth={7} strokeLinecap="round" />
      <Path d="M24 26 V140" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      {thermal ? <Path d="M8 60 q-20 4 -18 22 t18 18 M230 60 q20 4 18 22 t-18 18" stroke="#577590" strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
    </Art>
  );
});

const Gauge = memo(function Gauge({ config }: { config: ParticlesConfig }) {
  const { min, max } = config.control;
  const y = (value: number) => GAUGE.bottom - ((value - min) / (max - min)) * (GAUGE.bottom - GAUGE.top);
  return (
    <Art x={290} y={16} w={64} h={272} origin={[290, 16]}>
      <Rect x={GAUGE.x - 13} y={GAUGE.top - 14} width={26} height={GAUGE.bottom - GAUGE.top + 28} rx={13} fill="#fff" stroke="#1D2338" strokeWidth={2.5} />
      {config.stages.map((stage, i) => {
        const to = config.stages[i + 1]?.from ?? max;
        return <Rect key={i} x={GAUGE.x - 7} y={y(to)} width={14} height={Math.max(3, y(stage.from) - y(to))} fill={stage.color} />;
      })}
      <G stroke="#1D2338" strokeWidth={2}>
        {config.stages.slice(1).map((stage, i) => <Path key={i} d={`M${GAUGE.x - 22} ${y(stage.from)} h14`} />)}
      </G>
      <Ellipse cx={GAUGE.x} cy={GAUGE.bottom + 6} rx={9} ry={7} fill={config.stages[0]?.color ?? "#A2D2FF"} />
    </Art>
  );
});
