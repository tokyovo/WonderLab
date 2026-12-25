// The lab step: the mission on top, the lab in the room that is left, and the
// way on below, all on one screen. It also gives hints and celebrates stars.
import { bonusLab, hintFor, isDeadEnd, missionWon, type Lab, type Text, type Wonder } from "@wonderlab/shared";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, ScrollView, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { UI, fill } from "./copy.ts";
import { LabView } from "./labs/index.tsx";
import { buzz, NATIVE } from "./labs/motion.ts";
import type { LabRoom } from "./labs/room.ts";
import type { Narration } from "./listen-bar.tsx";
import { PopIn, useReducedMotion } from "./motion.tsx";
import { Header, MainButton } from "./play-parts.tsx";
import { starsFor, type Choice, type Missions } from "./player.ts";
import { MIN_TOUCH, RADIUS, SPACE, type World } from "./theme.ts";
import { Emoji, Txt } from "./ui.tsx";

const ALL = [0, 1, 2] as const;
// How long a child plays without a new star before the hint button calls out.
const NUDGE_MS = 20_000;
// "Show me the answer" comes this long after a hint, or much later without one.
const SKIP_AFTER_HINT_MS = 20_000;
const SKIP_MS = 90_000;
// A little longer than a lab takes to count a star.
const SETTLE_MS = 1000;
// An open hint closes by itself, with time for a slow reader: about a second a word.
const HINT_MS = 8000;
const HINT_WORD_MS = 900;
// The win itself is the best moment, so the star waits for it.
const WIN_MS = 600;
const FLIGHT_MS = 1400;
const PRAISE_MS = 2800;
// The last star says more, so it stays longer.
const ALL_STARS_MS = 4500;
// Time to read a bonus the child has already won by chance.
const READ_MS = 3500;
// Under this height the controls would vanish, so the page scrolls instead.
const LAB_MIN = 340;

type Box = ComponentRef<typeof View>;
type Point = { readonly x: number; readonly y: number };

export function LabScreen({ wonder, world, missions, visiting, narration, onMission, onNext, onHint }: {
  wonder: Wonder;
  world: World;
  missions: Missions;
  // Here to think about a missed question. The way on is back to it, and no
  // bonus holds the child up.
  visiting: boolean;
  narration: Narration;
  onMission: (index: Choice) => void;
  onNext: () => void;
  // The hint on screen, so "Read to me" can say it too.
  onHint: (text: string | null) => void;
}) {
  const { locale } = useApp();
  const current = ALL.find((i) => !missions[i]) ?? null;
  const won = starsFor(missions);
  const [height, setHeight] = useState(0);
  const lab = useRef<Box>(null);
  const moment = useStarMoment(missions, lab);
  // The star has to land first, or the bonus would flash before the praise.
  const bonus = useBonus(wonder, !visiting, moment.landed.every(Boolean) && moment.praised === null);
  const hint = useHint(bonus.lab ?? wonder.lab, bonus.lab ? "bonus" : current);
  const words = hint.words?.[locale] ?? null;
  // "Read to me" says the bonus too.
  const more = [bonus.lab ? bonus.text?.[locale] : null, words].filter(Boolean).join(" ") || null;
  useEffect(() => {
    onHint(more);
    return () => onHint(null);
  }, [onHint, more]);
  const { onInput } = hint;
  const { onTry } = bonus;
  const room = useMemo<LabRoom>(() => ({ height: Math.max(LAB_MIN, height), onInput, onTry }), [height, onInput, onTry]);

  return (
    <>
      <Header step={1} world={world} narration={narration}>
        <StarSlots wonder={wonder} missions={missions} moment={moment} />
      </Header>
      <MissionBar wonder={wonder} world={world} missions={missions} current={current} praised={moment.praised} bonus={bonus} hint={words} onCloseHint={hint.close} />
      <View ref={lab} collapsable={false} style={{ flex: 1 }} onLayout={(event) => setHeight(event.nativeEvent.layout.height)}>
        {height > 0 ? (
          <ScrollView testID="play-body" style={{ flex: 1 }} contentContainerStyle={{ minHeight: height, paddingHorizontal: SPACE.sm, justifyContent: "center" }} keyboardShouldPersistTaps="handled">
            <LabView lab={wonder.lab} locale={locale} accent={world.deep} onMission={onMission} room={room} />
          </ScrollView>
        ) : null}
      </View>
      <LabFooter won={won} visiting={visiting} hint={hint} onNext={onNext} />
      <FlyingStars flights={moment.flights} place={moment.sky} />
    </>
  );
}

