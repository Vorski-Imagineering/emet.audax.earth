import { getCollection, type CollectionEntry } from 'astro:content';
import { postPath } from './routes';

export type Post = CollectionEntry<'posts'>;

export const KIND_LABEL = { essay: 'Essay', lab: 'Lab Notes', video: 'Video' } as const;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Blog order: by listOrder (the order the posts have always had on the blog page; a new post
    leaves it at 0 and so goes to the top), then newest first. The first post is the featured one. */
export async function allPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort((a, b) =>
    a.data.listOrder - b.data.listOrder || b.data.published.localeCompare(a.data.published));
}
const parts = (p: string) => p.split('-').map(Number) as [number, number, number];
export const longDate = (p: string) => { const [y, m, d] = parts(p); return `${d} ${MONTHS[m - 1]} ${y}`; };
export const shortDate = (p: string) => { const [y, m, d] = parts(p); return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`; };
export const kicker = (p: Post) => p.data.label ?? KIND_LABEL[p.data.kind];
export const cardMeta = (p: Post) => p.data.cardMeta ?? `${KIND_LABEL[p.data.kind]} · ${p.data.author} · ${shortDate(p.data.published)}`;
export const urlOf = (p: Post) => postPath(p.id);
/** "A, B & C" -> ["A", "B", "C"] */
export const authorList = (a: string) => a.split(/,\s*|\s+&\s+/).filter(Boolean);
