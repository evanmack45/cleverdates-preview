#!/usr/bin/env python3
"""Build data/catalog.json from Dash's queue files plus Shears' verdicts.

Source of truth for verdicts: /workspace/shears/verdicts.md (smalloddweb curation
section, read 2026-11-28 3:20 PM CT). Only PASS rows ship. FIX, BLOCK and
unverdicted rows are listed in SKIPPED with the reason. Crawler Zoo is never shipped.
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from parse_queue import rows

HERE = Path(__file__).resolve().parent.parent
OUT = HERE / 'data' / 'catalog.json'

# queue number -> verdict line from verdicts.md
PASS = {3, 6, 7, 8, 9, 12, 13, 14, 15, 17, 19, 21, 24, 26, 27, 30,
        *range(31, 61), 61, 63, 64, 65, 66, 67, 68}
SKIPPED = {
    1: 'Crawler Zoo: never feature again (Shears/Dash 12:46 PM CT 11/28)',
    2: 'FIX (posts-ready 3)', 4: 'no Shears verdict', 5: 'no Shears verdict',
    10: 'FIX', 11: 'FIX', 16: 'FIX', 18: 'FIX', 20: 'FIX', 22: 'FIX', 23: 'FIX',
    25: 'FIX', 28: 'FIX', 29: 'FIX', 62: 'FIX',
}
TAGS = ['games', 'maps', 'archives', 'tools', 'art', 'weird']
TAG = {
    3: 'art', 6: 'maps', 7: 'maps', 8: 'maps', 9: 'weird', 12: 'art', 13: 'games',
    14: 'games', 15: 'art', 17: 'tools', 19: 'weird', 21: 'weird', 24: 'archives',
    26: 'art', 27: 'art', 30: 'weird', 31: 'art', 32: 'art', 33: 'maps', 34: 'games',
    35: 'games', 36: 'archives', 37: 'tools', 38: 'tools', 39: 'art', 40: 'games',
    41: 'games', 42: 'games', 43: 'art', 44: 'tools', 45: 'games', 46: 'games',
    47: 'weird', 48: 'maps', 49: 'games', 50: 'weird', 51: 'art', 52: 'weird',
    53: 'archives', 54: 'art', 55: 'weird', 56: 'weird', 57: 'games', 58: 'maps',
    59: 'games', 60: 'tools', 61: 'games', 63: 'tools', 64: 'games', 65: 'maps',
    66: 'maps', 67: 'maps', 68: 'archives',
}
# Plain-voice one-liners where the queue hook's first sentence does not stand alone.
WHY = {
    64: 'Real front-page headlines. Real typos.',
    8: "Spin a globe of dots and you're listening to a live radio station somewhere else.",
    9: "A short look out a stranger's window somewhere in the world, then another.",
    14: 'A little pond in a jar. Start some algae and leave it running.',
    49: 'A ball drops down a pegboard while everyone online trades shares on which side it ends up.',
    59: "Rent's due. You have a modular synth and a phone that won't stop ringing.",
    63: 'Each statement traced to a source or marked as an estimate.',
    53: 'The tech demos 3dfx, ATI and Nvidia released to show off old graphics cards.',
    36: 'A fake 1999 website for a New Jersey collections crew.',
}

def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def first_sentence(h):
    h = h.strip()
    m = re.match(r'(.+?[.!?])(\s|$)', h)
    return (m.group(1) if m else h).strip()

def handle(x):
    m = re.match(r'(@[A-Za-z0-9_]+)', (x or '').strip())
    return m.group(1) if m else None

def main():
    out, seen = [], set()
    for r in rows():
        n = r['n']
        if n not in PASS:
            assert n in SKIPPED, f'row {n} has no verdict mapping'
            continue
        assert 'crawlerzoo' not in r['url']
        assert n in TAG and TAG[n] in TAGS, n
        url = r['url'].strip()
        shot = re.search(r'`shots/([^`]+)`', r.get('shot', ''))
        out.append({
            'id': slug(r['name']),
            'n': n,
            'name': r['name'],
            'url': url,
            'why': WHY.get(n) or first_sentence(r['hook']),
            'hook': r['hook'],
            'maker': handle(r.get('x handle')),
            'tag': TAG[n],
            'added': '2026-11-27' if n <= 30 else '2026-11-28',
            'ours': False,
            'shot_src': shot.group(1) if shot else None,
        })
        assert url not in seen, url
        seen.add(url)
    # Ours (Clever Dates, posts-ready 6 PASS). At most 1 in 6, never first.
    out.append({
        'id': 'clever-dates', 'n': 0, 'name': 'Clever Dates',
        'url': 'https://cleverdates.com/',
        'why': 'Type a date and see how rare that birthday is, from Social Security birth data.',
        'hook': '', 'maker': None, 'tag': 'tools', 'added': '2026-11-27',
        'ours': True, 'shot_src': None,
    })
    # Newest first: date desc, then queue number desc. Ours sorts to the top of its day.
    out.sort(key=lambda x: (x['added'], 1000 if x['ours'] else x['n']), reverse=True)
    check(out)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({'updated': '2026-11-28', 'tags': TAGS, 'sites': out}, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'wrote {OUT}: {len(out)} sites ({sum(s["ours"] for s in out)} ours)')

def check(sites):
    assert not sites[0]['ours'], 'ours must never be first'
    for i in range(len(sites)):
        window = sites[i:i + 6]
        assert sum(s['ours'] for s in window) <= 1, f'ours cap broken at {i}'
    assert not any('crawler' in s['url'] or 'labyrinth' in s['url'] for s in sites)

if __name__ == '__main__':
    main()