// ---- Hints ----

type Target = Choice | "bonus";
type Told = { readonly mission: Target; readonly key: string; readonly exact: boolean; readonly en: string; readonly vi: string };
type HintDesk = {
  readonly words: Told | null;
  readonly asked: number;
  // Changes with every star, so the waiting starts over.
  readonly mission: Target | null;
  readonly ask: () => void;
  readonly close: () => void;
  readonly onInput: (input: unknown) => void;
};

// Someone who listens to the screen needs all the time in the world.
function useScreenReader(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    // A browser cannot tell.
    if (Platform.OS === "web") return;
    void AccessibilityInfo.isScreenReaderEnabled().then(setOn);
    const listener = AccessibilityInfo.addEventListener("screenReaderChanged", setOn);
    return () => listener.remove();
  }, []);
  return on;
}

// A hint gives a direction first, and the exact move when asked again, even
// after it was closed. It closes with a tap, after a while, or once the child
// has done it or has gone past it.
function useHint(lab: Lab, mission: Target | null): HintDesk {
  const { locale } = useApp();
  const [told, setTold] = useState<Told | null>(null);
  const [asked, setAsked] = useState(0);
  const input = useRef<unknown>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settle = useRef(() => {});
  const [closed, setClosed] = useState<Told | null>(null);
  const last = told?.mission === mission ? told : null;
  const words = last === closed ? null : last;
  const close = useCallback(() => setClosed(told), [told]);
  const reader = useScreenReader();
  const length = words ? words[locale].split(" ").length : 0;
  useEffect(() => {
    if (length === 0 || reader) return;
    const wait = setTimeout(close, HINT_MS + length * HINT_WORD_MS);
    return () => clearTimeout(wait);
  }, [length, reader, close]);

  const work = () => (mission === null || input.current === null ? null : hintFor(lab, input.current, mission === "bonus" ? 0 : mission));
  const tell = (exact: boolean) => {
    const hint = work();
    setTold(hint && mission !== null ? { mission, key: hint.key, exact, ...(exact ? hint.exact : hint.gentle) } : null);
  };
  useEffect(() => {
    settle.current = () => {
      if (words) {
        const hint = work();
        if (hint?.key !== words.key) setTold(null);
      } else if (mission !== null && isDeadEnd(lab, input.current) && work()?.key !== last?.key) tell(false);
    };
  });
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);
  const onInput = useCallback((next: unknown) => {
    input.current = next;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => settle.current(), SETTLE_MS);
  }, []);
  const ask = () => {
    setAsked(asked + 1);
    tell(last !== null && last.key === work()?.key);
  };
  return { words, asked, mission, ask, close, onInput };
}

// True once `ms` have passed with the same `key`.
function useWaited(key: string, ms: number): boolean {
  const [passed, setPassed] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setPassed(key), ms);
    return () => clearTimeout(timer);
  }, [key, ms]);
  return passed === key;
}

// ---- The bonus ----

// One more question once the three stars are in. It earns nothing and is not
// saved, so it may ask again on the next visit.
type Bonus = {
  // null when there is none here.
  readonly text: Text | null;
  // The lab with the bonus as its mission, while it is open.
  readonly lab: Lab | null;
  readonly step: "open" | "cheer" | "done";
  readonly onTry: (input: unknown) => void;
};

