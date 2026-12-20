# Content strategy

Written 2026-12-19 from measured keyword volumes and live Google results. It says which pages to build, in what order, and how to tell whether each one worked. `docs/SEO.md` is the log of what has been done; this is the plan for what comes next. Update it when Search Console data contradicts it.

## Status on 2026-12-19: written, one page published

Everything in "The pages" below is written and tested, apart from the business-function sets listed as "Later". `/templates/minimalist` is published; the rest is not. The three pieces of app work under "What has to be built first" are done.

**To publish a page**, add its key to `LIVE` in `src/content/live.ts` and deploy. That one line puts the page in the build and the sitemap and turns on every link to it. Keys: `minimalist`, `backgrounds`, `nursing`, `tech`, `quotes`, `open-to-work`, `cyber-security`, `professional`, `ideas`, `image-sizes`, `size-guide-extras`. On the day, set the page's `updated` date (in its set file, or in `src/lib/seo.ts` for a guide), and ask for indexing in Search Console. `npm run dev:all` shows every unpublished page.

Publish in the order of the table under "Order of work", one at a time, so Search Console shows what each page did. The first page of each kind tests the kind: if `/templates/minimalist` is indexed with its images, the rest will be.

## The position

Openbanner is a new site on a subdomain, with three pages, no known links and no rankings. Canva, Adobe and Figma hold the top results for every broad term. The site will not outrank them on "linkedin banner maker" or "linkedin banner templates" this year, whatever the pages say.

It can rank where those three are absent or generic. The live results show three such places:

1. **Profession and style searches.** For "nursing linkedin banner" and "cyber security linkedin banner", all eight results are stock-image sites, Pinterest boards, paid Etsy listings or TikTok. For "minimalist linkedin banner" and "tech linkedin banner", the Canva and Figma results are their general pages, with nothing specific to the search.
2. **Ready-made banners to download.** Small single-purpose sites (linkedinbackground.com, linkedinheaders.com, linkedinprofilebanner.com, linkedincoverphoto.com) rank on the first page for "linkedin background photo", "free linkedin banner", "tech linkedin banner" and "nursing linkedin banner". Going by their titles ("Download For Free", "Free 1584×396"), they offer banner images to download. Their pages were not opened for this plan.
3. **Questions answered by forums.** For "what should my linkedin banner be", six of nine results are Reddit, LinkedIn posts and an old YouTube video.

So the strategy is: **make template sets for the groups people search for, give each set its own page, and make every template a real image that can be downloaded or edited.** The templates are the content. Articles come second and only where the product has something to show.

## What the data says

US monthly searches from Google Ads, 12-month average to November 2026, for about 250 terms. Full list: `openbanner.krutikpatel.dev-audit/raw/keyword-volumes-2026-12-19.csv` (not in git). Google Ads gives close variants one shared number, so equal figures are not added together below.

**How people phrase it.** "Nursing linkedin banner" has 320 searches a month; "linkedin banner for nurses" has none measured. The same holds for every profession checked. Titles and headings should read "Nursing LinkedIn banner templates", not "LinkedIn banners for nurses".

**What they call it.** Banner (18,100), cover photo (8,100), cover image (5,400), background banner (5,400), background photo (4,400), header image (720). All the same image.

**What they want.** The largest groups want a finished image, not a tool:

| Want | Example terms | Searches a month |
|---|---|---|
| An image to use | linkedin banner background, linkedin banner images, free linkedin banner | 5,400; 2,400; 1,300 |
| The size | linkedin banner size, linkedin cover photo size | 8,100; 3,600 |
| Ideas | linkedin banner ideas, best linkedin banners, linkedin banner quotes | 1,000 each |
| A style | professional 880; minimalist 480; aesthetic 320; simple 260; creative 210 | |
| Their profession | nursing 320; tech 260; healthcare 260; cyber security 210; medical 170 | |
| A tool | linkedin banner generator / creator 390; linkedin banner maker 210 | |

The photo preview, no sign-up and open source have no measurable search volume. They decide whether a visitor stays, so they belong on every page, but no page should be built around them.

## The pages

### Existing pages and what each one is for

| Page | Terms it owns | Change |
|---|---|---|
| `/` | linkedin banner maker, generator, creator; the brand | None now. It ranks last of the three in importance. |
| `/templates` | linkedin banner templates (880), free linkedin banner (1,300); in time linkedin cover photo (8,100) and linkedin banner (18,100) | Keeps its layout. Shows real images, and gains the templates of each published set. |
| `/linkedin-banner-size` | linkedin banner size (8,100), cover photo size (3,600), header size (880), company page size (390) | Small additions, listed under Guides. |

