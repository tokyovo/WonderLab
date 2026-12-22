import { SCALE_STEP, scaleEngine, scaleRange, type LabOf, type Locale, type ScaleConfig } from "@wonderlab/shared";
import { memo, useEffect, useMemo, useRef } from "react";
import { Animated, Easing, Text } from "react-native";
import { Circle, Defs, G, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { Art, brighten, clamp, DragPad, Emoji, formatNumber, LabButton, LabFrame, Layer, Row, say, Scene, scatter, snap, Tag, useScale, W, type Point } from "./kit.tsx";
import { buzz, interpolate, mapTo, NATIVE, useReducedMotion, useValue } from "./motion.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 330;
const CENTER = { x: 180, y: 134 };
const POWER = 62;
const RULER = 258;

type Unit = readonly [from: number, divide: number, en: string, vi: string];
const YEAR = 31_557_600;
const YEARS: readonly Unit[] = [
  [1e9, 1e9, "billion years", "tỉ năm"], [1e6, 1e6, "million years", "triệu năm"], [1, 1, "years", "năm"],
  [30 / 365.25, 1 / 12, "months", "tháng"],
];
const SHORT: readonly Unit[] = [
  [86_400, 86_400, "days", "ngày"], [3600, 3600, "hours", "giờ"], [60, 60, "minutes", "phút"], [1, 1, "seconds", "giây"],
  [1e-3, 1e-3, "ms", "ms"], [1e-6, 1e-6, "µs", "µs"], [0, 1e-9, "ns", "ns"],
];
const convert = (units: readonly Unit[], by: number) => units.map(([from, divide, en, vi]): Unit => [from * by, divide * by, en, vi]);
const UNITS: Record<ScaleConfig["measure"], readonly Unit[]> = {
  metres: [
    [9.46e24, 9.46e24, "billion light-years", "tỉ năm ánh sáng"], [9.46e21, 9.46e21, "million light-years", "triệu năm ánh sáng"],
    [9e15, 9.46e15, "light-years", "năm ánh sáng"], [1e12, 1e12, "billion km", "tỉ km"], [1e9, 1e9, "million km", "triệu km"],
    [1e3, 1e3, "km", "km"], [1, 1, "m", "m"], [1e-2, 1e-2, "cm", "cm"], [1e-3, 1e-3, "mm", "mm"], [1e-6, 1e-6, "µm", "µm"], [1e-10, 1e-9, "nm", "nm"], [1e-12, 1e-12, "pm", "pm"], [0, 1e-15, "fm", "fm"],
  ],
  years: [...YEARS, ...convert(SHORT, 1 / YEAR)],
  seconds: [...convert(YEARS, YEAR), ...SHORT],
};

// 10 to `power`, in units a child can picture, to about two figures.
export function describePower(measure: ScaleConfig["measure"], power: number, locale: Locale): string {
  const value = 10 ** power * (1 + 1e-9);
  const units = UNITS[measure];
  const [, divide, en, vi] = units.find(([from]) => value >= from) ?? (units[units.length - 1] as Unit);
  const amount = value / divide;
  const size = Math.floor(Math.log10(amount));
  const rounded = size >= 2 ? Math.round(amount / 10 ** (size - 1)) * 10 ** (size - 1) : Number(amount.toPrecision(2));
  const one = rounded === 1 ? en.replace(/s$/, (s) => (en.length > 2 ? "" : s)) : en;
  return `${formatNumber(rounded, locale, rounded >= 10 || Number.isInteger(rounded) ? 0 : rounded < 0.1 ? 2 : 1)} ${say(locale, one, vi)}`;
}

const DUST = scatter(40, W, RULER, 3);

export function ScaleLab({ lab, locale, accent, onMission }: LabProps<LabOf<"scale">>) {
  const { input, setInput, reading, reset } = useLab(scaleEngine, lab, onMission);
  const { config } = lab;
  const reduced = useReducedMotion();
  const { min, max } = scaleRange(config);
  const zoom = useValue(input.power);
  const at = useRef(input.power);
  const grip = useRef({ x: 0, from: 0, lastX: 0, lastTime: 0, speed: 0 });
  const held = useRef(false);
  const object = config.objects[reading.nearest];
  const size = describePower(config.measure, reading.close && object ? object.power : input.power, locale);
  const status = reading.close && object ? `${object.icon} ${object.name[locale]}. ${object.note[locale]}` : say(locale, `${size}. Nothing here. Keep zooming!`, `${size}. Chưa có gì. Cứ zoom tiếp nhé!`);

  useEffect(() => {
    if (held.current) return;
    at.current = input.power;
    const glide = Animated.timing(zoom, { toValue: input.power, duration: reduced ? 0 : 320, easing: Easing.out(Easing.cubic), useNativeDriver: NATIVE });
    glide.start();
    return () => glide.stop();
  }, [input.power, reduced, zoom]);

  const show = (power: number) => {
    const next = snap(power, min, max, SCALE_STEP);
    if (next === input.power) return;
    const seen = scaleEngine.read(config, { power: next });
    if (seen.close && !(reading.close && seen.nearest === reading.nearest)) buzz(16);
    setInput({ power: next });
  };
  const slide = (p: Point) => {
    const g = grip.current;
    const now = Date.now();
    if (now > g.lastTime) g.speed = g.speed * 0.4 + ((p.x - g.lastX) / (now - g.lastTime)) * 0.6;
    g.lastX = p.x;
    g.lastTime = now;
    at.current = clamp(g.from - (p.x - g.x) / POWER, min, max);
    zoom.setValue(at.current);
    show(at.current);
  };
  const letGo = () => {
    held.current = false;
    // A flick carries on a little before it settles on a step.
    const rested = Date.now() - grip.current.lastTime > 80;
    const target = snap(at.current - (rested ? 0 : grip.current.speed * 170) / POWER, min, max, SCALE_STEP);
    at.current = target;
    Animated.timing(zoom, { toValue: target, duration: reduced ? 0 : 420, easing: Easing.out(Easing.cubic), useNativeDriver: NATIVE }).start();
    show(target);
  };
  const step = (n: number) => () => show(input.power + n * SCALE_STEP);
  const space = config.measure === "metres";
  return (
    <LabFrame
      locale={locale} status={status} onReset={reset}
      scene={
        <Scene
          height={H} background="#1A1446" label={`${status} ${size}`}
          overlay={
            <DragPad
              testID="lab-zoom" h={H}
              onStart={(p) => {
                held.current = true;
                zoom.stopAnimation();
                grip.current = { x: p.x, from: at.current, lastX: p.x, lastTime: Date.now(), speed: 0 };
              }}
              onMove={slide} onEnd={letGo}
              spoken={{ label: say(locale, "Zoom", "Thu phóng"), value: size }} onAdjust={(d) => step(d)()}
            />
          }
        >
          <Tunnel zoom={zoom} min={min} max={max} />
          {config.objects.map((o, i) => <Thing key={i} icon={o.icon} power={o.power} side={i % 2 ? 1 : -1} zoom={zoom} />)}
          <Art x={CENTER.x - 90} y={CENTER.y - 90} w={180} h={180} origin={[-90, -90]}>
            <Circle r={86} fill="none" stroke={reading.close ? "#FFD166" : "#fff"} strokeWidth={reading.close ? 6 : 3} strokeDasharray={reading.close ? "1 0" : "8 9"} opacity={reading.close ? 1 : 0.55} />
          </Art>
          {reading.close && object ? <Tag x={CENTER.x} y={CENTER.y + 94} w={300} size={14}>{object.name[locale]}</Tag> : null}
          <Tag x={12} y={10} w={260} align="left" tone="dark" size={17}>{size}</Tag>
          <Ruler config={config} locale={locale} zoom={zoom} min={min} max={max} />
          <Art x={CENTER.x - 14} y={RULER - 2} w={28} h={74} origin={[-14, 0]}>
            <Path d="M-11 0 H11 L0 16 Z" fill={brighten(accent)} />
            <Path d="M0 12 V72" stroke={brighten(accent)} strokeWidth={4} />
          </Art>
        </Scene>
      }
    >
      <Row>
        <LabButton testID="lab-smaller" icon={space ? "🔬" : "⏪"} label={space ? say(locale, "Smaller", "Nhỏ hơn") : say(locale, "Shorter", "Ngắn hơn")} disabled={input.power <= min} onPress={step(-1)} onHold={step(-2)} />
        <LabButton testID="lab-bigger" icon={space ? "🔭" : "⏩"} label={space ? say(locale, "Bigger", "Lớn hơn") : say(locale, "Longer", "Lâu hơn")} disabled={input.power >= max} onPress={step(1)} onHold={step(2)} />
      </Row>
    </LabFrame>
  );
}

// True to scale: one power of ten away means ten times bigger or smaller.
const STOPS = Array.from({ length: 25 }, (_, i) => -1.5 + i * 0.125);
const LARGEST = 5;

const Thing = memo(function Thing({ icon, power, side, zoom }: { icon: string; power: number; side: number; zoom: Animated.Value }) {
  const motion = useMemo(() => {
    const range = STOPS.map((stop) => power + stop);
    const size = STOPS.map((stop) => Math.min(LARGEST, 10 ** -stop));
    return {
      scale: mapTo(zoom, range, size),
      dx: mapTo(zoom, range, size.map((s) => side * (s < 1 ? (s - 1) * 54 : (s - 1) * 60))),
      dy: mapTo(zoom, range, size.map((s) => (s < 1 ? (1 - s) * 34 : 0))),
      opacity: mapTo(zoom, [power - 0.7, power - 0.3, power + 1.2, power + 1.5], [0, 1, 0.9, 0]),
    };
  }, [power, side, zoom]);
  return <Emoji x={CENTER.x} y={CENTER.y} size={104} {...motion}>{icon}</Emoji>;
});

const Tunnel = memo(function Tunnel({ zoom, min, max }: { zoom: Animated.Value; min: number; max: number }) {
  // Each ring grows ten times per power, then starts again small.
  const rings = useMemo(
    () =>
      [0, 0.25, 0.5, 0.75].map((phase) => {
        const range: number[] = [];
        const size: number[] = [];
        const fade: number[] = [];
        for (let p = min - 1 + phase; p <= max + 1; p += 1) {
          for (const [d, s] of [[0, 2.2], [0.25, 1.24], [0.5, 0.7], [0.75, 0.39], [0.998, 0.22]] as const) {
            range.push(p + d);
            size.push(s);
            fade.push(d === 0 || d > 0.9 ? 0 : 0.34);
          }
        }
        return { scale: mapTo(zoom, range, size), opacity: mapTo(zoom, range, fade) };
      }),
    [zoom, min, max],
  );
  return (
    <>
      <Art h={H}>
        <Defs>
          <RadialGradient id="scale-back" cx="0.5" cy="0.4" r="0.7">
            <Stop offset="0" stopColor="#5B47B8" />
            <Stop offset="1" stopColor="#1A1446" />
          </RadialGradient>
        </Defs>
        <Rect width={W} height={H} fill="url(#scale-back)" />
        {DUST.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.8 + r * 1.3} fill="#fff" opacity={0.6} />)}
      </Art>
      {rings.map((ring, i) => (
        <Art key={i} x={CENTER.x - 130} y={CENTER.y - 130} w={260} h={260} origin={[-130, -130]} {...ring}>
          <Circle r={124} fill="none" stroke="#C8B6FF" strokeWidth={5} />
        </Art>
      ))}
    </>
  );
});

