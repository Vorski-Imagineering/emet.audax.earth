/* /robots.txt from site.config.ts. 'open' welcomes every crawler, including AI crawlers;
   'closed' disallows everything. robots.txt is a request, not access control. */
import type { APIRoute } from 'astro';
import { site } from '../site.config';

export const GET: APIRoute = ({ site: origin }) => {
  const sitemap = new URL('/sitemap.xml', origin ?? site.url).href;
  const body = site.robots === 'closed'
    ? ['User-agent: *', 'Disallow: /', '']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap}`, ''];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