### New: template set pages

One page per set at `/templates/<set>`. Each is a gallery of templates made for that group, with a short introduction that says something specific to it.

**Rules for a set page.** These keep the pages from being thin copies of each other.

- At least four templates, and at least half of them appear on no other set page.
- The placeholder text and the motif fit the group. A nursing template says "Registered Nurse · ICU · BSN", not "Product designer".
- 150 to 300 words of introduction that could not be pasted onto another set page: what people in that field put on a banner, what to leave off.
- Title: `<Set> LinkedIn banner templates: <n> free designs | Openbanner`. H1: `<Set> LinkedIn banner templates`.
- One page per set. Split a set in two only when Search Console shows impressions for both halves.

**Order.** Ranked by demand, by how weak the current results are, and by how much new design work each needs.

| # | Page | Terms and searches a month | Current results | New templates needed |
|---|---|---|---|---|
| 1 | `/templates/minimalist` | minimalist 480, simple 260, plain 110, clean 90 | General pages and stock images | None to start: Frame, Monogram, Noir, Editorial, Ribbon and Signal fit. Add two. |
| 2 | `/templates/backgrounds` | linkedin banner background 5,400; linkedin banner images 2,400; abstract 110; black 140; blue 140 | Stock sites and small download sites | 8 to 12 designs with no text: gradients, patterns, textures. Needs a "Download as is" button. |
| 3 | `/templates/nursing` | nursing 320, healthcare 260, medical 170, pharmacy 70 | All eight weak | 6 |
| 4 | `/templates/tech` | tech 260, ai 110, software engineer 90, it 90, computer science 70, data analyst 70 | Pinterest, stock, one paginated tag page | 5, plus Terminal |
| 5 | `/templates/quotes` | linkedin banner quotes 1,000; motivational 170; cover photo quotes 70 | A stock site is first | 6 quote layouts and a list of quotes |
| 6 | `/templates/open-to-work` | linkedin open to work banner 260; open to work banner 170 | Not checked | 4, plus a note on how the banner differs from LinkedIn's photo frame |
| 7 | `/templates/cyber-security` | cyber security 210 | All eight weak | 4 |
| 8 | `/templates/professional` | professional linkedin banner 880; corporate 70 | Canva and Adobe general pages | 4 new; the hardest of the style pages |
| Later | marketing 140, finance 140, HR 140, engineering 140, construction 140, social work 140, sales 110, recruiter 110, teacher 110, accounting 110, legal 110 | Not checked | 4 each. Build only the ones Search Console shows impressions for. |

Quotes need care: a quote on a public page must be real and correctly attributed. Use quotes whose source can be checked, or write original short lines and say they are original.

Not worth a page: "funny" (140), colours other than as tags on the backgrounds page, "christmas" and "holiday" (none measured), students (20 to 50 despite Google suggesting it often), "hiring" (20).

### New: guides

Three, and no more until the set pages exist.

| # | Page | Terms and searches a month | What it is |
|---|---|---|---|
| 1 | `/linkedin-banner-ideas` | linkedin banner ideas 1,000; best linkedin banners 1,000; good 590; examples 480; what should my linkedin banner be 320 | "What to put on a LinkedIn banner": eight to ten ideas, each shown with an Openbanner template that opens in the editor. Answers the questions Google lists: "What is an appropriate banner for LinkedIn?", "Does LinkedIn banner matter?", "What should I write in a LinkedIn banner?" |
| 2 | Additions to `/linkedin-banner-size` | "What size is a LinkedIn banner in Canva?" (asked on the Canva results page); linkedin banner safe zone template | One H3 answering the Canva question (the same 1584 × 396). A downloadable safe-zone overlay PNG, which is the kind of file other guides link to. How the photo positions were measured. |
| 3 | `/linkedin-image-sizes` | linkedin post image size 1,900; linkedin image sizes 1,600; profile picture size 720; ad size 720; carousel size 480; article cover 390 | One table of every LinkedIn image size, each read from LinkedIn Help with the date checked. Optional and last: Canva and Figma hold these results, the page is only partly about banners, and it needs re-checking whenever LinkedIn changes a size. |

Not worth writing: anything aimed at "canva linkedin banner" (4,400, but people want Canva), "linkedin headline examples" (2,900) and "linkedin summary examples" (1,000), which are a different product, and general "LinkedIn profile tips" articles.

