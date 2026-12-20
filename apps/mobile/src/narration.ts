import type { Locale, NarrationRate } from "@wonderlab/shared";

// The slice of expo-speech the narrator uses. Tests pass a fake; the app
// passes expo-speech itself (see listen-bar.tsx). Android has no pause, so
// narration is Listen / Stop, and Listen always starts from the top.
export type SpeakOptions = {
  readonly language: string;
  readonly rate: number;
  readonly voice?: string;
  readonly onDone: () => void;
  readonly onStopped: () => void;
  readonly onError: (error: unknown) => void;
};

export type SpeechEngine = {
  speak(text: string, options: SpeakOptions): void;
  stop(): void;
};

export type VoiceInfo = {
  readonly identifier: string;
  readonly language: string;
  readonly quality?: string;
};

export type NarrationScript = {
  readonly locale: Locale;
  readonly paragraphs: readonly string[];
  readonly voice?: string | undefined;
};

export type NarrationState =
  | { readonly status: "idle" }
  | { readonly status: "playing"; readonly index: number };

export const IDLE: NarrationState = { status: "idle" };

export const SPEECH_LANGUAGE: Record<Locale, string> = { en: "en-US", vi: "vi-VN" };

export type Narrator = {
  getState(): NarrationState;
  play(script: NarrationScript, rate: NarrationRate): void;
  stop(): void;
  setRate(rate: NarrationRate): void;
};

// Reads paragraphs one after another. Every speak call carries a generation
// number; stop, a new play, or a rate change bumps it, so callbacks from the
// cancelled utterance (Android fires onStopped/onDone after stop) are ignored
// and can never advance or re-highlight.
export function createNarrator(engine: SpeechEngine, onChange: (state: NarrationState) => void): Narrator {
  let state: NarrationState = IDLE;
  let generation = 0;
  let script: NarrationScript | null = null;
  let rate: NarrationRate = 1;

  function set(next: NarrationState) {
    state = next;
    onChange(next);
  }

  function speakFrom(index: number) {
    if (!script) return;
    const text = script.paragraphs[index];
    if (text === undefined) {
      script = null;
      set(IDLE);
      return;
    }
    const mine = ++generation;
    set({ status: "playing", index });
    engine.speak(text, {
      language: SPEECH_LANGUAGE[script.locale],
      rate,
      ...(script.voice ? { voice: script.voice } : {}),
      onDone: () => {
        if (mine === generation) speakFrom(index + 1);
      },
      onStopped: () => {
        if (mine === generation) halt();
      },
      onError: () => {
        if (mine === generation) halt();
      },
    });
  }

  function halt() {
    generation += 1;
    script = null;
    if (state.status !== "idle") set(IDLE);
  }

  return {
    getState: () => state,
    play(next, nextRate) {
      const wasPlaying = state.status === "playing";
      generation += 1;
      if (wasPlaying) engine.stop();
      script = next.paragraphs.length > 0 ? next : null;
      rate = nextRate;
      if (script) speakFrom(0);
      else if (wasPlaying) set(IDLE);
    },
    stop() {
      const wasPlaying = state.status === "playing";
      halt();
      if (wasPlaying) engine.stop();
    },
    setRate(nextRate) {
      if (nextRate === rate) return;
      rate = nextRate;
      if (state.status !== "playing") return;
      // Restart the current paragraph at the new speed.
      const { index } = state;
      generation += 1;
      engine.stop();
      speakFrom(index);
    },
  };
}

// Best installed voice for a locale: exact en-US / vi-VN first, then any
// voice in the language, preferring Enhanced quality. null means the device
// has no voice for it, and the reader shows an install hint.
export function pickVoice(voices: readonly VoiceInfo[], locale: Locale): VoiceInfo | null {
  const preferred = SPEECH_LANGUAGE[locale].toLowerCase();
  let best: VoiceInfo | null = null;
  let bestRank = -1;
  for (const voice of voices) {
    const lang = voice.language.replace(/_/g, "-").toLowerCase();
    if (lang !== locale && !lang.startsWith(`${locale}-`)) continue;
    const rank = (lang === preferred ? 2 : 0) + (voice.quality === "Enhanced" ? 1 : 0);
    if (rank > bestRank) {
      best = voice;
      bestRank = rank;
    }
  }
  return best;
}

export function speakingIndex(state: NarrationState): number | null {
  return state.status === "playing" ? state.index : null;
}
