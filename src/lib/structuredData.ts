import { APP_NAME, BANNER, LINKEDIN_SPEC_URL, MAKER, REPO_URL } from './constants'
import { setOf } from './route'
import { metaOf, PAGE_META, PUBLISHED, setMeta, type IndexablePage } from './seo'
import { headingOf, imageOf, setBySlug, TEMPLATES, templatesOf, type TemplateSet } from './sets'

/**
 * Schema.org descriptions of the site, written into each page's static HTML by
 * scripts/prerender.mjs. `siteUrl` is the site's origin with no trailing slash.
 *
 * Everything here must be true of the site as it is. There are no ratings or
 * reviews, so none are claimed: never add made-up ones.
 */

const ids = (siteUrl: string) => ({ organization: `${siteUrl}/#organization`, website: `${siteUrl}/#website`, app: `${siteUrl}/#app` })
const shareImage = (siteUrl: string) => `${siteUrl}/og.png`

/**
 * Who is behind the site. It has no `sameAs`: the repository is the app's source
 * (see the WebApplication), not a profile of the organisation. Add one only if
 * the project gets a page of its own somewhere, and a `logo` once there is a
 * raster one of at least 112 pixels.
 */
const organization = (siteUrl: string) => ({
  '@type': 'Organization',
  '@id': ids(siteUrl).organization,
  name: APP_NAME,
  url: `${siteUrl}/`,
  founder: { '@type': 'Person', '@id': MAKER.id, name: MAKER.name, url: MAKER.url },
})

export function homeStructuredData(siteUrl: string) {
  const id = ids(siteUrl)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(siteUrl),
      { '@type': 'WebSite', '@id': id.website, name: APP_NAME, url: `${siteUrl}/`, inLanguage: 'en', publisher: { '@id': id.organization } },
      {
        // Google shows a Software App rich result only with a rating or review,
        // and there are none. This only describes what the site is.
        '@type': 'WebApplication',
        '@id': id.app,
        name: APP_NAME,
        url: `${siteUrl}/`,
        description: PAGE_META.home.description,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript and a modern web browser',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        license: 'https://opensource.org/licenses/MIT',
        sameAs: [REPO_URL],
        image: shareImage(siteUrl),
        featureList: [
          'Preview the banner on a LinkedIn profile, on desktop and mobile',
          'Warns when text is hidden behind the profile photo',
          `${TEMPLATES.length} templates`,
          'Export PNG or JPG at 1584 × 396 or 3168 × 792',
          'No account; designs stay in the browser',
        ],
        publisher: { '@id': id.organization },
        isPartOf: { '@id': id.website },
      },
    ],
  }
}

type Guide = keyof typeof PUBLISHED

/** A guide, as an article. `citation` is the page its facts were read from. */
function articleStructuredData(siteUrl: string, page: Guide, citation?: string) {
  const id = ids(siteUrl)
  const meta = PAGE_META[page]
  const pageUrl = `${siteUrl}${meta.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(siteUrl),
      {
        // Credited to the organisation. Add a named author only if a real person wrote or reviewed it.
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: meta.title,
        description: meta.description,
        image: [shareImage(siteUrl)],
        datePublished: PUBLISHED[page],
        dateModified: meta.updated,
        inLanguage: 'en',
        author: { '@id': id.organization },
        publisher: { '@id': id.organization },
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        ...(citation ? { citation } : {}),
        // The WebSite node itself lives on the home page only, where Google reads the site name.
        isPartOf: { '@id': id.website },
      },
    ],
  }
}

export const guideStructuredData = (siteUrl: string) => articleStructuredData(siteUrl, 'guide', LINKEDIN_SPEC_URL)

/** A template set, as a page that collects its templates' images. */
export function setStructuredData(siteUrl: string, set: TemplateSet) {
  const id = ids(siteUrl)
  const meta = setMeta(set)
  const pageUrl = `${siteUrl}${meta.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(siteUrl),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#page`,
        name: headingOf(set),
        description: meta.description,
        url: pageUrl,
        dateModified: meta.updated,
        inLanguage: 'en',
        publisher: { '@id': id.organization },
        isPartOf: { '@id': id.website },
        hasPart: templatesOf(set).map((template) => {
          const image = imageOf(template)
          return {
            '@type': 'ImageObject',
            name: template.name,
            description: template.description,
            contentUrl: `${siteUrl}${image.full}`,
            thumbnailUrl: `${siteUrl}${image.thumb}`,
            width: BANNER.width,
            height: BANNER.height,
            encodingFormat: 'image/jpeg',
          }
        }),
      },
    ],
  }
}

/** The structured data for a page, if it has any. */
export function structuredDataOf(siteUrl: string, page: IndexablePage) {
  const slug = setOf(page)
  if (slug !== undefined) {
    const set = setBySlug(slug)
    return set && setStructuredData(siteUrl, set)
  }
  if (page === 'home') return homeStructuredData(siteUrl)
  if (page === 'guide') return guideStructuredData(siteUrl)
  if (page === 'ideas' || page === 'image-sizes') return articleStructuredData(siteUrl, page)
  return undefined
}

/** Guides are articles to a link preview; everything else is a website page. */
export const openGraphTypeOf = (page: IndexablePage): 'article' | 'website' => (page in PUBLISHED ? 'article' : 'website')

export { metaOf }