function useBonus({ slug, lab }: Wonder, offered: boolean, ready: boolean): Bonus {
  const { play } = useApp();
  const [step, setStep] = useState<Bonus["step"]>("open");
  const asking = useMemo(() => (offered ? bonusLab(slug, lab) : null), [offered, slug, lab]);
  const open = ready && step === "open" ? asking : null;
  const tried = useRef<unknown>(null);
  const check = useRef(() => {});
  useEffect(() => {
    check.current = () => {
      if (!open || tried.current === null || !missionWon(open, tried.current, 0)) return;
      setStep("cheer");
      play("win");
      buzz([0, 35, 70, 35]);
    };
  });
  const onTry = useCallback((input: unknown) => {
    tried.current = input;
    check.current();
  }, []);
  // The way to the last star may have won it already.
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => check.current(), READ_MS);
    return () => clearTimeout(timer);
  }, [open]);
  useEffect(() => {
    if (step !== "cheer") return;
    const timer = setTimeout(() => setStep("done"), PRAISE_MS);
    return () => clearTimeout(timer);
  }, [step]);
  return { text: asking?.missions[0].text ?? null, lab: open, step, onTry };
}

// ---- Missions ----

// One star for each mission, always in the same place under the steps.
function StarSlots({ wonder, missions, moment }: { wonder: Wonder; missions: Missions; moment: StarMoment }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  return (
    <View testID="missions" accessibilityLabel={t.missions} style={{ flexDirection: "row", gap: 6 }}>
      {ALL.map((i) => {
        const done = missions[i];
        const gold = done && moment.landed[i];
        const text = wonder.lab.missions[i].text[locale];
        return (
          <View
            key={i}
            ref={moment.slot(i)}
            collapsable={false}
            testID={done ? `mission-${i}-done` : `mission-${i}`}
            accessible
            accessibilityLabel={`${fill(t.missionNow, { n: i + 1 })}: ${text}${done ? `, ${t.missionDone}` : ""}`}
            style={{ width: 30, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: moment.praised === i ? theme.palette.sunInk : "transparent" }}
          >
            <PopIn key={gold ? "gold" : "open"}>
              <Emoji size={22}>{gold ? "⭐" : "☆"}</Emoji>
            </PopIn>
          </View>
        );
      })}
    </View>
  );
}

