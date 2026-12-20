import { isLive } from '@/content/live'
import { pathOf, setOf, setRoute } from './route'
import { headingOf, setBySlug, SETS, TEMPLATES, templatesOf, type TemplateSet } from './sets'

/**
 * Search and share metadata for each page that can be indexed. The build's
 * prerender step (scripts/prerender.mjs) writes these into each page's static
 * HTML; the app uses the titles when it switches pages in the browser.
 */
export type FixedPage = 'home' | 'templates' | 'guides' | 'guide' | 'ideas' | 'image-sizes'
/** A fixed page, or a template set's guide as `set:<slug>`. */
export type IndexablePage = FixedPage | `set:${string}`

export interface PageMeta {
  path: string
  title: string
  description: string
  /** The date the page's content last changed in a way a reader would notice, as YYYY-MM-DD. */
  updated: string
}

export const PAGE_META: Record<FixedPage, PageMeta> = {
  home: {
    path: '/',
    title: 'Free LinkedIn banner maker with profile preview | Openbanner',
    description:
      'Design a LinkedIn banner on a preview of your own profile and see what your photo covers. Free, no sign-up, no watermark, and nothing leaves your browser.',
    updated: '2026-12-19',
  },
  templates: {
    path: '/templates',
    title: `${TEMPLATES.length} free LinkedIn banner templates | Openbanner`,
    description: `${TEMPLATES.length} free LinkedIn banner and cover photo templates to edit on a preview of your profile. Replace the placeholder text and download a 1584 × 396 PNG or JPG.`,
    updated: '2026-12-19',
  },
  guides: {
    path: '/guides',
    title: 'LinkedIn banner guides: sizes and templates | Openbanner',
    description:
      'Guides to making a LinkedIn banner: the exact size and what your photo covers, and templates for one profession or style, each free to open and edit.',
    updated: '2026-12-19',
  },
  guide: {
    path: '/linkedin-banner-size',
    title: 'LinkedIn banner and cover photo size: 1584 × 396 pixels',
    description:
      'LinkedIn banner dimensions are 1584 × 396 pixels, JPG or PNG, under 8 MB. See what your profile photo covers on desktop and mobile, and where text is safe.',
    updated: '2026-12-19',
  },
  // Not published until 'ideas' is in src/content/live.ts.
  ideas: {
    path: '/guides/linkedin-banner-ideas',
    title: 'LinkedIn banner ideas: what to put on yours, with examples',
    description:
      'LinkedIn banner ideas for any profession: what to put on your banner, what to leave off, and an example of each that you can open and edit for free.',
    updated: '2026-12-19',
  },
  // Not published until 'image-sizes' is in src/content/live.ts.
  'image-sizes': {
    path: '/guides/linkedin-image-sizes',
    title: 'LinkedIn image sizes: banner, post, photo and page sizes',
    description:
      'LinkedIn image sizes in one table: profile photo, banner, post, article cover, company page and ad sizes, each read from LinkedIn Help with the date checked.',
    updated: '2026-12-19',
  },
}

/** The day each guide was first published, as YYYY-MM-DD. It never changes; `updated` does. Set the unpublished ones on the day they go live. */
export const PUBLISHED: Record<'guide' | 'ideas' | 'image-sizes', string> = { guide: '2026-12-13', ideas: '2026-12-19', 'image-sizes': '2026-12-19' }
export const GUIDE_PUBLISHED = PUBLISHED.guide

export function setMeta(set: TemplateSet): PageMeta {
  const title = `${headingOf(set)}: ${templatesOf(set).length} free designs`
  const branded = `${title} | Openbanner`
  return {
    path: pathOf(setRoute(set.slug)),
    // A search result shows about 60 characters, and the count matters more than the name.
    title: branded.length <= 60 ? branded : title,
    description: set.description,
    updated: set.updated,
  }
}

/** A page's metadata. A set that has not been written has none. */
export function metaOf(page: IndexablePage): PageMeta | undefined {
  const slug = setOf(page)
  if (slug === undefined) return PAGE_META[page as FixedPage]
  const set = setBySlug(slug)
  return set && setMeta(set)
}

/** The pages that are published, in the order they are listed in the sitemap. */
export function publishedPages(): IndexablePage[] {
  return [
    'home',
    'templates',
    'guides',
    'guide',
    ...(['ideas', 'image-sizes'] as const).filter((page) => isLive(page)),
    ...SETS.map((set) => setRoute(set.slug) as IndexablePage),
  ]
}

/** The editor is an app screen, not a page worth a search result. */
export const EDITOR_TITLE = 'Editor | Openbanner'
