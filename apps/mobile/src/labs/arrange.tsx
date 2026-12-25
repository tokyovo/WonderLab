import { ARRANGE_MIN, arrangeEngine, type ArrangeInput, type LabOf } from "@wonderlab/shared";
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import Svg, { Circle, Ellipse, Path, Rect } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { MIN_TOUCH } from "../theme.ts";
import { ArrangePicture } from "./arrange-picture.tsx";
import { BINS } from "./bins.ts";
import { GIVES_WAY, INK, LabButton, LabFrame, lettering, longest, MoreBelow, say, scatter, useSceneMin, useSnug } from "./kit.tsx";
import { buzz, NATIVE, useReducedMotion, useValue } from "./motion.ts";
import { useStill } from "./room.ts";
import { useLab, type LabProps } from "./use-lab.ts";

// Mixed up, the same way every time, and never already in order.
function shuffled(count: number): number[] {
  const keys = scatter(count, 1, 1, 41);
  const order = Array.from({ length: count }, (_, i) => i).sort((a, b) => (keys[a]?.x ?? 0) - (keys[b]?.x ?? 0));
  return order.every((item, i) => item === i) ? order.reverse() : order;
}

type Box = ComponentRef<typeof View>;
type Phase = "sorting" | "judged";

export function ArrangeLab({ lab, locale, accent, onMission }: LabProps<LabOf<"arrange">>) {
  const { config } = lab;
  const { input, setInput, reading, finish, reset } = useLab(arrangeEngine, lab, onMission, { settle: false });
  const { theme } = useApp();
  const { fits, tight, short } = useSnug();
  const least = useSceneMin();
  const reduced = useReducedMotion();
  const still = useStill();
  const [phase, setPhase] = useState<Phase>("sorting");
  const [picked, setPicked] = useState<number | null>(null);
  const [lifted, setLifted] = useState<number | null>(null);
  const targets = useRef(new Map<number, Box>());
  const boxes = useRef(new Map<number, { x: number; y: number; w: number; h: number }>());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const order = config.mode === "order";
  const { slots, checks } = input;
  // The engine says whether one slot on its own is right.
  const correct = (slot: number) => arrangeEngine.read(config, { slots: slots.map((s, i) => (i === slot ? s : null)), checks }).right === 1;
  const [locked, setLocked] = useState<readonly number[]>([]);
  // `spot` is a place in the row, or a bin.
  const spotOf = (item: number) => (order ? slots.indexOf(item) : (slots[item] ?? -1));
  const slotOf = (item: number) => (order ? slots.indexOf(item) : item);
  const isLocked = (item: number) => slotOf(item) >= 0 && locked.includes(slotOf(item));
  const waiting = shuffled(config.items.length).filter((item) => spotOf(item) === -1);
  const spots = order ? config.items.length : config.bins.length;
  const placed = slots.length - waiting.length;
  // A check needs a few cards in place, and at least one that is new.
  const ready = phase === "sorting" && placed >= ARRANGE_MIN && placed > locked.length;
  const solved = locked.length === slots.length;

  const put = (item: number, spot: number | null) => {
    if (phase !== "sorting" || isLocked(item)) return false;
    const next = [...slots];
    if (order) {
      const from = slots.indexOf(item);
      if (spot !== null && locked.includes(spot)) return false;
      if (from >= 0) next[from] = spot === null ? null : (slots[spot] ?? null);
      if (spot !== null) next[spot] = item;
    } else next[item] = spot;
    buzz(12);
    setPicked(null);
    setInput({ slots: next, checks });
    return true;
  };
  // First tap picks a card up, wherever it is. The next tap says where it goes.
  const tapItem = (item: number) => {
    if (phase !== "sorting") return;
    if (picked !== null && picked !== item && spotOf(item) >= 0) put(picked, spotOf(item));
    else if (isLocked(item)) return;
    else if (picked === item) {
      if (spotOf(item) >= 0) put(item, null);
      else setPicked(null);
    } else {
      buzz(8);
      setPicked(item);
    }
  };
  const tapSpot = (spot: number) => picked !== null && put(picked, spot);
  const check = () => {
    const final: ArrangeInput = { slots, checks: checks + 1 };
    const right = slots.map((_, i) => i).filter(correct);
    setInput(final);
    setPhase("judged");
    buzz(right.length === slots.length ? 60 : 25);
    timer.current = setTimeout(() => {
      setLocked(right);
      setInput({ slots: slots.map((s, i) => (right.includes(i) ? s : null)), checks: checks + 1 });
      setPhase("sorting");
      finish(final);
    }, 1100);
  };
  const startAgain = () => {
    if (timer.current) clearTimeout(timer.current);
    setPhase("sorting");
    setLocked([]);
    setPicked(null);
    reset();
  };
  const measure = () => {
    for (const [spot, view] of targets.current) view.measure((_x, _y, w, h, x, y) => boxes.current.set(spot, { x, y, w, h }));
  };
  const drop = (item: number, x: number, y: number) => {
    for (const [spot, b] of boxes.current)
      if (x >= b.x && x <= b.x + b.w && y >= b.y - 6 && y <= b.y + b.h + 6) return put(item, spot);
    return spotOf(item) >= 0 && put(item, null);
  };

  // Boxes and cards share the width, so both stay on screen. Once every card is
  // placed, the boxes take the whole width.
  const narrow = waiting.length > 0;
  const large = theme.size(100) >= 125;

  const { right, total } = reading;
  const done = say(locale, `All ${total} right! Checks used: ${checks}`, `Đúng cả ${total}! Số lần kiểm tra: ${checks}`);
  const verdict =
    right === total
      ? done
      : right === placed
        ? say(locale, `All ${right} right so far! ${total - right} to go.`, `${right} thẻ đều đúng! Còn ${total - right} thẻ nữa.`)
        : right === 0
          ? say(locale, "Oops, none right yet. They hop back out!", "Ôi, chưa đúng cái nào. Các thẻ nhảy ra ngoài!")
          : say(locale, `${right} of ${placed} right. The rest hop back out!`, `Đúng ${right} trên ${placed}. Số còn lại nhảy ra ngoài!`);
  const holding = (item: number) => `${config.items[item]?.icon} ${config.items[item]?.name[locale]}: ${order ? say(locale, "now tap a box.", "giờ chạm vào một ô nhé.") : say(locale, "now tap a basket.", "giờ chạm vào một chiếc giỏ nhé.")}`;
  const how = order
    ? say(locale, "Drag a card to a box, or tap the card, then a box.", "Kéo thẻ vào ô, hoặc chạm thẻ rồi chạm ô.")
    : say(locale, "Drag a card to a basket, or tap the card, then a basket.", "Kéo thẻ vào giỏ, hoặc chạm thẻ rồi chạm giỏ.");
  const partly = say(locale, "Place more cards, or press Check now.", "Đặt thêm thẻ, hoặc bấm Kiểm tra luôn nhé.");
  const status = solved
    ? done
    : phase === "judged"
      ? verdict
      : picked !== null
        ? holding(picked)
        : ready
          ? waiting.length > 0 ? partly : say(locale, "Ready? Press Check.", "Xong chưa? Bấm Kiểm tra nhé.")
          : checks > 0 && placed === locked.length
            ? locked.length > 0
              ? say(locale, `${locked.length} in place, ${total - locked.length} to go!`, `Đã đúng ${locked.length}, còn ${total - locked.length} thẻ nữa!`)
              : say(locale, "None right yet. Mix it up!", "Chưa đúng cái nào. Đổi thử nhé!")
            : how;
  // Large words keep only the room they need, so the cards get the rest.
  const statuses = fits && !tight ? [] : longest([how, partly, ...config.items.map((_, i) => holding(i))], 3);

  if (still) return <ArrangePicture config={config} slots={slots} locale={locale} />;
  // The least a card can be. A low screen needs all six in view.
  const tall = short ? MIN_TOUCH : MIN_TOUCH + 4;
  const space = short ? 3 : 6;
  const card = (item: number) => {
    const thing = config.items[item];
    if (!thing) return null;
    const slot = slotOf(item);
    const mark = isLocked(item) ? "right" : phase === "judged" ? (correct(slot) ? "right" : "wrong") : null;
    const spot = spotOf(item);
    const where = spot < 0 ? "" : order ? `, ${spot + 1}` : `, ${config.bins[spot]?.[locale]}`;
    return (
      <Card
        key={item} testID={`lab-card-${item}`} label={`${thing.name[locale]}${where}${mark === "right" ? " ✓" : ""}`}
        frozen={phase !== "sorting" || isLocked(item)} verdict={mark} picked={picked === item} reduced={reduced} stacked={narrow && large} tall={tall}
        onTap={() => tapItem(item)} onDrop={(x, y) => drop(item, x, y)}
        onLift={(up) => {
          if (up) measure();
          setLifted(up ? item : null);
        }}
      >
        <Text allowFontScaling={false} style={{ fontSize: 23, lineHeight: 29 }}>{thing.icon}</Text>
        <View style={{ flexShrink: 1 }}>
          <Text {...(narrow && spot >= 0 ? { numberOfLines: large ? 2 : 3 } : {})} style={{ ...lettering(theme, "strong", theme.size(narrow ? 13 : 15)), color: INK }}>{thing.name[locale]}</Text>
          {isLocked(item) && !narrow ? <Text style={{ ...lettering(theme, "text", theme.size(13)), color: "#3A4163" }}>{thing.note[locale]}</Text> : null}
        </View>
        {mark ? <Text style={{ fontSize: 18, fontWeight: "900", color: mark === "right" ? "#17683C" : "#A32A12" }}>{mark === "right" ? "✓" : "✗"}</Text> : null}
      </Card>
    );
  };
  const target = (spot: number) => (view: Box | null) => {
    if (view) targets.current.set(spot, view);
    else targets.current.delete(spot);
  };

  const board = (
    <View testID="lab-scene" style={{ backgroundColor: order ? "#CFEAF5" : "#E8DDF5" }}>
      {order ? <Meadow /> : <Shelf />}
      <View style={{ flexDirection: "row", alignItems: "flex-start", padding: short ? 6 : 10, gap: 8 }}>
        <View style={{ flex: 1, gap: space, zIndex: lifted !== null && spotOf(lifted) >= 0 ? 5 : 1 }}>
          {order ? <End text={`⬆ ${config.first[locale]}`} /> : null}
          {Array.from({ length: spots }, (_, spot) => {
            const look = BINS[spot % BINS.length] ?? BINS[0];
            const inside = config.items.map((_, i) => i).filter((item) => spotOf(item) === spot);
            const raised = lifted !== null && inside.includes(lifted);
            const name = order ? say(locale, `Box ${spot + 1}`, `Ô ${spot + 1}`) : config.bins[spot]?.[locale];
            return (
              <Pressable
                key={spot} ref={target(spot)} testID={`lab-spot-${spot}`} onPress={() => tapSpot(spot)}
                accessible={picked !== null || inside.length === 0} accessibilityRole="button" accessibilityLabel={[name, ...inside.map((item) => config.items[item]?.name[locale])].join(", ")}
                style={
                  order
                    ? { minHeight: tall, borderRadius: 16, justifyContent: "center", zIndex: raised ? 5 : 0, ...(inside.length ? {} : { borderWidth: picked === null ? 2.5 : 4, borderStyle: "dashed", borderColor: "#1D2F57", backgroundColor: picked === null ? "rgba(255,255,255,0.55)" : "#FFF3BF" }) }
                    : { minHeight: 70, borderRadius: 18, borderWidth: picked === null ? 3 : 5, borderColor: look.edge, backgroundColor: look.fill, padding: 6, gap: 6, zIndex: raised ? 5 : 0 }
                }
              >
                {order ? (
                  <>
                    {inside.map((item) => card(item))}
                    <View pointerEvents="none" style={inside.length ? { position: "absolute", left: -5, top: -5 } : { alignSelf: "center" }}>
                      <Number n={spot + 1} small={inside.length > 0} done={locked.includes(spot)} />
                    </View>
                  </>
                ) : (
                  <>
                    <View style={{ alignSelf: "flex-start", maxWidth: "100%", backgroundColor: theme.highContrast ? "#fff" : look.edge, borderWidth: theme.highContrast ? 2 : 0, borderColor: "#000", borderRadius: 11, paddingHorizontal: 9, paddingVertical: 3 }}>
                      <Text style={{ ...lettering(theme, "strong", theme.size(narrow ? 13 : 15)), color: theme.highContrast ? "#000" : "#fff" }}>{`🧺 ${name}`}</Text>
                    </View>
                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>{inside.map((item) => card(item))}</View>
                  </>
                )}
              </Pressable>
            );
          })}
          {order ? <End text={`⬇ ${config.last[locale]}`} /> : null}
        </View>
        {narrow ? <View testID="lab-tray" style={{ flex: 1, gap: space, zIndex: 2 }}>{waiting.map((item) => card(item))}</View> : null}
      </View>
    </View>
  );

  return (
    <LabFrame
      locale={locale} status={status} statuses={statuses} onReset={startAgain}
      scene={fits ? <MoreBelow fade={order ? "#86C993" : "#E8DDF5"} style={{ ...GIVES_WAY, minHeight: tight ? least : least * 1.4 }}>{board}</MoreBelow> : board}
    >
      {solved ? null : <LabButton testID="lab-check" icon="🔎" label={say(locale, "Check", "Kiểm tra")} fill={accent} disabled={!ready} onPress={check} />}
    </LabFrame>
  );
}

