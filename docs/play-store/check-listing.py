#!/usr/bin/env python3
"""Count Play Store listing fields in store-listing-en-vi.md.

Each field is a fenced block preceded by `<!-- field: NAME max=N -->`.
Play counts characters as Unicode code points, which is what len() of a
NFC-normalised Python str returns. Exits 1 if a field is over its limit.
"""

from __future__ import annotations

import re
import sys
import unicodedata
from pathlib import Path

LISTING = Path(__file__).with_name("store-listing-en-vi.md")
FIELD = re.compile(r"<!-- field: (?P<name>[\w-]+) max=(?P<max>\d+) -->\n```text\n(?P<body>.*?)\n```", re.S)


def main() -> int:
    text = LISTING.read_text(encoding="utf-8")
    fields = list(FIELD.finditer(text))
    if not fields:
        print("no fields found", file=sys.stderr)
        return 1
    failed = False
    for match in fields:
        body = match["body"]
        if unicodedata.normalize("NFC", body) != body:
            print(f"{match['name']}: not NFC-normalised", file=sys.stderr)
            failed = True
        count, limit = len(body), int(match["max"])
        ok = count <= limit
        failed |= not ok
        print(f"{match['name']:<10} {count:>5} / {limit:<5} {'ok' if ok else 'OVER'}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
