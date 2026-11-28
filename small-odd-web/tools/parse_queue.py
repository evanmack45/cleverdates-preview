#!/usr/bin/env python3
"""Parse Dash's smalloddweb queue files into raw rows (read-only on the sources).

Prints JSON rows: n, name, url, hook, handle, type, shot, section. The verdict
filter and tags live in build_catalog.py so this stays a dumb parser.
"""
import json, re, sys
from pathlib import Path

SRC = Path('/workspace/dash/smalloddweb-curation')
FILES = ['queue.md', 'queue-31-60.md']
HEAD = re.compile(r'^## (\d+)\. (.+?)(?: — READY)?\s*$')
FIELD = re.compile(r'^- ([A-Za-z ]+): (.*)$')

def rows():
    for fname in FILES:
        cur = None
        for line in (SRC / fname).read_text(encoding='utf-8').splitlines():
            m = HEAD.match(line)
            if m:
                if cur: yield cur
                cur = {'n': int(m.group(1)), 'name': m.group(2).strip(), 'file': fname}
                continue
            if line.startswith('## '):
                if cur: yield cur
                cur = None
                continue
            if cur is None: continue
            f = FIELD.match(line)
            if f:
                k = f.group(1).strip().lower()
                cur.setdefault(k, f.group(2).strip())
        if cur: yield cur

if __name__ == '__main__':
    out = list(rows())
    json.dump(out, sys.stdout, indent=1, ensure_ascii=False)
