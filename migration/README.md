# EMET: migration from hand-written HTML to Astro (calliope-vox stack)

Status: the Astro site builds beside the old one. Nothing visitors see changes until the
switch below. The old site (`docs/`, published by `pages.yml`) is untouched.

## What is where
- `src/` Astro site: `pages/` (7 pages, journal, 404, `post-[slug].astro`, `sitemap.xml.ts`,
  `robots.txt.ts`, `llms.txt.ts`), `content/posts/*.md` (33 posts, front matter holds head,
  byline, hero, blog card, llms line), `components/`, `layouts/`, `lib/routes.ts`.
- `brand/tokens.json` (calliope-vox brand contract; `tokens.py check` passes) -> `src/styles/tokens.css`.
  The look itself is still `docs/site.css`, imported as is (live styles win).
- `public/` is generated (git-ignored) from `docs/` assets by `scripts/sync-assets.mjs`.
- URLs keep the published `.html` form (`build.format: file`); `/journal/` keeps its folder form;
  the six old forwarding stubs are Astro `redirects`.
- CI: `quality.yml` (PRs) and `deploy.yml` call calliope-vox `@v1`. `deploy.yml` runs only when
  repository variable `PAGES_FROM_ACTIONS` is `true`; `pages.yml` (old site) runs only when it is not.
- Parity data: `migration/pages.json`, `migration/baseline/summary.json`, `compare-js.txt`, `compare-nojs.txt`.

## Switch (Pages source is already "GitHub Actions": no settings or DNS change)
1. Merge the PR. Nothing changes (variable unset; `pages.yml` still publishes `docs/`).
2. `gh variable set PAGES_FROM_ACTIONS --body true --repo Vorski-Imagineering/emet.audax.earth`
3. `gh workflow run deploy.yml --repo Vorski-Imagineering/emet.audax.earth`, watch it.
4. Check live: every page 200, `/about.html` forwards, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, unknown path gives the 404 page.

## Rollback
`gh variable set PAGES_FROM_ACTIONS --body false` then `gh workflow run pages.yml`.

## After the switch (separate PR)
Move `docs/` assets and `site.css` into `public/` / `src/styles/`, delete old HTML and
`sync-assets.mjs`, rewrite CLAUDE.md for the Astro workflow. Until then edits to `docs/` still
need mirroring: posts now live in `src/content/posts/`.

## Differences on purpose
- sitemap.xml now lists all 40 indexable pages (the old one listed 24 and was stale) and is generated.
- llms.txt is generated (all posts, in blog order).
- `/journal/` index carries `noindex` (a thin list page; it was never in the sitemap).
- A branded 404 page exists (there was none).
- Menu script and share script are bundled/inline instead of `site.js?v=`.