## What has to be built first

The set pages depend on three pieces of work in the app. None exist today.

1. **Templates as real images.** Thumbnails are drawn on canvases after the page loads, so the site has no images a search engine can index, and at least 16 of the 20 results pages checked show an image pack. Render each template to an image at build time, with a descriptive file name (`nursing-linkedin-banner-template-ward.png`) and alt text taken from its description. This is the same work as the "Speed, next step" item in `docs/SEO.md`.
2. **Set pages in the router and the build.** `src/lib/route.ts` has four fixed routes. It needs `/templates/<set>`, with each set prerendered, given its own title and description in `src/lib/seo.ts`, and listed in the sitemap. Each template needs a `sets` field.
3. **Download as is.** A button that downloads a template at 1584 × 396 without opening the editor. The download sites that rank appear to offer this, and the editor stays one click away for anyone who wants to change it.

## Links between pages

- The existing pages keep their layout (owner, 2026-12-19). `/templates` lists a published set's templates in its own groups, by what a visitor reads first, in the same tiles as the rest. It has no section about sets, and the home page has no set links.
- The footer of every page links to each published set and guide. That is where the existing pages link to the new ones.
- Every set page links back to `/templates`, to the size guide, and to two related sets (nursing to backgrounds and minimalist; tech to cyber security).
- The ideas page links to the set that fits each idea.
- The size guide links to `/templates` and to the backgrounds page.

Every new page should have at least three links pointing to it from other pages on the day it ships.

## Links from other sites

No page here will rank on content alone. In order of effort:

1. The GitHub repository's description, website and topics (still empty on 2026-12-19).
2. The Product Hunt launch. Deploy pending title changes first.
3. AlternativeTo and open-source tool lists, as an open-source option for making LinkedIn banners.
4. One written piece on how the profile photo positions were measured, posted where developers read. No other guide publishes a method, and guides that disagree with each other need a source to cite.
5. University career centres. "Ohio state linkedin banner" has about 210 searches a month (a Serpstat figure, not Google Ads), which suggests students look for banners through their university. A free tool with no account and no tracking is easy for a career office to recommend. This is an idea, not something tested.

## Order of work

| When | What | Done when |
|---|---|---|
| Now | Deploy the wording changes; request indexing; HTTPS redirect; GitHub details; Product Hunt | Three pages indexed |
| Weeks 1 to 3 | Templates as images; set pages in the router; `/templates/minimalist` from existing templates | The first set page is indexed with its images |
| Weeks 4 to 8 | Download as is; `/templates/backgrounds`, `/templates/nursing`, `/templates/tech`; `/linkedin-banner-ideas` | Four set pages and the ideas page are live |
| Weeks 9 to 16 | `/templates/quotes`, `/templates/open-to-work`, `/templates/cyber-security`, `/templates/professional`; guide additions | Eight set pages are live |
| After | Sets chosen from Search Console; `/linkedin-image-sizes` if the guide is getting impressions | |

## How to tell whether it is working

These are checks, not forecasts. There is no traffic history to forecast from.

| Check, in Search Console | Good sign | If not |
|---|---|---|
| Four weeks after a page ships | It is indexed and has impressions for the terms it was built for | Not indexed: the problem is links, not the page. Indexed with no impressions: the title does not match how people search. |
| Eight weeks | Average position under 30 for at least one of its terms | Compare the page with what ranks. If the results are all image downloads, the page needs more images or the download button. |
| Twelve weeks | A set page in the top 10 for its main term | Leave it and put the effort into the sets that did move. |
| Any time | Impressions for a profession or style with no page | Build that set next. |

Stop building set pages if the first three have no impressions after eight weeks indexed. That would mean the site needs links before more pages, and more pages would not help.

## What not to do

- No page per template. One template is not enough for a page.
- No set page made by re-sorting the existing 24 templates under a new heading. Minimalist is the one exception, because the designs are plainly minimalist.
- No blog. A dated post about LinkedIn tips competes with thousands of others and shows nothing the product does.
- No pages for searches with no measured volume, however well they describe the product.
- No ratings, reviews or usage numbers in structured data or copy unless they are real.

## Sources

- Keyword volumes: Google Ads, United States, English, fetched 2026-12-19.
- Search results: Google, United States, desktop, 20 terms, fetched 2026-12-19. "Linkedin banner" came from a weaker provider and was not relied on.
- LinkedIn sizes: LinkedIn Help, read 2026-12-19.
