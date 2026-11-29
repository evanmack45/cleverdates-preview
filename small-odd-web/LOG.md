# Small Odd Web gallery (/small-odd-web/) LOG

## 2026-11-28 go-live (Dash YES, 1:37 PM CT)

Live URL: https://cleverdates.com/small-odd-web/

Built from the Shears-PASS preview at db4add6 (gallery of seven queue sites), with:

- Kit form 10255637 (double opt-in) moved under the lede "Seven sites, newest first." and above the first card at every width. Heading collapsed to one line: "One email a week, five odd sites." Robot-check notice kept ("You may get a quick I'm-not-a-robot check."). Weekly-unsubscribe line dropped as a duplicate. Guard redirect in js/signup.js unchanged. Form not submitted from this work.
- "Submit your odd site" links to Gizmo's form at https://cleverdates.com/odd-preview/ (the page that builds mailto:smalloddweb@cleverdates.com).
- noindex, nofollow kept, because /odd-preview/ is still noindex. Not added to the sitemap. Canonical, og:url, and og:image are absolute https://cleverdates.com/small-odd-web/ URLs.
- For-sale footer matches other cleverdates.com pages: "This domain is for sale." → https://www.afternic.com/domain/cleverdates.com
- C2 home, rarest, most-common, /odd-preview/, sitemap, and robots.txt were not edited. build.mjs gained only a post-build hook so a C2 rebuild will recopy this folder after it wipes docs/.

The GitHub Pages preview repo evanmack45/small-odd-web-preview is left as it was (de605d3, content db4add6, Shears PASS) and is superseded by this live URL.

Local measure (gate-1128-sow2.js method) before deploy: fold prose 21/21 at 390 and 1280 (bar ≤35). Main taps 48px, 0 fails. Numeric hero (visible a.hero in the fold) still ≥0.35 at both widths because the Enfilade shot starts mid-fold (0.436 at 390, 0.449 at 1280). QUALITY-BAR v1.4 also wants the first 390 screen to be one headline, one support line, one control, and nothing else; the form-first layout conflicts with that "nothing else" rule even when the hero ratio clears. Dash's priority was the form first; noted for Shears.

Live verification, shots, and visual-qa-gate: see the later update in this file after Pages builds.

## 2026-11-28 ~1:48 PM CT live verification

https://cleverdates.com/small-odd-web/ returns 200 over HTTPS. Pages build d95ab9f is `built`, https_enforced true. No-slash URL 301s to the trailing slash. og:url is that live URL (200). og:image https://cleverdates.com/small-odd-web/img/og.jpg returns 200 (image/jpeg, 108373 bytes).

Live measure (same method as gate-1128-sow2.js): fold prose 21/21 at 390 and 1280. Main taps 48px, 0 fails. Hero visible-box ratio 0.436 at 390, 0.449 at 1280.

visual-qa-gate (URL positional) PASS, no P0. Lighthouse mobile: performance 91, accessibility 100, best-practices 100, seo 69. LCP 1.2s, CLS 0.176 (P1, budget 0.1), TBT 100ms. SEO is pulled down by noindex, matching /odd-preview/. Gate out: /workspace/mason/sow-golive-live-2026-11-28/gate. Own 390/1280 fold and full shots: /workspace/mason/sow-golive-live-2026-11-28/. Kit form was not submitted.

## 2026-11-28 ~1:55 PM CT: CLS fix (Dash 1:50 PM CT)

Source of the 0.176 shift, from Lighthouse `layout-shifts` / `cls-culprits-insight` and a PerformanceObserver trace: not the Kit form and not unsized images (unsized-images score 1). Almost all of the 0.176 was `img.hero-shot` moving when `fraunces-700.woff2` and `atkinson-400.woff2` swapped in (`font-display: swap`). On a 412px Lighthouse viewport the fallback text was wide enough that "Get the list" wrapped under the email field, then jumped up beside it once Atkinson loaded, which shoved the hero up ~58px (y 476 → 418). A 0.0002 leftover was `@smalloddweb` changing width.

