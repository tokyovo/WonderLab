"""Cuts the app's four static fonts from the two variable ones on Google Fonts.

    pip install fonttools skia-pathops
    python cut-fonts.py FOLDER_WITH_baloo.ttf_AND_nunito.ttf ../assets/fonts

One file per weight, Latin and Vietnamese only, with a wider space in Baloo 2.
assets/fonts/FONTLOG.txt lists these changes, so keep it true. It prints the least line height,
in thousandths of the text size, at which no accent leaves the line.
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import OverlapMode, instantiateVariableFont
from fontTools.subset import Subsetter, Options
SOURCE, OUT = sys.argv[1:]
RANGES = [
    (0x20, 0x7E), (0xA0, 0x17F), (0x1A0, 0x1A1), (0x1AF, 0x1B0), (0x300, 0x304), (0x306, 0x30C),
    (0x31B, 0x31B), (0x323, 0x323), (0x1E00, 0x1EFF), (0x2010, 0x2044), (0x2070, 0x209C),
    (0x20AB, 0x20AC), (0x2122, 0x2122), (0x2190, 0x2193), (0x2212, 0x2212), (0x2248, 0x2248), (0x2264, 0x2265),
]
CODES = [code for first, last in RANGES for code in range(first, last + 1)]
CUTS = [
    ("baloo", 700, "Baloo 2", "Bold"),
    ("baloo", 800, "Baloo 2", "ExtraBold"),
    ("nunito", 500, "Nunito", "Medium"),
    ("nunito", 700, "Nunito", "Bold"),
]
# Baloo 2's own space is so narrow that short Vietnamese words run together.
# This makes it as wide as Nunito's.
WIDER_SPACE = {"baloo": 1.3}

for source, weight, family, style in CUTS:
    # Letters come as pieces that overlap, and phones draw a seam where two meet.
    font = instantiateVariableFont(TTFont(f"{SOURCE}/{source}.ttf", recalcTimestamp=False), {"wght": weight}, overlap=OverlapMode.REMOVE)
    options = Options()
    options.hinting = False
    options.layout_features = ["kern", "mark", "mkmk", "ccmp", "locl", "liga"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=CODES)
    subsetter.subset(font)

    for space in {font.getBestCmap()[0x20], font.getBestCmap()[0xA0]}:
        width, side = font["hmtx"][space]
        font["hmtx"][space] = (round(width * WIDER_SPACE.get(source, 1)), side)

    file = f"{family.replace(' ', '')}-{style}"
    names = font["name"]
    for name_id, value in ((1, f"{family} {style}"), (2, "Regular"), (3, f"{file};WonderLab cut"), (4, f"{family} {style}"), (6, file)):
        names.setName(value, name_id, 3, 1, 0x409)
    for name_id in (16, 17, 25):
        names.removeNames(nameID=name_id)
    font["OS/2"].usWeightClass = weight
    font.save(f"{OUT}/{file}.ttf")

    letters = [font["glyf"][glyph] for code, glyph in font.getBestCmap().items() if chr(code).isalpha()]
    drawn = [letter for letter in letters if letter.numberOfContours]
    up, down = font["hhea"].ascent, -font["hhea"].descent
    above, below = max(letter.yMax for letter in drawn), -min(letter.yMin for letter in drawn)
    # A line height shorter or taller than up + down is shared evenly above and below.
    print(file, "least line height", up + down + 2 * max(above - up, below - down))
