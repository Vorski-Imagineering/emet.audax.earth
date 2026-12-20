// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.config.ts';

// With build.format 'file', src/pages/journal/index.astro is written as journal.html. The old
// site published /journal/ (journal/index.html), so move each listed page back to its folder.
const folderIndexes = ['journal'];
const folderIndex = () => ({
  name: 'folder-index',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      for (const name of folderIndexes) {
        const from = path.join(out, `${name}.html`);
        fs.mkdirSync(path.join(out, name), { recursive: true });
        fs.renameSync(from, path.join(out, name, 'index.html'));
      }
    },
  },
});

// Static output, one file per page (/lab.html -> lab.html): the site's published addresses
// end in .html and stay exactly as they were. sitemap.xml, robots.txt and llms.txt are
// written by endpoints in src/pages/ (the sitemap keeps its old /sitemap.xml address).
export default defineConfig({
  site: process.env.SITE_URL || site.url,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'file' },
  markdown: { smartypants: false },
  integrations: [folderIndex()],
  // Old addresses that forward: Astro writes a noindex meta-refresh page with a canonical
  // to the target (GitHub Pages has no server redirects). These existed as hand-written
  // stubs in docs/; they are listed here so they keep working.
  redirects: {
    '/about': '/lab.html',
    '/post-ask-before-act': '/post-agent-staffing-agency.html',
    '/post-i-dont-know': '/post-inside-the-lab.html',
    '/post-reading-the-room': '/post-inside-the-lab.html',
    '/post-testing-on-ourselves': '/post-inside-the-lab.html',
    '/post-trust-small-moments': '/blog.html',
  },
});
