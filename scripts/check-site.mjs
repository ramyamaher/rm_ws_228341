// Checks for ramymaher.com, run at the end of every build (scripts/i18n/build.mjs) or by hand:
//     node scripts/check-site.mjs
// Each rule is something the site must keep; a broken rule is listed with where it is. Nothing is changed here.
//  1. No em dash anywhere in the site's text (index.html, the translations, app.js)
//  2. Every image has a text alternative (alt)
//  3. Every link to another site opens in a new tab, with rel="noopener"
//  4. Every script in the page loads with defer, so it never holds up the page
//  5. Every thumbnail has its WebP copy, as new as the JPEG (python scripts/thumbs-webp.py)
//  6. Images stay light: a thumbnail under 150 kB, a full image under 900 kB (the Building 8 GIF excepted)
//  7. The light grey text stays readable: --ink-3 at least 60 % ink on white (4.5 : 1), and 6 : 1 in the dark theme
//  8. Every text has its translation in German, French, Spanish and Arabic
//  9. "Last updated" in About shows the month of this build
// 10. Images the page shows by itself are WebP or SVG (JPEG and PNG only as full images opened on a click)
// 11. Every image in the page has a width and a height, so nothing jumps while it loads
// 12. Headings follow on without skipping a level (h1, then h2, then h3)
// 13. Every tab but the first starts hidden, so the browser does not lay it out until it is opened
// 14. No script from another site loads with the page: those load when they are needed (the map's, on the Archive)
// 15. The start-up in app.js runs in short parts, the page painted first
// 16. A page counter is dots with a dash for the page one is on, and a card with only one page has none ("solo")
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(join(ROOT, 'index.html'), 'utf8');
const css = await readFile(join(ROOT, 'assets', 'site.css'), 'utf8');   // the styles of every page
const app = await readFile(join(ROOT, 'assets', 'app.js'), 'utf8');
const problems = [];
const lineOf = (text, i) => text.slice(0, i).split('\n').length;

