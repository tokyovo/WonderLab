import { growEngine, type GrowConfig, type GrowReading, type LabOf } from "@wonderlab/shared";
import { memo, useEffect, useMemo, useState } from "react";
import { Animated, Text, View } from "react-native";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { Art, blend, clamp, DragPad, Emoji, LabButton, LabFrame, Layer, lettering, longest, NIGHT, Row, say, scatter, Scene, Strip, Tag, useScale, useSnug, W, WIDE } from "./kit.tsx";
import { GROW_PLACES, KindArt, KindIcon, type KindName } from "./scenes/places.tsx";
import { buzz, NATIVE, sway, useLoop, useReducedMotion, useValue } from "./motion.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

const H = 320;
const ROOM = 36;
const CHART = { x: 20, y: 244, w: W - 40 };
// The chart gives up some height to the run before, once there is one.
const ALONE = { y: CHART.y, h: 58 };
const NOW = { y: 243, h: 40 };
const BEFORE = { y: 293, h: 22 };

// Four rows of nine places, visited in a mixed-up order.
const jitter = scatter(ROOM, 1, 1, 77);
const PLACES = jitter
  .map(({ x, y, r }, i) => ({ x: 22 + (i % 9) * 39.5 + (x - 0.5) * 16, y: 92 + Math.floor(i / 9) * 38 + (y - 0.5) * 12, order: r }))
  .sort((a, b) => a.order - b.order);

type Critter = { readonly place: number; readonly kind: number };
// How many pictures to draw for each kind. Small groups keep at least one.
function crowd(config: GrowConfig, counts: readonly number[]): Critter[] {
  const start = config.kinds.reduce((sum, kind) => sum + kind.start, 0);
  const total = counts.reduce((a, b) => a + b, 0);
  const perPicture = Math.max(start / 16, total / (ROOM - config.kinds.length));
  const shown = counts.map((count) => (count === 0 ? 0 : Math.max(1, Math.round(count / perPicture))));
  const last = shown.length - 1;
  let next = 0;
  const critters: Critter[] = [];
  shown.forEach((n, kind) => {
    for (let i = 0; i < n; i++) critters.push({ kind, place: kind === last ? ROOM - 1 - i : next++ });
  });
  return critters;
}

// Creatures in one herd bob together. A third of all creatures also lean.
const HERDS = 6;

// A longer status takes one more line, and the picture pays for it. The chart and
// the spoken label still compare the two runs.
const STATUS_MAX = 48;

const runOf = (config: GrowConfig, environment: number, rounds: number): readonly GrowReading[] =>
  Array.from({ length: rounds + 1 }, (_, round) => growEngine.read(config, { environment, round }));

const LANDS = [
  { sky: "#BFE9FF", far: "#8CCB9B", near: "#6BB36F", dark: "#4C9156" },
  { sky: "#FFE0C2", far: "#D9A679", near: "#C48B5A", dark: "#A06A3E" },
  { sky: "#DDE3FF", far: "#A7B4E0", near: "#8796CF", dark: "#6475B3" },
  { sky: "#FCE0EC", far: "#E5A3BF", near: "#CF7FA2", dark: "#AD5C81" },
  { sky: "#FFF3BF", far: "#DCC76B", near: "#BFA545", dark: "#97802E" },
] as const;