const Ruler = memo(function Ruler({ config, locale, zoom, min, max }: { config: ScaleConfig; locale: Locale; zoom: Animated.Value; min: number; max: number }) {
  const width = (max - min) * POWER;
  const dx = useMemo(() => interpolate(zoom, [min, max], [0, -width], true), [zoom, min, max, width]);
  const marks = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <>
      <Layer x={0} y={RULER} w={W} h={H - RULER} style={{ backgroundColor: "#0E0B2B" }} />
      <Layer x={CENTER.x} y={RULER} w={width} h={H - RULER} dx={dx}>
        <Art x={-4} y={0} w={width + 8} h={30} origin={[-4, 0]}>
          <G stroke="#C8B6FF" strokeLinecap="round">
            {marks.map((_, i) => <Path key={i} d={`M${i * POWER} 6 v18`} strokeWidth={3} />)}
            {marks.slice(1).map((_, i) => <Path key={i} d={`M${(i + 0.5) * POWER} 6 v9`} strokeWidth={2} />)}
          </G>
        </Art>
        {marks.map((power, i) => <Mark key={power} x={i * POWER} text={describePower(config.measure, power, locale)} />)}
        {config.objects.map((o, i) => <Emoji key={i} x={(o.power - min) * POWER} y={16} size={21}>{o.icon}</Emoji>)}
      </Layer>
    </>
  );
});

function Mark({ x, text }: { x: number; text: string }) {
  const k = useScale();
  return (
    <Layer x={x - POWER / 2 + 2} y={34} w={POWER - 4} h={34} style={{ alignItems: "center" }}>
      <Text allowFontScaling={false} numberOfLines={3} style={{ color: "#E5DEFF", fontSize: 10.5 * k, lineHeight: 12 * k, fontWeight: "700", textAlign: "center" }}>{text}</Text>
    </Layer>
  );
}