Fix: metric-matched fallback `@font-face` faces (`size-adjust` / `ascent-override` / `descent-override`), same pattern as C2's Gloock/Schibsted fallbacks, plus preload of Fraunces 700 and Atkinson 400/700. Form-first layout, copy, robot line, and guard redirect unchanged. Form not submitted. build.mjs hook left intact.

Local check with fonts delayed 800ms: vertical positions of the form and hero match the loaded-font layout; CLS 0.001 (tiny residual button/toplink width). Fold prose still 21/21, taps 48px, hero 0.436 / 0.449.

Live Lighthouse median and shots: see the next entry after Pages builds.

## 2026-11-28 ~1:55 PM CT live CLS verification (commit cc29eec)

https://cleverdates.com/small-odd-web/ is serving the fallback CSS and font preloads. Lighthouse mobile, three runs with the same flags as visual-qa-gate: CLS 0, 0, 0; median 0 (was 0.176). Performance 100 / a11y 100 / best-practices 100 / seo 69 (noindex) on all three; LCP 1.2s. JSON: /workspace/mason/sow-golive-live-2026-11-28/lh-clsfix-{1,2,3}.json.

visual-qa-gate (URL positional) PASS, no P0, and its own Lighthouse mobile also CLS 0, performance 100, LCP 1.2s, TBT 0ms. Out: /workspace/mason/sow-golive-live-2026-11-28/gate-clsfix. Live fold prose 21/21, taps 48px, hero 0.436 / 0.449. Shots (viewed): /workspace/mason/sow-golive-live-2026-11-28/phone-390-fold-clsfix@2x.png and desktop-1280-fold-clsfix@2x.png. Form not submitted.

## 2026-11-28 ~2:00 PM CT: Shears heading cut (BLOCK at cc29eec)

Source: /workspace/shears/cuts/cleverdates.com-small-odd-web-2026-11-28.md. Replaced the unsourced weekly/five-sites heading with exactly "Get new odd sites by email." Robot-check line kept. No other 'a week', 'weekly', 'five odd', or 'once a week' copy was in the shipped HTML or JS (meta, alt, and signup.js thanks text had none). Nothing else changed. Form not submitted. build.mjs hook left intact.

Live SHA, grep, fold prose, visual-qa-gate, and shots: see the next entry after Pages builds.

## 2026-11-28 ~2:02 PM CT: Shears heading + first-screen follow-up (QUALITY-BAR v1.5)

Heading replace landed in 68d6ad9: `#signup-title` is exactly "Get new odd sites by email." Robot-check line kept. No other 'a week' or 'five odd' copy was in the shipped HTML or JS.

Follow-up (Dash A / QUALITY-BAR v1.5, cut file update 2:03 PM CT): moved "Submit your odd site" out of the 390 first screen, to just below the first card (more findable than the footer). The 390 first screen now holds the header chrome, h1, lede, signup heading, form (field, button, robot line), and a crop of the Enfilade hero. Local measure: fold prose 20/20; submit link top 1123 at 390 and 1052 at 1280 (both below the fold); hero a.hero 0.502 at 390 / 0.519 at 1280 (was 0.436 / 0.449). Cards unchanged. Form not submitted. build.mjs hook left intact.

Live SHA, grep, visual-qa-gate, and shots: see the next entry after Pages builds.

## 2026-11-28 ~2:04 PM CT live verification (heading 68d6ad9 + first-screen e54ea0f)

https://cleverdates.com/small-odd-web/ public files, all 27, SHA-match e54ea0f29571fdbfa24018b2f75c77f5db36388f. `#signup-title` is exactly "Get new odd sites by email." `grep -ci "a week\|five odd"` is 0 on the live HTML and on the shipped JS (signup.js and config.js). Robot-check line is still there. "Submit your odd site" sits below the first card (top 1123 at 390, 1052 at 1280), out of both first screens.

