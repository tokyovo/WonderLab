#!/usr/bin/env python3
"""Frame raw Android captures as 1080x1920 Google Play phone screenshots.

    python3 docs/play-store/make-screenshots.py SOURCE_DIR

SOURCE_DIR is the screenshots folder of the artifact that the Maestro E2E run
uploads (Pixel 6 captures, 1080x2400). Each slide keeps its capture's file
name, set in apps/mobile/.maestro. Play rejects phone screenshots longer than
2:1, so each capture is scaled down whole (status bar and nav bar included)
and placed in a 9:16 slide under a bilingual headline.

Needs Pillow and the Fraunces and Nunito fonts (the WonderLab web fonts, both
with full Vietnamese coverage). Every glyph and text box is checked; the
script exits non-zero on a missing glyph or text that would overflow.
"""

from __future__ import annotations

import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT_DIR = Path(__file__).with_name("screenshots")

WIDTH, HEIGHT = 1080, 1920
MARGIN = 72
PHONE_TOP = 352  # room for a one-line headline, the accent bar and a subline

CREAM = (250, 246, 238)
SAND = (238, 226, 205)
INDIGO = (30, 58, 95)
TERRACOTTA = (184, 74, 39)
FRAME = (30, 36, 48)


@dataclass(frozen=True)
class Slide:
    name: str
    headline: str
    subline: str
    headline_lang: str  # "en" or "vi": which language leads


# In store order. The first three show play, because most people see no more.
SLIDES = (
    Slide("05-lab.png",
          "Launch it. Did it fly?", "Phóng thử xem có bay không?", "en"),
    Slide("18-popcorn.png",
          "100 labs to play", "100 thí nghiệm để chơi", "en"),
    Slide("20-fur.png",
          "Touch it, pull it, hear it", "Chạm, kéo và lắng nghe", "en"),
    Slide("19-story.png",
          "Then find out why", "Rồi khám phá vì sao", "en"),
    Slide("07-reward.png",
          "Win stars and badges", "Giành sao và huy hiệu", "en"),
    Slide("02-home-en.png",
          "A new wonder every day", "Mỗi ngày một điều kỳ diệu mới", "en"),
    Slide("03-home-vi.png",
          "Chơi bằng tiếng Việt", "Play in Vietnamese or English", "vi"),
    Slide("21-penguins.png",
          "No ads. No accounts.", "Không quảng cáo. Không tài khoản.", "en"),
)


def font_file(family: str) -> str:
    path = subprocess.run(
        ["fc-match", "--format=%{file}", f"{family}:style=Regular"],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    if family.lower() not in Path(path).name.lower():
        sys.exit(f"{family} is not installed (fc-match returned {path})")
    return path


def load(family: str, size: int, weight: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(font_file(family), size)
    font.set_variation_by_axes(
        [weight if axis["name"] in (b"Weight", "Weight") else axis["default"]
         for axis in font.get_variation_axes()]
    )
    return font


def require_glyphs(font: ImageFont.FreeTypeFont, text: str) -> None:
    from fontTools.ttLib import TTFont

    cmap = TTFont(font.path, fontNumber=0).getBestCmap()
    missing = sorted({ch for ch in text if ch != " " and ord(ch) not in cmap})
    if missing:
        sys.exit(f"{Path(font.path).name} lacks glyphs {missing} for {text!r}")


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines: list[str] = []
    for word in text.split():
        trial = f"{lines[-1]} {word}" if lines else word
        if lines and draw.textlength(trial, font=font) <= width:
            lines[-1] = trial
        else:
            lines.append(word)
    return lines


def fit(draw: ImageDraw.ImageDraw, text: str, family: str, size: int, weight: int,
        width: int, max_lines: int) -> tuple[ImageFont.FreeTypeFont, list[str]]:
    while size >= 40:
        font = load(family, size, weight)
        lines = wrap(draw, text, font, width)
        if len(lines) <= max_lines and all(draw.textlength(l, font=font) <= width for l in lines):
            require_glyphs(font, text)
            return font, lines
        size -= 4
    sys.exit(f"Headline does not fit: {text!r}")


def rounded_mask(size: tuple[int, int], radius: int) -> Image.Image:
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], radius=radius, fill=255)
    return mask


