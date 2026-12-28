// Launch check: runs after `astro build` and reads the finished pages in dist/.
//
// It fails the build while anything unfinished would go live:
//   - placeholder text in [square brackets], such as "[To be confirmed]"
//     (also inside the data handed to the order and invite forms);
//   - "Sample date" labels on events (business.showSampleDates);
//   - no domain yet: every page needs a canonical link and a full https://
//     address for its link-preview image, which come from `site` in astro.config.mjs;
//   - the Netlify "hidden preview" header (noindex) still in netlify.toml.
//
// Draft text that reads like real text (the menu descriptions marked
// 'temporary') cannot be seen here: the dev-only /content-check page lists it.
//
//   node scripts/launch-check.mjs          fail (exit 1) if anything is found
//   node scripts/launch-check.mjs --warn   list it, but let the build pass

import fs from 'node:fs';
import path from 'node:path';

const warnOnly = process.argv.includes('--warn');
const dist = path.resolve('dist');

if (!fs.existsSync(dist)) {
  console.error('launch-check: dist/ not found. Run astro build first.');
  process.exit(1);
}

/** @param {string} dir @returns {string[]} */
function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith('.html') ? [p] : [];
  });
}

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&amp;/g, '&');

/** @type {Map<string, Set<string>>} problem → pages */
const problems = new Map();
const add = (problem, page) => {
  if (!problems.has(problem)) problems.set(problem, new Set());
  problems.get(problem).add(page);
};

for (const file of htmlFiles(dist)) {
  const page = '/' + path.relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const raw = fs.readFileSync(file, 'utf8');
  // Scripts and styles hold selectors and code, not page text.
  const html = decode(
    raw
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[\s\S]*?<\/style>/gi, '')
      .replace(/data-pending="[^"]*"/g, ''),
  );

  for (const m of html.matchAll(/\[([A-Z][^\[\]<>"{}]{2,90})\]/g)) add(`Placeholder: [${m[1]}]`, page);
  // Details a page works without (it shows no text for them), marked data-pending="[…]".
  for (const m of raw.matchAll(/data-pending="([^"]+)"/g)) add(`Missing: ${decode(m[1])}`, page);
  if (/>\s*Sample date/.test(html)) add('“Sample date” labels on events (set business.showSampleDates to false)', page);

  if (!/<link rel="canonical" href="https:\/\//.test(raw)) add('No domain: set `site` in astro.config.mjs (canonical link missing)', page);
  if (!/<meta property="og:image" content="https:\/\//.test(raw)) add('No domain: link-preview image needs a full https:// address', page);
}

// The Netlify hidden-preview header keeps every page out of search engines.
const netlify = path.resolve('netlify.toml');
if (fs.existsSync(netlify) && /^\s*X-Robots-Tag\s*=\s*"noindex"/m.test(fs.readFileSync(netlify, 'utf8'))) {
  add('Hidden from search engines: remove the "Hidden preview" header in netlify.toml', 'every page');
}

const pages = htmlFiles(dist).length;
if (problems.size === 0) {
  console.log(`launch-check: ${pages} pages, nothing unfinished. Ready to launch.`);
  process.exit(0);
}

const lines = [...problems].map(([problem, where]) => {
  const list = [...where].sort();
  const shown = list.length > 4 ? `${list.slice(0, 4).join(', ')} and ${list.length - 4} more` : list.join(', ');
  return `  • ${problem}\n      on ${shown}`;
});
const head = warnOnly
  ? `launch-check (draft build): ${problems.size} unfinished item(s) across ${pages} pages. Fine for a preview, not for launch:`
  : `launch-check: ${problems.size} unfinished item(s) across ${pages} pages. Not ready to launch:`;
console[warnOnly ? 'warn' : 'error'](`\n${head}\n${lines.join('\n')}\n`);
if (!warnOnly) {
  console.error('Fill these in (see /content-check while running the dev server), or use `npm run build:draft` for a preview build.\n');
  process.exit(1);
}
