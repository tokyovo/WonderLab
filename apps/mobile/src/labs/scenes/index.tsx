import { TUNE_SCENES, type TuneScene } from "@wonderlab/shared";
import { Plain } from "./plain.tsx";
import type { Scene } from "./types.ts";

export { SCENE_H } from "./paint.tsx";

export const SCENES = Object.fromEntries(TUNE_SCENES.map((name) => [name, Plain])) as Record<TuneScene, Scene>;