export function GrowLab({ lab, locale, accent, onMission }: LabProps<LabOf<"grow">>) {
  const { input, setInput, reading, reset } = useLab(growEngine, lab, onMission);
  const { config } = lab;
  const { theme } = useApp();
  const { tight } = useSnug();
  const reduced = useReducedMotion();
  const loop = useLoop(!reduced, 2200);
  const history = useMemo(() => runOf(config, input.environment, config.rounds), [config, input.environment]);
  // The run in the place before this one, at the furthest round the child saw.
  const [last, setLast] = useState<GrowReading | null>(null);
  const [reached, setReached] = useState(0);
  const before = useMemo(() => (last ? runOf(config, last.environment, last.round) : null), [config, last]);
  const critters = useMemo(() => crowd(config, reading.counts), [config, reading]);
  const bobs = useMemo(() => Array.from({ length: HERDS }, (_, i) => ({ dx: sway(loop, 1.5, i * 0.31), dy: sway(loop, 3, i * 0.29), lean: sway(loop, 9, i * 0.17) })), [loop]);
  const still = useStill();
  const land = LANDS[input.environment % LANDS.length] ?? LANDS[0];
  const here = config.environments[input.environment];
  const percent = (i: number) => Math.round((reading.shares[i] ?? 0) * 100);
  // A drawn kind has its picture in the list below, so the words need no icon.
  const called = (kind: GrowConfig["kinds"][number] | undefined) => (kind ? `${kind.art ? "" : `${kind.icon} `}${kind.name[locale]}` : "");
  const labelOf = (round: number) => `${config.roundName[locale]}\u00A0${round}`;
  const roundLabel = labelOf(input.round);
  const describe = ({ environment, round, shares }: GrowReading) =>
    `${config.environments[environment]?.name[locale]}. ${labelOf(round)}. ${config.kinds.map((k, i) => `${k.name[locale]} ${Math.round((shares[i] ?? 0) * 100)}%`).join(", ")}`;
  const tell = ({ counts, shares }: GrowReading, round: number) => {
    if (round === 0) return say(locale, "Choose one below, then let time pass.", "Chọn một ô bên dưới rồi cho thời gian trôi.");
    if (counts.every((count) => count === 0)) return `${labelOf(round)}. ${say(locale, "Oh no, nobody is left!", "Ôi, không còn ai cả!")}`;
    // Only the round a kind dies out says so. After that, the leader is the news.
    const gone = config.kinds.filter((_, i) => counts[i] === 0 && history[round - 1]?.counts[i] !== 0);
    if (gone.length) return `${labelOf(round)}. ${gone.map(called).join(", ")}: ${say(locale, "all gone!", "đã biến mất hết!")}`;
    const top = Math.max(...shares);
    const leader = shares.indexOf(top);
    const news = `${labelOf(round)}. ${called(config.kinds[leader])}: ${Math.round(top * 100)}%`;
    const was = before?.[round]?.shares[leader];
    const compared = was === undefined ? news : `${news}, ${say(locale, "last time", "lần trước")} ${Math.round(was * 100)}%`;
    return compared.length > STATUS_MAX ? news : compared;
  };
  const status = tell(reading, input.round);
  const go = (round: number) => {
    const next = clamp(round, 0, config.rounds);
    if (next === input.round) return;
    buzz(8);
    setReached(Math.max(reached, next));
    setInput({ ...input, round: next });
  };
  const move = (environment: number) => {
    if (environment !== input.environment) {
      if (reached > 0) setLast(growEngine.read(config, { environment: input.environment, round: reached }));
      setReached(0);
    }
    setInput({ environment, round: 0 });
  };
  const scrub = (x: number) => go(Math.floor(((x - CHART.x) / CHART.w) * (config.rounds + 1)));
  const Place = config.place ? GROW_PLACES[config.place] : undefined;
  return (
    <LabFrame
      locale={locale} status={status} statuses={longest(history.map(tell), 3)} onReset={() => {
        setLast(null);
        setReached(0);
        reset();
      }}
      scene={
        <Scene
          height={H} keep={[4, 240]} background={Place ? NIGHT : land.sky}
          label={last ? `${describe(reading)}. ${say(locale, "Last time", "Lần trước")}: ${describe(last)}` : describe(reading)}
          overlay={
            <>
              <DragPad testID="lab-meadow" y={70} h={160} onStart={() => go(input.round + 1)} onMove={() => undefined} />
              <DragPad
                testID="lab-timeline" y={CHART.y - 12} h={H - CHART.y + 12} onMove={(p) => scrub(p.x)}
                spoken={{ label: config.roundName[locale], value: String(input.round) }} onAdjust={(d) => go(input.round + d)}
              />
            </>
          }
        >
          {Place ? <Place index={input.environment} /> : <Land index={input.environment} />}
          {Place && !still ? <Strip y={232} h={H - 232} color={NIGHT} /> : null}
          <Emoji x={318} y={42} size={48} dy={sway(loop, 2)}>{here?.icon ?? ""}</Emoji>
          <Tag x={12} y={10} w={250} align="left" tone="dark" size={15}>{roundLabel}</Tag>
          {Array.from({ length: HERDS }, (_, herd) => (
            <Layer key={herd} x={0} y={0} w={W} h={H} dx={bobs[herd]?.dx} dy={bobs[herd]?.dy}>
              {critters.filter(({ place }) => place % HERDS === herd).map(({ place, kind }) => (
                <Creature key={`${kind}-${place}`} place={place} icon={config.kinds[kind]?.icon ?? ""} art={config.kinds[kind]?.art} lean={place % 3 === 0 ? bobs[herd]?.lean : undefined} reduced={reduced} />
              ))}
            </Layer>
          ))}
          {still ? null : <Chart config={config} history={history} round={input.round} before={before} />}
        </Scene>
      }
    >
      {input.round >= config.rounds ? (
        <LabButton key="again" testID="lab-again" icon="↺" fill={accent} label={say(locale, "Start again", "Làm lại từ đầu")} onPress={() => go(0)} />
      ) : <LabButton
        key="next" testID="lab-next" icon="⏩" fill={accent}
        label={say(locale, `Next ${config.roundName.en.toLowerCase()}`, `Sang ${config.roundName.vi.toLowerCase()} tiếp theo`)}
        onPress={() => go(input.round + 1)} onHold={() => go(input.round + 1)}
      />}
      {tight ? (
        <View style={{ flexDirection: "row", gap: 8 }}>
          {config.kinds.map((kind, i) => (
            <View key={i} style={{ flex: 1, gap: 2 }}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                {kind.art ? <KindIcon name={kind.art} size={22} /> : <Text allowFontScaling={false} style={{ fontSize: 17, lineHeight: 22 }}>{kind.icon}</Text>}
                <Text testID={`lab-share-${i}`} style={{ ...lettering(theme, "strong", theme.size(15)), color: theme.palette.ink }}>{percent(i)}%</Text>
              </View>
              <Share percent={percent(i)} color={kind.color} />
              <Text style={{ ...lettering(theme, "strong", theme.size(13), theme.size(16)), color: theme.palette.ink }}>{kind.name[locale]}</Text>
            </View>
          ))}
        </View>
      ) : <View style={{ gap: 6 }}>
        {config.kinds.map((kind, i) => (
          <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            {kind.art ? <View style={{ width: 30, alignItems: "center" }}><KindIcon name={kind.art} size={26} /></View> : <Text allowFontScaling={false} style={{ fontSize: 20, width: 30, textAlign: "center" }}>{kind.icon}</Text>}
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ ...lettering(theme, "strong", theme.size(14)), color: theme.palette.ink }}>{kind.name[locale]}</Text>
              <Share percent={percent(i)} color={kind.color} />
            </View>
            <Text testID={`lab-share-${i}`} style={{ ...lettering(theme, "strong", theme.size(15)), color: theme.palette.ink, minWidth: theme.size(44), textAlign: "right" }}>{percent(i)}%</Text>
          </View>
        ))}
      </View>}
      <Row>
        {config.environments.map((place, i) => (
          <LabButton
            key={i} testID={`lab-place-${i}`} icon={place.icon} label={place.name[locale]} selected={i === input.environment} half={tight}
            fill={theme.highContrast ? theme.palette.card : blend((LANDS[i % LANDS.length] ?? LANDS[0]).sky, "#ffffff", 0.2)}
            onPress={() => {
              buzz(14);
              move(i);
            }}
          />
        ))}
      </Row>
    </LabFrame>
  );
}

