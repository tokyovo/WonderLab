import { WAVE_STRENGTH, wavesEngine, type LabOf, type WavesConfig } from "@wonderlab/shared";
import { memo, useEffect, useMemo, type ReactNode } from "react";
import { Animated } from "react-native";
import { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { Art, brighten, clamp, DragPad, Emoji, formatStep, LabButton, LabFrame, Layer, lightColor, Row, say, Scene, Slider, snap, Tag, useSpill, visibleColor, W, WIDE, widest, withUnit, type Point } from "./kit.tsx";
import { buzz, mapTo, NATIVE, sway, useLoop, useReducedMotion, useSpring, useValue, type Num } from "./motion.ts";
import { useSoundNote } from "./lab-sound-hook.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 310;
const MID = 142;
const TRACK = { x: 26, w: W - 52, y: 262 };

// 0 to 1 along the slider. Very wide ranges use a log scale, so low rates get room.
function place(rate: WavesConfig["rate"], value: number): number {
  const { min, max } = rate;
  return min > 0 && max / min > 60 ? Math.log(value / min) / Math.log(max / min) : (value - min) / (max - min);
}
function unplace(rate: WavesConfig["rate"], share: number): number {
  const { min, max, step } = rate;
  const raw = min > 0 && max / min > 60 ? min * (max / min) ** share : min + share * (max - min);
  return snap(raw, min, max, step);
}

// Lengths and periods run the other way from "times per second".
const isLength = (unit: string) => /^(nm|µm|mm|cm|m|km|s|ms|min|h)$/.test(unit);

function sinePath(length: number, amplitude: number, close = 0, more = 0): string {
  const from = -more * length;
  let d = `M${from} 0`;
  for (let x = from; x < W + length * (more + 1.01); x += length) d += ` q${length / 4} ${-amplitude * 1.27} ${length / 2} 0 t${length / 2} 0`;
  return close ? `${d} V${close} H${from} Z` : d;
}

type View = { length: number; amplitude: number; period: number; color: string; loop: Animated.Value; icon: string; accent: string };

export function WavesLab({ lab, locale, accent, onMission }: LabProps<LabOf<"waves">>) {
  const { input, setInput, reading, reset } = useLab(wavesEngine, lab, onMission);
  const { rate, strength, landmarks, medium } = lab.config;
  const reduced = useReducedMotion();
  const share = place(rate, input.rate);
  const quick = isLength(rate.unit) ? 1 - share : share;
  const length = Math.round(210 * (26 / 210) ** quick);
  const amplitude = 7 + input.strength * 9;
  const period = Math.round(2600 - quick * 1900);
  const loop = useLoop(!reduced, period);
  const mark = landmarks[reading.landmark];
  const still = useStill();
  const sounds = useSoundNote(lab.config, input.rate)?.[locale] ?? "";
  const note = still ? "" : sounds;
  const knob = useSpring(share, reduced, { tension: 120, friction: 9 });
  const hop = useValue(1);
  useEffect(() => {
    if (reading.landmark < 0 || reduced) return;
    hop.setValue(0.6);
    Animated.spring(hop, { toValue: 1, friction: 3, tension: 90, useNativeDriver: NATIVE }).start();
  }, [reading.landmark, reduced, hop]);

  const show = (value: number) => withUnit(formatStep(value, rate.step, locale), rate.unit);
  const shown = show(input.rate);
  const called = (one: (typeof landmarks)[number]) => `${one.icon} ${one.name[locale]}`;
  const nothing = say(locale, "Nothing here yet. Keep searching!", "Chưa có gì ở đây. Tìm tiếp nhé!");
  const status = mark ? called(mark) : nothing;
  const setRate = (value: number) => {
    if (value === input.rate) return;
    if (wavesEngine.read(lab.config, { ...input, rate: value }).landmark !== reading.landmark) buzz(12);
    setInput({ ...input, rate: value });
  };
  const setStrength = (value: number) => value !== input.strength && setInput({ ...input, strength: value });
  const onTrack = (p: Point) => setRate(unplace(rate, clamp((p.x - TRACK.x) / TRACK.w, 0, 1)));
  const color = medium === "light" ? (visibleColor(rate.unit)?.(input.rate) ?? lightColor(700 - quick * 300)) : brighten(accent);
  const view: View = { length, amplitude, period, color, loop, icon: mark?.icon ?? "❔", accent };
  const Medium = MEDIA[medium];
  return (
    <LabFrame
      locale={locale} status={status} statuses={[nothing, ...landmarks.map(called)]} onReset={reset}
      scene={
        <Scene
          height={H} keep={[4, 240]} background={(still ? FLOORS : BACKS)[medium]}
          label={`${status} ${rate.name[locale]}: ${shown}. ${strength.name[locale]}: ${input.strength}/5. ${note}`}
          overlay={
            <>
              {/* Grab the wave itself: pull up to make it stronger. */}
              <DragPad
                testID="lab-wave" y={36} h={186} claims={(p) => Math.abs(p.y - MID) < 74}
                onMove={(p) => setStrength(clamp(Math.round((Math.abs(MID - p.y) - 4) / 13), WAVE_STRENGTH.min, WAVE_STRENGTH.max))}
              />
              <DragPad testID="lab-finder" y={226} h={H - 226} onMove={onTrack} />
            </>
          }
        >
          <Medium {...view} />
          <Layer x={0} y={0} w={W} h={H} style={{ transformOrigin: "center" }}>
            <Emoji x={W - 46} y={MID - 78} size={44} scale={hop}>{view.icon}</Emoji>
          </Layer>
          <Tag x={12} y={10} w={250} align="left" tone="dark" size={15}>{shown}</Tag>
          {note ? <Tag x={12} y={medium === "ground" ? 186 : 42} w={236} align="left" tone="dark" size={12}>{note}</Tag> : null}
          {still ? null : <Finder config={lab.config} active={reading.landmark} />}
          {still ? null : <Layer x={TRACK.x - 15} y={TRACK.y - 15} w={30} h={30} dx={mapTo(knob, [0, 1], [0, TRACK.w])} style={{ borderRadius: 99, borderWidth: 5, borderColor: accent, backgroundColor: "#fff" }} />}
        </Scene>
      }
    >
      <Slider id="lab-rate" colorAt={medium === "light" ? visibleColor(rate.unit) : undefined} locale={locale} accent={accent} name={rate.name[locale]} text={shown} widestText={widest(rate.min, rate.max, rate.step, show)} value={input.rate} min={rate.min} max={rate.max} step={rate.step} onChange={setRate} />
      <Row>
        <LabButton testID="lab-strength-minus" icon="➖" label={say(locale, "Weaker", "Yếu hơn")} spoken={`${strength.name[locale]}: −`} disabled={input.strength <= WAVE_STRENGTH.min} onPress={() => setStrength(input.strength - 1)} />
        <LabButton testID="lab-strength-plus" icon="➕" label={say(locale, "Stronger", "Mạnh hơn")} spoken={`${strength.name[locale]}: +`} disabled={input.strength >= WAVE_STRENGTH.max} onPress={() => setStrength(input.strength + 1)} />
      </Row>
    </LabFrame>
  );
}

const BACKS: Record<WavesConfig["medium"], string> = { sound: "#2A1E5C", light: "#0E1024", water: "#BDE7FF", ground: "#CDEBFF" };
// What a picture shows below the view, where the strip would be.
const FLOORS: Record<WavesConfig["medium"], string> = { sound: "#1B1446", light: "#0E1024", water: "#1477B0", ground: "#5E3C22" };

// A strip along the bottom with every landmark in its place.
const Finder = memo(function Finder({ config, active }: { config: WavesConfig; active: number }) {
  return (
    <>
      <Art y={226} h={H - 226} origin={[0, 226]}>
        <Rect {...WIDE} y={226} height={H - 226} fill="#12162F" opacity={0.86} />
        <Rect x={TRACK.x - 8} y={TRACK.y - 5} width={TRACK.w + 16} height={10} rx={5} fill="#fff" opacity={0.28} />
        {config.landmarks.map((m, i) => {
          const from = place(config.rate, Math.max(m.from, config.rate.min));
          const to = place(config.rate, Math.min(m.to, config.rate.max));
          return <Rect key={i} x={TRACK.x + from * TRACK.w - 4} y={TRACK.y - 7} width={(to - from) * TRACK.w + 8} height={14} rx={7} fill={i === active ? "#FFD166" : "#8D99AE"} />;
        })}
      </Art>
      {config.landmarks.map((m, i) => {
        const middle = (place(config.rate, Math.max(m.from, config.rate.min)) + place(config.rate, Math.min(m.to, config.rate.max))) / 2;
        return <Emoji key={i} x={TRACK.x + middle * TRACK.w} y={i % 2 ? TRACK.y - 22 : TRACK.y + 28} size={20} opacity={i === active ? 1 : 0.75}>{m.icon}</Emoji>;
      })}
    </>
  );
});

function Rolling({ view, y, close = 0, fill = "none", stroke, width = 6, factor = 1, opacity = 1 }: { view: View; y: number; close?: number; fill?: string; stroke?: string; width?: number; factor?: number; opacity?: number }) {
  const { length, amplitude, loop } = view;
  const top = 76;
  // Whole waves past each edge, so the ones in the picture stay put.
  const more = Math.ceil(useSpill() / length);
  return (
    <Art x={-length} y={y - top} w={W + length * 2} h={close + top + 76} origin={[0, -top]} opacity={opacity} dx={mapTo(loop, [0, 1], [0, length])}>
      <Path d={sinePath(length, amplitude * factor, close, more)} fill={fill} stroke={stroke ?? "none"} strokeWidth={width} strokeLinecap="round" />
    </Art>
  );
}

function SoundView(view: View) {
  const { loop, amplitude, color, length } = view;
  const beat = sway(loop, 0.04 + amplitude * 0.0025);
  // Air bunches up and spreads out along the wave.
  const spill = useSpill();
  const bars = useMemo(() => {
    const before = Math.ceil(spill / 9);
    return Array.from({ length: Math.ceil((W + length + spill) / 9) + before }, (_, i) => (i - before) * 9);
  }, [length, spill]);
  return (
    <>
      <Art h={250}>
        <Defs>
          <LinearGradient id="waves-sound" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={W} y2={250}>
            <Stop offset="0" stopColor="#3C2A86" />
            <Stop offset="1" stopColor="#1B1446" />
          </LinearGradient>
        </Defs>
        <Rect {...WIDE} height={250} fill="url(#waves-sound)" />
        <Path d={`M${WIDE.x} ${MID} H${W - WIDE.x}`} stroke="#fff" strokeWidth={1.5} strokeDasharray="3 8" opacity={0.4} />
      </Art>
      <Art x={-length} y={MID + 48} w={W + length * 2} h={26} dx={mapTo(loop, [0, 1], [0, length])} opacity={0.75}>
        {bars.map((x) => {
          const squeeze = Math.sin((x / length) * Math.PI * 2) * amplitude * 0.09;
          return <Rect key={x} x={x + squeeze} y={0} width={2.6} height={26} rx={1.3} fill="#CDB4FF" />;
        })}
      </Art>
      <Rolling view={view} y={MID} stroke="#1B1446" width={13} />
      <Rolling view={view} y={MID} stroke={color} width={7} />
      <Art x={0} y={MID - 50} w={66} h={100} origin={[0, -50]} scale={Animated.add(1, beat)}>
        <Rect x={-14} y={-46} width={62} height={92} rx={14} fill="#12102B" stroke="#CDB4FF" strokeWidth={3} />
        <Circle cx={18} cy={14} r={21} fill="#CDB4FF" />
        <Circle cx={18} cy={14} r={14} fill="#2A1E5C" />
        <Circle cx={18} cy={14} r={6} fill="#FFD166" />
        <Circle cx={18} cy={-25} r={10} fill="#CDB4FF" />
        <Circle cx={18} cy={-25} r={4.5} fill="#2A1E5C" />
      </Art>
    </>
  );
}

function LightView(view: View) {
  const { color, amplitude } = view;
  const bright = clamp(amplitude / 52, 0.2, 1);
  return (
    <>
      <Art h={226}>
        <Rect {...WIDE} height={226} fill="#0E1024" />
        <Path d={`M34 ${MID - 12} L${W} ${MID - 66} H${W - WIDE.x} V${MID + 66} H${W} L34 ${MID + 12} Z`} fill={color} opacity={bright * 0.32} />
        <Circle cx={W - 46} cy={MID - 78} r={40} fill={color} opacity={0.25 + bright * 0.45} />
        <Circle cx={W - 46} cy={MID - 78} r={31} fill="#fff" opacity={0.85} />
      </Art>
      <Rolling view={view} y={MID} stroke={color} width={16} opacity={0.3} />
      <Rolling view={view} y={MID} stroke={color} width={7} />
      <Rolling view={view} y={MID} stroke="#fff" width={1.8} opacity={0.8} />
      {/* Light leaves the lamp to the right only. */}
      <Layer x={WIDE.x} y={0} w={-WIDE.x} h={226} style={{ backgroundColor: "#0E1024" }} />
      <Art x={0} y={MID - 30} w={66} h={60} origin={[0, -30]}>
        <Rect x={-10} y={-13} width={38} height={26} rx={6} fill="#ADB5BD" />
        <Path d="M28 -13 L48 -24 V24 L28 13 Z" fill="#6C757D" />
        <Ellipse cx={48} cy={0} rx={6} ry={24} fill={color} stroke="#fff" strokeWidth={2} />
        <Rect x={6} y={-19} width={12} height={7} rx={3} fill="#EF476F" />
      </Art>
    </>
  );
}

function WaterView(view: View) {
  const { loop, amplitude, length } = view;
  // The duck rides up and down where the wave passes. It does not travel.
  const duckX = 118;
  const phase = 0.5 - ((duckX % length) + length) / length;
  const lift = sway(loop, amplitude * 0.8, phase);
  const steep = Math.min(26, (amplitude / length) * 130);
  return (
    <>
      <Art h={226}>
        <Defs>
          <LinearGradient id="waves-water" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#7CC6F2" />
            <Stop offset="1" stopColor="#E6F7FF" />
          </LinearGradient>
        </Defs>
        <Rect {...WIDE} height={226} fill="url(#waves-water)" />
        <Path d="M0 142 L40 112 L74 126 L120 96 L166 142 Z" fill="#8CC7A1" opacity={0.7} />
        <G fill="#fff" opacity={0.9}><Ellipse cx={180} cy={40} rx={30} ry={9} /><Ellipse cx={194} cy={32} rx={17} ry={11} /></G>
      </Art>
      <Rolling view={view} y={MID + 4} close={90} fill="#1B8FC4" />
      <Emoji x={duckX} y={MID - 10} size={36} dy={lift} rotate={sway(loop, steep, phase + 0.25)}>🦆</Emoji>
      <Rolling view={view} y={MID + 14} close={90} fill="#1477B0" stroke="#fff" width={3} opacity={0.72} />
    </>
  );
}

function GroundView(view: View) {
  const { loop, amplitude } = view;
  const jolt = amplitude * 0.16;
  const house = (x: number, phase: number, art: ReactNode) => (
    <Art key={x} x={x} y={60} w={70} h={92} origin={[0, 0]} dx={sway(loop, jolt, phase)} rotate={sway(loop, amplitude * 0.12, phase + 0.2) as Num}>
      {art}
    </Art>
  );
  return (
    <>
      <Art h={226}>
        <Rect {...WIDE} height={226} fill="#CDEBFF" />
        <Path d="M-500 130 H0 Q90 90 180 124 T360 112 H860 V226 H-500 Z" fill="#9AD1A5" />
        <Path d="M-500 138 H860 V226 H-500 Z" fill="#7A5230" />
        <Path d="M-500 138 H860 V150 H-500 Z" fill="#5BA66A" />
        <Path d="M-500 196 H860 V226 H-500 Z" fill="#5E3C22" />
        <G fill="#A67C52">
          {[[30, 172], [96, 186], [160, 168], [214, 186], [276, 170], [330, 188]].map(([x, y]) => <Ellipse key={x} cx={x} cy={y} rx={11} ry={6} />)}
        </G>
      </Art>
      <Rolling view={view} y={178} stroke="#FFD166" width={6} factor={0.7} />
      {house(28, 0, (
        <G>
          <Rect x={16} y={8} width={34} height={82} fill="#8D99AE" />
          {[14, 28, 42, 56].map((y) => <Path key={y} d={`M22 ${y} h8 v8 h-8 Z M36 ${y} h8 v8 h-8 Z`} fill="#FFE8A3" />)}
          <Rect x={28} y={74} width={10} height={16} fill="#2B2D42" />
        </G>
      ))}
      {house(108, 0.35, (
        <G>
          <Path d="M4 50 L35 24 L66 50 Z" fill="#E76F51" />
          <Rect x={11} y={50} width={48} height={40} fill="#FFF1D6" />
          <Rect x={30} y={64} width={13} height={26} fill="#8A5A34" />
          <Rect x={16} y={56} width={10} height={10} fill="#7CC6F2" /><Rect x={47} y={56} width={8} height={10} fill="#7CC6F2" />
        </G>
      ))}
      {house(190, 0.7, (
        <G>
          <Rect x={30} y={52} width={9} height={38} fill="#6B4226" />
          <Circle cx={34} cy={36} r={24} fill="#3E9B57" /><Circle cx={22} cy={46} r={14} fill="#4FB26A" />
        </G>
      ))}
    </>
  );
}

const MEDIA: Record<WavesConfig["medium"], (view: View) => ReactNode> = { sound: SoundView, light: LightView, water: WaterView, ground: GroundView };
