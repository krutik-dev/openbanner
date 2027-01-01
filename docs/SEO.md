# SEO log

What has been changed for search, why, and what to check next. The plan for new pages is in `docs/CONTENT-STRATEGY.md`. Read this before changing titles, routing, `robots.txt` or the prerender step. Add to it when you do.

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

### 2027-01-01: four more guides, and links between the owner's sites

- **Published:** `/guides/backgrounds`, `/guides/nursing`, `/guides/tech` and `/guides/linkedin-banner-ideas`, the next stage in `docs/CONTENT-STRATEGY.md`. The plan said one at a time, so that Search Console shows what each page did. It reports each page separately, so four at once can still be told apart, and the site has more to gain from being found than from waiting. Still unpublished: `quotes`, `open-to-work`, `cyber-security`, `professional`, `image-sizes`, `size-guide-extras`.
- **Who made it.** The footer of every page names Krutik Patel and links to krutikpatel.dev, which now exists and links here from `/work` and `/work/openbanner`. The `Organization` in the structured data has him as its `founder`, under the same `@id` krutikpatel.dev uses (`MAKER` in `src/lib/constants.ts`). Guides are still credited to Openbanner.
- **Repository links.** The GitHub organisation is now `krutik-dev`. The old address redirects, but `REPO_URL`, `README.md` and `CONTRIBUTING.md` use the new one.

### 2026-12-19: the app and the guides kept apart

The owner's decision after seeing the first version: the app stays clean, and text written for search lives in guides. This replaces what the entry below says about addresses and links.

- **`/templates` is an app page again.** A heading, one sentence, filters, and every template as a picture with its name: all 67, whether or not a set's guide is published. The second intro paragraph, the group introductions and the per-template descriptions, added after the first audit and live for a few days, are gone from this page. The descriptions are still each image's alt text, and they are printed on the set guides.
- **Guides have their own section.** `/guides` lists the published guides as cards, and "Guides" replaces "Size guide" in the header. A set's guide is at `/guides/<set>` (was `/templates/<set>`, never deployed). The unpublished ideas and image sizes guides moved to `/guides/linkedin-banner-ideas` and `/guides/linkedin-image-sizes`. The size guide stays at `/linkedin-banner-size`, the address Google has.
- **Links.** The home page and `/templates` no longer link to individual guides; every page links to `/guides` from the header and footer.
- **Types of banners.** `/guides` has two sections: "Types of banners" for the set guides, and "Size and planning" for the size guide and the other written guides.
- **Each set guide is about its own type.** The shared "Choosing a banner" heading and the closing paragraph that five guides repeated are gone. Each guide's introduction has a heading of its own with the type's main term, and a section for the type's other terms: minimalist maps plain, simple and clean to designs and says how to keep a simple banner from looking empty; tech and cyber security choose and give example lines by role; nursing has a section for pharmacy, medical and other healthcare roles; backgrounds names its black, blue and abstract designs in full; quotes heads its advice with "motivational quotes".
- **Cost to watch.** `/templates` had started to carry text for "linkedin banner templates" and "cover photo". If its impressions fall in Search Console after this deploys, the first thing to try is a short text block at the foot of the page, below the gallery.

### 2026-12-19: template sets and guides written, minimalist published

Carries out `docs/CONTENT-STRATEGY.md`. Each new page goes live when its key is added to `src/content/live.ts`. `/templates/minimalist` is the first: the sitemap now lists four pages, `/templates` and the home page link to it, and the `/templates` title counts its two new templates (26).

