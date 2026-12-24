// Makes the app's sound effects from sine waves and noise, so nobody else owns them.
/* global Buffer */
// Run with `pnpm --filter @wonderlab/mobile sounds`.
import { mkdirSync, writeFileSync } from "node:fs";

const RATE = 22050;
const OUT = new URL("../assets/sounds/", import.meta.url);

// A note rings like a small bell: a sine with a quiet octave above it.
// at and length are in seconds, pitch in hertz.
const SOUNDS = {
  tap: [{ at: 0, length: 0.09, pitch: 660, level: 0.28 }],
  win: [
    { at: 0, length: 0.22, pitch: 659.25, level: 0.3 },
    { at: 0.1, length: 0.4, pitch: 987.77, level: 0.3 },
  ],
  badge: [
    { at: 0, length: 0.3, pitch: 523.25, level: 0.26 },
    { at: 0.12, length: 0.3, pitch: 659.25, level: 0.26 },
    { at: 0.24, length: 0.3, pitch: 783.99, level: 0.26 },
    { at: 0.36, length: 0.8, pitch: 1046.5, level: 0.3 },
  ],
};

function render(notes) {
  const seconds = Math.max(...notes.map((note) => note.at + note.length)) + 0.02;
  const samples = new Float64Array(Math.ceil(seconds * RATE));
  for (const { at, length, pitch, level } of notes) {
    const first = Math.round(at * RATE);
    for (let i = 0; i < length * RATE; i++) {
      const time = i / RATE;
      const attack = Math.min(1, time / 0.008);
      const decay = Math.exp((-5 * time) / length) * Math.min(1, (length - time) / 0.01);
      const wave = Math.sin(2 * Math.PI * pitch * time) + 0.25 * Math.sin(4 * Math.PI * pitch * time);
      samples[first + i] += level * attack * decay * wave;
    }
  }
  return samples;
}

function toWav(samples, rate = RATE) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((value, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, value)) * 32767), i * 2));
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

// Sounds for the labs. Each one starts soft and dies away by itself, so nothing
// loops and nothing can be left ringing. src/labs/lab-sound.ts plays them faster
// or slower to change the pitch, and says there which pitch each file has.
const TAU = 2 * Math.PI;