function Share({ percent, color }: { percent: number; color: string }) {
  const { theme } = useApp();
  return (
    <View style={{ height: 9, borderRadius: 5, backgroundColor: theme.highContrast ? theme.palette.card : theme.palette.line, borderWidth: theme.highContrast ? 1.5 : 0, overflow: "hidden" }}>
      <View style={{ width: `${percent}%`, height: 9, backgroundColor: color }} />
    </View>
  );
}

const Creature = memo(function Creature({ place, icon, art, lean, reduced }: { place: number; icon: string; art: KindName | undefined; lean: ReturnType<typeof sway> | undefined; reduced: boolean }) {
  const pop = useValue(reduced ? 1 : 0);
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, tension: 80, useNativeDriver: NATIVE }).start();
  }, [pop]);
  const spot = PLACES[place] ?? { x: 0, y: 0 };
  if (art) return <KindArt name={art} x={clamp(spot.x, 17, W - 17)} y={spot.y} size={34} scale={pop} rotate={lean} />;
  return <Emoji x={spot.x} y={spot.y} size={25} scale={pop} rotate={lean}>{icon}</Emoji>;
});

const Land = memo(function Land({ index }: { index: number }) {
  const still = useStill();
  const land = LANDS[index % LANDS.length] ?? LANDS[0];
  return (
    <Art h={H}>
      <Rect {...WIDE} height={H} fill={land.sky} />
      <G fill="#fff" opacity={0.85}>
        <Ellipse cx={190} cy={34} rx={26} ry={8} /><Ellipse cx={202} cy={27} rx={15} ry={9} /><Ellipse cx={120} cy={56} rx={18} ry={5} />
      </G>
      <Path d="M-500 96 H0 Q60 52 126 86 T260 76 T360 88 H860 V320 H-500 Z" fill={land.far} />
      <Path d="M-500 118 H0 Q90 92 190 112 T360 106 H860 V320 H-500 Z" fill={land.near} />
      <G stroke={land.dark} strokeWidth={3} strokeLinecap="round">
        {jitter.slice(0, 16).map(({ x, y }, i) => <Path key={i} d={`M${10 + x * 340} ${122 + y * 104} l-3 -7 m3 7 l3 -8`} />)}
      </G>
      <G fill={land.dark} opacity={0.5}><Circle cx={8} cy={226} r={18} /><Circle cx={350} cy={222} r={22} /></G>
      {still ? null : <Rect {...WIDE} y={232} height={H - 232} fill="#12162F" opacity={0.88} />}
    </Art>
  );
});