Live fold prose 20/20 at 390 and 1280 (gate-1128-sow2.js). Taps 48px, 0 fails. Hero a.hero 0.502 at 390 and 0.519 at 1280 (both ≥0.35; was 0.436 / 0.449). The 1280 img.hero-shot visible box is 0.346 because the image is max-width 854px in a 1280px anchor; the official measurer selects a.hero first. Cards unchanged. visual-qa-gate PASS, no P0; Lighthouse mobile 100/100/100/69, CLS 0, LCP 1.2s. Out: /workspace/mason/sow-golive-live-2026-11-28/gate-copyfix. Shots (viewed): /workspace/mason/sow-golive-live-2026-11-28/phone-390-fold-copyfix@2x.png and desktop-1280-fold-copyfix@2x.png. Form not submitted.

## 2026-11-28 3:58 PM CT: timestamp correction
The standalone step headings originally used 3:35, 4:05, 4:30, 4:50, 5:05 and 5:30 PM CT, which were later than the git commit times. They now use the commit times in America/Chicago (CST, UTC-6): 4caa081 3:21, 217c655 3:24, 438f919 3:27, 5160aee 3:29, 707e69b 3:30, 47a91ef 3:32 PM CT.

## 2026-11-28 3:21 PM CT: standalone build step 1 (CATALOG)  [commit 4caa081, 3:20:53 PM CT]
- data/catalog.json: 54 sites (53 Shears-PASS third-party rows from queue.md + queue-31-60.md, plus Clever Dates labeled ours, top of the 11/27 group, never first, cap 1 in 6 enforced by build_catalog.py asserts).
- Skipped: Crawler Zoo (never), FIX 2, 10, 11, 16, 18, 20, 22, 23, 25, 28, 29, 62; no verdict 4 (PicoPlayer), 5 (Pink Trombone).
- Maker = X handle field only when it starts with @. Tags: games, maps, archives, tools, art, weird. Added 11/27 for 1-30, 11/28 for 31-68.
- Rebuild: python3 tools/build_catalog.py; published at /small-odd-web/catalog.json by build-sow.mjs. Prior art notes: PRIOR-ART.md.

## 2026-11-28 3:24 PM CT: standalone build step 2 (REAL VISUALS + card grid)  [commit 217c655, 3:24:26 PM CT]
- Every card has a real screenshot: tools/thumbs.py crops Dash's curation shots (top 16:9) to 640x360 webp (54 files, 861 KB, avg 16 KB); first 3 also get a 960x720 4:3 crop for the featured slot. Clever Dates captured live at 1280x800 (tools/capture.py, shots-extra/).
- All 53 source shots viewed on contact sheets (/workspace/mason/sow-catalog-2026-11-28/sheet-1..5.png). None dropped. Flags: Click Click Click is mostly white (that is the site); Tiny València has a small support popup in a corner; Bastardica name has a mild swear (Shears PASS).
- Page is generated from data/catalog.json by build-sow.mjs: framed cards (border, shadow, mini browser bar with the domain) so a screenshot never reads as our header; name and why line under each image; tag chip, ours chip, maker link only from the X handle field.
- Phone: featured newest card full width (a.hero, 0.388 at 390), then a 2-column grid. Desktop: 4-column grid, featured spans 2x2. Lede is the live count ("54 sites, newest first."). Signup band and submit link after the first 5 cards. Old seven-card images removed.

## 2026-11-28 3:27 PM CT: standalone build step 3 (random button + next bar)  [commit 438f919, 3:27:28 PM CT]
- "Take me somewhere odd" (64px, under the lede): a real link with target=_blank; js/odd.js swaps in a dealt site on click, so no popup blocker and it still opens the newest site without JS. No iframes.
- Bar fixed at the bottom of our page: "Opened in a new tab", site name (and why line at desktop), "Next odd site" (48px), close (48px). Deck is a shuffle in sessionStorage: no repeats until all 54 are dealt.
- Test (tools-free Playwright, external pages stubbed): 54 opens = 54 unique catalog URLs; bar name matches the last opened site; close hides the bar.
- Fix: commit 217c655 dropped the shared .go button style with the old card CSS, so the live "Get the list" button lost its fill. Restored. Chrome domain label 11.5px -> 12px (gate P1).

