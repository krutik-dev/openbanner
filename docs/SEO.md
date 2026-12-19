# SEO log

What has been changed for search, why, and what to check next. Read this before changing titles, routing, `robots.txt` or the prerender step. Add to it when you do.

## Stage

Early, coverage-building. The site has three indexable pages, no Search Console data yet, and no known traffic. At this stage new useful pages matter more than polishing existing ones. (Inferred on 2026-12-13 from the repository and the live site; no traffic figures were available.)

## Baseline before 2026-12-13

Observed on the live site, `https://openbanner.krutikpatel.dev`, before the first SEO change:

- Every page was an empty `<div id="root">`. All content was drawn by JavaScript, so crawlers that don't run it (AI search bots, LinkedIn/Slack/X link previews, Bing in part) saw nothing.
- `/robots.txt` and `/sitemap.xml` returned the app's HTML with status 200.
- Any made-up path returned the home page with status 200 (soft 404s).
- `/templates/` and `/templates` both returned 200 (duplicate URLs).
- No canonical tags, Open Graph or Twitter tags, share image or structured data. `/edit` was indexable.
- `http://` returned 200 instead of redirecting to `https://` (see open items).

## Changelog

### 2026-12-19: first audit fixes

A full audit on 2026-12-19 scored the site 76/100 with nothing blocking indexing. Its main point: the pages are sound, but nothing connects the site to the rest of the web yet (see open items). These are the repository changes it led to.

