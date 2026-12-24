import { FLOAT_LIMITS, floatEngine, type LabOf } from "@wonderlab/shared";
import { useEffect } from "react";
import { Animated, Text } from "react-native";
import { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { Art, blend, Burst, clamp, Draggable, DragPad, Emoji, inkOn, LabButton, LabFrame, Layer, Row, say, Scene, Slider, snap, Tag, useScale, useSnug, W, WIDE, withUnit } from "./kit.tsx";
import { buzz, mapTo, NATIVE, sway, useLoop, useReducedMotion, useSpring, useValue } from "./motion.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 300;
const SEA = 150;
const PIER = 66;
const raftWidth = (m3: number) => 96 + m3 * 24;
const raftHeight = (m3: number) => 26 + m3 * 9;

// Lava and molten rock are far denser than anything a boat floats on.
const palette = (kgPerM3: number) =>
  kgPerM3 > 2000
    ? { sky: "#3B1D2E", haze: "#F08A5D", back: "#E4572E", front: "#C1121F", foam: "#FFD166", hill: "#5B2A3C" }
    : { sky: "#8FD3F4", haze: "#E3F6FF", back: "#3A9BCB", front: "#1477B0", foam: "#FFFFFF", hill: "#CFEAF7" };

// Water filling a hull from the bottom, never quite to the brim.
const floodPath = (w: number, h: number, share: number) => {
  const deep = (h - 16) * share;
  return share === 0 ? "" : `M5 ${h - 4 - deep} H${w - 5} V${h - 12} Q${w - 5} ${h - 4} ${w - 13} ${h - 4} H13 Q5 ${h - 4} 5 ${h - 12} Z`;
};

const wavePath = (height: number) => {
  let d = `M-480 ${height + 6} L-480 8`;
  for (let x = -480; x <= W * 2 + 480; x += 60) d += ` q15 -10 30 0 t30 0`;
  return `${d} L${W * 2 + 540} ${height + 6} Z`;
};

export function FloatLab({ lab, locale, accent, onMission }: LabProps<LabOf<"float">>) {
  const { input, setInput, reading, reset } = useLab(floatEngine, lab, onMission);
  const { config } = lab;
  const { short } = useSnug();
  const reduced = useReducedMotion();
  const swell = useLoop(!reduced, 5200);
  const swim = useLoop(!reduced, 11000);
  const material = config.materials[input.material];
  const color = material?.color ?? "#ffffff";
  const { share, sunk } = reading;
  const w = raftWidth(input.cubicMetres);
  const h = raftHeight(input.cubicMetres);
  const left = 34 + (W - w) / 2;
  const rest = sunk ? H - 14 - h : SEA - h * (1 - share);
  const top = useSpring(rest, reduced, sunk ? { tension: 14, friction: 7 } : { tension: 50, friction: 4 });
  const still = useStill();
  const look = palette(config.liquid.kgPerM3);
  const percent = Math.round(Math.min(1, share) * 100);
  const cargoName = config.cargo.name[locale];
  // Water is let into the hull. Anything else rides on top and floats off if it sinks.
  const flooding = config.cargo.icon === "💧";
  const sinksAlone = say(locale, `${material?.name.en}: sinks even with nothing added.`, `${material?.name.vi}: chìm ngay cả khi chưa thêm gì.`);
  const tooHeavy = say(locale, "Too heavy, so it sank.", "Nặng quá nên chìm rồi.");
  const hiding = (part: number) => say(locale, `${part}% is hiding under the surface`, `${part}% đang chìm dưới bề mặt`);
  const status = !sunk ? hiding(percent) : input.cargo === 0 ? sinksAlone : tooHeavy;
  const add = () => {
    if (sunk || input.cargo >= FLOAT_LIMITS.cargo) return;
    buzz();
    setInput({ ...input, cargo: input.cargo + 1 });
  };
  const remove = () => input.cargo > 0 && setInput({ ...input, cargo: input.cargo - 1 });
  const resize = (cubicMetres: number) => setInput({ ...input, cubicMetres });
  const perRow = Math.floor((w - 14) / 21);
  const bob = Animated.add(top, sway(swell, sunk ? 0 : 3, 0, 2));
  const tip = sway(swell, sunk ? 5 : Math.min(3.5, 0.8 + input.cargo * 0.18), 0.2);
  const full = sunk || input.cargo >= FLOAT_LIMITS.cargo;

  return (
    <LabFrame
      locale={locale} status={status} statuses={[sinksAlone, tooHeavy, hiding(100)]} onReset={reset}
      scene={
        <Scene
          height={H} keep={[50, 240]} background={look.haze}
          label={`${status}. ${material?.name[locale]}, ${input.cubicMetres} m³. ${cargoName}: ${input.cargo}.`}
          overlay={
            <>
              <DragPad
                x={left} y={0} w={w + 34} h={H}
                claims={(p) => Math.abs(p.y - rest - h / 2) < h / 2 + 30 || (!sunk && p.y > rest - 60 && p.y < rest)}
                onMove={(p) => {
                  if (p.x < left + w - 40) return;
                  const next = snap((2 * (p.x - 34 - W / 2) - 96) / 24, 1, FLOAT_LIMITS.cubicMetres, 1);
                  if (next === input.cubicMetres) return;
                  buzz(8);
                  resize(next);
                }}
                onStart={(p) => {
                  if (p.x < left + w - 40) remove();
                }}
              />
              <Draggable
                testID="lab-cargo" x={4} y={SEA - 66} w={56} h={56} disabled={full}
                label={say(locale, `Drag or tap to add one: ${cargoName}`, `Kéo hoặc chạm để thêm một ${cargoName}`)}
                onTap={add}
                onDrop={(p) => {
                  const hit = p.x > PIER && p.y < H - 40;
                  if (hit) add();
                  return hit;
                }}
              >
                <CargoIcon icon={config.cargo.icon} />
              </Draggable>
            </>
          }
        >
          <Art h={H}>
            <Defs>
              <LinearGradient id="float-sky" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={look.sky} />
                <Stop offset="1" stopColor={look.haze} />
              </LinearGradient>
            </Defs>
            <Rect {...WIDE} height={SEA + 20} fill="url(#float-sky)" />
            <Circle cx={304} cy={42} r={30} fill="#FFF3C4" opacity={0.6} />
            <Circle cx={304} cy={42} r={21} fill="#FFD97D" />
            <Path d="M70 152 L112 92 L136 116 L166 78 L214 152 Z" fill={look.hill} />
            <Path d="M112 92 L136 116 L124 124 L108 112 Z M166 78 L186 109 L170 104 L156 112 L152 96 Z" fill="#fff" opacity={0.85} />
            <Path d="M236 152 L268 112 L292 130 L320 100 L372 152 Z" fill={look.hill} opacity={0.75} />
            <G fill="#fff" opacity={0.9}>
              <Ellipse cx={150} cy={38} rx={30} ry={9} />
              <Ellipse cx={164} cy={30} rx={18} ry={11} />
              <Ellipse cx={228} cy={62} rx={20} ry={6} />
            </G>
          </Art>
          <Art x={-60} y={SEA - 14} w={W * 2} h={H - SEA + 14} dx={sway(swell, 30)}>
            <Path d={wavePath(H - SEA + 14)} fill={look.back} />
            <Path d={`M-480 90 q60 -16 120 0 ${"t120 0 ".repeat(11)} V200 H-480 Z`} fill={look.front} opacity={0.35} />
          </Art>
          <Layer x={left} y={0} w={w} h={h} dy={bob} rotate={tip}>
            {!sunk && !flooding
              ? Array.from({ length: input.cargo }, (_, i) => {
                  const row = Math.floor(i / perRow);
                  const inRow = Math.min(perRow, input.cargo - row * perRow);
                  return <Rider key={i} reduced={reduced} icon={config.cargo.icon} x={w / 2 + ((i % perRow) - (inRow - 1) / 2) * 21} y={-10 - row * 21} />;
                })
              : null}
            <Art w={w + 26} h={h + 4} origin={[0, -2]}>
              <Rect x={1} y={0} width={w - 2} height={h} rx={11} fill={color} stroke={blend(color, "#1D2338", 0.35)} strokeWidth={2} />
              <Path d={`M10 ${h * 0.45} l${w * 0.2} ${h * 0.2} l${w * 0.16} ${-h * 0.14} M${w * 0.6} ${h * 0.75} l${w * 0.14} ${-h * 0.25} l${w * 0.12} ${h * 0.1}`} stroke={blend(color, "#1D2338", 0.22)} strokeWidth={2} fill="none" strokeLinecap="round" />
              <Rect x={5} y={3} width={w - 10} height={6} rx={3} fill="#fff" opacity={0.75} />
              {flooding ? <Path d={floodPath(w, h, input.cargo / FLOAT_LIMITS.cargo)} fill="#2E86DE" opacity={0.75} /> : null}
              {still ? null : (
                <G stroke="#1D2338" strokeWidth={2}>
                  <Circle cx={w + 6} cy={h / 2} r={14} fill="#fff" />
                  <Path d={`M${w} ${h / 2} h12 M${w + 3} ${h / 2 - 4} l-4 4 l4 4 M${w + 9} ${h / 2 - 4} l4 4 l-4 4`} fill="none" />
                </G>
              )}
            </Art>
          </Layer>
          <Art x={-60} y={SEA - 6} w={W * 2} h={H - SEA + 6} dx={sway(swell, -34, 0.1)} opacity={0.5}>
            <Path d={wavePath(H - SEA + 6)} fill={look.front} stroke={look.foam} strokeWidth={2.5} />
          </Art>
          <Art x={-50} y={250} w={44} h={24} dx={mapTo(swim, [0, 1], [0, W + 100])} dy={sway(swim, 5, 0, 3)}>
            <Path d="M12 12 L1 4 V20 Z" fill="#F3722C" />
            <Ellipse cx={24} cy={12} rx={15} ry={9} fill="#FF9F68" />
            <Path d="M22 4 q8 8 0 16" stroke="#fff" strokeWidth={3} fill="none" />
            <Circle cx={33} cy={10} r={2} fill="#1D2338" />
          </Art>
          {sunk ? null : (
            <Tag x={left + w / 2} y={Math.min(H - 34, Math.max(SEA + 6, SEA + h * share * 0.4))} w={90}>
              {`${percent}%`}
            </Tag>
          )}
          {sunk && !flooding
            ? Array.from({ length: input.cargo }, (_, i) => (
                <Swimmer key={i} icon={config.cargo.icon} from={left + w / 2} to={PIER + 26 + ((i + 0.5) * (W - PIER - 40)) / input.cargo} loop={swell} index={i} reduced={reduced} />
              ))
            : null}
          <Burst x={left + w / 2} y={SEA} on={sunk && !flooding && !reduced} colors={[look.foam, look.back, "#BDE7FF"]} reach={110} size={12} count={14} />
          <Art y={SEA - 14} w={PIER} h={H - SEA + 14}>
            <Path d="M10 8 V170 M46 8 V170" stroke="#6B4226" strokeWidth={9} />
            <Path d="M0 0 H62 V13 H0 Z" fill="#A9714B" />
            <Path d="M0 4 H62 M16 0 V13 M34 0 V13 M50 0 V13" stroke="#6B4226" strokeWidth={1.5} />
          </Art>
        </Scene>
      }
    >
      <Row>
        <LabButton testID="lab-add" icon={config.cargo.icon} label={say(locale, "Add one", "Thêm một")} spoken={say(locale, `Add one: ${cargoName}`, `Thêm một ${cargoName}`)} fill={accent} disabled={full} onPress={add} onHold={add} />
        <LabButton testID="lab-remove" label={say(locale, "Take one off", "Bớt một")} disabled={input.cargo === 0} onPress={remove} onHold={remove} />
      </Row>
      <Slider id="lab-size" locale={locale} accent={accent} name={say(locale, "Size", "Kích cỡ")} text={withUnit(String(input.cubicMetres), "m³")} value={input.cubicMetres} min={1} max={FLOAT_LIMITS.cubicMetres} step={1} onChange={resize} />
      {config.materials.length > 1 ? (
        <Row>
          {config.materials.map((m, i) => (
            <LabButton key={i} testID={`lab-material-${i}`} label={m.name[locale]} fill={m.color} selected={i === input.material} half={short} onPress={() => setInput({ ...input, material: clamp(i, 0, config.materials.length - 1) })} />
          ))}
        </Row>
      ) : null}
    </LabFrame>
  );
}

function CargoIcon({ icon }: { icon: string }) {
  const k = useScale();
  return (
    <Text allowFontScaling={false} style={{ fontSize: 36 * k, lineHeight: 46 * k, color: inkOn("#ffffff") }}>
      {icon}
    </Text>
  );
}

function Rider({ icon, x, y, reduced }: { icon: string; x: number; y: number; reduced: boolean }) {
  const drop = useValue(reduced ? 0 : -46);
  useEffect(() => {
    Animated.spring(drop, { toValue: 0, friction: 4, tension: 70, useNativeDriver: NATIVE }).start();
  }, [drop]);
  return <Emoji x={x} y={y} size={25} dy={drop}>{icon}</Emoji>;
}

function Swimmer({ icon, from, to, loop, index, reduced }: { icon: string; from: number; to: number; loop: Animated.Value; index: number; reduced: boolean }) {
  const leap = useValue(reduced ? 1 : 0);
  useEffect(() => {
    Animated.timing(leap, { toValue: 1, duration: reduced ? 0 : 650 + index * 25, useNativeDriver: NATIVE }).start();
  }, [leap, reduced, index]);
  const arc = mapTo(leap, [0, 0.5, 1], [-60, -100 - (index % 3) * 14, 0]);
  return (
    <Emoji
      x={to} y={SEA + 4 + (index % 2) * 14} size={25}
      dx={mapTo(leap, [0, 1], [from - to, 0])}
      dy={Animated.add(arc, sway(loop, 5, index * 0.27, 2))}
      rotate={sway(loop, 20, index * 0.31, 2)}
    >
      {icon}
    </Emoji>
  );
}