function Number({ n, small, done }: { n: number; small: boolean; done: boolean }) {
  const { theme } = useApp();
  const size = small ? 22 : 32;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: done ? "#1E8449" : "#1D2F57", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#fff" }}>
      <Text allowFontScaling={false} style={{ ...lettering(theme, "strong", small ? 11 : 15), color: "#fff" }}>{n}</Text>
    </View>
  );
}

function End({ text }: { text: string }) {
  const { theme } = useApp();
  const { short } = useSnug();
  return (
    <View style={{ alignSelf: "flex-start", backgroundColor: "#1D2F57", borderRadius: 12, paddingHorizontal: 10, paddingVertical: short ? 1 : 3 }}>
      <Text style={{ ...lettering(theme, "strong", theme.size(13), theme.size(18)), color: "#fff" }}>{text}</Text>
    </View>
  );
}

function Card({ testID, label, frozen, verdict, picked, reduced, stacked, tall, onTap, onDrop, onLift, children }: {
  testID: string; label: string; frozen: boolean; verdict: "right" | "wrong" | null; picked: boolean; reduced: boolean; stacked: boolean; tall: number;
  onTap: () => void; onDrop: (x: number, y: number) => boolean; onLift: (up: boolean) => void; children: ReactNode;
}) {
  const [pan] = useState(() => new Animated.ValueXY());
  const grow = useValue(1);
  const shake = useValue(0);
  const start = useRef({ x: 0, y: 0, far: false });
  useEffect(() => {
    if (verdict === null || reduced) return;
    shake.setValue(1);
    const run = Animated.spring(shake, { toValue: 0, friction: 2.5, tension: 160, useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [verdict, reduced, shake]);
  const back = () => {
    onLift(false);
    Animated.spring(grow, { toValue: 1, useNativeDriver: NATIVE }).start();
    Animated.spring(pan, { toValue: { x: 0, y: 0 }, friction: 6, useNativeDriver: NATIVE }).start();
  };
  return (
    <Animated.View
      testID={testID} accessible accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: picked, disabled: frozen }}
      accessibilityActions={[{ name: "activate" }]} onAccessibilityAction={onTap}
      onStartShouldSetResponder={() => !frozen}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY, far: false };
        onLift(true);
        Animated.spring(grow, { toValue: 1.06, useNativeDriver: NATIVE }).start();
        return true;
      }}
      onResponderMove={(e) => {
        const x = e.nativeEvent.pageX - start.current.x;
        const y = e.nativeEvent.pageY - start.current.y;
        if (Math.hypot(x, y) > 8) start.current.far = true;
        pan.setValue({ x, y });
      }}
      onResponderRelease={(e) => {
        const { far } = start.current;
        if (far && onDrop(e.nativeEvent.pageX, e.nativeEvent.pageY)) pan.setValue({ x: 0, y: 0 });
        back();
        if (!far) onTap();
      }}
      onResponderTerminate={back}
      style={{
        flexDirection: stacked ? "column" : "row", alignItems: stacked ? "flex-start" : "center", gap: stacked ? 0 : 6, minHeight: tall, minWidth: MIN_TOUCH, maxWidth: "100%", paddingHorizontal: 9, paddingVertical: 4, borderRadius: 16,
        backgroundColor: verdict === "right" ? "#D8F5DF" : verdict === "wrong" ? "#FFDDD2" : picked ? "#FFF3BF" : "#FFFFFF",
        borderWidth: picked ? 4 : 2, borderColor: verdict === "right" ? "#1E8449" : verdict === "wrong" ? "#C0391B" : INK, elevation: 2,
        transform: [{ translateX: pan.x }, { translateY: pan.y }, { scale: grow }, { rotate: shake.interpolate({ inputRange: [-1, 1], outputRange: ["-7deg", "7deg"] }) }],
      }}
    >
      {children}
    </Animated.View>
  );
}

function Meadow() {
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
      <Svg width="100%" height="100%" viewBox="0 0 360 420" preserveAspectRatio="none">
        <Circle cx={312} cy={48} r={26} fill="#FFD97D" />
        <Ellipse cx={210} cy={36} rx={34} ry={9} fill="#fff" /><Ellipse cx={226} cy={28} rx={18} ry={10} fill="#fff" />
        <Path d="M0 170 Q90 110 190 158 T360 140 V420 H0 Z" fill="#A9DDB2" />
        <Path d="M0 280 Q120 230 230 276 T360 262 V420 H0 Z" fill="#86C993" />
      </Svg>
    </View>
  );
}

function Shelf() {
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
      <Svg width="100%" height="100%" viewBox="0 0 360 320" preserveAspectRatio="none">
        {Array.from({ length: 8 }, (_, i) => <Rect key={i} x={i * 48} y={0} width={24} height={320} fill="#DDCDF0" />)}
      </Svg>
    </View>
  );
}