- **Repository links.** `REPO_URL` pointed at the old owner, `Krutik460/openbanner`, which redirects. It now lives in `src/lib/constants.ts` as `krutik-patel-dev/openbanner`; the footer, the guide and the structured data all read it. `README.md` and `CONTRIBUTING.md` were fixed too, and the README now links to the live site.
- **Hero buttons.** The home hero has "Start designing" and "Browse templates" buttons. Before, the only way to start above the fold was the clickable profile preview, whose "Click to start blank" note was cut off on phones. For someone who already has a design, every "Start designing" button reads "Continue my design" and returns to it (`StartButton` in `src/features/welcome/shared.tsx`), because a blank banner would replace their design.
- **Templates page.** Every template has a one-sentence `description` and a `lead` (what a visitor reads first: the pitch, the name or a fixed message) in `src/lib/templates.ts`. The page groups templates by `lead` with a short introduction to each group. Why: the page had about 77 words and 24 name-only tiles. Its title is now "24 free LinkedIn banner templates | Openbanner", with the number taken from the template list.
- **Home page questions.** A "Questions, answered" section with six plain headings, the first of which says in one sentence what Openbanner is. No `FAQPage` markup (see Decisions).
- **Size guide.** A "Start designing" button after the introduction; a 44 px row in the text-size table, so the table agrees with the "nothing smaller than about 44 px" rule; the three common problems are phrased as questions.
- **Structured data.** Moved from `scripts/prerender.mjs` to `src/lib/structuredData.ts`, where it is type-checked and tested. Added an `Organization` node that `WebSite`, `WebApplication` and `Article` point to. It has no `sameAs` or `logo` yet: the repository is the app's source, not a profile of the organisation, and there is no raster logo. The `Article` now has a `WebPage` as `mainEntityOfPage`. The guide's publication date is `GUIDE_PUBLISHED` in `src/lib/seo.ts`, separate from `updated`.
- **Font preload.** Every prerendered page preloads the Inter font. With more text on the templates page, the late font swap moved the page (layout shift 0.06 in a local test); with the preload it is 0.
- **Headers.** `public/_headers` sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy` on the site's pages and files, and caches `og.png` and `favicon.svg` for a day. No Content-Security-Policy yet: it has to allow the inline script in `index.html` and needs testing first.
- **Tests.** `src/entry-server.test.tsx` renders each page the way the build does and checks the text a crawler gets. `src/lib/seo.test.ts` checks title and description lengths and the structured data.
- **Dates.** `updated` is 2026-12-19 for all three pages, since all three changed.

### 2026-12-13: SEO foundations

- **Prerendering.** `npm run build` now renders `/`, `/templates` and `/linkedin-banner-size` to static HTML (`src/entry-server.tsx` and `scripts/prerender.mjs`), and `src/main.tsx` hydrates it. Each page gets its own title, description, canonical URL, Open Graph and Twitter tags. Why: so non-JavaScript crawlers and link previews get the real page.
- **Real 404s.** `wrangler.jsonc` switched from `single-page-application` to `404-page`, with `drop-trailing-slash`. Unknown paths now return `404.html` with status 404. `/templates/` and `/templates.html` redirect to `/templates`. Why: soft 404s and duplicate URLs.
- **Crawl files.** `robots.txt` and `sitemap.xml` are generated from `src/lib/seo.ts`, so the sitemap always lists exactly the indexable pages.
- **Editor noindex.** `/edit` has `<meta name="robots" content="noindex">` and an `X-Robots-Tag: noindex` header (`public/_headers`). It deliberately has no canonical tag.
- **Structured data.** `WebSite` and `WebApplication` on the home page, `Article` on the guide.
- **Share image.** `public/og.png`, 1200 × 630.
- **New page.** `/linkedin-banner-size`, a guide to the banner size, what the profile photo covers, safe zones and text size. It is linked from the header, the footer, two homepage feature tiles and the templates page intro.
- **Titles.** The home title moved the search term first: "Free LinkedIn banner maker with profile preview | Openbanner" (was "Openbanner - free LinkedIn banner maker"). The templates page H1 is now "LinkedIn banner templates" (was "Templates").
- **Caching.** `/assets/*` (hashed file names) are now cached for a year.

## Decisions

- **Prerender and hydrate rather than switch frameworks.** The app is a Vite SPA with three public pages. A small build step gets the SEO benefit without a framework migration. It hydrates instead of re-rendering so the landing page's entrance animation doesn't play twice. The app passes `prerendered` to `App` because zustand reports the store's initial state while hydrating (`screen: 'loading'`). Without that prop, React silently left an orphaned copy of the page. Don't remove it.
- **A returning visitor with a saved design is hidden from the landing page until the editor opens** (inline script in `index.html`, keyed on the `openbanner:current-design` localStorage entry). This only applies on `/`. On `/templates` and the guide, a returning visitor stays on the page they asked for, because they probably arrived there from a search result.
- **No ratings in structured data.** Google shows a Software App rich result only with a rating or review. Openbanner has none, so the `WebApplication` markup is there to describe the site, not to win a rich result. Never add made-up ratings.
- **The FAQ is plain headings, not `FAQPage` markup.** Google no longer shows FAQ rich results for sites like this one. This covers the questions on the home page as well as the guide.
- **Templates are grouped by what a visitor reads first, not by profession.** Role names ("for developers", "for sales") would not be true of most of the designs. Only Terminal is described as made for developers. Per-profession pages wait until a role has several templates of its own and Search Console shows people searching for it.
- **No `BreadcrumbList` on the guide.** The visible trail reads "Openbanner / Guide", and markup has to match what is shown. Not worth a rich result one level deep.
- **Template descriptions describe the design as it looks with placeholder text.** If a template's colours or layout change, update its `description` in `src/lib/templates.ts`.
- **The guide is credited to Openbanner, not a named person.** Add a real byline only if a real person wrote or reviewed it.
- **The guide states the photo positions are Openbanner's own measurements.** LinkedIn's help page says the cover image sits behind the profile photo but publishes no positions. The numbers come from `AVATAR` in `src/lib/constants.ts` and the page reads them from there, so they stay in step with the editor.
- **`/edit` is noindexed, not disallowed in robots.txt.** A blocked page's `noindex` is never seen, so a disallowed URL can still be indexed from links.

## Sources checked on 2026-12-13

- LinkedIn's cover image specification: JPG or PNG, under 8 MB, 1584 × 396 recommended. [LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a568217/add-or-change-the-background-photo-on-your-profile). Several third-party guides wrongly say 4 MB or list GIF.
- Google: [site names](https://developers.google.com/search/docs/appearance/site-names) (`WebSite` with `name` and `url`, home page only) and [software apps](https://developers.google.com/search/docs/appearance/structured-data/software-app) (a rating or review is required for the rich result).

## Open items and review dates

- [ ] **Turn on "Always Use HTTPS"** for the zone in the Cloudflare dashboard (SSL/TLS → Edge Certificates). `http://` currently serves 200. This can't be set from the repository.
- [ ] **Connect Google Search Console and Bing Webmaster Tools** (both free; verify with a DNS record) and submit `https://openbanner.krutikpatel.dev/sitemap.xml`. Every later decision is guesswork without query data.
- [ ] **Validate after deploy:** run the guide and home page through the Rich Results Test, the home page through the Schema Markup Validator (site names aren't in the Rich Results Test), and the home URL through LinkedIn's Post Inspector to refresh any cached preview.
- [ ] **Recheck indexing on 2027-01-10, 2027-02-07 and 2027-03-07** (about 4, 8 and 12 weeks after deploy): indexed pages, and impressions and clicks for "linkedin banner size" and "linkedin banner maker". Check Google's data-anomalies page before trusting a trend.
- [ ] **Review the guide by 2027-06-13**, or sooner if LinkedIn changes its profile layout or the cover image spec. If `AVATAR` in `src/lib/constants.ts` changes, update `updated` for the guide in `src/lib/seo.ts`. `updated` is typed by hand for every page: change it whenever a page's content changes in a way a reader would notice.
- [ ] **Cloudflare injects `agent:*` meta tags** (its AI Search "search for agents" feature) into every page. This is a zone setting. On 2026-12-19 the endpoint they point to, `/.well-known/search`, returned "No results found" for every query, while the tags tell AI agents to use it instead of reading the pages. Turn the feature off, or index the three pages and check a query returns the guide.
- [ ] **Turn on HSTS** in Cloudflare (same panel as Always Use HTTPS) once the redirect is confirmed.
- [ ] **Fill in the GitHub repository's description, website and topics.** All three were empty on 2026-12-19. `gh repo edit krutik-patel-dev/openbanner --description "Free, open-source LinkedIn banner maker that lets you design on a preview of your own profile. No account. MIT." --homepage "https://openbanner.krutikpatel.dev" --add-topic linkedin,linkedin-banner,banner-maker,open-source,react,vite,typescript`
- [ ] **First links.** `krutikpatel.dev` has no DNS record, so nothing there links to this subdomain. A page on it, or a link from wherever your own site lives, is the cheapest first link. Another product called OpenBanner (openbanner.co, for Twitter banners) exists, so write "Openbanner, a LinkedIn banner maker" at first mention.
- [ ] **Say how the photo positions were measured** (devices, date) in the guide. Other guides publish conflicting numbers; the method is what makes these worth citing.
- [ ] **Privacy wording.** The site says "no third-party requests". The pages make none, but Cloudflare's Network Error Logging header lets a browser report failed connections to `a.nel.cloudflare.com`. Turn that off for the zone or narrow the wording.
- [ ] **Speed, next step.** The home page loads the whole editor (about 325 KB compressed, with Konva) and about 20 font files, because template thumbnails are drawn as canvases after load. Rendering them to images at build time would let the landing pages ship without the editor. It also gives the site its first indexable images. This changes the build, so it is its own piece of work.
- [ ] **Page scroll.** The landing pages scroll inside an inner container (`Welcome.tsx`), not the document. Search engines still get all the text, but a phone's browser toolbar cannot collapse. Low priority.
- [ ] **Next content, once Search Console has data:** candidates are a company page cover size and per-profession template pages. The audit's advice: add the company size as a section of the existing guide, not a new page (same search intent), and verify it with LinkedIn on the day it is published. On 2026-12-19 one LinkedIn Help page said 1512 × 256 and a search snippet for another said 4200 × 700. Build per-profession pages only where there is demand, and check each against the existing pages for duplicate intent first.
