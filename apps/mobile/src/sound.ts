// Plays the effects made by scripts/generate-sounds.mjs. A sound is a treat:
// if the phone cannot play it, the app carries on without a word.
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import badge from "../assets/sounds/badge.wav";
import tap from "../assets/sounds/tap.wav";
import win from "../assets/sounds/win.wav";

const SOURCES = { tap, win, badge } as const;
export type SoundName = keyof typeof SOURCES;

const players = new Map<SoundName, AudioPlayer>();
// Sounds being started. A tap that lands meanwhile adds nothing to hear.
const starting = new Set<SoundName>();
let audioMode: Promise<void> | null = null;

// Until this is set, Android pauses the family's music for every sound. So
// nothing plays before it, or at all if it fails.
export function mixQuietly(): Promise<void> {
  audioMode ??= setAudioModeAsync({ interruptionMode: "mixWithOthers", playsInSilentMode: false });
  return audioMode;
}

export function playSound(name: SoundName): void {
  if (starting.has(name)) return;
  starting.add(name);
  start(name)
    .catch(() => players.delete(name))
    .finally(() => starting.delete(name));
}

async function start(name: SoundName): Promise<void> {
  await mixQuietly();
  let player = players.get(name);
  if (player) {
    await player.seekTo(0);
  } else {
    player = createAudioPlayer(SOURCES[name]);
    players.set(name, player);
  }
  player.play();
}