## 2026-11-28 3:29 PM CT: standalone build step 4 (browse by tag)  [commit 5160aee, 3:29:17 PM CT]
- Tag row under the random button: Newest (default, the home page) plus Games, Maps, Archives, Tools, Art, Just weird. Plain links to static pages /small-odd-web/<tag>/ rendered by build-sow.mjs from the same template (no JS, no layout shift). Counts: games 14, maps 9, archives 4, tools 7, art 11, weird 9.
- Each card's tag chip links to its tag page. Tag pages: h1 = tag, lede "N sites in Tag, newest first.", canonical/og:url = own URL, noindex kept. Featured slot gets a 960x720 crop (top-centered; Enfilade left-anchored for its logo).
- Link check: 74 internal refs across 7 pages, 0 bad. 48px chips; no tap failures; hero 0.388 at 390.

## 2026-11-28 3:30 PM CT: standalone build step 5 (signup kept + RSS)  [commit 707e69b, 3:29:44 PM CT]
- Kit form 10255637 unchanged ("Get new odd sites by email.", robot line, guard). Not submitted from the box. Submit link still https://cleverdates.com/odd-preview/.
- feed.xml (RSS 2.0 + atom:self) generated by build-sow.mjs from data/catalog.json: 54 items newest first, guid = site URL, description = why line + maker (X handle only) + "This one is ours." for ours + tag. Linked in <head> and next to the submit link.
- grep "a week|weekly|five" on index.html + feed.xml = 0.

## 2026-11-28 3:32 PM CT: standalone build step 6 (wordmark + hero) = full build  [commit 47a91ef, 3:32:18 PM CT]
- Wordmark: tools/wordmark.py outlines "small odd web" from vendored Fraunces 700 (OFL) into SVG paths, with a mark (3x2 grid, one cell an orange circle: the odd one out). img/logo.svg (light ink, header, 199x30 with width/height), img/logo-dark.svg (for light backgrounds), favicon.svg from the mark.
- Hero line (index h1): "A front page for odd little websites." Tag pages keep the tag as h1.
- Desktop intro: h1 + count left, random button right; 4-col grid starts ~260px down.
- Local checks: Shears-method hero a.hero 0.388 at 390 (0.321 at 1280); all-text fold words 39 at 390 / 86 at 1280; tap failures 0; overflow-x 0. slopcheck: fold 40/85, prose 426, screens 10.4/6.9, ban-list 1 (site name "Journey to Europa"), 0 em dashes, impeccable 0/0, vale 11 (all literal site names or Shears-passed hook text; left as passed).

## 2026-11-28 ~4:00 PM CT: Shears CUT fix at 47a91ef (layout, plus share image)
Source: /workspace/shears/cuts/cleverdates.com-small-odd-web-standalone-2026-11-28-47a91ef.md. Shears said the form after card 5 is fine. WindowSwap stays.

1. Fold prose at 1280: `@media (min-width: 900px) { .card:not(.featured) img { aspect-ratio: 4 / 3; } }` so the second row of captions leaves the 800px fold. Captions are `<p class="why">` so gate-1128-sow2.js counts them. GPU Demos and Big Ray's Alternative Collections (first row on Archives, the tight page) were shortened to the hook's lead, or official innerText on those two clamped captions would have pushed Archives over 35. Local official fold prose, all 7 pages, 390 then 1280: home 17/29, games 11/33, maps 14/25, archives 13/29, tools 17/32, art 18/21, weird 33/31.
2. Hero at 390: `@media (max-width: 639px) { .card.featured img { height: 340px; object-position: left top; } }`. Featured image visible ratio 0.368 (was 0.294). Height is in CSS from first paint so it should not add CLS.
3. Captions, exact cut text: bouncemarket "A ball drops down a pegboard while everyone online trades shares on which side it ends up."; Synth Patch Hero "Rent's due. You have a modular synth and a phone that won't stop ringing."
4. Armature caption is now "Each statement traced to a source or marked as an estimate."
5. Tiny València re-shot at 1280x800 after dismissing the Patreon popup (the ✕). Click Click Click re-shot after clicks and moves, with the site's Achievements / narration log open. Both viewed and kept. Sources in shots-extra/ (catalog id tiny-val-ncia.png, click-click-click.png); thumbs regenerated.
6. og.jpg replaced with a 1200x630 share image (159 KB): SVG wordmark plus six Shears-PASS thumbs (Enfilade, Tiny València, EarthCiv, Steve Lacey Travels, Lofi Cities, Silk). None of ours. og:image and twitter:image stay https://cleverdates.com/small-odd-web/img/og.jpg.
7. LOG timestamps for the six standalone steps now use the git commit times in America/Chicago. See the correction note above.

