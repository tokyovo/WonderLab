import { mixEngine, type LabOf, type MixConfig } from "@wonderlab/shared";
import { memo, useEffect, useMemo, type ReactNode } from "react";
import { Animated, Text } from "react-native";
import { Circle, ClipPath, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { Art, blend, Burst, Draggable, DragPad, Emoji, INK, LabButton, LabFrame, Layer, Repeat, Row, say, scatter, Scene, useScale, useSnug, W, WIDE } from "./kit.tsx";
import { buzz, mapTo, NATIVE, sway, useLoop, useReducedMotion, useValue } from "./motion.ts";
import { MIX_PLACES, type MixSurface } from "./scenes/places.tsx";
import { useLab, type LabProps } from "./use-lab.ts";
import { mixHint } from "./words.ts";

const H = 330;
const SHELF = 250;
const C = { x: 180, y: 158 };
type Vessel = MixConfig["vessel"];
type Effect = MixConfig["results"][number]["effect"];

// Foam and bubbles cover what was dropped in. Everything else sits behind it.
const inFront = (effect: Effect) => effect === "foam" || effect === "bubbles";

// The liquid's top edge and half width in each vessel, for effects to sit on.
const SURFACE: Record<Vessel, MixSurface> = {
  beaker: { y: 126, half: 66 },
  pot: { y: 122, half: 84 },
  pond: { y: 132, half: 128 },
  cell: { y: 100, half: 96 },
  ground: { y: 140, half: 150 },
};

export function MixLab({ lab, locale, accent, onMission }: LabProps<LabOf<"mix">>) {
  const { input, setInput, reading, reset } = useLab(mixEngine, lab, onMission);
  const { config } = lab;
  const { short } = useSnug();
  const { theme } = useApp();
  const reduced = useReducedMotion();
  const loop = useLoop(!reduced, 3000);
  const result = config.results[reading.result];
  const { added } = input;
  const color = result?.color ?? (added.length ? blend(config.baseColor, "#8D8D9B", 0.25) : config.baseColor);
  const slosh = useValue(0);
  const status = result?.name[locale] ?? (added.length ? `${config.otherwise[locale]} ${mixHint(config, added, locale)}`.trim() : say(locale, "Drop something in!", "Thả thứ gì đó vào đi!"));
  const jolt = () => {
    if (reduced) return;
    slosh.setValue(1);
    Animated.spring(slosh, { toValue: 0, friction: 3, tension: 90, useNativeDriver: NATIVE }).start();
  };
  const toggle = (i: number) => {
    buzz(added.includes(i) ? 8 : 16);
    jolt();
    setInput({ added: added.includes(i) ? added.filter((n) => n !== i) : [...added, i] });
  };
  const count = config.ingredients.length;
  const slot = W / count;
  const place = config.place ? MIX_PLACES[config.place] : undefined;
  const icons = useMemo(() => added.map((i) => config.ingredients[i]?.icon ?? ""), [added, config]);
  const surface = place?.surface ?? SURFACE[config.vessel];
  return (
    <LabFrame
      locale={locale} status={status} onReset={reset}
      scene={
        <Scene
          height={H} keep={[5, 240]} background="#E9F5F2"
          label={`${status}. ${say(locale, "Inside", "Bên trong")}: ${added.map((i) => config.ingredients[i]?.name[locale]).join(", ") || say(locale, "nothing yet", "chưa có gì")}`}
          overlay={
            <>
              {added.length ? (
                <DragPad
                  testID="lab-vessel" x={40} y={80} w={280} h={150} onMove={() => undefined}
                  onStart={() => toggle(added[added.length - 1] as number)}
                />
              ) : null}
              {config.ingredients.map((item, i) => (
                <Draggable
                  key={i} testID={`lab-item-${i}`} x={slot * i + (slot - 54) / 2} y={SHELF + 10} w={54} h={54}
                  label={`${item.name[locale]}: ${added.includes(i) ? say(locale, "take out", "lấy ra") : say(locale, "put in", "thả vào")}`}
                  onTap={() => toggle(i)}
                  onDrop={(p) => {
                    const hit = p.y < SHELF - 10 && !added.includes(i);
                    if (hit) toggle(i);
                    return hit;
                  }}
                >
                  <Jar icon={item.icon} empty={added.includes(i)} />
                </Draggable>
              ))}
            </>
          }
        >
          {place ? <place.Backdrop icons={icons} /> : null}
          {place ? null : <Backdrop vessel={config.vessel} />}
          <Layer x={0} y={0} w={W} h={H} rotate={mapTo(slosh, [-1, 0, 1], [-4, 0, 4])}>
            {place ? <place.Contents color={color} icons={icons} /> : <Contents vessel={config.vessel} color={color} />}
            {result && !inFront(result.effect) ? <EffectLayer key={reading.result} effect={result.effect} color={result.color} surface={surface} loop={loop} reduced={reduced} accent={accent} /> : null}
            {added.map((i, n) => (
              <Dropped key={i} reduced={reduced} icon={config.ingredients[i]?.icon ?? ""} x={C.x + (n - (added.length - 1) / 2) * Math.min(38, (surface.half * 1.5) / added.length)} y={surface.y + 34 + (n % 2) * 18} loop={loop} index={n} />
            ))}
            {result && inFront(result.effect) ? <EffectLayer key={reading.result} effect={result.effect} color={result.color} surface={surface} loop={loop} reduced={reduced} accent={accent} /> : null}
            {place ? null : <VesselFront vessel={config.vessel} />}
          </Layer>
          {place ? <Shelf /> : null}
        </Scene>
      }
    >
      <Row>
        {config.ingredients.map((item, i) => (
          <LabButton
            key={i} testID={`lab-add-${i}`} icon={item.icon} label={item.name[locale]} selected={added.includes(i)} small={short}
            {...(added.includes(i) ? { fill: theme.highContrast ? "#FFE27A" : blend(accent, "#ffffff", 0.68) } : {})}
            onPress={() => toggle(i)}
          />
        ))}
      </Row>
    </LabFrame>
  );
}

function Jar({ icon, empty }: { icon: string; empty: boolean }) {
  const k = useScale();
  return (
    <Text allowFontScaling={false} style={{ fontSize: 36 * k, lineHeight: 48 * k, color: INK, opacity: empty ? 0.18 : 1 }}>
      {icon}
    </Text>
  );
}

function Dropped({ icon, x, y, loop, index, reduced }: { icon: string; x: number; y: number; loop: Animated.Value; index: number; reduced: boolean }) {
  const fall = useValue(reduced ? 0 : -110);
  useEffect(() => {
    Animated.spring(fall, { toValue: 0, friction: 5, tension: 45, useNativeDriver: NATIVE }).start();
  }, [fall]);
  return (
    <Emoji x={x} y={y} size={31} dy={Animated.add(fall, sway(loop, 4, index * 0.3))} rotate={sway(loop, 8, index * 0.21)}>
      {icon}
    </Emoji>
  );
}

const ShelfArt = () => (
  <G>
    <Rect {...WIDE} y={SHELF} height={H - SHELF} fill="#8A5A44" />
    <Rect {...WIDE} y={SHELF} height={8} fill="#B98B6E" />
    <Rect {...WIDE} y={SHELF + 66} height={14} fill="#6B4333" />
  </G>
);
// On its own for a drawn place, whose contents may tilt a little past the shelf.
const Shelf = memo(function Shelf() {
  return <Art h={H}><ShelfArt /></Art>;
});

const Backdrop = memo(function Backdrop({ vessel }: { vessel: Vessel }) {
  const scenes: Record<Vessel, ReactNode> = {
    beaker: (
      <G>
        <Rect {...WIDE} height={SHELF} fill="#D7F0EC" />
        <Rect x={22} y={26} width={76} height={86} rx={10} fill="#fff" opacity={0.8} />
        <Path d="M34 94 L50 68 L62 80 L84 46" stroke="#2A9D8F" strokeWidth={4} fill="none" />
        <Rect x={264} y={20} width={74} height={7} rx={3} fill="#8A5A44" />
        <Path d="M276 20 v-14 h12 v14 Z M298 20 v-10 h10 v10 Z M316 20 v-16 h14 v16 Z" fill="#F4A261" />
        <Path d="M-500 226 H860 V250 H-500 Z" fill="#A8D5CD" />
      </G>
    ),
    pot: (
      <G>
        <Rect {...WIDE} height={SHELF} fill="#FFE3C2" />
        <Repeat><Path d="M0 40 H360 M0 100 H360 M0 160 H360 M60 0 V40 M180 0 V40 M300 0 V40 M120 40 V100 M240 40 V100 M60 100 V160 M300 100 V160" stroke="#fff" strokeWidth={3} opacity={0.6} /></Repeat>
        <Path d="M40 14 v36 M66 14 v28 M300 14 v32 M326 14 v38" stroke="#6C757D" strokeWidth={4} />
        <Circle cx={40} cy={60} r={12} fill="#8D99AE" /><Rect x={59} y={42} width={14} height={26} rx={5} fill="#8D99AE" />
        <Circle cx={300} cy={56} r={13} fill="#8D99AE" /><Path d="M318 52 h16 v20 q-8 6 -16 0 Z" fill="#8D99AE" />
        <Rect x={96} y={236} width={168} height={12} rx={5} fill="#343A40" />
        {[118, 148, 178, 208, 238].map((x) => <Path key={x} d={`M${x} 212 q13 14 6 24 h-12 q-7 -10 6 -24 Z`} fill="#F3722C" />)}
      </G>
    ),
    pond: (
      <G>
        <Rect {...WIDE} height={SHELF} fill="#BFE9FF" />
        <Path d="M-500 120 H0 L56 60 L104 104 L170 44 L236 108 L292 66 L360 120 H860 V250 H-500 Z" fill="#7FB69A" />
        <Path d="M-500 128 H0 Q180 96 360 128 H860 V250 H-500 Z" fill="#5BA66A" />
        <Path d="M24 128 V86 M34 130 V78 M332 128 V84" stroke="#3E7F50" strokeWidth={4} strokeLinecap="round" />
        <Ellipse cx={24} cy={84} rx={5} ry={12} fill="#8A5A34" /><Ellipse cx={34} cy={76} rx={5} ry={12} fill="#8A5A34" /><Ellipse cx={332} cy={82} rx={5} ry={12} fill="#8A5A34" />
      </G>
    ),
    cell: (
      <G>
        <Rect {...WIDE} height={SHELF} fill="#FFE5EC" />
        {[[34, 50, 34], [330, 60, 40], [40, 214, 38], [318, 214, 44], [120, 20, 24], [240, 26, 22]].map(([x, y, r], i) => (
          <G key={i} opacity={0.75}><Circle cx={x} cy={y} r={r} fill="#FFC2D1" /><Circle cx={x} cy={y} r={(r ?? 0) * 0.4} fill="#FB6F92" opacity={0.5} /></G>
        ))}
      </G>
    ),
    ground: (
      <G>
        <Rect {...WIDE} height={SHELF} fill="#FCE1C4" />
        <Circle cx={296} cy={44} r={20} fill="#FFB703" />
        <Path d="M-500 132 H0 L70 74 L118 116 L190 62 L262 124 L360 84 H860 V250 H-500 Z" fill="#DDA77B" />
      </G>
    ),
  };
  return (
    <Art h={H}>
      {scenes[vessel]}
      <ShelfArt />
    </Art>
  );
});

const Contents = memo(function Contents({ vessel, color }: { vessel: Vessel; color: string }) {
  const light = blend(color, "#ffffff", 0.35);
  const dark = blend(color, "#101020", 0.25);
  const shapes: Record<Vessel, ReactNode> = {
    beaker: (
      <G>
        <Path d="M112 60 H248 V206 Q248 224 230 224 H130 Q112 224 112 206 Z" fill="#fff" opacity={0.55} />
        <Path d="M114 128 H246 V206 Q246 222 230 222 H130 Q114 222 114 206 Z" fill={color} />
        <Ellipse cx={180} cy={128} rx={66} ry={9} fill={light} />
      </G>
    ),
    pot: (
      <G>
        <Path d="M90 122 H270 V184 Q268 224 226 224 H134 Q92 224 90 184 Z" fill="#495057" />
        <Ellipse cx={180} cy={122} rx={92} ry={20} fill="#343A40" />
        <Ellipse cx={180} cy={125} rx={84} ry={16} fill={color} />
        <Path d="M112 148 H248 V186 Q246 210 222 210 H138 Q114 210 112 186 Z" fill={color} />
        <Ellipse cx={180} cy={122} rx={66} ry={9} fill={light} opacity={0.7} />
      </G>
    ),
    pond: (
      <G>
        <Ellipse cx={180} cy={180} rx={156} ry={62} fill="#C9A66B" />
        <Ellipse cx={180} cy={178} rx={146} ry={55} fill={dark} />
        <Ellipse cx={180} cy={172} rx={142} ry={48} fill={color} />
        <Path d="M86 152 q16 -7 32 0 M210 146 q18 -7 36 0 M120 196 q22 -8 44 0 M232 190 q14 -6 28 0" stroke={light} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </G>
    ),
    cell: (
      <G>
        <Path d="M74 130 Q76 58 172 58 Q286 52 290 140 Q292 226 188 228 Q74 232 74 130 Z" fill={blend(color, "#ffffff", 0.35)} stroke={dark} strokeWidth={6} />
        <Path d="M88 132 Q92 72 174 72 Q272 68 276 140 Q276 212 186 214 Q88 216 88 132 Z" fill={color} />
        <Circle cx={236} cy={112} r={22} fill={dark} opacity={0.55} /><Circle cx={241} cy={107} r={9} fill={light} />
        <Path d="M104 176 q10 -14 20 0 t20 0" stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
        <Path d="M222 184 q9 -12 18 0 t18 0" stroke={dark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      </G>
    ),
    ground: (
      <G>
        <Path d="M-500 140 H0 Q90 120 180 138 T360 132 H860 V250 H-500 Z" fill={color} />
        <Path d="M0 140 Q90 120 180 138 T360 132 V146 Q270 152 180 152 T0 154 Z" fill={light} />
        <G fill={dark}>
          <Path d="M34 188 l16 -12 l20 8 l-4 16 l-24 4 Z M278 196 l20 -14 l18 10 l-2 16 l-28 2 Z" />
          <Ellipse cx={120} cy={222} rx={16} ry={8} /><Ellipse cx={230} cy={228} rx={12} ry={6} />
        </G>
      </G>
    ),
  };
  return <Art h={H}>{shapes[vessel]}</Art>;
});

const VesselFront = memo(function VesselFront({ vessel }: { vessel: Vessel }) {
  if (vessel === "beaker")
    return (
      <Art h={H}>
        <Path d="M104 58 Q112 58 112 68 V206 Q112 224 130 224 H230 Q248 224 248 206 V68 Q248 58 256 58" fill="none" stroke="#5C7C8A" strokeWidth={5} strokeLinecap="round" />
        <Path d="M124 76 V196" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />
        <Path d="M248 100 h-18 M248 128 h-26 M248 156 h-18 M248 184 h-26" stroke="#5C7C8A" strokeWidth={3} />
      </Art>
    );
  if (vessel === "pot")
    return (
      <Art h={H}>
        <Path d="M88 142 q-28 0 -28 18 t28 14 M272 142 q28 0 28 18 t-28 14" stroke="#343A40" strokeWidth={9} fill="none" strokeLinecap="round" />
        <Ellipse cx={180} cy={122} rx={92} ry={20} fill="none" stroke="#6C757D" strokeWidth={5} />
      </Art>
    );
  return null;
});

const FIZZ = scatter(14, 1, 1, 31);

function EffectLayer({ effect, color, surface: { y, half, depth }, loop, reduced, accent }: { effect: Effect; color: string; surface: MixSurface; loop: Animated.Value; reduced: boolean; accent: string }) {
  const enter = useValue(reduced ? 1 : 0);
  useEffect(() => {
    Animated.spring(enter, { toValue: 1, friction: 5, tension: 40, useNativeDriver: NATIVE }).start();
  }, [enter]);
  const light = blend(color, "#ffffff", 0.6);
  // A swirl stays inside a drawn place.
  const swirl = depth ? { y: y + depth / 2, size: Math.min(1, depth / 2 / 66, half / 66) } : { y: C.y + 18, size: 1 };
  const effects: Record<Effect, () => ReactNode> = {
    bubbles: () =>
      FIZZ.map((f, i) => {
        const size = 9 + f.r * 14;
        const at = (phase: number) => (((i * 0.37) % 1) + phase) % 1;
        // Each bubble starts its climb at its own moment of the shared loop.
        const start = 1 - at(0);
        return (
          <Layer
            key={i} x={C.x + (f.x - 0.5) * half * 1.7 - size / 2} y={y + 74} w={size} h={size}
            style={{ borderRadius: 99, borderWidth: 2, borderColor: "#fff", backgroundColor: light }}
            dy={mapTo(loop, [0, start - 0.001, start, 1], [-(1 - start) * 120, -120, 0, -(1 - start) * 120])}
            opacity={mapTo(loop, [0, Math.max(0.001, start - 0.08), start, 1], [0.9, 0.9, 0.2, 0.9])}
          />
        );
      }),
    foam: () => (
      <Layer x={C.x - half - 14} y={y - 62} w={half * 2 + 28} h={80} scaleY={enter} dy={mapTo(enter, [0, 1], [38, 0])}>
        {Array.from({ length: 19 }, (_, i) => {
          const size = 24 + (FIZZ[i % 14]?.r ?? 0) * 20;
          const across = (i % 7) / 6;
          const row = Math.floor(i / 7);
          return (
            <Layer
              key={i} x={across * (half * 2 - 12) + (row % 2) * 9 - 4 + row * 6} y={46 - row * 20 - Math.sin(across * Math.PI) * 14} w={size} h={size}
              style={{ borderRadius: 99, backgroundColor: i % 4 ? "#fff" : light, borderWidth: 1.5, borderColor: blend(color, "#5C7C8A", 0.4) }}
              scale={Animated.add(1, sway(loop, 0.06, i * 0.17))}
            />
          );
        })}
      </Layer>
    ),
    glow: () => (
      <>
        <Art x={C.x - 170} y={C.y - 150} w={340} h={260} opacity={Animated.multiply(enter, Animated.add(0.85, sway(loop, 0.15)))} scale={Animated.add(1, sway(loop, 0.05, 0.2))}>
          <Defs>
            <RadialGradient id="mix-glow" cx="0.5" cy="0.5" r="0.5">
              <Stop offset="0" stopColor={light} stopOpacity={0.95} />
              <Stop offset="0.35" stopColor={color} stopOpacity={0.75} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Ellipse cx={170} cy={130} rx={170} ry={130} fill="url(#mix-glow)" />
        </Art>
        {FIZZ.slice(0, 9).map((f, i) => <Emoji key={i} x={C.x + (f.x - 0.5) * 240} y={50 + f.y * 150} size={12 + f.r * 10} opacity={Animated.add(0.55, sway(loop, 0.45, i * 0.23))}>✨</Emoji>)}
      </>
    ),
    harden: () => (
      <Art x={C.x - 74} y={C.y - 34} w={148} h={92} origin={[-74, -46]} scale={enter}>
        <Path d="M-62 26 L-52 -20 L-18 -38 L30 -36 L60 -12 L64 28 L28 42 L-34 42 Z" fill={blend(color, "#101020", 0.14)} stroke={blend(color, "#101020", 0.5)} strokeWidth={4} strokeLinejoin="round" />
        <Path d="M-52 -20 L-10 -8 L30 -36 M-10 -8 L-34 42 M-10 -8 L28 42 M-10 -8 L64 28" stroke={blend(color, "#101020", 0.35)} strokeWidth={3} fill="none" />
        <Path d="M-40 -16 L-18 -28" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      </Art>
    ),
    swirl: () => (
      <Art x={C.x - 68} y={swirl.y - 68} w={136} h={136} origin={[-68, -68]} rotate={mapTo(loop, [0, 1], [0, 360])} scale={Animated.multiply(enter, swirl.size)}>
        <Defs><ClipPath id="mix-swirl"><Circle r={66} /></ClipPath></Defs>
        <G clipPath="url(#mix-swirl)" fill="none" strokeLinecap="round">
          <Path d="M0 0 C22 -26 54 -4 40 26 C24 60 -40 54 -52 12 C-62 -34 -14 -64 26 -58" stroke={light} strokeWidth={11} opacity={0.9} />
          <Path d="M0 0 C-22 26 -54 4 -40 -26 C-24 -60 40 -54 52 -12 C62 34 14 64 -26 58" stroke={blend(color, "#101020", 0.35)} strokeWidth={9} opacity={0.8} />
        </G>
      </Art>
    ),
    burst: () => (
      <>
        <Art x={C.x - 110} y={y - 96} w={220} h={190} origin={[-110, -95]} scale={enter} opacity={0.95}>
          <Path d={star(100, 62, 12)} fill={accent} />
          <Path d={star(76, 46, 12)} fill={color} />
          <Path d={star(46, 26, 12)} fill="#fff" opacity={0.85} />
        </Art>
        <Burst x={C.x} y={y} on={!reduced} colors={[color, accent, "#fff", light]} reach={150} size={14} count={16} />
      </>
    ),
    calm: () => (
      <Art x={C.x - half} y={y + 8} w={half * 2} h={60} origin={[-half, 0]} dx={sway(loop, 5)} opacity={0.75}>
        <Path d={`M${-half * 0.7} 10 q${half * 0.35} -9 ${half * 0.7} 0 t${half * 0.7} 0 M${-half * 0.45} 34 q${half * 0.24} -7 ${half * 0.48} 0 t${half * 0.48} 0`} stroke={light} strokeWidth={5} fill="none" strokeLinecap="round" />
      </Art>
    ),
  };
  return <>{effects[effect]()}</>;
}

function star(outer: number, inner: number, points: number): string {
  return `${Array.from({ length: points * 2 }, (_, i) => {
    const r = (i % 2 ? inner : outer) * (i % 4 === 0 ? 1 : 0.9);
    const a = (i * Math.PI) / points;
    return `${i ? "L" : "M"}${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r * 0.86).toFixed(1)}`;
  }).join(" ")} Z`;
}