// The same numbers every run, so the files only change when this script does.
function dice(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make(rate, seconds, sampleAt) {
  return Float64Array.from({ length: Math.round(rate * seconds) }, (_, i) => sampleAt(i / rate));
}

// Lets through what lies around `pitch`. width is in hertz.
function band(samples, rate, pitch, width) {
  const w = (TAU * pitch) / rate;
  const alpha = Math.sin(w) * (width / (2 * pitch));
  const a0 = 1 + alpha;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return samples.map((x) => {
    const y = (alpha * (x - x2) + 2 * Math.cos(w) * y1 - (1 - alpha) * y2) / a0;
    [x2, x1, y2, y1] = [x1, x, y1, y];
    return y;
  });
}
const noise = (rate, seconds, seed) => {
  const next = dice(seed);
  return make(rate, seconds, () => next() * 2 - 1);
};
const add = (...parts) => parts[0].map((_, i) => parts.reduce((sum, part) => sum + (part[i] ?? 0), 0));
const shape = (samples, rate, gain) => samples.map((value, i) => value * gain(i / rate));

// A note built from its overtones. loud(frequency, k, time) is the strength of
// overtone k. bend(time) moves the pitch: 1 is the plain note.
function note(rate, seconds, pitch, loud, bend = () => 1) {
  let turn = 0;
  const top = Math.floor((rate * 0.45) / (pitch * 1.1));
  return make(rate, seconds, (time) => {
    turn += (TAU * pitch * bend(time)) / rate;
    let sum = 0;
    for (let k = 1; k <= top; k++) sum += loud(pitch * k, k, time) * Math.sin(k * turn + k * k * 0.7);
    return sum;
  });
}
const near = (frequency, centre, width) => Math.exp(-(((frequency - centre) / width) ** 2));
// Small speakers lose the bottom, so low notes lean on their overtones.
const lift = (frequency) => frequency / (frequency + 500);
const swell = (seconds, rise, fall) => (time) =>
  (time < rise ? 0.5 - 0.5 * Math.cos((Math.PI * time) / rise) : 1) * Math.min(1, (seconds - time) / fall) ** 2;

// A short ring for each entry of [start, pitch, sweep, ring time, level].
const blips = (rate, seconds, list) =>
  make(rate, seconds, (time) =>
    list.reduce((sum, [at, pitch, sweep, ring, level]) => {
      const t = time - at;
      if (t < 0 || t > ring * 9) return sum;
      const wave = Math.sin(TAU * (pitch * t + (sweep * t * t) / 2));
      return sum + level * Math.min(1, t / 0.003) * Math.exp(-t / ring) * wave;
    }, 0),
  );
const bell = (at, pitch, ring, level = 1) => [
  [at, pitch, 0, ring, level],
  [at, pitch * 2, 0, ring * 0.6, level * 0.4],
  [at, pitch * 3, 0, ring * 0.35, level * 0.2],
];
const wood = (at, pitch, level = 1) => [
  [at, pitch, 0, 0.018, level],
  [at, pitch * 1.6, 0, 0.012, level * 0.7],
  [at, pitch * 2.7, 0, 0.006, level * 0.4],
];
const scatter = (count, seconds, seed, one) => {
  const next = dice(seed);
  return Array.from({ length: count }, (_, i) => one((i / count) * seconds + next() * 0.05, next));
};
const pluck = (pitch, seconds) => (rate) =>
  shape(note(rate, seconds, pitch, (f, k, t) => (lift(f) / k ** 0.9) * Math.exp(-t * (1.2 + k * 0.35))), rate, swell(seconds, 0.012, 0.25));
const glide = (seconds, from, to) => (time) => from + (to - from) * Math.sin((Math.PI * time) / seconds);

const LAB = {
  // how-music-makes-sound: a plucked string.
  "string-40": [8000, pluck(40, 0.9)],
  "string-160": [8000, pluck(160, 1)],
  "string-440": [11025, pluck(440, 0.9)],
  // why-do-cats-purr: one throat. Slow puffs purr, faster ones talk, fast ones mew.
  "purr-30": [8000, (rate) => {
    const next = dice(3);
    const puffs = Array.from({ length: 30 }, (_, i) => i / 30).flatMap((at) =>
      [[340, 0.007, 1], [720, 0.005, 0.7], [1350, 0.003, 0.4]].map(([pitch, ring, level]) => [at, pitch * (0.96 + next() * 0.08), 0, ring, level * (0.8 + next() * 0.4)]),
    );
    return shape(blips(rate, 1, puffs), rate, swell(1, 0.12, 0.4));
  }],
  "voice-120": [8000, (rate) =>
    shape(note(rate, 0.9, 120, (f) => near(f, 500, 260) + 0.6 * near(f, 1050, 260) + 0.2 * near(f, 2500, 400) + 0.08, (t) => 1 + 0.008 * Math.sin(TAU * 5 * t)), rate, swell(0.9, 0.06, 0.4))],
  "mew-380": [11025, (rate) => {
    const open = glide(0.7, 650, 1350);
    return shape(note(rate, 0.7, 380, (f, k, t) => near(f, open(t), 420) + 0.25 / k, glide(0.7, 0.96, 1.03)), rate, swell(0.7, 0.09, 0.4));
  }],
  // how-whales-talk: a ship's engine and a humpback.
  "ship-50": [8000, (rate) =>
    shape(note(rate, 0.95, 50, (f, k) => (lift(f) / k ** 0.7) * near(f, 200, 600)), rate, (t) => swell(0.95, 0.1, 0.5)(t) * (0.75 + 0.25 * Math.sin(TAU * 6 * t)))],
  "whale-220": [8000, (rate) =>
    shape(note(rate, 1, 220, (_, k) => [0, 1, 0.55, 0.3, 0.1][k] ?? 0, glide(1, 0.95, 1.03)), rate, (t) => swell(1, 0.12, 0.6)(t) * (0.9 + 0.1 * Math.sin(TAU * 7 * t)))],
  // singing-sand-dunes: a boom, a hum and a squeak, each with a little hiss.
  "dune-80": [8000, (rate) =>
    shape(add(note(rate, 1.05, 80, (f, k) => lift(f) / k ** 0.8 * near(f, 240, 700)), band(noise(rate, 1.05, 5), rate, 2200, 1500).map((v) => v * 0.35)), rate, (t) => swell(1.05, 0.1, 0.5)(t) * (0.82 + 0.18 * Math.sin(TAU * 3 * t)))],
  "dune-320": [8000, (rate) =>
    shape(add(note(rate, 0.8, 320, (_, k) => 1 / k ** 1.4), band(noise(rate, 0.8, 6), rate, 2600, 1500).map((v) => v * 0.3)), rate, (t) => swell(0.8, 0.06, 0.4)(t) * (0.85 + 0.15 * Math.sin(TAU * 4 * t)))],
  "squeak-900": [11025, (rate) =>
    shape(add(note(rate, 0.6, 900, (_, k) => 1 / k ** 1.5, glide(0.6, 0.97, 1.02)), band(noise(rate, 0.6, 7), rate, 3800, 1500).map((v) => v * 0.3)), rate, swell(0.6, 0.03, 0.35))],
  // why-we-dream: one soft beat for each brain wave.
  "beat-slow": [8000, (rate) => blips(rate, 1, [0, 0.4, 0.8].flatMap((at) => [[at, 700, 0, 0.045, 1], [at, 1400, 0, 0.02, 0.3]]))],
  "beat-fast": [8000, (rate) => shape(blips(rate, 0.85, Array.from({ length: 13 }, (_, i) => [i / 15, 800, 0, 0.014, 1])), rate, (t) => Math.min(1, (0.85 - t) / 0.4))],
  // why-do-earthquakes-happen: a toy block knocks once for each shake.
  "knock-slow": [8000, (rate) => blips(rate, 1.1, [0, 0.5, 1].flatMap((at) => wood(at, 760)))],
  "knock-fast": [8000, (rate) => shape(blips(rate, 0.85, [0, 1, 2, 3, 4].flatMap((i) => wood(i / 6, 820))), rate, (t) => Math.min(1, (0.85 - t) / 0.4))],
  // The two light labs: a glass note.
  "glass-500": [8000, (rate) => blips(rate, 1, bell(0, 500, 0.24))],

  plop: [11025, (rate) => blips(rate, 0.17, [[0, 420, 5200, 0.028, 1], [0.05, 700, 6000, 0.014, 0.35]])],
  sink: [8000, (rate) => blips(rate, 0.7, [[0, 520, 2600, 0.04, 1], [0.13, 460, 2400, 0.04, 0.85], [0.27, 390, 2100, 0.045, 0.7], [0.42, 330, 1800, 0.05, 0.5]])],
  splash: [11025, (rate) => add(shape(band(noise(rate, 0.42, 11), rate, 1500, 1800), rate, (t) => Math.min(1, t / 0.015) * Math.exp(-t / 0.09)), blips(rate, 0.42, [[0.06, 600, 4000, 0.03, 0.4], [0.16, 800, 4500, 0.025, 0.3]]))],
  fizz: [8000, (rate) => blips(rate, 0.65, scatter(26, 0.5, 12, (at, next) => [at, 800 + next() * 1700, 6000, 0.008, 0.4 + next() * 0.6]))],
  pop: [11025, (rate) => blips(rate, 0.1, [[0, 950, -9000, 0.016, 1], [0, 2100, -9000, 0.005, 0.5]])],
  pops: [8000, (rate) => blips(rate, 0.85, scatter(9, 0.72, 13, (at, next) => [at, 750 + next() * 600, -8000, 0.014, 0.55 + next() * 0.45]))],
  rumble: [8000, (rate) => {
    const air = noise(rate, 1.4, 14);
    return shape(add(band(air, rate, 180, 160), band(air, rate, 420, 400), band(air, rate, 1000, 900).map((v) => v * 0.4)), rate, swell(1.4, 0.25, 1));
  }],
  puff: [8000, (rate) => shape(band(noise(rate, 0.6, 15), rate, 900, 900), rate, (t) => Math.min(1, t / 0.03) * Math.exp(-t / 0.13))],
  swish: [11025, (rate) => {
    const air = noise(rate, 0.32, 16);
    const hump = (centre) => (t) => near(t, centre, 0.07);
    return add(shape(band(air, rate, 900, 700), rate, hump(0.1)), shape(band(air, rate, 1800, 1000), rate, hump(0.18)));
  }],
  tock: [11025, (rate) => blips(rate, 0.14, wood(0, 620))],
  card: [11025, (rate) => add(blips(rate, 0.09, wood(0, 980)), shape(band(noise(rate, 0.09, 17), rate, 3000, 2500), rate, (t) => Math.min(1, t / 0.003) * Math.exp(-t / 0.01)))],
  step: [11025, (rate) => blips(rate, 0.26, [[0, 440, 0, 0.055, 1], [0, 1760, 0, 0.015, 0.3]])],
  chime: [8000, (rate) => blips(rate, 0.6, bell(0, 659.25, 0.12))],
  right: [8000, (rate) => blips(rate, 0.6, [...bell(0, 493.88, 0.08, 0.9), ...bell(0.12, 659.25, 0.11)])],
  wrong: [8000, (rate) => blips(rate, 0.45, [[0, 392, 0, 0.05, 1], [0, 784, 0, 0.03, 0.3], [0.15, 329.63, 0, 0.06, 1], [0.15, 659.26, 0, 0.03, 0.3]])],
  boing: [8000, (rate) => {
    let turn = 0;
    return make(rate, 0.5, (t) => {
      turn += (TAU * (330 + 90 * Math.exp(-t * 4) * Math.sin(TAU * 13 * t) + 160 * t)) / rate;
      return Math.min(1, t / 0.005) * Math.exp(-t / 0.12) * (Math.sin(turn) + 0.4 * Math.sin(2 * turn));
    });
  }],
  heart: [8000, (rate) => blips(rate, 0.5, [0, 0.22].flatMap((at, i) => [[at, 145, 0, 0.03, 0.6 - i * 0.15], [at, 290, 0, 0.03, 1 - i * 0.25], [at, 580, 0, 0.022, 0.8 - i * 0.2]]))],
  buzz: [8000, (rate) => shape(note(rate, 0.5, 250, (_, k) => 1 / k), rate, (t) => swell(0.5, 0.03, 0.15)(t) * (0.65 + 0.35 * Math.sin(TAU * 13 * t)))],
};

// Every lab sound is made about equally loud to the ear: the loudest tenth of
// a second, weighed the way ears weigh pitch (roughly, by losing the bottom).
const EVEN = 0.1;
const PEAK = 0.8;
function level(samples, rate) {
  let low = 0;
  const heard = samples.map((value) => {
    low += (1 - Math.exp((-TAU * 500) / rate)) * (value - low);
    return value - low;
  });
  const span = Math.min(heard.length, Math.round(rate / 10));
  let sum = 0;
  let most = 0;
  heard.forEach((value, i) => {
    sum += value * value - (i >= span ? heard[i - span] ** 2 : 0);
    most = Math.max(most, sum / span);
  });
  const peak = samples.reduce((top, value) => Math.max(top, Math.abs(value)), 0);
  const gain = Math.min(EVEN / Math.sqrt(most), PEAK / peak);
  // The last 10 ms fade to nothing, so no file ends with a click.
  return samples.map((value, i) => value * gain * Math.min(1, (samples.length - 1 - i) / (rate / 100)));
}

mkdirSync(OUT, { recursive: true });
function save(name, wav) {
  writeFileSync(new URL(`${name}.wav`, OUT), wav);
  console.log(`${name}.wav ${wav.length} bytes`);
  return wav.length;
}
for (const [name, notes] of Object.entries(SOUNDS)) save(name, toWav(render(notes)));
let total = 0;
for (const [name, [rate, render]] of Object.entries(LAB)) total += save(`lab-${name}`, toWav(level(render(rate), rate), rate));
console.log(`lab sounds: ${total} bytes`);