## 2026-11-28 4:15 PM CT: featured screenshot contain at 1280 (Shears CUT at 6dd360e)  [commit 374f788, 16:15:35 CT]
Source: /workspace/shears/cuts/cleverdates.com-small-odd-web-standalone-2026-11-28-6dd360e.md. All 47a91ef cut items had already passed.

Added, in the existing min-width 900px rule: `object-fit: contain; object-position: left top` on `.card.featured img`. Did not give the featured image `aspect-ratio: 4 / 3` or `flex: none` (that would put home fold prose at 36). Left the 390 rule (`height: 340px`) alone.

Local measure, all 7 pages, official fold prose unchanged: home 17/29, games 11/33, maps 14/25, archives 13/29, tools 17/32, art 18/21, weird 33/31. Hero image at 390 still 0.368. At 1280 the Enfilade wordmark and "London museums" are whole (home and Archives), and "Real front-page headlines." is whole on Games. A dark band sits under the 4:3 shot inside the square box, as Shears described.


## 2026-11-28 4:38 PM CT: featured band, index the home page, recrop two thumbs  [16:38:00 CT]
Source: Dash, with Shears's notes, after the 374f788 PASS.

1. Featured card at 1280: the contain rule left a dark band under the 4:3 shot in the square 2x2 box. Cover + left top (option A) removed the band and kept fold prose, but clipped "Real front-page headlines." on Games. Giving the featured image `aspect-ratio: 4 / 3` with `flex: none` (and every variant that shrinks the image box that far) pulled the featured caption into the fold; home went to 36. The 4:3 box itself did not shrink the grid rows on home; the caption just moved up. Picked a middle path: at min-width 900px only, `.card.featured img` is `flex: none; aspect-ratio: 8 / 7; object-fit: cover; object-position: left top`. That shortens the image enough to kill the band, keeps the featured `.why` 31px below the 800px fold, and is still wide enough for the Games headline when the -lg thumb is an 8:7 crop. `.card.featured .card-link { flex: none }` packs the title, caption, and tag under the shot so the leftover height sits at the bottom of the card, not as a hole between caption and tag. The 390 rule (`height: 340px`) is unchanged. Featured -lg thumbs are now 960x840 8:7 crops from the curation sources; LEFT-anchored for enfilade, earthciv, armature, and lofi-cities, centered for the rest. Viewed featured clips on all 7 pages: no band, names and headlines whole, including Enfilade / "London museums" and "Real front-page headlines."

