#!/usr/bin/env python3
"""Build the Small Odd Web wordmark as outlined SVG paths from Fraunces 700 (OFL, already vendored).
Mark: a 3x2 grid of squares where one cell is an orange circle, the odd one out.
Writes src/img/logo.svg (standalone colors) and src/img/logo-inline.svg (currentColor, for the header)."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = Path(__file__).resolve().parent.parent
font = TTFont(HERE / 'src' / 'fonts' / 'fraunces-700.woff2')
gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
upm = font['head'].unitsPerEm
SIZE = 30            # px em size of the lettering
s = SIZE / upm
BASE_Y = 29          # baseline in the 40px tall box
X0 = 50              # lettering starts after the mark

def word(text, x):
    pen = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.'))
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, BASE_Y)))
        x += hmtx[g][0] * s
    return pen.getCommands(), x

space = hmtx[cmap[32]][0] * s
p1, x = word('small', X0)
p2, x = word('odd', x + space)
p3, x = word('web', x + space)
W = round(x + 2)

def mark(ink, odd):
    cells = []
    for r in range(2):
        for c in range(3):
            cx, cy = 3 + c * 13, 9 + r * 13
            if (r, c) == (1, 1):
                cells.append(f'<circle cx="{cx + 5}" cy="{cy + 5}" r="5.5" fill="{odd}"/>')
            else:
                cells.append(f'<rect x="{cx}" y="{cy}" width="10" height="10" rx="1.5" fill="{ink}"/>')
    return ''.join(cells)

def svg(ink, odd, extra=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 40" width="{W}" height="40"{extra}>'
            f'{mark(ink, odd)}<path fill="{ink}" d="{p1} {p3}"/><path fill="{odd}" d="{p2}"/></svg>')

IMG = HERE / 'src' / 'img'
# Light ink for this site's dark background (header uses this), dark ink for light backgrounds.
(IMG / 'logo.svg').write_text(svg('#f2efe8', '#ff6a3d', ' role="img" aria-label="Small Odd Web"') + '\n')
(IMG / 'logo-dark.svg').write_text(svg('#16141c', '#e0532a', ' role="img" aria-label="Small Odd Web"') + '\n')
(HERE / 'src' / 'favicon.svg').write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#16141c"/>'
    f'<g transform="translate(0.5 -2)">{mark("#f2efe8", "#ff6a3d")}</g></svg>\n')
print('wordmark width', W)