- **Template pictures.** Every template is drawn to `public/banners` by `npm run render`: a 1584 × 396 JPG and a 792 × 198 WebP, named for what people search (`nursing-linkedin-banner-template-pulse.jpg`), with alt text from the template's description. The home page and `/templates` now show these pictures instead of canvases, so the site has images in its HTML for the first time. This is live with the next deploy, whatever is published.
- **Template sets.** `/templates/<set>`, one file each in `src/content/sets`: minimalist (8 designs, 2 new), backgrounds (10), nursing (6), tech (6, 5 new), quotes (6), open-to-work (4), cyber-security (4), professional (6). 43 new templates. Each page has its own introduction, `CollectionPage` structured data listing its images, and links to two related sets, `/templates` and the size guide. A published set is linked from `/templates`, from the home page and from related sets, and its templates join the editor's list and the count in the `/templates` title.
- **Download as is.** Templates with no placeholder text (the backgrounds, four quote layouts, one open-to-work design) have a link that saves the 1584 × 396 JPG.
- **Guides.** `/linkedin-banner-ideas` (key `ideas`) and `/linkedin-image-sizes` (key `image-sizes`), and three additions to the size guide (key `size-guide-extras`): the Canva question, a transparent safe-zone overlay to download (`public/linkedin-banner-safe-zone-1584x396.png`, made by `scripts/render-safe-zone.mjs`), and how to check the photo positions.
- **Sources.** Every figure in the image sizes guide was read from LinkedIn Help on 2026-12-19, and each row links to its page. The open-to-work page quotes LinkedIn Help's Open to Work article, read the same day. Of the 27 lines on the quotes page, 20 were written for the site and 7 are quotations from authors who died before 1911, each checked against the text of the work.

### 2026-12-19: wording from measured keyword data

Volumes were measured for the first time (see Keyword data). The pages said "banner" almost everywhere, while thousands of searches use other words for the same image.

- **Other names for a banner.** "Cover photo" and "background photo" now appear on all three pages: in the home page's "What is Openbanner?" answer, the templates page introduction and description, and the guide's first paragraph.
- **Guide title.** "LinkedIn banner and cover photo size: 1584 × 396 pixels" (was "LinkedIn banner size: 1584 × 396 px, safe zones and tips"). "Safe zone" has about 50 searches a month; "cover photo size" has 3,600. The description and the first H2 now say "dimensions", and the spec table's "Shape" row is "Aspect ratio".
- **Company page section.** `#company-page` on the guide gives 1512 × 256 pixels, PNG or JPEG, 3 MB at most, read from LinkedIn Help on 2026-12-19 and linked. It is a section, not a page (same search intent as the guide).
- **"Is Openbanner an AI banner generator?"** A seventh home page question. Most "generator" results are AI tools; the answer says plainly that this is an editor.
- **Templates title unchanged.** Canva's "LinkedIn banner templates" page ranks first for "linkedin cover photo" without those words in its title, so Google already treats the names as one thing.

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

## Keyword data (2026-12-19)

US monthly searches from Google Ads, 12-month average to November 2026, for 110 terms. The full list is in `openbanner.krutikpatel.dev-audit/raw/keyword-volumes-2026-12-19.csv` (not in git). Google Ads gives close variants one shared number, so equal figures should not be added together.

| Group | Terms | Searches a month |
|---|---|---|
| Head term | linkedin banner | 18,100 |
| Size | linkedin banner size / dimensions | 8,100 |
| Size, other words | linkedin cover photo size / cover image size | 3,600 |
| Other names | linkedin cover photo | 8,100 |
| | linkedin cover image, linkedin background banner | 5,400 each |
| | linkedin background photo | 4,400 |
| Free | free linkedin banner | 1,300 |
| Ideas | linkedin banner ideas, best linkedin banners, linkedin banner quotes | 1,000 each |
| Templates and styles | linkedin banner templates, professional linkedin banner | 880 each |
| | minimalist linkedin banner | 480 |
| Company pages | linkedin company page banner size | 390 |
| Tool | linkedin banner generator / creator | 390 |
| | linkedin banner maker | 210 |
| By profession | nursing 320; tech, healthcare 260; cyber security 210; marketing, finance, engineering 140 | |
| Differentiators | linkedin banner safe zone 50; preview 10; no sign up, no watermark, open source 0 | |

What the live Google results for 20 of these terms showed on the same day:

- A template gallery, Canva's, is first for 10 of the 20 terms. `/templates` matters more than the home page.
- At least 16 of the 20 results pages show an image pack. The site has no indexable images (see the thumbnail item under Open items).
- For "nursing linkedin banner" and "cyber security linkedin banner", every result is a stock-image site, Pinterest, a paid Etsy listing or TikTok.
- Tool terms: Canva, Adobe, Figma and design.com hold the top four; small tools hold places five to eight.
- Openbanner was in none of the 20.

The differentiators (photo preview, no sign-up, open source) are reasons to choose Openbanner, not things people search for. Don't build pages around them.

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

