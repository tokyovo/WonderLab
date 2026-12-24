import { tuneEngine, type LabOf, type TuneConfig, type TuneReading } from "@wonderlab/shared";
import { memo, useMemo } from "react";
import { Path, Rect } from "react-native-svg";
import { Art, clamp, formatNumber, formatStep, LabFrame, Layer, NIGHT, Reading, Scene, Slider, visibleColor, W, WIDE, widest, withUnit } from "./kit.tsx";
import { buzz, mapTo, useReducedMotion, useSpring } from "./motion.ts";
import { useHands } from "./scenes/hands.tsx";
import { SCENES } from "./scenes/index.tsx";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 334;
const BAR = { x: 18, y: 312, w: W - 36, h: 12 };
const MOODS = { low: "#8ECAE6", good: "#5CCB5F", high: "#FF8A4C" } as const;

// Where a still picture starts. Most scenes only have sky above this.
const TOPS: Partial<Record<TuneConfig["scene"], number>> = {
  muscle: 16, planet: 19, blackhole: 28, sky: 22, tunnel: 24, wing: 24, river: 24, ocean: 24, storm: 24, lake: 29, mountain: 29, lightning: 32, volcano: 40, rings: 50, bee: 50,
};

// Every slider pushes the output one way, so its extremes sit at the slider ends.
function outputRange(config: TuneConfig): { min: number; max: number } {
  let corners: number[][] = [[]];
  for (const s of config.sliders) corners = corners.flatMap((head) => [[...head, s.min], [...head, s.max]]);
  const outputs = corners.map((values) => tuneEngine.read(config, { values }).output);
  return { min: Math.min(...outputs), max: Math.max(...outputs) };
}

// 0 to 1, with the same room for each band. A cube law would otherwise squash
// nearly every setting into one end of the picture.
function levelOf(config: TuneConfig, reading: TuneReading, range: { min: number; max: number }): number {
  const from = reading.band === 0 ? range.min : Math.max(range.min, config.bands[reading.band - 1]?.below ?? range.min);
  const to = Math.min(range.max, config.bands[reading.band]?.below ?? range.max);
  const within = to > from ? clamp((reading.output - from) / (to - from), 0, 1) : 0.5;
  return (reading.band + within) / config.bands.length;
}

export function TuneLab({ lab, locale, accent, onMission }: LabProps<LabOf<"tune">>) {
  const { input, setInput, reading, reset } = useLab(tuneEngine, lab, onMission);
  const { config } = lab;
  const { sliders, output, bands } = config;
  const reduced = useReducedMotion();
  const range = useMemo(() => outputRange(config), [config]);
  const level = levelOf(config, reading, range);
  const pointer = useSpring(level, reduced, { tension: 70, friction: 6 });
  const band = bands[reading.band];
  const read = (value: number) => `${output.name[locale]}: ${withUnit(formatNumber(value, locale, output.digits), output.unit)}`;
  const status = band?.name[locale] ?? "";
  const fractions = input.values.map((value, i) => {
    const s = sliders[i];
    return s ? (value - s.min) / (s.max - s.min) : 0;
  });
  const change = (values: readonly number[]) => {
    if (tuneEngine.read(config, { values }).band !== reading.band) buzz(18);
    setInput({ values });
  };
  const set = (index: number) => (value: number) => change(input.values.map((old, i) => (i === index ? value : old)));
  const { touching, overlay } = useHands({ config, values: input.values, fractions, change, locale, still: reduced });
  const Picture = SCENES[config.scene];
  return (
    <LabFrame
      locale={locale} status={status} statuses={bands.map((one) => one.name[locale])} onReset={reset}
      scene={
        <>
          <Reading options={[read(range.min), read(range.max)]}>{read(reading.output)}</Reading>
          <Scene height={H} keep={[TOPS[config.scene] ?? 46, 240]} background={NIGHT} label={`${status}. ${read(reading.output)}`} overlay={overlay}>
            {/* Hides what hangs below the scene, and leaves the sides open. */}
            <Layer x={WIDE.x} y={0} w={WIDE.width} h={300} style={{ overflow: "hidden" }}>
              {Picture ? (
                <Layer x={-WIDE.x} y={0} w={W} h={300}><Picture values={input.values} fractions={fractions} level={level} band={reading.band} bandCount={bands.length} mood={band?.mood ?? "low"} icon={config.icon} accent={accent} reducedMotion={reduced} touching={touching} /></Layer>
              ) : null}
            </Layer>
            <Bands config={config} />
            <Art x={BAR.x - 13} y={BAR.y - 16} w={26} h={24} origin={[-13, 0]} dx={mapTo(pointer, [0, 1], [0, BAR.w])}>
              <Path d="M-10 2 H10 L0 19 Z" fill="#fff" stroke={NIGHT} strokeWidth={2.5} strokeLinejoin="round" />
            </Art>
          </Scene>
        </>
      }
    >
      {sliders.map((s, i) => (
        <Slider
          key={i} id={`lab-slider-${i}`} colorAt={visibleColor(s.unit)} locale={locale} accent={accent} name={s.name[locale]} icon={s.icon}
          text={withUnit(formatStep(input.values[i] ?? s.min, s.step, locale), s.unit)}
          widestText={widest(s.min, s.max, s.step, (value) => withUnit(formatStep(value, s.step, locale), s.unit))}
          value={input.values[i] ?? s.min} min={s.min} max={s.max} step={s.step} onChange={set(i)}
        />
      ))}
    </LabFrame>
  );
}

const Bands = memo(function Bands({ config }: { config: TuneConfig }) {
  const width = BAR.w / config.bands.length;
  return (
    <Art y={300} h={H - 300} origin={[0, 300]}>
      {config.bands.map((band, i) => <Rect key={i} x={BAR.x + i * width + 1.5} y={BAR.y} width={width - 3} height={BAR.h} rx={6} fill={MOODS[band.mood]} />)}
    </Art>
  );
});