function MissionBar({ wonder, world, missions, current, praised, bonus, hint, onCloseHint }: { wonder: Wonder; world: World; missions: Missions; current: Choice | null; praised: Choice | null; bonus: Bonus; hint: string | null; onCloseHint: () => void }) {
  const { locale, theme } = useApp();
  const { palette } = theme;
  const t = UI[locale];
  const [open, setOpen] = useState(false);
  const texts = wonder.lab.missions.map((mission) => mission.text[locale]);
  const extra = bonus.text?.[locale] ?? null;
  const asking = bonus.lab !== null && extra !== null;
  const cheer = bonus.step === "cheer";
  const happy = praised !== null || cheer;
  // The largest text needs every bit of the width and the height.
  const large = theme.size(10) > 13;
  const line = cheer ? t.bonusWon : asking ? extra : current === null ? t.missionsAll : happy ? t.starWon : (texts[current] ?? "");
  return (
    <View style={{ zIndex: 5, paddingHorizontal: SPACE.sm, paddingVertical: 6 }}>
      <View
        style={{
          borderRadius: RADIUS.sm,
          borderWidth: 2,
          borderColor: theme.highContrast ? palette.ink : happy ? palette.sun : world.deep,
          backgroundColor: happy ? palette.sun : palette.card,
        }}
      >
        <Pressable
          testID="missions-toggle"
          accessibilityRole="button"
          accessibilityLabel={asking ? `${t.bonus}: ${line}` : line}
          accessibilityHint={open ? t.missionsHide : t.missionsShow}
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen(!open)}
          style={{ minHeight: MIN_TOUCH, flexDirection: "row", alignItems: "center", gap: SPACE.sm, paddingHorizontal: 10, paddingVertical: 2 }}
        >
          {large ? null : <Emoji size={20}>{happy ? "🎉" : asking ? "🤔" : current === null ? "⭐" : "🎯"}</Emoji>}
          <View style={{ flex: 1, justifyContent: "center" }}>
            {/* Room for the longest mission, so the lab stays put when the mission changes. */}
            <View aria-hidden importantForAccessibility="no-hide-descendants" style={{ flexDirection: "row", overflow: "hidden", opacity: 0 }}>
              {(large ? [line] : [...texts, t.missionsAll, extra ?? ""]).map((text, i) => <MissionText key={i} hidden>{text}</MissionText>)}
            </View>
            <View testID="mission-now" accessibilityLiveRegion="polite" style={{ position: "absolute", left: 0, right: 0 }}>
              <MissionText>{line}</MissionText>
            </View>
          </View>
          <Txt size={16} bold style={{ color: happy ? palette.sunInk : world.deep }}>{open ? "▴" : "▾"}</Txt>
        </Pressable>
        {hint ? (
          <Pressable testID="hint" accessibilityRole="button" accessibilityLabel={hint} accessibilityHint={t.hintClose} accessibilityLiveRegion="polite" onPress={onCloseHint} style={{ minHeight: MIN_TOUCH, flexDirection: "row", alignItems: "center", gap: SPACE.sm, paddingHorizontal: 10, paddingVertical: 6, borderBottomLeftRadius: RADIUS.sm - 2, borderBottomRightRadius: RADIUS.sm - 2, backgroundColor: theme.highContrast ? palette.card : "#FFF1C2" }}>
            <Emoji size={20}>💡</Emoji>
            <Txt size={15} bold style={{ flex: 1, lineHeight: theme.size(20) }}>{hint}</Txt>
            <Txt size={16} bold>✕</Txt>
          </Pressable>
        ) : null}
      </View>
      {open ? (
        <Pressable
          testID="missions-list"
          accessible={false}
          onPress={() => setOpen(false)}
          style={{ position: "absolute", top: "100%", left: SPACE.sm, right: SPACE.sm, gap: SPACE.sm, padding: SPACE.md, borderRadius: RADIUS.sm, borderWidth: 2, borderColor: theme.highContrast ? palette.ink : world.deep, backgroundColor: palette.card, elevation: 8 }}
        >
          {ALL.map((i) => (
            <View key={i} accessible accessibilityLabel={missions[i] ? `${texts[i]}, ${t.missionDone}` : (texts[i] ?? "")} style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
              <Emoji size={20}>{missions[i] ? "⭐" : "☆"}</Emoji>
              <Txt size={15} bold={i === current} tone={missions[i] ? "ok" : "ink"} style={{ flex: 1, lineHeight: theme.size(20) }}>{texts[i]}</Txt>
            </View>
          ))}
          {current === null && extra !== null ? (
            <View testID="bonus" accessible accessibilityLabel={`${t.bonus}: ${extra}${bonus.step === "open" ? "" : `, ${t.missionDone}`}`} style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
              <Emoji size={20}>{bonus.step === "open" ? "🤔" : "🎉"}</Emoji>
              <View style={{ flex: 1 }}>
                <Txt size={14} tone="muted">{t.bonus}</Txt>
                <Txt size={15} bold={asking} style={{ lineHeight: theme.size(20) }}>{extra}</Txt>
              </View>
            </View>
          ) : null}
        </Pressable>
      ) : null}
    </View>
  );
}

function MissionText({ children, hidden = false }: { children: string; hidden?: boolean }) {
  const { theme } = useApp();
  return <Txt size={16} bold style={{ lineHeight: theme.size(21), ...(hidden ? { width: "100%" as const, marginRight: "-100%" as const, flexShrink: 0 } : {}) }}>{children}</Txt>;
}

// ---- The way on ----