- [x] (Done: `http://` answered 301 on 2027-01-01.) **Turn on "Always Use HTTPS"** for the zone in the Cloudflare dashboard (SSL/TLS → Edge Certificates). `http://` currently serves 200. This can't be set from the repository.
- [ ] **Search Console: finish the setup.** Google Search Console is connected and the sitemap is submitted and read (owner, 2026-12-19). Still to do: ask for indexing of the three pages with URL Inspection after each deploy that changes a title, and add Bing Webmaster Tools (it can import the site from Search Console).
- [ ] **Validate after deploy:** run the guide and home page through the Rich Results Test, the home page through the Schema Markup Validator (site names aren't in the Rich Results Test), and the home URL through LinkedIn's Post Inspector to refresh any cached preview.
- [ ] **Recheck indexing on 2027-01-10, 2027-02-07 and 2027-03-07** (about 4, 8 and 12 weeks after deploy): indexed pages, and impressions and clicks for "linkedin banner size" and "linkedin banner maker". Check Google's data-anomalies page before trusting a trend.
- [ ] **Review the guide by 2027-06-13**, or sooner if LinkedIn changes its profile layout or the cover image spec. If `AVATAR` in `src/lib/constants.ts` changes, update `updated` for the guide in `src/lib/seo.ts`. `updated` is typed by hand for every page: change it whenever a page's content changes in a way a reader would notice.
- [ ] **Cloudflare injects `agent:*` meta tags** (its AI Search "search for agents" feature) into every page. This is a zone setting. On 2026-12-19 the endpoint they point to, `/.well-known/search`, returned "No results found" for every query, while the tags tell AI agents to use it instead of reading the pages. Turn the feature off, or index the three pages and check a query returns the guide.
- [ ] **Turn on HSTS** in Cloudflare (same panel as Always Use HTTPS) once the redirect is confirmed.
- [x] (Done 2027-01-01.) **Fill in the GitHub repository's description, website and topics.** All three were empty on 2026-12-19. `gh repo edit krutik-dev/openbanner --description "Free, open-source LinkedIn banner maker that lets you design on a preview of your own profile. No account. MIT." --homepage "https://openbanner.krutikpatel.dev" --add-topic linkedin,linkedin-banner,banner-maker,open-source,react,vite,typescript`
- [ ] **First links.** A Product Hunt launch is planned (owner, 2026-12-19). Deploy any pending title changes first, so the first visitors and crawlers see the final pages. `krutikpatel.dev` is live and links here (2027-01-01). Another product called OpenBanner (openbanner.co, for Twitter banners) exists, so write "Openbanner, a LinkedIn banner maker" at first mention.
- [ ] **Say how the photo positions were measured** (devices, date) in the guide. Other guides publish conflicting numbers; the method is what makes these worth citing.
- [ ] **Privacy wording.** The site says "no third-party requests". The pages make none, but Cloudflare's Network Error Logging header lets a browser report failed connections to `a.nel.cloudflare.com`. Turn that off for the zone or narrow the wording.
- [ ] **Publish the written pages one at a time** (`src/content/live.ts`; the order and the checks are in `docs/CONTENT-STRATEGY.md`). On the day a page goes live, set its `updated` date (and for a guide, its date in `PUBLISHED` in `src/lib/seo.ts`), deploy, and ask for indexing in Search Console.
- [ ] **Before publishing `size-guide-extras`:** the section on how the photo positions were measured only says what the repository records. Add the devices, the date and the method if you have them. Canva's pages refused automated reading, so the Canva answer names no preset; open Canva and add its preset's size if you want it.
- [ ] **Speed, next step (half done).** Thumbnails are now pictures, but the landing pages still load the editor's code. The home page loads the whole editor (about 325 KB compressed, with Konva) and about 20 font files, because template thumbnails are drawn as canvases after load. Rendering them to images at build time would let the landing pages ship without the editor. It also gives the site its first indexable images. This changes the build, so it is its own piece of work.
- [ ] **Page scroll.** The landing pages scroll inside an inner container (`Welcome.tsx`), not the document. Search engines still get all the text, but a phone's browser toolbar cannot collapse. Low priority.
- [ ] **Next content, after these.** The business-function sets in `docs/CONTENT-STRATEGY.md` (marketing, finance, HR and so on) are not written. Build only the ones Search Console shows impressions for.
