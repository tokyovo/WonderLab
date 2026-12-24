#!/usr/bin/env python3
"""Check the Play Store listing text and graphics in docs/play-store/.

Text: each field in store-listing-en-vi.md is a fenced block preceded by
`<!-- field: NAME max=N -->`. Play counts characters as Unicode code points,
which is what len() of an NFC-normalised Python str returns.

Graphics: the app icon, the feature graphic and the five phone screenshots
must be PNGs of the sizes Play accepts. Phone screenshots need each side
between 320 and 3840 px and the long side at most twice the short side.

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
SCREENSHOTS = (
    "05-lab.png",
    "18-popcorn.png",
    "20-fur.png",
    "19-story.png",
    "07-reward.png",
    "02-home-en.png",
    "03-home-vi.png",
    "21-penguins.png",
)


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
    for name in SCREENSHOTS:
        image = open_png(HERE / "screenshots" / name)
        if image is None:
            ok_all = False
            continue
        w, h = image.size
        ratio = max(w, h) / min(w, h)
        ok = all(320 <= side <= 3840 for side in (w, h)) and ratio <= 2
        ok_all &= ok
        print(f"screenshots/{name:<32} {w}x{h}  ratio {ratio:.2f}  {'ok' if ok else 'REJECTED BY PLAY'}")
    return ok_all


def main() -> int:
    text_ok = check_text()
    graphics_ok = check_graphics()
    return 0 if text_ok and graphics_ok else 1


if __name__ == "__main__":
    sys.exit(main())
