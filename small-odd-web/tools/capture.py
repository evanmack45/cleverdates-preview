#!/usr/bin/env python3
"""Headless 1280x800 capture for catalog sites with no curation shot. Usage: capture.py URL OUT.png"""
import sys
from playwright.sync_api import sync_playwright
url, out = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/home/box/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1280, 'height': 800})
    pg.goto(url, wait_until='networkidle', timeout=45000)
    pg.wait_for_timeout(1500)
    pg.screenshot(path=out)
    b.close()
