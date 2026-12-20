import type { Locale } from "@wonderlab/shared";

export const NARRATION_RATES = [0.75, 1, 1.25] as const;
export type NarrationRate = (typeof NARRATION_RATES)[number];

export function isNarrationRate(value: unknown): value is NarrationRate {
  return typeof value === "number" && (NARRATION_RATES as readonly number[]).includes(value);
}

export type NarrationState =
  | { readonly status: "unsupported" }
  | { readonly status: "no-voice"; readonly locale: Locale }
  | { readonly status: "idle" }
  | { readonly status: "playing"; readonly index: number }
  | { readonly status: "paused"; readonly index: number };

export type NarrationScript = {
  readonly locale: Locale;
  readonly paragraphs: readonly string[];
};

// Every narration source meets this contract. Web Speech is the only source
// today. Phase 2 adds recorded R2 audio as a second `kind`.
export type Narrator = {
  readonly kind: "speech";
  readonly getState: () => NarrationState;
  readonly subscribe: (listener: () => void) => () => void;
  readonly connect: () => () => void;
  readonly play: () => void;
  readonly pause: () => void;
  readonly stop: () => void;
  readonly setRate: (rate: NarrationRate) => void;
};

export function spokenIndex(state: NarrationState): number | null {
  return state.status === "playing" || state.status === "paused" ? state.index : null;
}

export type VoiceLike = Pick<SpeechSynthesisVoice, "lang" | "localService" | "default">;

const PREFERRED_LANG: Record<Locale, string> = { en: "en-us", vi: "vi-vn" };

export function pickVoice<V extends VoiceLike>(voices: readonly V[], locale: Locale): V | null {
  let best: V | null = null;
  let bestRank = -1;
  for (const voice of voices) {
    const lang = voice.lang.replace(/_/g, "-").toLowerCase();
    if (lang !== locale && !lang.startsWith(`${locale}-`)) continue;
    const rank =
      (lang === PREFERRED_LANG[locale] ? 4 : 0) +
      (voice.localService ? 2 : 0) +
      (voice.default ? 1 : 0);
    if (rank > bestRank) {
      best = voice;
      bestRank = rank;
    }
  }
  return best;
}

export type SpeechEnv = {
  readonly synth: SpeechSynthesis;
  readonly createUtterance: (text: string) => SpeechSynthesisUtterance;
};

export function readSpeechEnv(): SpeechEnv | null {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    return null;
  }
  return {
    synth: window.speechSynthesis,
    createUtterance: (text) => new SpeechSynthesisUtterance(text),
  };
}

const UNSUPPORTED: NarrationState = { status: "unsupported" };
const noop = () => {};

const UNSUPPORTED_NARRATOR: Narrator = {
  kind: "speech",
  getState: () => UNSUPPORTED,
  subscribe: () => noop,
  connect: () => noop,
  play: noop,
  pause: noop,
  stop: noop,
  setRate: noop,
};

// Speaks one utterance per paragraph. Pause cancels and Resume restarts the
// paused paragraph, because pause() is unreliable across browsers.
export function createSpeechNarrator(
  env: SpeechEnv | null,
  script: NarrationScript,
  initialRate: NarrationRate,
): Narrator {
  if (!env) return UNSUPPORTED_NARRATOR;
  const { synth, createUtterance } = env;
  const listeners = new Set<() => void>();
  let rate = initialRate;
  let voice: SpeechSynthesisVoice | null = null;
  // Browsers fire onend/onerror for an utterance after cancel(). Every cancel
  // or new utterance bumps this, so a stale callback sees an old token.
  let generation = 0;
  let state = checkVoices();

  function checkVoices(): NarrationState {
    const voices = synth.getVoices();
    voice = pickVoice(voices, script.locale);
    // An empty list usually means voices are still loading. play() checks again.
    return voice || voices.length === 0
      ? { status: "idle" }
      : { status: "no-voice", locale: script.locale };
  }

  function setState(next: NarrationState) {
    state = next;
    for (const listener of listeners) listener();
  }

  function silence() {
    generation += 1;
    synth.cancel();
  }

  function speak(index: number) {
    generation += 1;
    const token = generation;
    const text = script.paragraphs[index];
    if (!voice || text === undefined) {
      setState({ status: "idle" });
      return;
    }
    const utterance = createUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = rate;
    utterance.onend = () => {
      if (token === generation) speak(index + 1);
    };
    utterance.onerror = () => {
      if (token !== generation) return;
      generation += 1;
      setState({ status: "idle" });
    };
    setState({ status: "playing", index });
    synth.speak(utterance);
  }

  function stop() {
    if (state.status !== "playing" && state.status !== "paused") return;
    silence();
    setState({ status: "idle" });
  }

  return {
    kind: "speech",
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    connect() {
      const onVoicesChanged = () => {
        if (state.status !== "idle" && state.status !== "no-voice") return;
        const next = checkVoices();
        if (next.status !== state.status) setState(next);
      };
      synth.addEventListener("voiceschanged", onVoicesChanged);
      return () => {
        synth.removeEventListener("voiceschanged", onVoicesChanged);
        stop();
      };
    },
    play() {
      if (state.status === "paused") {
        speak(state.index);
        return;
      }
      if (state.status !== "idle" || script.paragraphs.length === 0) return;
      voice = pickVoice(synth.getVoices(), script.locale);
      if (!voice) {
        setState({ status: "no-voice", locale: script.locale });
        return;
      }
      speak(0);
    },
    pause() {
      if (state.status !== "playing") return;
      const { index } = state;
      silence();
      setState({ status: "paused", index });
    },
    stop,
    setRate(next) {
      rate = next;
      if (state.status !== "playing") return;
      const { index } = state;
      silence();
      speak(index);
    },
  };
}
