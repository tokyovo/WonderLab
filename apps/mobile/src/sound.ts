// Plays the effects made by scripts/generate-sounds.mjs. A sound is a treat:
// if the phone cannot play it, the app carries on without a word.
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import badge from "../assets/sounds/badge.wav";
import tap from "../assets/sounds/tap.wav";
import win from "../assets/sounds/win.wav";

const SOURCES = { tap, win, badge } as const;
export type SoundName = keyof typeof SOURCES;

const players = new Map<SoundName, AudioPlayer>();

export function playSound(name: SoundName): void {
  try {
    const ready = players.get(name);
    if (ready) {
      void ready.seekTo(0).then(() => ready.play(), () => undefined);
      return;
    }
    const player = createAudioPlayer(SOURCES[name]);
    players.set(name, player);
    player.play();
  } catch {
    players.delete(name);
  }
}
