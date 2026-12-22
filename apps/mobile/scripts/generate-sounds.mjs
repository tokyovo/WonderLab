// Makes the app's sound effects from sine waves, so nobody else owns them.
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

function toWav(samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((value, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, value)) * 32767), i * 2));
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(RATE, 24);
  header.writeUInt32LE(RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

mkdirSync(OUT, { recursive: true });
for (const [name, notes] of Object.entries(SOUNDS)) {
  const wav = toWav(render(notes));
  writeFileSync(new URL(`${name}.wav`, OUT), wav);
  console.log(`${name}.wav ${wav.length} bytes`);
}