def render(slide: Slide, source_dir: Path) -> Image.Image:
    capture = Image.open(source_dir / slide.name).convert("RGB")
    if capture.size != (1080, 2400):
        sys.exit(f"{slide.name}: expected 1080x2400, got {capture.size}")

    canvas = Image.new("RGB", (WIDTH, HEIGHT), CREAM)
    draw = ImageDraw.Draw(canvas)

    # Soft accent: a sand disc behind the phone.
    draw.ellipse([WIDTH // 2 - 620, 780, WIDTH // 2 + 620, 2020], fill=SAND)

    # Headline block, centred. Lines advance by measured glyph boxes so
    # diacritics above and descenders below never collide.
    text_width = WIDTH - 2 * MARGIN
    head_font, head_lines = fit(draw, slide.headline, "Fraunces", 70, 800, text_width, 2)
    sub_font, sub_lines = fit(draw, slide.subline, "Nunito", 42, 700, text_width, 2)
    center = WIDTH // 2
    y = 84
    for line in head_lines:
        draw.text((center, y), line, font=head_font, fill=INDIGO, anchor="ma")
        y = draw.textbbox((center, y), line, font=head_font, anchor="ma")[3] + 14
    y += 14
    draw.rounded_rectangle([center - 48, y, center + 48, y + 10], radius=5, fill=TERRACOTTA)
    y += 10 + 26
    for line in sub_lines:
        draw.text((center, y), line, font=sub_font, fill=TERRACOTTA, anchor="ma")
        y = draw.textbbox((center, y), line, font=sub_font, anchor="ma")[3] + 12
    text_bottom = y

    # Phone: the whole capture, scaled into a fixed slot so every slide lines
    # up, in a thin dark frame.
    bezel, radius = 14, 54
    top = PHONE_TOP
    if text_bottom > top - 28:
        sys.exit(f"{slide.name}: headline block runs into the phone ({text_bottom}px)")
    bottom_gap = 64
    screen_h = HEIGHT - top - bottom_gap - 2 * bezel
    screen_w = round(screen_h * capture.width / capture.height)
    screen = capture.resize((screen_w, screen_h), Image.LANCZOS)
    phone_w, phone_h = screen_w + 2 * bezel, screen_h + 2 * bezel
    left = (WIDTH - phone_w) // 2

    shadow = Image.new("L", (WIDTH, HEIGHT), 0)
    ImageDraw.Draw(shadow).rounded_rectangle(
        [left + 6, top + 24, left + phone_w + 6, top + phone_h + 24], radius=radius, fill=110)
    shadow = shadow.filter(ImageFilter.GaussianBlur(28))
    canvas.paste((60, 44, 30), (0, 0), shadow)

    body = Image.new("RGB", (phone_w, phone_h), FRAME)
    canvas.paste(body, (left, top), rounded_mask((phone_w, phone_h), radius))
    canvas.paste(screen, (left + bezel, top + bezel), rounded_mask(screen.size, radius - bezel))

    if top + phone_h > HEIGHT - 24 or left < MARGIN // 2:
        sys.exit(f"{slide.name}: phone does not fit ({left}, {top}, {phone_w}x{phone_h})")
    print(f"{slide.name}: headline {len(head_lines)} line(s) @ {head_font.size}px, text ends {text_bottom}px, "
          f"screen {screen_w}x{screen_h} at ({left + bezel}, {top + bezel})")
    return canvas


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: make-screenshots.py SOURCE_DIR")
    source_dir = Path(sys.argv[1])
    if not source_dir.is_dir():
        sys.exit(f"Source captures not found: {source_dir}")
    OUT_DIR.mkdir(exist_ok=True)
    for slide in SLIDES:
        image = render(slide, source_dir)
        image.save(OUT_DIR / slide.name, "PNG", optimize=True)
    print(f"Wrote {len(SLIDES)} screenshots to {OUT_DIR}")


if __name__ == "__main__":
    main()
