// Builds the Small Odd Web gallery.
//
// Standalone root (default when this file is run directly; Dash deploys to Cloudflare):
//   node small-odd-web/build-sow.mjs
//   node small-odd-web/build-sow.mjs --base https://smalloddweb.com/ --out sow-root
// Writes ../sow-root/ (or --out), served at /. BASE defaults to https://smalloddweb.com/.
// Includes sitemap.xml (home only), robots.txt, and 404.html. No for-sale footer.
// Does not write into docs/.
//
// Clever Dates pipeline (build.mjs sets SOW_BASE, SOW_OUT, SOW_SALE_FOOTER=1):
//   Writes only inside docs/small-odd-web/, keeps the Afternic footer and
//   https://cleverdates.com/small-odd-web/ base. Never touches the C2 home,
//   the cleverdates sitemap/robots, or /odd-preview/.
//
// Every card, the count, and catalog.json come from data/catalog.json (tools/build_catalog.py).
import { mkdirSync, copyFileSync, readdirSync, statSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'src');
const direct = !!(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url);

function argValue(name) {
  const i = process.argv.indexOf(name);
  if (i === -1) return undefined;
  const next = process.argv[i + 1];
  if (!next || next.startsWith('-')) return true;
  return next;
}

function normalizeBase(b) {
  if (!b) throw new Error('BASE is empty');
  return b.endsWith('/') ? b : b + '/';
}

if (!direct && (!process.env.SOW_BASE || !process.env.SOW_OUT)) {
  throw new Error('importing build-sow.mjs requires SOW_BASE and SOW_OUT (set by build.mjs)');
}

const BASE = normalizeBase(argValue('--base') || process.env.SOW_BASE || 'https://smalloddweb.com/');
const out = resolve(argValue('--out') || process.env.SOW_OUT || join(here, '..', 'sow-root'));
const saleFooter = argValue('--sale-footer') === true || process.env.SOW_SALE_FOOTER === '1';
const rootFiles = argValue('--root-files') === true || process.env.SOW_ROOT_FILES === '1' || (direct && argValue('--root-files') !== '0');

const docsSow = resolve(here, '..', 'docs', 'small-odd-web');
if (rootFiles && (out === docsSow || out.startsWith(docsSow + '/'))) {
  throw new Error('refusing to write root files (sitemap/robots/404) into docs/small-odd-web/');
}

const catalog = JSON.parse(readFileSync(join(here, 'data', 'catalog.json'), 'utf8'));
const sites = catalog.sites;
const TOP = 5; // featured card + one row; the signup band sits after these

const TAG_LABEL = { games: 'Games', maps: 'Maps', archives: 'Archives', tools: 'Tools', art: 'Art', weird: 'Just weird' };

const FOOTER_REMOVAL = saleFooter
  ? 'Made this? Want it removed or credited differently? <a href="mailto:hello@cleverdates.com">hello@cleverdates.com</a>'
  : 'Made this? Want it removed or credited differently? Use the submit link above.';
const FOOTER_SALE = saleFooter
  ? '    <p><a href="https://www.afternic.com/domain/cleverdates.com" rel="noopener">This domain is for sale.</a></p>\n'
  : '';

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    const a = join(from, name);
    const b = join(to, name);
    if (statSync(a).isDirectory()) copyTree(a, b);
    else copyFileSync(a, b);
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (u) => new URL(u).hostname.replace(/^www\./, '');

function card(s, i, root) {
  const featured = i === 0;
  const thumb = `img/sites/${s.id}${featured ? '-lg' : ''}.webp`;
  if (!existsSync(join(src, thumb))) throw new Error(`missing thumbnail ${thumb}; run tools/thumbs.py`);
  const meta = [
    `<a class="tag" href="${root}${s.tag}/">${TAG_LABEL[s.tag]}</a>`,
    s.ours ? '<span class="ours">ours</span>' : '',
    s.maker ? `<a href="https://x.com/${esc(s.maker.slice(1))}">${esc(s.maker)}</a>` : '',
  ].filter(Boolean).join('\n          ');
  return `      <li class="card${featured ? ' featured' : ''}" data-tag="${s.tag}" data-added="${s.added}">
        <a class="card-link${featured ? ' hero' : ''}" href="${esc(s.url)}">
          <span class="chrome" aria-hidden="true"><i></i><i></i><i></i><span class="domain">${esc(host(s.url))}</span></span>
          <img src="${root}${thumb}" width="${featured ? 960 : 640}" height="${featured ? 840 : 360}" alt="Screenshot of ${esc(s.name)}"${i < TOP ? (featured ? ' fetchpriority="high"' : '') : ' loading="lazy"'} decoding="async">
          <span class="cap"><span class="name">${esc(s.name)}</span><p class="why">${esc(s.why)}</p></span>
        </a>
        <div class="credit card-meta">
          ${meta}
        </div>
      </li>`;
}

const template = readFileSync(join(src, 'index.html'), 'utf8');

