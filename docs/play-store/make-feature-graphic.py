#!/usr/bin/env python3
"""Render the Google Play feature graphic (1024x500 PNG).

    python3 docs/play-store/make-feature-graphic.py

Needs Pillow and the Fraunces and Nunito variable fonts (the WonderLab web
fonts). Both have full Vietnamese coverage; the script checks every glyph and
every text box against the safe margin and exits non-zero on a problem.
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1024, 500
SCALE = 2  # draw at 2x, downsample once for smooth edges
SAFE = 56  # px kept clear on every side at 1x

CREAM = (250, 246, 238)
INDIGO = (30, 58, 95)
TERRACOTTA = (184, 74, 39)
SAND = (238, 226, 205)
GOLD = (232, 168, 64)

TITLE = "WonderLab"
TAGLINE_EN = "Science & Wonder at Every Level"
TAGLINE_VI = "Khoa học & Kỳ thú cho mọi lứa tuổi"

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


def draw_illustration(image: Image.Image, d: ImageDraw.ImageDraw) -> None:
    # A ringed planet, a small moon, and a few stars on the right.
    cx, cy, r = 822, 250, 104
    halo = 166
    d.ellipse([s(cx - halo), s(cy - halo), s(cx + halo), s(cy + halo)], fill=SAND)
    ring = [s(cx - 150), s(cy - 36), s(cx + 150), s(cy + 36)]
    d.arc(ring, 180, 360, fill=INDIGO, width=s(10))  # back half of the ring

    # Planet with bands clipped to its disc.
    planet = Image.new("RGB", image.size, TERRACOTTA)
    pd = ImageDraw.Draw(planet)
    for dy, w in ((-52, 12), (-10, 18), (36, 10)):
        pd.rectangle([0, s(cy + dy - w / 2), image.size[0], s(cy + dy + w / 2)], fill=(204, 102, 66))
    mask = Image.new("L", image.size, 0)
    ImageDraw.Draw(mask).ellipse([s(cx - r), s(cy - r), s(cx + r), s(cy + r)], fill=255)
    image.paste(planet, (0, 0), mask)

    d.arc(ring, 0, 180, fill=INDIGO, width=s(10))  # front half of the ring
    # Moon.
    mx, my, mr = 712, 122, 22
    d.ellipse([s(mx - mr), s(my - mr), s(mx + mr), s(my + mr)], fill=GOLD)
    # Stars.
    for x, y, size in ((920, 104, 14), (942, 380, 10), (676, 392, 12)):
        star(d, x, y, size)


def star(d: ImageDraw.ImageDraw, x: float, y: float, size: float) -> None:
    k = size * 0.28
    points = [
        (x, y - size), (x + k, y - k), (x + size, y), (x + k, y + k),
        (x, y + size), (x - k, y + k), (x - size, y), (x - k, y - k),
    ]
    d.polygon([(s(px), s(py)) for px, py in points], fill=INDIGO)


def main() -> None:
    title_font = load("Fraunces", 84, 800)
    en_font = load("Nunito", 34, 800)
    vi_font = load("Nunito", 30, 700)
    require_glyphs(title_font, TITLE)
    require_glyphs(en_font, TAGLINE_EN)
    require_glyphs(vi_font, TAGLINE_VI)

    image = Image.new("RGB", (s(WIDTH), s(HEIGHT)), CREAM)
    d = ImageDraw.Draw(image)
    draw_illustration(image, d)

    left = 72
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
        if x1 > s(620):  # planet halo starts at x=656
            sys.exit(f"{value!r} runs into the illustration: right edge {x1 / SCALE}")

    final = image.resize((WIDTH, HEIGHT), Image.LANCZOS)
    final.save(OUT, "PNG", optimize=True)
    for value, box in boxes:
        print(f"{value!r}: bbox {[round(v / SCALE) for v in box]}")
    print(f"Wrote {OUT} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
