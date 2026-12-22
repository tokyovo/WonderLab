// PROTOTYPE player: Guess, Play, Discover, Prove, reward.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Animated, Easing, Pressable, ScrollView, Text, Vibration, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../app-provider.tsx";
import { SPEECH_LANGUAGE } from "../narration.ts";
import { WONDERS, type Question, type Wonder } from "./content.ts";
import { IceLab, MoonLab, RocketLab } from "./labs.tsx";

const KEY = "wonderlab.play.prototype";
export type Stars = Partial<Record<Wonder["id"], number>>;
export async function loadStars(): Promise<Stars> {
  try {
    return JSON.parse((await AsyncStorage.getItem(KEY)) ?? "{}") as Stars;
  } catch {
    return {};
  }
}
async function saveStars(id: Wonder["id"], stars: number) {
  const all = await loadStars();
  await AsyncStorage.setItem(KEY, JSON.stringify({ ...all, [id]: Math.max(stars, all[id] ?? 0) }));
}

const COPY = {
  en: { steps: ["Guess", "Play", "Discover", "Prove it"], close: "Close", lock: "Let's find out!", missions: "Missions", moveOn: "Find out why", first: "Finish one mission to go on", next: "Next", listen: "🔊 Read to me", right: "Yes!", wrong: "Not quite.", prove: "Now prove it", finish: "Finish", guessedRight: "Your first guess was right!", guessedWrong: "You tested your guess. That's what scientists do!", earned: "New discovery", together: "Try it together", again: "Play again", more: "Read the full story", home: "More wonders" },
  vi: { steps: ["Đoán", "Chơi", "Khám phá", "Thử tài"], close: "Đóng", lock: "Cùng tìm hiểu nào!", missions: "Nhiệm vụ", moveOn: "Tìm hiểu vì sao", first: "Hoàn thành một nhiệm vụ để đi tiếp", next: "Tiếp", listen: "🔊 Đọc cho em nghe", right: "Đúng rồi!", wrong: "Chưa đúng.", prove: "Giờ hãy thử tài", finish: "Hoàn thành", guessedRight: "Bạn đã đoán đúng ngay từ đầu!", guessedWrong: "Bạn đã kiểm tra điều mình đoán. Nhà khoa học cũng làm vậy!", earned: "Khám phá mới", together: "Cùng nhau thử nhé", again: "Chơi lại", more: "Đọc bài đầy đủ", home: "Khám phá tiếp" },
} as const;

type Step = 0 | 1 | 2 | 3 | 4;

function T({ children, size = 18, bold = false, color = "#fff", center = false }: { children: ReactNode; size?: number; bold?: boolean; color?: string; center?: boolean }) {
  const { theme } = useApp();
  const fontSize = theme.size(size);
  return <Text style={{ color, fontSize, lineHeight: Math.round(fontSize * 1.4), fontWeight: bold ? "800" : "500", textAlign: center ? "center" : "left" }}>{children}</Text>;
}

function Big({ label, onPress, fill, id, disabled = false }: { label: string; onPress: () => void; fill: string; id: string; disabled?: boolean }) {
  return (
    <Pressable testID={id} accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => ({ minHeight: 60, borderRadius: 22, paddingHorizontal: 18, paddingVertical: 10, alignItems: "center", justifyContent: "center", backgroundColor: disabled ? "rgba(255,255,255,0.18)" : fill, transform: [{ scale: pressed ? 0.96 : 1 }] })}>
      <T bold color={disabled ? "#fff" : "#1B1B2F"} center>{label}</T>
    </Pressable>
  );
}

function PopIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.spring(v, { toValue: 1, delay, friction: 6, tension: 70, useNativeDriver: true }).start();
  }, [v, delay]);
  return <Animated.View style={{ opacity: v, transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }] }}>{children}</Animated.View>;
}

function Confetti() {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 2400, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [v]);
  const colors = ["#FFD166", "#EF476F", "#06D6A0", "#4CC9F0", "#FF8A5B"];
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      {Array.from({ length: 34 }, (_, i) => (
        <Animated.View key={i} style={{ position: "absolute", left: `${(i * 37) % 100}%`, top: -20, width: 10, height: 14, borderRadius: 3, backgroundColor: colors[i % 5], opacity: v.interpolate({ inputRange: [0, 0.75, 1], outputRange: [1, 1, 0] }), transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, 420 + (i % 7) * 60] }) }, { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ["0deg", `${360 + i * 40}deg`] }) }] }} />
      ))}
    </View>
  );
}

