#!/usr/bin/env node
/* Copy the old site's static assets (images, video, icons, CNAME) from docs/ into public/,
   which Astro serves at the site root. docs/ stays the single source until the switch-over
   (the old pages.yml still publishes it); public/ is git-ignored. Skipped: the old HTML pages
   and the files the Astro build now generates or bundles (site.css, site.js, robots.txt,
   sitemap.xml, llms.txt). After the switch, move these files into public/ and delete this script. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'docs');
const DST = path.join(ROOT, 'public');
const SKIP = new Set(['site.css', 'site.js', 'robots.txt', 'sitemap.xml', 'llms.txt']);

let n = 0;
const walk = (dir, rel = '') => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = path.posix.join(rel, e.name);
    if (e.isDirectory()) { walk(path.join(dir, e.name), r); continue; }
    if (e.name.endsWith('.html') || SKIP.has(r) || e.name === '.DS_Store') continue;
    const to = path.join(DST, r);
    const from = path.join(dir, e.name);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (!fs.existsSync(to) || fs.statSync(to).mtimeMs !== fs.statSync(from).mtimeMs || fs.statSync(to).size !== fs.statSync(from).size) {
      fs.copyFileSync(from, to);
      fs.utimesSync(to, fs.statSync(from).atime, fs.statSync(from).mtime);
    }
    n++;
  }
};
fs.mkdirSync(DST, { recursive: true });
walk(SRC);
console.log(`sync-assets: ${n} files from docs/ to public/`);
