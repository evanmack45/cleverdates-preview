#!/usr/bin/env python3
"""Build src/img/og.jpg: 1200x630 share image, wordmark + six PASS-site card thumbs. None of ours."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
HERE = Path(__file__).resolve().parent.parent
OUT = HERE / 'src' / 'img' / 'og.jpg'
THUMBS = HERE / 'src' / 'img' / 'sites'
# Six Shears-PASS third-party thumbs, left to right, top then bottom.
IDS = ['enfilade', 'tiny-val-ncia', 'earthciv', 'steve-lacey-travels', 'lofi-cities', 'silk']
W, H = 1200, 630
BG = (22, 20, 28)
INK = (242, 239, 232)
ACCENT = (255, 106, 61)

im = Image.new('RGB', (W, H), BG)
draw = ImageDraw.Draw(im)

# Wordmark, rendered to PNG by the caller and passed in, or load a pre-raster if present.
mark = HERE / 'tools' / 'logo-raster.png'
logo = Image.open(mark).convert('RGBA')
# Target height 52px, keep aspect
lh = 52
lw = round(logo.width * lh / logo.height)
logo = logo.resize((lw, lh), Image.LANCZOS)
im.paste(logo, (48, 36), logo)

# 2x3 collage
pad_x, top, gap = 48, 112, 14
cols, rows = 3, 2
cw = (W - pad_x * 2 - gap * (cols - 1)) // cols
ch = (H - top - 40 - gap * (rows - 1)) // rows
radius = 12
for i, sid in enumerate(IDS):
    src = Image.open(THUMBS / f'{sid}.webp').convert('RGB')
    # cover crop to cell
    scale = max(cw / src.width, ch / src.height)
    nw, nh = round(src.width * scale), round(src.height * scale)
    src = src.resize((nw, nh), Image.LANCZOS)
    left, upper = (nw - cw) // 2, 0  # top-anchored, like the cards
    src = src.crop((left, upper, left + cw, upper + ch))
    # rounded mask
    mask = Image.new('L', (cw, ch), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle((0, 0, cw, ch), radius=radius, fill=255)
    tile = Image.new('RGB', (cw, ch), BG)
    tile.paste(src, (0, 0))
    r, c = divmod(i, cols) if False else (i // cols, i % cols)
    x = pad_x + c * (cw + gap)
    y = top + r * (ch + gap)
    im.paste(tile, (x, y), mask)
    # 1px frame
    draw.rounded_rectangle((x, y, x + cw - 1, y + ch - 1), radius=radius, outline=(61, 56, 73), width=1)

im.save(OUT, 'JPEG', quality=82, optimize=True, subsampling=0)
print(f'wrote {OUT} {OUT.stat().st_size} bytes ({OUT.stat().st_size/1024:.0f} KB)')
