#!/usr/bin/env python3
"""Render the Google Play feature graphic (1024x500 PNG).

    python3 docs/play-store/make-feature-graphic.py SOURCE_DIR

SOURCE_DIR is the screenshots folder of the artifact that the Maestro E2E run
uploads (Pixel 6 captures, 1080x2400). The lab pictures come from there.

Needs Pillow and the Fraunces and Nunito variable fonts (the WonderLab web
fonts). Both have full Vietnamese coverage; the script checks every glyph and
every text box against the safe margin and exits non-zero on a problem.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

WIDTH, HEIGHT = 1024, 500
SCALE = 2  # draw at 2x, downsample once for smooth edges
SAFE = 56  # px kept clear on every side at 1x

CREAM = (250, 246, 238)
INDIGO = (30, 58, 95)
TERRACOTTA = (184, 74, 39)

TITLE = "WonderLab"
TAGLINE_EN = "Guess it. Play it. Know it."
TAGLINE_VI = "Đoán. Chơi. Hiểu."

OUT = Path(__file__).with_name("feature-graphic-1024x500.png")


def font_path(family: str) -> str:
    result = subprocess.run(
        ["fc-match", "--format=%{file}", f"{family}:style=Regular"],
        capture_output=True,
        text=True,
        check=True,
    )
    path = result.stdout.strip()
    if family.lower().replace(" ", "") not in Path(path).name.lower():
        sys.exit(f"{family} is not installed (fc-match returned {path})")
    return path


def load(family: str, size: int, weight: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(font_path(family), size * SCALE)
    axes = font.get_variation_axes()
    font.set_variation_by_axes(
        [weight if axis["name"] in (b"Weight", "Weight") else axis["default"] for axis in axes]
    )
    return font


def require_glyphs(font: ImageFont.FreeTypeFont, text: str) -> None:
    from fontTools.ttLib import TTFont

    cmap = TTFont(font.path, fontNumber=0).getBestCmap()
    missing = sorted({ch for ch in text if ch != " " and ord(ch) not in cmap})
    if missing:
        sys.exit(f"{Path(font.path).name} lacks glyphs: {missing}")


def s(value: float) -> int:
    return round(value * SCALE)


# Lab pictures cut from the Android captures: file, box in the capture, then
# where the card's centre goes, its width and its tilt. The last lies on top.
LABS = (
    ("05-lab.png", (378, 640, 862, 1228), (884, 150, 200, 6)),
    ("18-popcorn.png", (72, 612, 1008, 1356), (842, 370, 268, 4)),
    ("20-fur.png", (240, 700, 880, 1330), (704, 236, 218, -6)),
)


def draw_labs(image: Image.Image, source_dir: Path) -> None:
    for name, box, (cx, cy, width, tilt) in LABS:
        picture = Image.open(source_dir / name).convert("RGB")
        if picture.size != (1080, 2400):
            sys.exit(f"{name}: expected 1080x2400, got {picture.size}")
        picture = picture.crop(box)
        height = round(width * picture.height / picture.width)
        edge = 7
        card = Image.new("RGBA", (s(width + 2 * edge), s(height + 2 * edge)))
        d = ImageDraw.Draw(card)
        d.rounded_rectangle([0, 0, card.width - 1, card.height - 1], radius=s(26), fill="white")
        mask = Image.new("L", (s(width), s(height)), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, mask.width - 1, mask.height - 1], radius=s(20), fill=255)
        card.paste(picture.resize(mask.size, Image.LANCZOS), (s(edge), s(edge)), mask)
        card = card.rotate(tilt, expand=True, resample=Image.BICUBIC)
        left, top = s(cx) - card.width // 2, s(cy) - card.height // 2
        shadow = Image.new("RGBA", image.size)
        shadow.paste((60, 44, 30, 90), (left, top + s(8)), card.getchannel("A"))
        image.paste((60, 44, 30), (0, 0), shadow.filter(ImageFilter.GaussianBlur(s(9))).getchannel("A"))
        image.paste(card, (left, top), card)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: make-feature-graphic.py SOURCE_DIR")
    title_font = load("Fraunces", 84, 800)
    en_font = load("Nunito", 34, 800)
    vi_font = load("Nunito", 30, 700)
    require_glyphs(title_font, TITLE)
    require_glyphs(en_font, TAGLINE_EN)
    require_glyphs(vi_font, TAGLINE_VI)

    image = Image.new("RGB", (s(WIDTH), s(HEIGHT)), CREAM)
    d = ImageDraw.Draw(image)
    draw_labs(image, Path(sys.argv[1]))

    left = 64
    boxes: list[tuple[str, tuple[int, int, int, int]]] = []

    def text(y: float, value: str, font: ImageFont.FreeTypeFont, fill: tuple[int, int, int]) -> float:
        d.text((s(left), s(y)), value, font=font, fill=fill, anchor="ls")
        box = d.textbbox((s(left), s(y)), value, font=font, anchor="ls")
        boxes.append((value, box))
        return box[3] / SCALE

    text(208, TITLE, title_font, INDIGO)
    # Accent rule under the title.
    d.rounded_rectangle([s(left + 2), s(236), s(left + 98), s(246)], radius=s(5), fill=TERRACOTTA)
    text(310, TAGLINE_EN, en_font, INDIGO)
    text(362, TAGLINE_VI, vi_font, TERRACOTTA)

    for value, (x0, y0, x1, y1) in boxes:
        if x0 < s(SAFE) or y0 < s(SAFE) or x1 > s(WIDTH - SAFE) or y1 > s(HEIGHT - SAFE):
            sys.exit(f"{value!r} leaves the safe area: {[v / SCALE for v in (x0, y0, x1, y1)]}")
        if x1 > s(585):  # the lab cards start at about x=600
            sys.exit(f"{value!r} runs into the lab pictures: right edge {x1 / SCALE}")

    final = image.resize((WIDTH, HEIGHT), Image.LANCZOS)
    final.save(OUT, "PNG", optimize=True)
    for value, box in boxes:
        print(f"{value!r}: bbox {[round(v / SCALE) for v in box]}")
    print(f"Wrote {OUT} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
