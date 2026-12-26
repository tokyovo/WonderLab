#!/usr/bin/env python3
"""Render the Google Play feature graphic (1024x500 PNG).

    python3 docs/play-store/make-feature-graphic.py SOURCE_DIR

SOURCE_DIR is the folder capture-screens.cjs writes. The three pictures are cut
from its English screens, where they carry no words.

Needs Pillow and fontTools. The fonts are the app's own. The script checks every
glyph, and every text box against the safe margin, and exits non-zero on a
problem.
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).parent
FONTS = HERE.parents[1] / "apps/mobile/assets/fonts"
OUT = HERE / "feature-graphic-1024x500.png"

WIDTH, HEIGHT = 1024, 500
SCALE = 2  # draw at 2x, downsample once for smooth edges
SAFE = 56  # px kept clear on every side at 1x
CARDS_FROM = 560  # the pictures start here

# From apps/mobile/src/theme.ts.
PAPER = (255, 246, 229)
INK = (35, 28, 61)
ACCENT = (84, 56, 184)
SUN = (255, 201, 60)

TITLE = "WonderLab"
TAGLINE_EN = "Guess it. Play it. Know it."
TAGLINE_VI = "Đoán. Chơi. Hiểu."

# Pictures cut from the screens: file, box in the screen, then where the card's
# centre goes, its width and its tilt. The last lies on top.
CARDS = (
    ("penguins.png", (24, 344, 1056, 960), (846, 122, 290, 5)),
    ("popcorn.png", (24, 420, 860, 1150), (872, 360, 250, 4)),
    ("home.png", (190, 190, 1030, 800), (698, 262, 232, -6)),
)


def s(value: float) -> int:
    return round(value * SCALE)


def load(name: str, size: int, text: str) -> ImageFont.FreeTypeFont:
    from fontTools.ttLib import TTFont

    path = FONTS / name
    cmap = TTFont(path).getBestCmap()
    missing = sorted({ch for ch in text if ch != " " and ord(ch) not in cmap})
    if missing:
        sys.exit(f"{name} lacks glyphs: {missing}")
    return ImageFont.truetype(str(path), s(size))


def draw_cards(image: Image.Image, source_dir: Path) -> None:
    for name, box, (cx, cy, width, tilt) in CARDS:
        picture = Image.open(source_dir / "en" / name).convert("RGB")
        if picture.width != 1080:
            sys.exit(f"{name}: expected 1080 wide, got {picture.size}")
        picture = picture.crop(box)
        height = round(width * picture.height / picture.width)
        edge = 7
        card = Image.new("RGBA", (s(width + 2 * edge), s(height + 2 * edge)))
        ImageDraw.Draw(card).rounded_rectangle([0, 0, card.width - 1, card.height - 1], radius=s(26), fill="white")
        mask = Image.new("L", (s(width), s(height)), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, mask.width - 1, mask.height - 1], radius=s(20), fill=255)
        card.paste(picture.resize(mask.size, Image.LANCZOS), (s(edge), s(edge)), mask)
        card = card.rotate(tilt, expand=True, resample=Image.BICUBIC)
        left, top = s(cx) - card.width // 2, s(cy) - card.height // 2
        if left < s(CARDS_FROM):
            sys.exit(f"{name}: the picture starts at {left / SCALE}, over the words")
        shadow = Image.new("L", image.size, 0)
        shadow.paste(90, (left, top + s(7)), card.getchannel("A"))
        image.paste(INK, (0, 0), shadow.filter(ImageFilter.GaussianBlur(s(8))))
        image.paste(card, (left, top), card)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: make-feature-graphic.py SOURCE_DIR")
    image = Image.new("RGB", (s(WIDTH), s(HEIGHT)), PAPER)
    d = ImageDraw.Draw(image)
    # A yellow hill under the words, like the edge under the app's pictures.
    wave = [(x, s(424 - 70 * (x / image.width) ** 1.5 + 14 * math.sin(x / image.width * math.tau * 1.3))) for x in range(0, image.width + 1, 8)]
    d.polygon([*wave, (image.width, image.height), (0, image.height)], fill=SUN)
    draw_cards(image, Path(sys.argv[1]))

    for y, value, font, size, fill in (
        (212, TITLE, "Baloo2-ExtraBold.ttf", 92, INK),
        (284, TAGLINE_EN, "Nunito-Bold.ttf", 34, INK),
        (336, TAGLINE_VI, "Nunito-Bold.ttf", 34, ACCENT),
    ):
        face = load(font, size, value)
        d.text((s(64), s(y)), value, font=face, fill=fill, anchor="ls")
        x0, y0, x1, y1 = (v / SCALE for v in d.textbbox((s(64), s(y)), value, font=face, anchor="ls"))
        if x0 < SAFE or y0 < SAFE or y1 > HEIGHT - SAFE or x1 > CARDS_FROM - 8:
            sys.exit(f"{value!r} leaves its place: {(x0, y0, x1, y1)}")
        print(f"{value!r}: {round(x0)}-{round(x1)} x {round(y0)}-{round(y1)}")

    image.resize((WIDTH, HEIGHT), Image.LANCZOS).save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