// One column per round. Rounds still to come are only outlines. The run before
// stands under it, round for round, as far as the child took it.
function Chart({ config, history, round, before }: { config: GrowConfig; history: readonly GrowReading[]; round: number; before: readonly GrowReading[] | null }) {
  const { theme } = useApp();
  const k = useScale();
  const step = CHART.w / history.length;
  const now = before ? NOW : ALONE;
  const icon = Math.max(14, 13 / k);
  const side = CHART.x - 3 - icon * 0.6;
  const place = (run: readonly GrowReading[]) => config.environments[run[0]?.environment ?? 0]?.icon ?? "";
  return (
    <>
      <Art y={232} h={H - 232} origin={[0, 232]}>
        {history.map((reading, i) => <Column key={i} config={config} reading={reading} x={CHART.x + i * step} width={step} filled={i <= round} {...now} />)}
      </Art>
      {before ? (
        <>
          <Art y={232} h={H - 232} origin={[0, 232]} opacity={theme.highContrast ? 0.9 : 0.72}>
            {before.map((reading, i) => <Column key={i} config={config} reading={reading} x={CHART.x + i * step} width={step} filled {...BEFORE} />)}
            <Rect x={CHART.x} y={BEFORE.y - 1.5} width={step * before.length} height={BEFORE.h + 3} rx={4} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="5 4" />
          </Art>
          <Emoji x={side} y={NOW.y + NOW.h / 2} size={icon}>{place(history)}</Emoji>
          <Emoji x={side} y={BEFORE.y + BEFORE.h / 2} size={icon} opacity={0.75}>{place(before)}</Emoji>
        </>
      ) : null}
      <Layer x={CHART.x + round * step - 1.5} y={now.y - 3.5} w={step + 3} h={now.h + 7} style={{ borderRadius: 5, borderWidth: 3, borderColor: "#fff" }} />
    </>
  );
}

const Column = memo(function Column({ config, reading, x, y, width, h, filled }: { config: GrowConfig; reading: GrowReading; x: number; y: number; width: number; h: number; filled: boolean }) {
  const tops = reading.shares.map((_, kind) => y + reading.shares.slice(0, kind).reduce((sum, share) => sum + share, 0) * h);
  return (
    <G>
      <Rect x={x + 1.5} y={y} width={width - 3} height={h} rx={3} fill="#fff" opacity={0.12} />
      {filled ? reading.shares.map((share, kind) => <Rect key={kind} x={x + 1.5} y={tops[kind] ?? y} width={width - 3} height={share * h} fill={config.kinds[kind]?.color ?? "#fff"} />) : null}
    </G>
  );
});
