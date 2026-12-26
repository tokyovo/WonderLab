#!/usr/bin/env python3
"""Frame raw screens as 1080x1920 Google Play phone screenshots, EN and VI.

    python3 docs/play-store/make-screenshots.py SOURCE_DIR

SOURCE_DIR holds en/NAME.png and vi/NAME.png as capture-screens.cjs writes
them: real screens, 1080 wide. Each is scaled down whole under a headline in
its own language, with the other language on the line below. The words may take
no more than a fifth of the picture, and no phone is drawn around the screen:
Google recommends both.

Needs Pillow and fontTools. The fonts are the app's own. Every glyph and text
box is checked; the script exits non-zero on a missing glyph or text that would
overflow.
"""

from __future__ import annotations

import math
import sys
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).parent
OUT_DIR = HERE / "screenshots"
FONTS = HERE.parents[1] / "apps/mobile/assets/fonts"
HEADLINE_FONT = FONTS / "Baloo2-ExtraBold.ttf"
SUBLINE_FONT = FONTS / "Nunito-Bold.ttf"

WIDTH, HEIGHT = 1080, 1920
MARGIN = 64
SCREEN_TOP = 336
SCREEN_BOTTOM = HEIGHT - 56
TEXT_LIMIT = HEIGHT // 5

# From apps/mobile/src/theme.ts.
PAPER = (255, 246, 229)
INK = (35, 28, 61)
ACCENT = (84, 56, 184)
SPACE, EMBER, SKY, FOREST, BERRY, OCEAN, SUN = (
    (155, 123, 255), (255, 138, 76), (95, 176, 255), (92, 203, 95),
    (240, 107, 168), (53, 194, 240), (255, 201, 60),
)


@dataclass(frozen=True)
class Slide:
    source: str
    en: str
    vi: str
    hill: tuple[int, int, int]


# In store order. The first ones show play, because most people see no more.
SLIDES = (
    Slide("rocket", "Launch it. Did it fly?", "Phóng thử xem có bay không?", SPACE),
    Slide("popcorn", "100 labs to play", "100 thí nghiệm để chơi", EMBER),
    Slide("home", "A wonder for every day", "Mỗi ngày một điều kỳ diệu", SUN),
    Slide("story", "Then find out why", "Rồi khám phá vì sao", SKY),
    Slide("article", "Read as deep as you like", "Đọc sâu tới đâu tùy bạn", FOREST),
    Slide("badges", "Win stars and badges", "Giành sao và huy hiệu", SUN),
    Slide("path", "Twelve learning paths", "Mười hai lộ trình học", BERRY),
    Slide("penguins", "No ads. No accounts.", "Không quảng cáo. Không tài khoản.", OCEAN),
)


def require_glyphs(path: Path, text: str) -> None:
    from fontTools.ttLib import TTFont

    cmap = TTFont(path).getBestCmap()
    missing = sorted({ch for ch in text if ch != " " and ord(ch) not in cmap})
    if missing:
        sys.exit(f"{path.name} lacks glyphs {missing} for {text!r}")


def one_line(draw: ImageDraw.ImageDraw, text: str, path: Path, size: int, smallest: int) -> ImageFont.FreeTypeFont:
    require_glyphs(path, text)
    while size >= smallest:
        font = ImageFont.truetype(str(path), size)
        if draw.textlength(text, font=font) <= WIDTH - 2 * MARGIN:
            return font
        size -= 2
    sys.exit(f"Does not fit on one line: {text!r}")


def rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    """A smooth-edged mask, drawn four times as large."""
    big = Image.new("L", (size[0] * 4, size[1] * 4), 0)
    ImageDraw.Draw(big).rounded_rectangle([0, 0, big.width - 1, big.height - 1], radius=radius * 4, fill=255)
    return big.resize(size, Image.LANCZOS)


def background(hill: tuple[int, int, int]) -> Image.Image:
    """Cream paper with one wavy hill, like the edge under the app's pictures."""
    big = Image.new("RGB", (WIDTH * 2, HEIGHT * 2), PAPER)
    wave = [(x, 2 * (900 + 46 * math.sin(x / big.width * math.tau * 0.9 + 0.6))) for x in range(0, big.width + 1, 8)]
    ImageDraw.Draw(big).polygon([*wave, (big.width, big.height), (0, big.height)], fill=hill)
    return big.resize((WIDTH, HEIGHT), Image.LANCZOS)


def render(slide: Slide, locale: str, source_dir: Path) -> Image.Image:
    source = source_dir / locale / f"{slide.source}.png"
    capture = Image.open(source).convert("RGB")
    if capture.width != 1080:
        sys.exit(f"{source}: expected 1080 wide, got {capture.size}")
    headline, subline = (slide.en, slide.vi) if locale == "en" else (slide.vi, slide.en)

    canvas = background(slide.hill)
    draw = ImageDraw.Draw(canvas)
    head = one_line(draw, headline, HEADLINE_FONT, 88, 56)
    sub = one_line(draw, subline, SUBLINE_FONT, 44, 36)
    draw.text((WIDTH // 2, 168), headline, font=head, fill=INK, anchor="ms")
    draw.text((WIDTH // 2, 256), subline, font=sub, fill=ACCENT, anchor="ms")
    top = draw.textbbox((WIDTH // 2, 168), headline, font=head, anchor="ms")[1]
    bottom = draw.textbbox((WIDTH // 2, 256), subline, font=sub, anchor="ms")[3]
    if top < 40 or bottom > SCREEN_TOP - 32 or SCREEN_TOP > TEXT_LIMIT:
        sys.exit(f"{locale}/{slide.source}: words at {top}-{bottom}px do not fit above the screen")

    # The whole screen, with a white paper edge like a card in the app.
    edge, radius = 10, 52
    height = SCREEN_BOTTOM - SCREEN_TOP - 2 * edge
    width = round(height * capture.width / capture.height)
    left = (WIDTH - width) // 2
    if left - edge < 24:
        sys.exit(f"{locale}/{slide.source}: the screen is too wide ({width}px)")
    card = (width + 2 * edge, height + 2 * edge)
    shadow = Image.new("L", (WIDTH, HEIGHT), 0)
    shadow.paste(90, (left - edge, SCREEN_TOP + 14), rounded_mask(card, radius + edge))
    canvas.paste(INK, (0, 0), shadow.filter(ImageFilter.GaussianBlur(20)))
    canvas.paste((255, 255, 255), (left - edge, SCREEN_TOP), rounded_mask(card, radius + edge))
    canvas.paste(capture.resize((width, height), Image.LANCZOS), (left, SCREEN_TOP + edge), rounded_mask((width, height), radius))
    print(f"{locale}/{slide.source}: headline {head.size}px, second line {sub.size}px, screen {width}x{height}")
    return canvas


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: make-screenshots.py SOURCE_DIR")
    source_dir = Path(sys.argv[1])
    for locale in ("en", "vi"):
        (OUT_DIR / locale).mkdir(parents=True, exist_ok=True)
        for number, slide in enumerate(SLIDES, 1):
            render(slide, locale, source_dir).save(OUT_DIR / locale / f"{number:02}-{slide.source}.png", "PNG", optimize=True)
    print(f"Wrote {2 * len(SLIDES)} screenshots to {OUT_DIR}")


if __name__ == "__main__":
    main()
