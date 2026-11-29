// Writes tiny move-notice pages into docs/small-odd-web/ so the old
// cleverdates.com/small-odd-web/ URLs send people to https://smalloddweb.com/.
// Called from build.mjs. This is not the gallery: the gallery is
// `node small-odd-web/build-sow.mjs` → sow-root/ (Dash redeploys the Worker).
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'docs', 'small-odd-web');
const NEW = 'https://smalloddweb.com/';
const TAGS = ['games', 'maps', 'archives', 'tools', 'art', 'weird'];

function redirectPage(dest) {
  const href = dest.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0; url=${href}">
  <link rel="canonical" href="${href}">
  <title>Small Odd Web moved to smalloddweb.com</title>
  <script>location.replace(${JSON.stringify(dest)});</script>
</head>
<body>
  <p><a href="${href}">Small Odd Web moved to smalloddweb.com</a></p>
</body>
</html>
`;
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), redirectPage(NEW));
for (const tag of TAGS) {
  mkdirSync(join(out, tag), { recursive: true });
  writeFileSync(join(out, tag, 'index.html'), redirectPage(`${NEW}${tag}/`));
}

const pub = 'Sat, 28 Nov 2026 18:00:00 +0000';
writeFileSync(join(out, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Small Odd Web</title>
    <link>https://smalloddweb.com/</link>
    <atom:link href="https://cleverdates.com/small-odd-web/feed.xml" rel="self" type="application/rss+xml"/>
    <atom:link href="https://smalloddweb.com/feed.xml" rel="alternate" type="application/rss+xml"/>
    <description>Small Odd Web has moved to https://smalloddweb.com/.</description>
    <language>en-us</language>
    <lastBuildDate>${pub}</lastBuildDate>
    <item>
      <title>Small Odd Web has moved</title>
      <link>https://smalloddweb.com/</link>
      <guid isPermaLink="false">tag:smalloddweb.com,2026-11-28:moved-from-cleverdates</guid>
      <description>Small Odd Web has moved to https://smalloddweb.com/. The feed is now at https://smalloddweb.com/feed.xml</description>
      <pubDate>${pub}</pubDate>
    </item>
  </channel>
</rss>
`);

console.log(`built ${out}: redirect pages to ${NEW} (home + ${TAGS.length} tags) and a one-item move-notice feed`);
