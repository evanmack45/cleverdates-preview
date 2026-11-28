#!/usr/bin/env python3
"""Make card thumbnails: top-anchored 16:9 crop -> 640x360 webp in src/img/sites/<id>.webp.
Sources: Dash's curation shots (read-only) or shots-extra/<id>.png captured by capture.py."""
import json
from pathlib import Path
from PIL import Image
HERE = Path(__file__).resolve().parent.parent
CUR = Path('/workspace/dash/smalloddweb-curation/shots')
OUT = HERE / 'src' / 'img' / 'sites'
W, H = 640, 360
OUT.mkdir(parents=True, exist_ok=True)
sites = json.loads((HERE / 'data' / 'catalog.json').read_text())['sites']
total = 0
for s in sites:
    src = CUR / s['shot_src'] if s['shot_src'] else HERE / 'shots-extra' / f"{s['id']}.png"
    im = Image.open(src).convert('RGB')
    w, h = im.size
    ch = round(w * 9 / 16)
    if ch <= h:
        im = im.crop((0, 0, w, ch))
    else:
        cw = round(h * 16 / 9); x = (w - cw) // 2
        im = im.crop((x, 0, x + cw, h))
    im = im.resize((W, H), Image.LANCZOS)
    dst = OUT / f"{s['id']}.webp"
    im.save(dst, 'WEBP', quality=72, method=6)
    total += dst.stat().st_size
print(f'{len(sites)} thumbs, {total/1024:.0f} KB total, avg {total/1024/len(sites):.0f} KB')
