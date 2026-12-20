import type { Topic } from "@wonderlab/shared";

export type ShareSize = "story" | "square";

export function shareDimensions(size: ShareSize): { width: number; height: number } {
  return size === "story" ? { width: 1080, height: 1920 } : { width: 1080, height: 1080 };
}

export async function renderShareCard(
  topic: Topic,
  size: ShareSize,
): Promise<Blob> {
  const { width, height } = shareDimensions(size);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas is unavailable");
  }
  ctx.fillStyle = "#f6f0e6";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#241c15";
  ctx.font = "700 64px Fraunces, serif";
  wrapText(ctx, topic.content.en.adult.title, 80, 160, width - 160, 76);
  ctx.font = "600 40px Nunito, sans-serif";
  ctx.fillStyle = "#3d5a80";
  wrapText(ctx, topic.content.vi.adult.title, 80, 320, width - 160, 52);
  const levels = [
    ["Kids", topic.content.en.kids.dek, topic.content.vi.kids.dek],
    ["Explorer", topic.content.en.explorer.dek, topic.content.vi.explorer.dek],
    ["Adult", topic.content.en.adult.dek, topic.content.vi.adult.dek],
    ["Deep Dive", topic.content.en.deep_dive.dek, topic.content.vi.deep_dive.dek],
  ] as const;
  let y = size === "story" ? 460 : 420;
  for (const [label, en, vi] of levels) {
    ctx.fillStyle = "#241c15";
    ctx.font = "800 36px Nunito, sans-serif";
    ctx.fillText(label, 80, y);
    ctx.font = "400 30px Nunito, sans-serif";
    wrapText(ctx, en, 80, y + 44, width - 160, 38);
    ctx.fillStyle = "#6d6258";
    wrapText(ctx, vi, 80, y + 120, width - 160, 38);
    y += size === "story" ? 320 : 150;
  }
  ctx.fillStyle = "#3d5a80";
  ctx.font = "800 32px Nunito, sans-serif";
  ctx.fillText("WonderLab", 80, height - 80);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) {
    throw new Error("Could not render share card");
  }
  return blob;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): void {
  const words = text.split(" ");
  let line = "";
  let cursor = y;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth) {
      ctx.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = next;
    }
  }
  if (line) ctx.fillText(line, x, cursor);
}

export async function shareOrDownload(blob: Blob, filename: string): Promise<void> {
  const file = new File([blob], filename, { type: "image/png" });
  const nav = navigator as Navigator & {
    share?: (data: ShareData) => Promise<void>;
    canShare?: (data: ShareData) => boolean;
  };
  if (nav.share && nav.canShare?.({ files: [file] })) {
    await nav.share({ files: [file], title: "WonderLab" });
    return;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
