// Plays lab cues with expo-audio. Three native players are shared by every
// sound and freed when the lab closes. As in sound.ts, a phone that cannot play
// a sound just stays quiet.
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import beatFast from "../../assets/sounds/lab-beat-fast.wav";
import beatSlow from "../../assets/sounds/lab-beat-slow.wav";
import boing from "../../assets/sounds/lab-boing.wav";
import buzz from "../../assets/sounds/lab-buzz.wav";
import card from "../../assets/sounds/lab-card.wav";
import chime from "../../assets/sounds/lab-chime.wav";
import dune320 from "../../assets/sounds/lab-dune-320.wav";
import dune80 from "../../assets/sounds/lab-dune-80.wav";
import fizz from "../../assets/sounds/lab-fizz.wav";
import glass500 from "../../assets/sounds/lab-glass-500.wav";
import heart from "../../assets/sounds/lab-heart.wav";
import knockFast from "../../assets/sounds/lab-knock-fast.wav";
import knockSlow from "../../assets/sounds/lab-knock-slow.wav";
import mew380 from "../../assets/sounds/lab-mew-380.wav";
import plop from "../../assets/sounds/lab-plop.wav";
import pop from "../../assets/sounds/lab-pop.wav";
import pops from "../../assets/sounds/lab-pops.wav";
import puff from "../../assets/sounds/lab-puff.wav";
import purr30 from "../../assets/sounds/lab-purr-30.wav";
import right from "../../assets/sounds/lab-right.wav";
import rumble from "../../assets/sounds/lab-rumble.wav";
import ship50 from "../../assets/sounds/lab-ship-50.wav";
import sink from "../../assets/sounds/lab-sink.wav";
import splash from "../../assets/sounds/lab-splash.wav";
import squeak900 from "../../assets/sounds/lab-squeak-900.wav";
import step from "../../assets/sounds/lab-step.wav";
import string160 from "../../assets/sounds/lab-string-160.wav";
import string40 from "../../assets/sounds/lab-string-40.wav";
import string440 from "../../assets/sounds/lab-string-440.wav";
import swish from "../../assets/sounds/lab-swish.wav";
import tock from "../../assets/sounds/lab-tock.wav";
import voice120 from "../../assets/sounds/lab-voice-120.wav";
import whale220 from "../../assets/sounds/lab-whale-220.wav";
import wrong from "../../assets/sounds/lab-wrong.wav";
import { mixQuietly } from "../sound.ts";
import type { Cue, LabSoundName } from "./lab-sound.ts";
import type { SoundOut } from "./lab-sound-desk.ts";

const FILES: Record<LabSoundName, number> = {
  "string-40": string40, "string-160": string160, "string-440": string440, "purr-30": purr30, "voice-120": voice120,
  "mew-380": mew380, "ship-50": ship50, "whale-220": whale220, "dune-80": dune80, "dune-320": dune320,
  "squeak-900": squeak900, "beat-slow": beatSlow, "beat-fast": beatFast, "knock-slow": knockSlow,
  "knock-fast": knockFast, "glass-500": glass500, plop, sink, splash, fizz, pop, pops, rumble, puff, swish, tock,
  card, step, chime, right, wrong, boing, heart, buzz,
};

const PLAYERS = 3;
// Stopping dead makes a click, so a sound drops away in these steps.
const FADE = [0.55, 0.25, 0.08, 0];
const FADE_STEP_MS = 22;

type Slot = {
  readonly player: AudioPlayer;
  sound: LabSoundName;
  volume: number;
  ringing: boolean;
  // Goes up with every start and stop, so work for an older sound gives up.
  turn: number;
};
let slots: Slot[] = [];
// Goes up on hush and close. A sound still waiting for the phone then never starts.
let era = 0;
let speaking = false;

export const labSoundOut: SoundOut & { readonly close: () => void } = {
  play(cue) {
    if (speaking) return;
    start(cue).catch(() => undefined);
  },
  hush() {
    era += 1;
    slots.forEach(fade);
  },
  close() {
    labSoundOut.hush();
    const old = slots;
    slots = [];
    // remove() alone leaves the Android player alive until memory is cleaned.
    setTimeout(() => old.forEach(({ player }) => quietly(() => player.release())), FADE.length * FADE_STEP_MS + 30);
  },
};

// "Read to me" goes first. Lab sounds stop and stay away until it is done.
export function setSpeaking(on: boolean): void {
  speaking = on;
  if (on) labSoundOut.hush();
}

function quietly(work: () => void) {
  try {
    work();
  } catch {
    // The phone took the player away. There is nothing left to stop.
  }
}

async function start(cue: Cue): Promise<void> {
  const mine = era;
  await mixQuietly();
  if (mine !== era || speaking) return;
  // A new note takes over from the old one. Short effects may overlap.
  if (cue.lasts !== null) slots.forEach(fade);
  const slot = take(cue.sound);
  const turn = ++slot.turn;
  const { player } = slot;
  try {
    player.pause();
    if (slot.sound !== cue.sound) {
      player.replace(FILES[cue.sound]);
      slot.sound = cue.sound;
    }
    player.shouldCorrectPitch = false;
    player.setPlaybackRate(cue.speed);
    player.volume = cue.volume;
    slot.volume = cue.volume;
    slot.ringing = true;
    await player.seekTo(0);
    if (turn === slot.turn) player.play();
  } catch {
    slots = slots.filter((one) => one !== slot);
    quietly(() => player.release());
  }
}

// The player that already holds this sound and is quiet, a new one, or the one
// that has been quiet longest.
function take(sound: LabSoundName): Slot {
  const newest = slots[slots.length - 1];
  let slot = slots.find((one) => one.sound === sound && one !== newest);
  if (!slot && slots.length < PLAYERS) {
    slot = { player: createAudioPlayer(FILES[sound], { updateInterval: 60_000 }), sound, volume: 0, ringing: false, turn: 0 };
  }
  slot ??= slots[0] as Slot;
  slots = [...slots.filter((one) => one !== slot), slot];
  return slot;
}

function fade(slot: Slot) {
  if (!slot.ringing) return;
  slot.ringing = false;
  const turn = ++slot.turn;
  FADE.forEach((share, i) =>
    setTimeout(() => {
      if (turn !== slot.turn) return;
      quietly(() => {
        slot.player.volume = slot.volume * share;
        if (share === 0) slot.player.pause();
      });
    }, i * FADE_STEP_MS),
  );
}