function Ask({ question, accent, reveal, onAnswer, id }: { question: Question; accent: string; reveal: boolean; onAnswer: (choice: 0 | 1 | 2) => void; id: string }) {
  const { locale } = useApp();
  const [picked, setPicked] = useState<0 | 1 | 2 | null>(null);
  const t = COPY[locale];
  return (
    <View style={{ gap: 14 }}>
      <T size={24} bold>{question.q[locale]}</T>
      {question.choices.map((choice, i) => {
        const chosen = picked === i;
        const right = reveal && picked !== null && i === question.correct;
        return (
          <Pressable key={i} testID={`${id}-${i}`} accessibilityRole="radio" accessibilityState={{ checked: chosen, disabled: picked !== null && reveal }} disabled={picked !== null && reveal}
            onPress={() => { setPicked(i as 0 | 1 | 2); Vibration.vibrate(15); onAnswer(i as 0 | 1 | 2); }}
            style={({ pressed }) => ({ minHeight: 64, borderRadius: 20, borderWidth: 3, borderColor: right ? "#06D6A0" : chosen ? accent : "rgba(255,255,255,0.25)", backgroundColor: chosen || right ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)", padding: 14, justifyContent: "center", transform: [{ scale: pressed ? 0.97 : 1 }] })}>
            <T bold>{right ? "✓ " : ""}{choice[locale]}</T>
          </Pressable>
        );
      })}
      {reveal && picked !== null ? (
        <PopIn><View accessibilityLiveRegion="polite" testID={`${id}-why`} style={{ backgroundColor: "#fff", borderRadius: 20, padding: 16, gap: 4 }}>
          <T bold color="#1B1B2F">{picked === question.correct ? t.right : t.wrong}</T>
          <T color="#1B1B2F">{question.why[locale]}</T>
        </View></PopIn>
      ) : null}
    </View>
  );
}

export function Player({ wonder }: { wonder: Wonder }) {
  const { locale } = useApp();
  const t = COPY[locale];
  const [step, setStep] = useState<Step>(0);
  const [guess, setGuess] = useState<0 | 1 | 2 | null>(null);
  const [done, setDone] = useState<readonly boolean[]>([false, false, false]);
  const [card, setCard] = useState(0);
  const [asked, setAsked] = useState(0);
  const [answered, setAnswered] = useState(false);
  const stars = done.filter(Boolean).length;

  const onMission = useCallback((index: 0 | 1 | 2) => {
    setDone((now) => {
      if (now[index]) return now;
      return now.map((v, i) => v || i === index);
    });
  }, []);
  useEffect(() => {
    if (stars > 0) Vibration.vibrate([0, 40, 60, 40]);
  }, [stars]);
  useEffect(() => () => void Speech.stop(), []);
  const go = (next: Step) => {
    void Speech.stop();
    setStep(next);
    if (next === 4) void saveStars(wonder.id, stars);
  };
  const say = (text: string) => {
    void Speech.stop();
    Speech.speak(text, { language: SPEECH_LANGUAGE[locale], rate: 0.95 });
  };
  const again = () => {
    setGuess(null);
    setDone([false, false, false]);
    setCard(0);
    setAsked(0);
    setAnswered(false);
    go(0);
  };

  const lab = { locale, accent: wonder.accent, onMission };
  const current = wonder.cards[card];
  const question = wonder.prove[asked];
  let body: ReactNode;
  let footer: ReactNode;
  if (step === 0) {
    body = (
      <PopIn><View style={{ gap: 18 }}>
        <Text style={{ fontSize: 84, textAlign: "center" }}>{wonder.icon}</Text>
        <Ask id="guess" question={wonder.guess} accent={wonder.accent} reveal={false} onAnswer={setGuess} />
      </View></PopIn>
    );
    footer = <Big id="play-next" fill={wonder.accent} disabled={guess === null} label={t.lock} onPress={() => go(1)} />;
  } else if (step === 1) {
    body = (
      <View style={{ gap: 14 }}>
        <View testID="missions" style={{ gap: 6 }}>
          {wonder.missions.map((m, i) => (
            <View key={i} testID={done[i] ? `mission-${i}-done` : `mission-${i}`} style={{ flexDirection: "row", gap: 8 }}>
              <T size={16}>{done[i] ? "⭐" : "☆"}</T>
              <View style={{ flex: 1 }}><T size={16} bold={!done[i]}>{m[locale]}</T></View>
            </View>
          ))}
        </View>
        {wonder.id === "ice" ? <IceLab {...lab} /> : wonder.id === "rocket" ? <RocketLab {...lab} /> : <MoonLab {...lab} />}
      </View>
    );
    footer = <Big id="play-next" fill={wonder.accent} disabled={stars === 0} label={stars === 0 ? t.first : `${t.moveOn}  ${"⭐".repeat(stars)}`} onPress={() => go(2)} />;
  } else if (step === 2 && current) {
    const last = card === wonder.cards.length - 1;
    body = (
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {wonder.cards.map((_, i) => <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i <= card ? wonder.accent : "rgba(255,255,255,0.25)" }} />)}
        </View>
        <PopIn key={card}><View testID={`story-${card}`} style={{ backgroundColor: "#fff", borderRadius: 28, padding: 24, gap: 14, minHeight: 360, justifyContent: "center" }}>
          <Text style={{ fontSize: 96, textAlign: "center" }}>{current.icon}</Text>
          <T size={26} bold color="#1B1B2F" center>{current.title[locale]}</T>
          <T size={19} color="#33334D" center>{current.body[locale]}</T>
        </View></PopIn>
        <Pressable testID="story-listen" accessibilityRole="button" onPress={() => say(`${current.title[locale]}. ${current.body[locale]}`)} style={{ minHeight: 48, alignItems: "center", justifyContent: "center" }}><T bold center>{t.listen}</T></Pressable>
      </View>
    );
    footer = <Big id="play-next" fill={wonder.accent} label={last ? t.prove : t.next} onPress={() => { if (last) go(3); else { void Speech.stop(); setCard(card + 1); } }} />;
  } else if (step === 3 && question) {
    body = <PopIn key={asked}><Ask id="prove" question={question} accent={wonder.accent} reveal onAnswer={() => setAnswered(true)} /></PopIn>;
    footer = <Big id="play-next" fill={wonder.accent} disabled={!answered} label={asked === 0 ? t.next : t.finish} onPress={() => { if (asked === 0) { setAsked(1); setAnswered(false); } else go(4); }} />;
  } else {
    body = (
      <View testID="reward" style={{ gap: 18, alignItems: "center" }}>
        <T bold center color={wonder.accent}>{t.earned}</T>
        <PopIn delay={200}><View style={{ width: 190, height: 190, borderRadius: 95, borderWidth: 8, borderColor: wonder.accent, backgroundColor: "rgba(255,255,255,0.14)", alignItems: "center", justifyContent: "center" }}><Text style={{ fontSize: 92 }}>{wonder.icon}</Text></View></PopIn>
        <T size={30} bold center>{wonder.badge[locale]}</T>
        <T size={30} center>{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</T>
        <T center>{guess === wonder.guess.correct ? t.guessedRight : t.guessedWrong}</T>
        <View style={{ backgroundColor: "#fff", borderRadius: 22, padding: 18, gap: 6, alignSelf: "stretch" }}>
          <T bold color="#1B1B2F">👨‍👩‍👧 {t.together}</T>
          <T color="#33334D">{wonder.tell[locale]}</T>
        </View>
        <Pressable testID="reward-again" accessibilityRole="button" onPress={again} style={{ minHeight: 48, justifyContent: "center" }}><T bold>↻ {t.again}</T></Pressable>
        <Pressable testID="reward-read" accessibilityRole="link" onPress={() => router.replace({ pathname: "/topic/[slug]", params: { slug: wonder.slug } })} style={{ minHeight: 48, justifyContent: "center" }}><T bold>📖 {t.more}</T></Pressable>
      </View>
    );
    footer = <Big id="reward-home" fill={wonder.accent} label={t.home} onPress={() => router.back()} />;
  }

  return (
    <SafeAreaView testID={`play-step-${step}`} style={{ flex: 1, backgroundColor: wonder.bg }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingTop: 6 }}>
        <Pressable testID="play-close" accessibilityRole="button" accessibilityLabel={t.close} onPress={() => router.back()} style={{ width: 48, height: 48, alignItems: "center", justifyContent: "center" }}><T size={24} bold>✕</T></Pressable>
        {t.steps.map((name, i) => (
          <View key={name} style={{ flex: 1, gap: 4 }}>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: i <= step ? wonder.accent : "rgba(255,255,255,0.22)" }} />
            <Text numberOfLines={1} maxFontSizeMultiplier={1.2} style={{ color: "#fff", fontSize: 11, textAlign: "center", fontWeight: i === step ? "800" : "500" }}>{name}</Text>
          </View>
        ))}
      </View>
      <ScrollView key={step} contentContainerStyle={{ padding: 18, paddingBottom: 28, flexGrow: 1 }}>{body}</ScrollView>
      <View style={{ paddingHorizontal: 18, paddingBottom: 12, paddingTop: 8 }}>{footer}</View>
      {step === 4 ? <Confetti /> : null}
    </SafeAreaView>
  );
}

export function PlayStrip() {
  const { locale } = useApp();
  const [stars, setStars] = useState<Stars>({});
  useEffect(() => {
    void loadStars().then(setStars);
    // The screen stays mounted behind the player, so look again now and then.
    const id = setInterval(() => void loadStars().then(setStars), 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <View testID="play-strip" style={{ gap: 12 }}>
      {WONDERS.map((w) => (
        <Pressable key={w.id} testID={`play-${w.id}`} accessibilityRole="link" accessibilityLabel={`${w.title[locale]}. ${w.hook[locale]}`} onPress={() => router.push({ pathname: "/play/[id]", params: { id: w.id } })}
          style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: w.bg, borderRadius: 24, padding: 18, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
          <Text style={{ fontSize: 52 }}>{w.icon}</Text>
          <View style={{ flex: 1, gap: 2 }}>
            <T size={20} bold color={w.accent}>{w.title[locale]}</T>
            <T size={15}>{w.hook[locale]}</T>
            <T size={14}>{"⭐".repeat(stars[w.id] ?? 0)}{"☆".repeat(3 - (stars[w.id] ?? 0))}</T>
          </View>
          <T size={28} bold color={w.accent}>▶</T>
        </Pressable>
      ))}
    </View>
  );
}