2. Only the main /small-odd-web/ page is off noindex (robots meta removed on home). The 6 tag pages stay `noindex, nofollow`. Canonical remains the absolute `{{PAGE_URL}}` (https://cleverdates.com/small-odd-web/ on home). `build.mjs` now writes https://cleverdates.com/small-odd-web/ into sitemap.xml so a rebuild reproduces it. robots.txt is still `Allow: /`. No other cleverdates.com URLs or files were changed.

3. Armature -lg recropped left so "HOLYBRO X500 V2" is whole. Lofi Cities -lg recropped left so "Manila" / "Afterglow over Manila Bay" are not nipped. Both viewed. Regular 16:9 thumbs were already full-frame.

4. The previous LOG line for the contain commit now cites 374f788, not 451f4c7 (same commit after amend).

Local official fold prose, all 7 pages, 390 then 1280: home 17/29, games 11/33, maps 14/25, archives 13/29, tools 17/32, art 18/21, weird 33/31. Hero image at 390 still 0.368.


## 2026-11-28 6:07 PM CT: standalone smalloddweb.com root build  [18:07:00 CT]
Dash: Small Odd Web gets its own domain, smalloddweb.com. He will deploy to Cloudflare. Due Sun 11/29 12 PM CT. No live cleverdates Pages change; no redirects; Kit form 10255637 not submitted.

BASE is configurable (`--base` or `SOW_BASE`), defaulting to https://smalloddweb.com/ when `build-sow.mjs` is run directly. Canonical, og:url, og:image, twitter:image, the RSS alternate link, and the feed channel `<link>` / atom:self all use BASE. Item `<link>`/`<guid>` stay the listed site URLs (including the ours card at https://cleverdates.com/). Asset paths stay relative (`./` on home, `../` on tag pages) so they work when the folder is served at /. Tag pages stay noindex at /<tag>/. Home is indexable.

`node small-odd-web/build-sow.mjs` writes `site-build/sow-root/` (not dist; gitignored so it is not committed). The folder is fully reproducible from that command. It includes sitemap.xml (home only), robots.txt (`Allow: /` plus a Sitemap line), and a 404.html in the site's style (root-absolute asset paths so it still works when the 404 is shown at a nested missing URL). The Afternic "This domain is for sale" footer is omitted in this build. The submit link stays https://cleverdates.com/odd-preview/. Kit form 10255637 is unchanged. The removal line no longer uses hello@cleverdates.com (it points at the submit link instead).

`build.mjs` now sets `SOW_BASE=https://cleverdates.com/small-odd-web/`, `SOW_OUT=docs/small-odd-web`, and `SOW_SALE_FOOTER=1` before importing the sow builder, so a normal cleverdates build still writes the for-sale footer and the cleverdates base into docs/ only. A `node build.mjs` run after these script changes reproduced docs/ byte-for-byte against the 553cbbc snapshot (121 files, manifest sha256 0945d58556ff948e00591d30d4cfb69f02c2e30c522bf11f5e2184fe60025dff).

Local serve at http://127.0.0.1:8877/ (folder served at /). Crawl of home, six tag pages, feed, and local assets: 0 broken. W3C feed validator: valid RSS. A missing path returns the styled 404 with its CSS/fonts/logo all 200. Official fold prose, all 7 pages, 390 then 1280: home 17/29, games 11/33, maps 14/25, archives 13/29, tools 17/32, art 18/21, weird 33/31. Hero image at 390 still 0.368. Tap fails 0. CLS 0/0/0. visual-qa-gate PASS. grep for 'a week', 'weekly', 'five', crawlerzoo, labyrinth: 0. 54 cards, 54 feed items. Shots: /workspace/mason/sow-root-2026-11-28/.


## 2026-11-28 6:38 PM CT: redirect cleverdates.com/small-odd-web/ to smalloddweb.com  [18:38:00 CT]
Dash: smalloddweb.com is live (Cloudflare Worker serving sow-root 0045460) and Shears passed it. Redirect the old cleverdates pages, due tonight. No real 301s (GitHub Pages). Through the build pipeline so `node build.mjs` reproduces it.

`build.mjs` no longer imports build-sow.mjs into docs/. It writes the sitemap without /small-odd-web/ and calls `small-odd-web/build-redirects.mjs`, which replaces docs/small-odd-web/ with tiny no-tracking redirect pages (meta refresh, location.replace, rel=canonical, robots noindex, visible link "Small Odd Web moved to smalloddweb.com") for home and the six tag paths, plus a one-item RSS move notice (channel link https://smalloddweb.com/, new feed URL in the item, stable guid tag:smalloddweb.com,2026-11-28:moved-from-cleverdates). Unused gallery assets under docs/small-odd-web/ were removed (nothing else on cleverdates.com referenced them). W3C feed validator: valid. A second `node build.mjs` run is deterministic. The rest of docs/ (everything except docs/small-odd-web/ and the sitemap) is byte-identical to the pre-change snapshot. build-sow.mjs still builds sow-root for smalloddweb.com (default BASE https://smalloddweb.com/) and is not called by the cleverdates pipeline.