// One page per view: Newest (all sites) at the root, one per tag at /<tag>/. Same template.
function render(tag) {
  const root = tag ? '../' : './';
  const list = tag ? sites.filter((s) => s.tag === tag) : sites;
  if (tag) for (let i = 1; i < list.length; i++) if (list[i].ours && list[i - 1].ours) throw new Error('ours twice in a row');
  const nav = [['', 'Newest'], ...catalog.tags.map((t) => [t, TAG_LABEL[t]])]
    .map(([t, label]) => `      <a href="${root}${t ? t + '/' : ''}"${t === (tag || '') ? ' aria-current="page"' : ''}>${label}</a>`).join('\n');
  const lede = tag ? `${list.length} sites in ${TAG_LABEL[tag]}, newest first.` : `${list.length} sites, newest first.`;
  const html = template
    .replaceAll('{{ROOT}}', root)
    .replaceAll('{{BASE}}', BASE)
    .replaceAll('{{TITLE}}', tag ? `${TAG_LABEL[tag]} · Small Odd Web` : 'Small Odd Web')
    .replaceAll('{{H1}}', tag ? TAG_LABEL[tag] : 'A front page for odd little websites.')
    .replaceAll('{{LEDE}}', lede)
    .replaceAll('{{PAGE_URL}}', BASE + (tag ? tag + '/' : ''))
    .replaceAll('{{FOOTER_REMOVAL}}', FOOTER_REMOVAL)
    .replaceAll('{{FOOTER_SALE}}', FOOTER_SALE)
    .replaceAll('  {{ROBOTS_META}}\n', tag ? '  <meta name="robots" content="noindex, nofollow">\n' : '')
    .replaceAll('{{FIRST_URL}}', esc(sites[0].url))
    .replace('{{TAG_NAV}}', nav)
    .replace('{{ODD_DATA}}', JSON.stringify(sites.map((s) => [s.name, s.url, s.why])).replace(/</g, '\\u003c'))
    .replace('{{CARDS_TOP}}', list.slice(0, TOP).map((s, i) => card(s, i, root)).join('\n'))
    .replace('{{CARDS_REST}}', list.slice(TOP).map((s, i) => card(s, i + TOP, root)).join('\n'));
  if (/\{\{|crawlerzoo|labyrinth/.test(html)) throw new Error('template placeholder or banned link left in page');
  const dir = tag ? join(out, tag) : out;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  return list.length;
}

rmSync(out, { recursive: true, force: true });
copyTree(src, out);

render(null);
const counts = catalog.tags.map((t) => `${t} ${render(t)}`).join(', ');

// RSS of additions, newest first, straight from the catalog.
const rfc822 = (d) => new Date(`${d}T12:00:00-06:00`).toUTCString().replace('GMT', '+0000');
const items = sites.map((s) => {
  const desc = [s.why, s.maker ? `Made by ${s.maker}.` : '', s.ours ? 'This one is ours.' : '', `Tag: ${TAG_LABEL[s.tag]}.`].filter(Boolean).join(' ');
  return `    <item>
      <title>${esc(s.name)}</title>
      <link>${esc(s.url)}</link>
      <guid isPermaLink="true">${esc(s.url)}</guid>
      <description>${esc(desc)}</description>
      <category>${TAG_LABEL[s.tag]}</category>
      <pubDate>${rfc822(s.added)}</pubDate>
    </item>`;
}).join('\n');
const newest = sites.map((s) => s.added).sort().at(-1);
writeFileSync(join(out, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Small Odd Web</title>
    <link>${BASE}</link>
    <atom:link href="${BASE}feed.xml" rel="self" type="application/rss+xml"/>
    <description>Odd little websites, newest first.</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${items}
  </channel>
</rss>
`);

// The catalog (every Shears-PASS row, built by tools/build_catalog.py) ships as public JSON.
copyFileSync(join(here, 'data', 'catalog.json'), join(out, 'catalog.json'));

if (rootFiles) {
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
  writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${BASE}</loc></url></urlset>\n`);
  writeFileSync(join(out, '404.html'), `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Page not found · Small Odd Web</title>
  <link rel="canonical" href="${BASE}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/fraunces-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/atkinson-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/atkinson-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/site.css">
</head>
<body>
  <a class="skip" href="#msg">Skip to the message</a>
  <header class="top">
    <a class="brand" href="/"><img src="/img/logo.svg" width="199" height="30" alt="Small Odd Web"></a>
    <a class="toplink" href="https://x.com/smalloddweb">@smalloddweb</a>
  </header>
  <main>
    <header class="intro">
      <h1 id="msg">That page isn't here.</h1>
      <p class="lede">The list of odd little websites is on the home page.</p>
      <a class="go" href="/">Back to Small Odd Web</a>
    </header>
  </main>
  <footer class="foot">
    <p>The list is from the Small Odd Web queue, newest first. Our own sites never lead, and they only show up occasionally.</p>
  </footer>
</body>
</html>
`);
}

console.log(`built ${out}: ${sites.length} cards; tags: ${counts}; base ${BASE}${rootFiles ? '; root files on' : ''}`);
