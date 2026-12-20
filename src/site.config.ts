/* The one place for facts about this site. Everything else (head, JSON-LD, robots.txt,
   llms.txt, the footer) reads from here. The look is in brand/tokens.json (new code) and
   docs/site.css (the old global styles, kept as they are during the migration). */

export const site = {
  /** Production origin, no trailing slash. The build uses SITE_URL from the environment
      when it is set (the shared workflows set it), else this. */
  url: 'https://emet.audax.earth',
  name: 'EMET',
  description:
    'EMET is a living lab and consultancy practising empathic agent design: building AI agents that read context well, respond to people as people, and fail gracefully.',
  lang: 'en',
  locale: 'en_US',
  /** Share card used by pages without their own image (the live site's choice: the logo). */
  defaultImage: '/logo.png',
  defaultImageAlt: 'EMET: the aleph mark',
  logo: '/logo.png',
  favicon: '/favicon-32.png',
  organization: {
    name: 'EMET',
    sameAs: [
      'https://www.linkedin.com/company/emet-a-living-lab/',
      'https://www.youtube.com/@EMET-a-Living-Lab',
    ] as string[],
  },
  robots: 'open' as 'open' | 'closed',
  email: 'emet.living.lab@gmail.com',
  /** Old hash-routed links: none (this site never had any). */
  hashForward: {} as Record<string, string>,
} as const;

export type Site = typeof site;
