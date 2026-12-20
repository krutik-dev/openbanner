import { describe, expect, it } from 'vitest'
import { REPO_URL } from './constants'
import { GUIDE_PUBLISHED, PAGE_META } from './seo'
import { guideStructuredData, homeStructuredData } from './structuredData'
import { TEMPLATES } from './sets'

const SITE = 'https://example.test'

type Node = Record<string, unknown>
const nodes = (data: { '@graph': Node[] }) => data['@graph']
const ofType = (data: { '@graph': Node[] }, type: string) => nodes(data).find((n) => n['@type'] === type)

describe('PAGE_META', () => {
  it('keeps every title and description within what a search result shows', () => {
    for (const { title, description } of Object.values(PAGE_META)) {
      expect(title.length).toBeLessThanOrEqual(60)
      expect(description.length).toBeLessThanOrEqual(160)
    }
  })

  it('leads the templates title with the real number of templates', () => {
    expect(PAGE_META.templates.title).toBe(`${TEMPLATES.length} free LinkedIn banner templates | Openbanner`)
  })

  it('names the guide by both of the words people search for it: banner and cover photo', () => {
    expect(PAGE_META.guide.title).toMatch(/banner/)
    expect(PAGE_META.guide.title).toMatch(/cover photo/)
    expect(PAGE_META.guide.description).toMatch(/dimensions/)
  })

  it('never dates a page as updated before it was published', () => {
    expect(PAGE_META.guide.updated >= GUIDE_PUBLISHED).toBe(true)
  })
})

describe('structured data', () => {
  it('describes one organisation on the home page and points the site and the app at it', () => {
    const home = homeStructuredData(SITE)
    const org = ofType(home, 'Organization')!
    expect(org).toMatchObject({ '@id': `${SITE}/#organization`, name: 'Openbanner', url: `${SITE}/` })
    expect(ofType(home, 'WebSite')!.publisher).toEqual({ '@id': org['@id'] })
    expect(ofType(home, 'WebApplication')!.publisher).toEqual({ '@id': org['@id'] })
    expect(ofType(home, 'WebApplication')!.sameAs).toEqual([REPO_URL])
  })

  it('never claims a rating or review, because none exist', () => {
    const text = JSON.stringify([homeStructuredData(SITE), guideStructuredData(SITE)])
    expect(text).not.toMatch(/aggregateRating|"review"|ratingValue/)
  })

  it('credits the guide to the same organisation, with its dates and its own page', () => {
    const guide = guideStructuredData(SITE)
    const org = ofType(guide, 'Organization')!
    const article = ofType(guide, 'Article')!
    expect(org['@id']).toBe(`${SITE}/#organization`)
    expect(article.author).toEqual({ '@id': org['@id'] })
    expect(article.publisher).toEqual({ '@id': org['@id'] })
    expect(article.datePublished).toBe(GUIDE_PUBLISHED)
    expect(article.dateModified).toBe(PAGE_META.guide.updated)
    expect(article.mainEntityOfPage).toEqual({ '@type': 'WebPage', '@id': `${SITE}/linkedin-banner-size` })
    expect(article.image).toEqual([`${SITE}/og.png`])
  })
})