function LabFooter({ won, visiting, hint, onNext }: { won: 0 | 1 | 2 | 3; visiting: boolean; hint: HintDesk; onNext: () => void }) {
  const { locale, theme } = useApp();
  const t = UI[locale];
  // A bonus waits quietly. It never calls.
  const nudge = useWaited(`${won}-${hint.asked}`, NUDGE_MS) && hint.mission !== "bonus";
  const helped = useWaited(hint.asked > 0 ? "helped" : "", SKIP_AFTER_HINT_MS) && hint.asked > 0;
  const long = useWaited("lab", SKIP_MS);
  const stuck = helped || long;
  return (
    <View style={{ flexDirection: "row", flexWrap: theme.size(10) > 13 ? "wrap" : "nowrap", alignItems: "center", gap: SPACE.sm, paddingHorizontal: SPACE.md, paddingBottom: SPACE.sm, paddingTop: 6 }}>
      {hint.mission === null ? null : <HintButton label={hint.words ? t.hintMore : nudge ? t.hintNudge : t.hint} calling={nudge && !hint.words} bare={hint.mission === "bonus"} done={hint.words?.exact ?? false} onPress={hint.ask} />}
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 150 }}>
        {visiting ? (
          <MainButton label={t.backToQuestion} disabled={false} onPress={onNext} />
        ) : won > 0 ? (
          // Dark stars, because gold ones vanish on the yellow button.
          <MainButton label={`${"★".repeat(won)} ${t.findOutWhy}`} spoken={`${t.findOutWhy}, ${fill(t.starsLabel, { n: won })}`} disabled={false} onPress={onNext} />
        ) : (
          <MainButton label={stuck ? t.missionSkip : t.missionFirst} disabled={!stuck} onPress={onNext} />
        )}
      </View>
    </View>
  );
}

function HintButton({ label, calling, bare, done, onPress }: {
  label: string;
  calling: boolean;
  // Only the bulb, so "find out why" with three stars keeps its lines and the lab its height.
  bare: boolean;
  done: boolean;
  onPress: () => void;
}) {
  const { theme, play } = useApp();
  const { palette } = theme;
  const still = useReducedMotion();
  const [wave] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!calling || still) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(wave, { toValue: 1, duration: 500, easing: Easing.inOut(Easing.quad), useNativeDriver: NATIVE }),
        Animated.timing(wave, { toValue: 0, duration: 500, easing: Easing.inOut(Easing.quad), useNativeDriver: NATIVE }),
        Animated.delay(500),
      ]),
    );
    loop.start();
    return () => {
      loop.stop();
      wave.setValue(0);
    };
  }, [calling, still, wave]);
  return (
    <Animated.View style={{ maxWidth: "100%", transform: [{ scale: wave.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] }) }] }}>
      <Pressable
        testID="lab-hint"
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: done }}
        disabled={done}
        onPress={() => {
          play("tap");
          onPress();
        }}
        style={({ pressed }) => ({
          minHeight: 56, minWidth: 56, maxWidth: theme.size(10) > 13 ? "100%" : 132, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: SPACE.md, borderRadius: RADIUS.md,
          borderWidth: 2, borderColor: calling || theme.highContrast ? palette.ink : palette.line,
          backgroundColor: calling ? "#FFF1C2" : palette.card, opacity: done ? 0.55 : pressed ? 0.7 : 1,
        })}
      >
        <Emoji size={22}>💡</Emoji>
        {bare ? null : <Txt size={15} bold style={{ flexShrink: 1, lineHeight: theme.size(19) }}>{label}</Txt>}
      </Pressable>
    </Animated.View>
  );
}

// ---- The star moment ----

type Flight = { readonly index: Choice; readonly from: Point; readonly to: Point };
type StarMoment = {
  readonly landed: Missions;
  readonly flights: readonly Flight[];
  // The mission just won, while the screen says so.
  readonly praised: Choice | null;
  readonly slot: (index: Choice) => (view: Box | null) => void;
  readonly sky: (view: Box | null) => void;
};

// Sends a star from the top edge of the lab to its slot for each mission won on this visit.
// Timers decide when it lands, so a phone that drops frames still fills the slot.
function useStarMoment(missions: Missions, lab: { readonly current: Box | null }): StarMoment {
  const still = useReducedMotion();
  const [landed, setLanded] = useState(missions);
  const [flights, setFlights] = useState<readonly Flight[]>([]);
  const [praised, setPraised] = useState<Choice | null>(null);
  const seen = useRef(missions);
  const slots = useRef<(Box | null)[]>([]);
  const sky = useRef<Box | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const fresh = ALL.filter((i) => missions[i] && !seen.current[i]);
    seen.current = missions;
    if (fresh.length === 0) return;
    const later = (ms: number, act: () => void) => void timers.current.push(setTimeout(act, ms));
    buzz([0, 35, 70, 35, 70, 90]);
    fresh.forEach((index, n) => {
      const start = n * 350;
      later(start, () => setPraised(index));
      if (!still) later(start + WIN_MS, () => measureFlight(sky.current, lab.current, slots.current[index], (from, to) => setFlights((all) => [...all, { index, from, to }])));
      later(start + (still ? 0 : WIN_MS + FLIGHT_MS), () => {
        setFlights((all) => all.filter((flight) => flight.index !== index));
        setLanded((old) => [old[0] || index === 0, old[1] || index === 1, old[2] || index === 2]);
      });
    });
    later((fresh.length - 1) * 350 + (missions.every(Boolean) ? ALL_STARS_MS : PRAISE_MS), () => setPraised(null));
  }, [missions, still, lab]);
  const [refs] = useState(() => ({
    slots: ALL.map((i) => (view: Box | null) => void (slots.current[i] = view)),
    sky: (view: Box | null) => void (sky.current = view),
  }));
  return { landed, flights, praised, slot: (index) => refs.slots[index] as (view: Box | null) => void, sky: refs.sky };
}

