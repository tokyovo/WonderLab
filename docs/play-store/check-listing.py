#!/usr/bin/env python3
"""Check the Play Store listing text and graphics in docs/play-store/.

Text: each field in store-listing-en-vi.md is a fenced block preceded by
`<!-- field: NAME max=N -->`. Play counts characters as Unicode code points,
which is what len() of an NFC-normalised Python str returns.

Graphics: the app icon, the feature graphic and the phone screenshots must be
PNGs of the sizes Play accepts. Each language has the same screenshots, 2 to 8 of
them, 9:16 and at least 1080x1920, which Play asks of a picture it may recommend,
up to 3840 px a side and 8 MB, with no alpha. The source, read on 2026-12-26, is
https://support.google.com/googleplay/android-developer/answer/9866151

Exits 1 if anything fails.
"""

from __future__ import annotations

import re
import sys
import unicodedata
from pathlib import Path

from PIL import Image

HERE = Path(__file__).parent
LISTING = HERE / "store-listing-en-vi.md"
FIELD = re.compile(r"<!-- field: (?P<name>[\w-]+) max=(?P<max>\d+) -->\n```text\n(?P<body>.*?)\n```", re.S)

EXACT_SIZES = {
    "app-icon-512.png": (512, 512),
    "feature-graphic-1024x500.png": (1024, 500),
}
LOCALES = ("en", "vi")
MAX_BYTES = 8 * 1024 * 1024


def check_text() -> bool:
    text = LISTING.read_text(encoding="utf-8")
    fields = list(FIELD.finditer(text))
    if not fields:
        print("no fields found", file=sys.stderr)
        return False
    ok_all = True
    for match in fields:
        body = match["body"]
        if unicodedata.normalize("NFC", body) != body:
            print(f"{match['name']}: not NFC-normalised", file=sys.stderr)
            ok_all = False
        count, limit = len(body), int(match["max"])
        ok = count <= limit
        ok_all &= ok
        print(f"{match['name']:<10} {count:>5} / {limit:<5} {'ok' if ok else 'OVER'}")
    return ok_all


def open_png(path: Path) -> Image.Image | None:
    if not path.is_file():
        print(f"{path.name}: missing", file=sys.stderr)
        return None
    image = Image.open(path)
    if image.format != "PNG" or image.mode not in ("RGB", "RGBA"):
        print(f"{path.name}: expected an RGB/RGBA PNG, got {image.format} {image.mode}", file=sys.stderr)
        return None
    return image


def check_graphics() -> bool:
    ok_all = True
    for name, size in EXACT_SIZES.items():
        image = open_png(HERE / name)
        ok = image is not None and image.size == size
        ok_all &= ok
        got = "x".join(map(str, image.size)) if image else "-"
        print(f"{name:<32} {got:>9}  {'ok' if ok else f'expected {size[0]}x{size[1]}'}")
    sets = {locale: sorted(path.name for path in (HERE / "screenshots" / locale).glob("*.png")) for locale in LOCALES}
    if len({tuple(names) for names in sets.values()}) != 1 or not 2 <= len(sets["en"]) <= 8:
        print(f"the languages need the same 2 to 8 screenshots, got {sets}", file=sys.stderr)
        ok_all = False
    for path in (HERE / "screenshots" / locale / name for locale, names in sets.items() for name in names):
        image = open_png(path)
        if image is None:
            ok_all = False
            continue
        w, h = image.size
        size = path.stat().st_size
        ok = image.mode == "RGB" and w * 16 == h * 9 and w >= 1080 and h <= 3840 and size <= MAX_BYTES
        ok_all &= ok
        print(f"{path.relative_to(HERE)!s:<32} {w}x{h}  {size // 1024:>4} KB  {'ok' if ok else 'NOT WHAT PLAY ASKS'}")
    return ok_all


def main() -> int:
    text_ok = check_text()
    graphics_ok = check_graphics()
    return 0 if text_ok and graphics_ok else 1


if __name__ == "__main__":
    sys.exit(main())
