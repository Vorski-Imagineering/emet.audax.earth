import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* One Markdown file per post, src/content/posts/<slug>.md, published at /post-<slug>.html.
   The body is the essay; everything else (head, byline, hero, blog card, llms.txt line)
   comes from this front matter. */
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    /** The h1 and og:title. */
    title: z.string(),
    /** The <title> before " · EMET" (shorter than the h1 where the h1 is long). */
    seoTitle: z.string(),
    /** Meta description and og:description (unless ogDescription differs). */
    description: z.string(),
    ogDescription: z.string().optional(),
    /** Display name(s) as printed in the byline, e.g. "Guy Blat" or "A, B & EMET". */
    author: z.string(),
    /** Print "By " before the author in the byline (the live pages differ). */
    byPrefix: z.boolean().default(true),
    published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    kind: z.enum(['essay', 'lab', 'video']),
    /** Kicker above the h1 when it is not the kind's name. */
    label: z.string().optional(),
    readMinutes: z.number(),
    /** Hero and share image under public/ (file name only). */
    image: z.string(),
    imageAlt: z.string(),
    imageWidth: z.number(),
    imageHeight: z.number(),
    /** Square corners on the hero (the live pages differ). */
    heroFlat: z.boolean().default(false),
    /** The body carries its own hero and a video embed (one post). */
    special: z.boolean().default(false),
    cardTitle: z.string(),
    cardText: z.string(),
    cardMeta: z.string().optional(),
    cardImage: z.string().optional(),
    cardImageAlt: z.string().optional(),
    cardImageWidth: z.coerce.number().optional(),
    cardImageHeight: z.coerce.number().optional(),
    /** Place on the blog page, lower first; 0 (the default) puts a new post on top, newest first. */
    cardFlat: z.boolean().default(false),
    listOrder: z.number().default(0),
    /** Load Inter 600 (the live pages differ). */
    inter600: z.boolean().default(false),
    /** Show the "Email" link in the footer (a few live pages omit it). */
    footerEmail: z.boolean().default(true),
    /** One line for llms.txt. */
    llms: z.string().optional(),
  }),
});

export const collections = { posts };