// 1
const EM = '—';
for (const [name, text] of [['index.html', html], ['assets/site.css', css], ['assets/app.js', app]]) {
  let i = text.indexOf(EM); while (i >= 0) { problems.push(`em dash in ${name}, line ${lineOf(text, i)}`); i = text.indexOf(EM, i + 1); }
}
const LANGS = ['de', 'fr', 'es', 'ar'];
const T = {};
for (const l of LANGS) {
  T[l] = JSON.parse(await readFile(join(ROOT, 'scripts', 'i18n', l + '.json'), 'utf8')).t;
  for (const [k, v] of Object.entries(T[l])) if (String(v).includes(EM)) problems.push(`em dash in the ${l} translation of "${k.slice(0, 50)}"`);
}
// 2
for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) problems.push(`image without alt, index.html line ${lineOf(html, m.index)}`);
// 3
for (const m of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) {
  if (!/target="_blank"/.test(m[0]) || !/rel="[^"]*noopener/.test(m[0])) problems.push(`outside link not opening in a new tab, index.html line ${lineOf(html, m.index)}`);
}
for (const m of app.matchAll(/<a href="https?:[^>]*>/g)) {
  if (!/target="_blank"/.test(m[0])) problems.push(`outside link not opening in a new tab, app.js line ${lineOf(app, m.index)}`);
}
// 4
for (const m of html.matchAll(/<script\b[^>]*\bsrc="[^"]*"[^>]*>/g)) if (!/\bdefer\b|\btype="module"/.test(m[0])) problems.push(`script without defer, index.html line ${lineOf(html, m.index)}`);
// 5 and 6
const thumbs = join(ROOT, 'assets', 'img', 'projects', 'thumbs');
for (const f of await readdir(thumbs)) {
  const p = join(thumbs, f);
  if (f.endsWith('.jpg')) {
    const w = p.slice(0, -4) + '.webp';
    const sw = await stat(w).catch(() => null);
    if (!sw || sw.mtimeMs < (await stat(p)).mtimeMs) problems.push(`thumbnail ${f} has no up-to-date WebP (python scripts/thumbs-webp.py)`);
  }
  if (f.endsWith('.webp') && (await stat(p)).size > 150 * 1024) problems.push(`thumbnail ${f} is over 150 kB`);
}
const full = join(ROOT, 'assets', 'img', 'projects');
for (const f of await readdir(full)) {
  if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
  const size = (await stat(join(full, f))).size;
  if (size > 900 * 1024) problems.push(`image ${f} is ${Math.round(size / 1024)} kB, over 900 kB`);
}
// 7
const ink3 = css.match(/--ink-3:rgba\(35,35,35,([.\d]+)\)/);
if (!ink3 || +ink3[1] < .6) problems.push('the light grey text (--ink-3) is too light to read easily: keep it at .6 or more');
// and in the dark theme at least 6 : 1 on the page's near-black, so it still reads while it fades in
{
  const lum = (hex) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const dk = css.match(/--ink-3:#([0-9a-f]{6});/i);
  const ratio = dk ? (lum(dk[1]) + .05) / (lum('0d0e12') + .05) : 0;
  if (ratio < 6) problems.push(`the grey text in the dark theme (--ink-3) has a contrast of ${ratio.toFixed(1)} : 1: keep it at 6 or more`);
}
// 8
const src = JSON.parse(await readFile(join(ROOT, 'scripts', 'i18n', 'source.json'), 'utf8'));
const units = Array.isArray(src.units) ? src.units : Object.keys(src.units || {});
const words = [...units, ...(Array.isArray(src.attributes) ? src.attributes : Object.keys(src.attributes || {})), ...(Array.isArray(src.script) ? src.script : Object.keys(src.script || {}))];
for (const l of LANGS) {
  const missing = words.filter((u) => typeof u === 'string' && !(u in T[l]));
  if (missing.length) problems.push(`${missing.length} text(s) without a ${l} translation, e.g. "${missing[0].slice(0, 50)}"`);
}
// 9
const now = new Date(), ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
const up = html.match(/data-updated="(\d{4}-\d{2})"/);
if (!up) problems.push('"Last updated" is missing in About');
else if (up[1] !== ym) problems.push(`"Last updated" shows ${up[1]}, not this month (${ym}): run the build`);

// 10 and 11
for (const m of html.matchAll(/<img\b[^>]*>/g)) {
  const src = (m[0].match(/\bsrc="([^"]*)"/) || [])[1];
  if (!src) continue;   // filled in later (the image viewer, the museum's rooms)
  if (/\.(jpe?g|png)$/i.test(src)) problems.push(`image ${src} is not WebP or SVG, index.html line ${lineOf(html, m.index)}`);
  if (!/\bwidth="\d+"/.test(m[0]) || !/\bheight="\d+"/.test(m[0])) {
    if (!/\.svg$/i.test(src)) problems.push(`image ${src} without width and height, index.html line ${lineOf(html, m.index)}`);
  }
}
for (const m of app.matchAll(/<img src="[^"]*\.(?:jpe?g|png)"/g)) problems.push(`app.js shows a JPEG or PNG at line ${lineOf(app, m.index)}: make it WebP`);
// 12 (headings inside a hidden container, such as the project browser's words, are not read out and are left out)
{
  let last = 0, depth = 0, hiddenAt = -1;
  for (const m of html.matchAll(/<(\/?)(div|h[1-6])\b([^>]*)>/g)) {
    if (m[2] === 'div') {
      if (m[1]) { if (depth-- === hiddenAt) hiddenAt = -1; }
      else { depth++; if (hiddenAt < 0 && /\shidden\b/.test(m[3])) hiddenAt = depth; }
      continue;
    }
    if (m[1] || hiddenAt >= 0) continue;
    const lv = +m[2][1];
    if (last && lv > last + 1) problems.push(`heading h${lv} after h${last} skips a level, index.html line ${lineOf(html, m.index)}`);
    last = lv;
  }
}
// 13
[...html.matchAll(/<section class="panel[^"]*" id="(\w+)"[^>]*>/g)].forEach((m, k) => {
  if (k > 0 && !/aria-hidden="true"/.test(m[0])) problems.push(`the ${m[1]} tab does not start hidden (aria-hidden="true")`);
});
// 14
for (const m of html.matchAll(/<script\b[^>]*\bsrc="https?:\/\/[^"]*"[^>]*>/g)) problems.push(`a script from another site loads with the page, index.html line ${lineOf(html, m.index)}`);
// 15
if (!/requestAnimationFrame\(\(\) => setTimeout\(start, 0\)\)/.test(app.slice(0, 600))) problems.push('app.js no longer waits for the first paint before it starts');
if ((app.match(/^await pause\(\);$/gm) || []).length < 15) problems.push('app.js starts up in too few parts: keep an "await pause();" before each section');

// 16
for (const m of html.matchAll(/<div class="num([^"]*)"[^>]*>([\s\S]*?)<\/div>/g)) {
  const dots = (m[2].match(/<i\b/g) || []).length, solo = /\bsolo\b/.test(m[1]);
  if (!/\bpips\b/.test(m[1])) problems.push(`a page counter is not dots, index.html line ${lineOf(html, m.index)}`);
  else if (dots === 1 && !solo) problems.push(`a card with one page shows a counter, index.html line ${lineOf(html, m.index)}`);
  else if (solo && dots) problems.push(`a counter marked solo still has dots, index.html line ${lineOf(html, m.index)}`);
}
if (!/function pips\([^)]*\) \{[\s\S]{0,250}n < 2/.test(app)) problems.push('app.js: the counter no longer leaves out a card with one page');

console.log(problems.length ? `Site checks: ${problems.length} to fix\n  ` + problems.join('\n  ') : 'Site checks: all passed');
