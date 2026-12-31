// Sanity-checks the built site in dist/: the page must be prerendered, every
// local file it references must exist, and the structured data must be valid.
import { createHash } from 'node:crypto';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = 'dist';
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const problems = [];
const expect = (ok, message) => { if (!ok) problems.push(message); };

expect(!/<!--app-(head|html)-->/.test(html), 'a build placeholder was left in index.html');
expect(/<div id="root">\s*<a class="skip"/.test(html), 'the page is not prerendered into #root');
expect(/<h1[\s>]/.test(html), 'the prerendered page has no <h1>');
expect(/<style>[^<]{1000,}<\/style>/.test(html), 'the stylesheet was not inlined');
expect(!html.includes('fonts.googleapis.com'), 'the page still loads fonts from Google');

for (const id of ['work', 'expertise', 'experience', 'credentials', 'contact', 'cred-aws', 'cred-fmva', 'top', 'main']) {
  expect(html.includes(`id="${id}"`), `missing section or anchor #${id}`);
}
for (const [, hash] of html.matchAll(/href="#([^"]+)"/g)) {
  expect(html.includes(`id="${hash}"`), `in-page link #${hash} has no target`);
}

// Local files referenced from attributes, srcset lists and CSS url().
const refs = new Set(['/404.html', '/robots.txt', '/sitemap.xml', '/_headers']);
for (const [, value] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) refs.add(value);
for (const [, list] of html.matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/gi)) {
  for (const part of list.split(',')) refs.add(part.trim().split(/\s+/)[0]);
}
for (const [, value] of html.matchAll(/url\(["']?(\/[^"')]+)/g)) refs.add(value);
for (const ref of refs) {
  if (ref === '/' || !ref.startsWith('/')) continue;
  await access(path.join(dist, ref)).catch(() => problems.push(`missing file: ${ref}`));
}

for (const [link] of html.matchAll(/<a\s[^>]*target="_blank"[^>]*>/g)) {
  expect(/rel="[^"]*noopener/.test(link), `new-tab link without rel="noopener": ${link.slice(0, 80)}`);
}

// The inline theme script must be the one the Content-Security-Policy allows.
const headers = await readFile(path.join(dist, '_headers'), 'utf8');
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
expect(inline.length === 1, `expected exactly one inline script, found ${inline.length}`);
expect(!headers.includes('__THEME_SCRIPT_HASH__'), 'the CSP hash placeholder was not replaced in _headers');
if (inline.length === 1) {
  const hash = `sha256-${createHash('sha256').update(inline[0][1]).digest('base64')}`;
  expect(headers.includes(`'${hash}'`), 'the CSP in _headers does not allow the inline theme script');
}

const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
expect(ld, 'structured data (JSON-LD) is missing');
if (ld) {
  try { JSON.parse(ld[1]); } catch (error) { problems.push(`structured data is not valid JSON: ${error.message}`); }
}
JSON.parse(await readFile(path.join(dist, 'site.webmanifest'), 'utf8'));

if (problems.length) {
  console.error(`Build check failed:\n${problems.map(p => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`Build check passed (${refs.size} local files referenced, ${(html.length / 1024).toFixed(1)} kB of HTML).`);
