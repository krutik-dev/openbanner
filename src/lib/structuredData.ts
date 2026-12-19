import { APP_NAME, LINKEDIN_SPEC_URL, REPO_URL } from './constants'
import { GUIDE_PUBLISHED, PAGE_META } from './seo'
import { TEMPLATES } from './templates'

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

export function guideStructuredData(siteUrl: string) {
  const id = ids(siteUrl)
  const pageUrl = `${siteUrl}${PAGE_META.guide.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(siteUrl),
      {
        // Credited to the organisation. Add a named author only if a real person wrote or reviewed it.
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: PAGE_META.guide.title,
        description: PAGE_META.guide.description,
        image: [shareImage(siteUrl)],
        datePublished: GUIDE_PUBLISHED,
        dateModified: PAGE_META.guide.updated,
        inLanguage: 'en',
        author: { '@id': id.organization },
        publisher: { '@id': id.organization },
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
        citation: LINKEDIN_SPEC_URL,
        // The WebSite node itself lives on the home page only, where Google reads the site name.
        isPartOf: { '@id': id.website },
      },
    ],
  }
}
