/* /feed.xml: an RSS 2.0 feed of the journal posts (src/content/posts), made with the official
   @astrojs/rss package. Titles, dates and descriptions are each post's own front matter, in the
   blog's order (newest listing first, see lib/posts.ts). Every head links it (rel="alternate"). */
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { allPosts, urlOf } from '../lib/posts';

export const GET: APIRoute = async ({ site: origin }) => {
  const base = origin ?? new URL(site.url);
  const posts = (await allPosts()).sort((a, b) => b.data.published.localeCompare(a.data.published));
  return rss({
    title: site.name,
    description: site.description,
    site: base,
    customData: `<language>${site.lang}</language><atom:link href="${new URL('/feed.xml', base).href}" rel="self" type="application/rss+xml"/>`,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(`${p.data.published}T00:00:00Z`),
      link: urlOf(p),
    })),
  });
};
