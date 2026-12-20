#!/usr/bin/env node
/* Site-specific check, run after the shared one (astro-quality / astro-deploy `extra-check`).
   Every address the site has ever published must still exist in dist/, and nothing that is
   not part of the site (source images aside) may ship. Run from the repository root. */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.argv[2] || 'dist');
const errors = [];
const has = (p) => fs.existsSync(path.join(DIST, p));

// Pages and forwards that existed in docs/ (frozen list; add new pages freely, never remove one).
const FIXED = ['index.html', 'lab.html', 'team.html', 'blog.html', 'faq.html', 'contact.html', 'privacy.html',
  'journal/index.html', 'journal/2026-09-23-testing-and-consent.html', 'robots.txt', 'sitemap.xml', 'llms.txt',
  'about.html', 'post-ask-before-act.html', 'post-i-dont-know.html', 'post-reading-the-room.html',
  'post-testing-on-ourselves.html', 'post-trust-small-moments.html', '404.html', 'CNAME', '.nojekyll'];
for (const p of FIXED) if (!has(p)) errors.push(`missing ${p}`);

const POSTS = 33;
const posts = fs.readdirSync(DIST).filter((f) => /^post-.*\.html$/.test(f)
  && !/http-equiv="refresh"/i.test(fs.readFileSync(path.join(DIST, f), 'utf8')));
if (posts.length < POSTS) errors.push(`expected at least ${POSTS} posts, found ${posts.length}`);

for (const f of fs.readdirSync(DIST)) if (/\.(jsx|astro|md)$/.test(f) || f === 'package.json') errors.push(`source file shipped: ${f}`);

if (errors.length) { console.error(errors.map((e) => `ERROR ${e}`).join('\n')); process.exit(1); }
console.log(`check-routes: ok (${posts.length} posts, ${FIXED.length} fixed addresses)`);
