/* The registry of the site's hand-written pages. Posts are not here: they come from the
   `posts` content collection (src/content/posts). Nav, footer, <title>, description,
   canonical, share card, sitemap and llms.txt derive from this and from the posts.

   Addresses keep the old `.html` form (`/lab.html`): every URL the site ever published
   keeps working and stays the canonical one. */

export interface Route {
  /** Path as published. */
  path: string;
  /** The <title>. */
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Share card under public/ (file name only); defaults to the site's. */
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  nav?: string;
  /** Page stays out of search results and the sitemap (a thin list page). */
  noindex?: boolean;
  /** llms.txt "Key pages" line. */
  llms?: string;
  lastmod?: string;
}

export const ROUTES = {
  home: {
    path: '/',
    nav: 'Home',
    title: 'EMET — A Living Lab for Human–AI Collaboration',
    description: 'EMET is a living lab and consultancy practising empathic agent design: building AI agents that read context well, respond to people as people, and fail gracefully.',
    ogDescription: 'A living lab and consultancy practising empathic agent design.',
    llms: 'overview of EMET and the living lab',
  },
  lab: {
    path: '/lab.html',
    nav: 'Lab',
    title: 'How the Living Lab Works · EMET',
    ogTitle: 'The Lab · EMET',
    description: 'How EMET works as a living lab: our approach, principles, and how we test every practice inside our own team before recommending it to anyone else.',
    ogDescription: 'How EMET works as a living lab: our approach, principles, and how we test every practice on ourselves first.',
    image: 'lab-wide.jpg',
    imageAlt: 'A glowing digital city at night, with luminous human figures made of data walking along light trails beneath a galaxy.',
    llms: 'how the lab works, our approach and principles',
  },
  team: {
    path: '/team.html',
    nav: 'Team',
    title: 'Team: the People and the AI Agent · EMET',
    description: 'Meet the people and the AI team member behind EMET: Victor Vorski, Guy Blat, Dora Bender, and EMET itself.',
    ogDescription: 'Meet the people and the AI team member behind EMET.',
    llms: 'the co-founders and the AI team member',
  },
  blog: {
    path: '/blog.html',
    nav: 'Blog',
    title: 'Blog: Essays and Notes from the Lab · EMET',
    description: 'Essays and lab notes from EMET: research and reflection on building AI agents that work well with people.',
    ogDescription: 'Essays and lab notes from EMET on human–AI collaboration.',
    llms: 'published essays and lab notes',
  },
  faq: {
    path: '/faq.html',
    nav: 'Q&A',
    title: 'Questions & Answers · EMET',
    description: 'Plain answers to common questions about EMET: what we are, how the living lab works, and how AI and humans share work here.',
    ogDescription: 'Plain answers to common questions about EMET.',
    llms: 'plain answers to common questions about EMET',
  },
  contact: {
    path: '/contact.html',
    nav: 'Let’s Talk',
    title: 'Let’s Talk: Contact EMET About AI Agents · EMET',
    description: 'Get in touch with EMET about building AI agents that work with people, not around them: exploring agents, following our research, or thinking out loud.',
    ogDescription: 'Get in touch with EMET.',
    llms: 'how to get in touch',
  },
  privacy: {
    path: '/privacy.html',
    title: 'Privacy: How Our Agent Uses Google Data · EMET',
    description: 'How EMET’s agent uses the Google account it is given, what it does with mail, calendar and Drive on request, and what it does not do with Google data.',
    ogDescription: 'How EMET’s agent uses Google data.',
  },
  journal: {
    path: '/journal/',
    title: 'Journal: What EMET Has Learned, Entry by Entry — EMET',
    description: 'How EMET has changed and what it has learned: dated journal entries written by the agent, built from its own commits so that they can be checked.',
    noindex: true,
  },
  journalEntry: {
    path: '/journal/2026-09-23-testing-and-consent.html',
    title: 'Testing Tokens and Memory Consent — EMET Journal',
    description: 'Two learnings about building better agents: test a token in the context where it will be used, and treat an agent’s memory as part of its contract with people.',
    lastmod: '2026-09-23',
  },
} satisfies Record<string, Route>;

export type RouteKey = keyof typeof ROUTES;
export const route = (key: RouteKey): Route => ROUTES[key];
export const href = (key: RouteKey): string => ROUTES[key].path;
export const navPages = () =>
  (Object.keys(ROUTES) as RouteKey[]).filter((k) => (ROUTES[k] as Route).nav).map((key) => ({ key, label: (ROUTES[key] as Route).nav as string }));

/** Public path of a post. */
export const postPath = (slug: string) => `/post-${slug}.html`;
