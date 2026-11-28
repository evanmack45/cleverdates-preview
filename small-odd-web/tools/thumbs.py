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
LEFT = {'enfilade'}  # featured crops whose logo sits at the far left
# Featured slots: the newest few overall plus the newest in each tag (each tag page features its first site).
LG = {s['id'] for s in sites[:3]} | {next(s['id'] for s in sites if s['tag'] == t) for t in {s['tag'] for s in sites}}
for s in sites:
    extra = HERE / 'shots-extra' / f"{s['id']}.png"
    src = extra if extra.exists() else (CUR / s['shot_src'] if s['shot_src'] else extra)
    im = Image.open(src).convert('RGB')
    w, h = im.size
    if s['id'] in LG:
        # Featured card: top-centered 4:3 crop at 960x720 so it stays sharp at the 2x2 desktop size.
        cw = min(w, round(h * 4 / 3)); x0 = 0 if s['id'] in LEFT else (w - cw) // 2; lg = im.crop((x0, 0, x0 + cw, round(cw * 3 / 4))).resize((960, 720), Image.LANCZOS)
        lg.save(OUT / f"{s['id']}-lg.webp", 'WEBP', quality=72, method=6)
    ch = round(w * 9 / 16)
    if ch <= h:
        im = im.crop((0, 0, w, ch))
    else:
        cw = round(h * 16 / 9); x = (w - cw) // 2
        im = im.crop((x, 0, x + cw, h))
    full = im
    im = im.resize((W, H), Image.LANCZOS)
    dst = OUT / f"{s['id']}.webp"
    im.save(dst, 'WEBP', quality=72, method=6)
    total += dst.stat().st_size
print(f'{len(sites)} thumbs, {total/1024:.0f} KB total, avg {total/1024/len(sites):.0f} KB')
