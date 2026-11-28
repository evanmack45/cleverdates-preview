// Builds the Small Odd Web gallery into ../docs/small-odd-web/ (cleverdates.com/small-odd-web/).
// Called at the end of site-build/build.mjs after odd-preview. Writes only inside docs/small-odd-web/
// and never touches the C2 home, sitemap, robots.txt, or /odd-preview/.
// Every card, the count, and catalog.json come from data/catalog.json (tools/build_catalog.py).
import { mkdirSync, copyFileSync, readdirSync, statSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'src');
const out = join(here, '..', 'docs', 'small-odd-web');
const catalog = JSON.parse(readFileSync(join(here, 'data', 'catalog.json'), 'utf8'));
const sites = catalog.sites;
const TOP = 5; // featured card + one row; the signup band sits after these

const TAG_LABEL = { games: 'Games', maps: 'Maps', archives: 'Archives', tools: 'Tools', art: 'Art', weird: 'Just weird' };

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

function card(s, i) {
  const featured = i === 0;
  const thumb = `img/sites/${s.id}${featured ? '-lg' : ''}.webp`;
  if (!existsSync(join(src, thumb))) throw new Error(`missing thumbnail ${thumb}; run tools/thumbs.py`);
  const meta = [
    `<span class="tag">${TAG_LABEL[s.tag]}</span>`,
    s.ours ? '<span class="ours">ours</span>' : '',
    s.maker ? `<a href="https://x.com/${esc(s.maker.slice(1))}">${esc(s.maker)}</a>` : '',
  ].filter(Boolean).join('\n          ');
  return `      <li class="card${featured ? ' featured' : ''}" data-tag="${s.tag}" data-added="${s.added}">
        <a class="card-link${featured ? ' hero' : ''}" href="${esc(s.url)}">
          <span class="chrome" aria-hidden="true"><i></i><i></i><i></i><span class="domain">${esc(host(s.url))}</span></span>
          <img src="${thumb}" width="${featured ? 960 : 640}" height="${featured ? 720 : 360}" alt="Screenshot of ${esc(s.name)}"${i < TOP ? (featured ? ' fetchpriority="high"' : '') : ' loading="lazy"'} decoding="async">
          <span class="cap"><span class="name">${esc(s.name)}</span><span class="why">${esc(s.why)}</span></span>
        </a>
        <div class="credit card-meta">
          ${meta}
        </div>
      </li>`;
}

rmSync(out, { recursive: true, force: true });
copyTree(src, out);

const html = readFileSync(join(src, 'index.html'), 'utf8')
  .replaceAll('{{COUNT}}', String(sites.length))
  .replaceAll('{{FIRST_URL}}', esc(sites[0].url))
  .replace('{{ODD_DATA}}', JSON.stringify(sites.map((s) => [s.name, s.url, s.why])).replace(/</g, '\\u003c'))
  .replace('{{CARDS_TOP}}', sites.slice(0, TOP).map(card).join('\n'))
  .replace('{{CARDS_REST}}', sites.slice(TOP).map((s, i) => card(s, i + TOP)).join('\n'));
if (/\{\{|crawlerzoo|labyrinth/.test(html)) throw new Error('template placeholder or banned link left in index.html');
writeFileSync(join(out, 'index.html'), html);

// The catalog (every Shears-PASS row, built by tools/build_catalog.py) ships as public JSON.
copyFileSync(join(here, 'data', 'catalog.json'), join(out, 'catalog.json'));
console.log(`built ${out}: ${sites.length} cards`);
