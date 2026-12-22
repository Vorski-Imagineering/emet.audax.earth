/* /sitemap.xml: every indexable page, each with a <lastmod>: a post's publish date, a page's
   own override in lib/routes.ts, else the date of the last git commit that touched its source
   file (scripts/lastmod.mjs; the shared workflows check out full history for this).
   Written here, not by @astrojs/sitemap, so the address stays /sitemap.xml as it has always
   been (search consoles and robots.txt know it) and the .html addresses are listed as
   published. Redirect stubs and 404 are left out. */
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { ROUTES, type Route } from '../lib/routes';
import { allPosts, urlOf } from '../lib/posts';
import { makeLastmod } from '../../scripts/lastmod.mjs';

const lastmod = makeLastmod(process.cwd());
const day = (iso?: string) => iso?.slice(0, 10);

export const GET: APIRoute = async ({ site: origin }) => {
  const base = (origin ?? new URL(site.url)).href.replace(/\/+$/, '');
  const posts = await allPosts();
  const newest = posts.map((p) => p.data.published).sort().at(-1);
  const entries = [
    ...Object.values(ROUTES as Record<string, Route>).filter((r) => !r.noindex).map((r) => ({ path: r.path, lastmod: r.lastmod ?? (r.path === '/blog.html' || r.path === '/' ? newest : day(lastmod(r.path.replace(/\.html$/, '')))) })),
    ...posts.map((p) => ({ path: urlOf(p), lastmod: p.data.published })),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((e) => `  <url><loc>${base}${e.path}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
