// Small pictures for the cards in the list, made from the photos with ffmpeg.
// It is a program on the computer that seeds, so the app and the Worker gain
// nothing to carry.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

const WIDTH = 360;
const AIM_BYTES = 12 * 1024;
// ffmpeg's scale for JPEG, best first. Past the last one a photo falls apart.
const QUALITIES = [4, 6, 8, 10, 13, 18] as const;

export type CoverJob = { readonly photo: string; readonly cover: string };

// The best quality that fits, or the smallest file when none does.
export function bestFit(sizes: readonly number[], aim = AIM_BYTES): number {
  const fits = sizes.findIndex((size) => size <= aim);
  return fits === -1 ? sizes.indexOf(Math.min(...sizes)) : fits;
}

async function makeCover({ photo, cover }: CoverJob, tool: string): Promise<number> {
  const dir = await mkdtemp(join(tmpdir(), "cover-"));
  try {
    const files = QUALITIES.map((quality) => join(dir, `${quality}.jpg`));
    const outputs = QUALITIES.flatMap((quality, at) => ["-vf", `scale=${WIDTH}:-2:flags=lanczos`, "-frames:v", "1", "-map_metadata", "-1", "-q:v", String(quality), files[at]!]);
    await run(tool, ["-v", "error", "-threads", "1", "-i", photo, ...outputs]).catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") throw new Error(`The small pictures for cards need ${tool}, and it is not on this computer. Install it (apt install ffmpeg, or brew install ffmpeg) and seed again. Nothing was written.`);
      throw new Error(`No small picture could be made from ${photo}: ${error.message}`);
    });
    const made = await Promise.all(files.map((file) => readFile(file)));
    const chosen = made[bestFit(made.map((bytes) => bytes.length))]!;
    await writeFile(cover, chosen);
    return chosen.length;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

// Returns the size of each cover, in the order of the jobs.
export async function makeCovers(jobs: readonly CoverJob[], tool = "ffmpeg"): Promise<number[]> {
  const sizes: number[] = [];
  let next = 0;
  const work = async () => {
    for (let at = next++; at < jobs.length; at = next++) sizes[at] = await makeCover(jobs[at]!, tool);
  };
  await Promise.all(Array.from({ length: Math.ceil(availableParallelism() / 2) }, work));
  return sizes;
}