function measureFlight(sky: Box | null, lab: Box | null, slot: Box | null | undefined, go: (from: Point, to: Point) => void) {
  sky?.measureInWindow((skyX, skyY) =>
    lab?.measureInWindow((x, y, w) =>
      slot?.measureInWindow((toX, toY, toW, toH) => go({ x: x + w / 2 - skyX, y: y + STAR / 2 - skyY }, { x: toX + toW / 2 - skyX, y: toY + toH / 2 - skyY })),
    ),
  );
}

function FlyingStars({ flights, place }: { flights: readonly Flight[]; place: (view: Box | null) => void }): ReactNode {
  return (
    <View
      ref={place}
      collapsable={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, zIndex: 9, pointerEvents: "none" }}
    >
      {flights.map((flight) => <FlyingStar key={flight.index} {...flight} />)}
    </View>
  );
}

const STAR = 46;
const SPARKS = Array.from({ length: 9 }, (_, i) => (i * Math.PI * 2) / 9);

function FlyingStar({ from, to }: Flight) {
  const [time] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const run = Animated.timing(time, { toValue: 1, duration: FLIGHT_MS, easing: Easing.linear, useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [time]);
  const at = (stops: readonly number[], values: readonly number[]) => time.interpolate({ inputRange: [...stops], outputRange: [...values] });
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  // Pop up at the edge of the picture, wait to be seen, then swing to the slot.
  const when = [0, 0.14, 0.22, 0.5, 0.62, 0.76, 0.9, 1];
  return (
    <>
      {SPARKS.map((angle) => (
        <Animated.View
          key={angle}
          style={{
            position: "absolute", left: from.x - 6, top: from.y - 6, width: 12, height: 12, borderRadius: 6, backgroundColor: "#FFC93C", borderWidth: 2, borderColor: "#FFFFFF",
            opacity: at([0, 0.08, 0.35, 0.5, 1], [0, 1, 1, 0, 0]),
            transform: [{ translateX: at([0, 0.08, 0.5, 1], [0, 0, Math.cos(angle) * 120, Math.cos(angle) * 120]) }, { translateY: at([0, 0.08, 0.5, 1], [0, 0, Math.sin(angle) * 120, Math.sin(angle) * 120]) }],
          }}
        />
      ))}
      <Animated.View
        testID="flying-star"
        style={{
          position: "absolute", left: from.x - STAR, top: from.y - STAR, width: STAR * 2, height: STAR * 2, alignItems: "center", justifyContent: "center",
          transform: [
            { translateX: at(when, [0, 0, 0, 0, dx * 0.1 + 24, dx * 0.45 + 34, dx * 0.85 + 12, dx]) },
            { translateY: at(when, [0, 0, 0, 0, dy * 0.12, dy * 0.45, dy * 0.85, dy]) },
            { rotate: time.interpolate({ inputRange: [0, 0.14, 0.3, 0.5, 1], outputRange: ["-40deg", "12deg", "-6deg", "0deg", "360deg"] }) },
            { scale: at(when, [0.2, 2, 1.8, 1.8, 1.7, 1.3, 0.8, 0.5]) },
          ],
        }}
      >
        <Emoji size={STAR}>⭐</Emoji>
      </Animated.View>
    </>
  );
}
