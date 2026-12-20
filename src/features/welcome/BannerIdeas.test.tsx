import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { isLive } from '@/content/live'
import { GENERAL_TEMPLATES } from '@/lib/templates'
import { BannerIdeas } from './BannerIdeas'

/** The text a crawler that runs no JavaScript gets: tags stripped, entities decoded, React's comment markers removed. */
const text = (html: string) =>
  html
    .replace(/<!--.*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')

const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((match) => match[1])

describe('the banner ideas guide as prerendered HTML', () => {
  const html = renderToStaticMarkup(<BannerIdeas />)
  const page = text(html)

  it('has one h1, which names what the page is about', () => {
    const headings = all(html, /<h1[^>]*>(.*?)<\/h1>/g)
    expect(headings).toHaveLength(1)
    expect(text(headings[0])).toContain('LinkedIn banner ideas')
  })

  it('answers the question in its opening, before the contents list', () => {
    const opening = page.slice(0, page.indexOf('On this page'))
    expect(opening).toContain('one thing')
    expect(opening).toContain('phone')
    expect(opening).toContain('profile photo')
  })

  it('shows at least eight ideas, each with a different general template as a picture that opens in the editor', () => {
    const pictures = all(html, /<img[^>]* src="(\/banners\/[^"]+)"/g)
    expect(pictures.length).toBeGreaterThanOrEqual(8)
    expect(new Set(pictures).size).toBe(pictures.length)
    const general = new Set(GENERAL_TEMPLATES.map((t) => `/banners/linkedin-banner-template-${t.id}.webp`))
    for (const picture of pictures) expect(general.has(picture), picture).toBe(true)
    expect(all(html, /<button[^>]* aria-label="(Start with the [^"]+ template)"/g)).toHaveLength(pictures.length)
  })

  it('gives every idea an example and a mistake to avoid', () => {
    const ideas = all(html, /<h3 id="([^"]+)"/g)
    expect(ideas.length).toBeGreaterThanOrEqual(8)
    expect(all(html, /<dt[^>]*>(Example): <\/dt>/g)).toHaveLength(ideas.length)
    expect(all(html, /<dt[^>]*>(Avoid): <\/dt>/g)).toHaveLength(ideas.length)
  })

  it('points every contents link at a heading on the page', () => {
    const ids = new Set(all(html, / id="([^"]+)"/g))
    const targets = all(html, /href="#([^"]+)"/g)
    expect(targets.length).toBeGreaterThanOrEqual(11)
    for (const target of targets) expect(ids.has(target), target).toBe(true)
  })

  it('answers the questions Google lists for these searches, each as a heading', () => {
    for (const q of ['What is an appropriate banner for LinkedIn?', 'Does a LinkedIn banner matter?', 'What should I write on a LinkedIn banner?'])
      expect(html).toMatch(new RegExp(`<h3[^>]*>${q.replace('?', '\\?')}</h3>`))
  })

  it('quotes no statistic about whether a banner matters', () => {
    const answer = page.slice(page.indexOf('Does a LinkedIn banner matter?'), page.indexOf('What should I write on a LinkedIn banner?'))
    expect(answer).not.toMatch(/\d/)
  })

  it('links to the templates page and the size guide', () => {
    expect(html).toContain('href="/templates"')
    expect(html).toContain('href="/linkedin-banner-size"')
  })

  it('links only to pages that are published', () => {
    const always = new Set(['/', '/templates', '/guides', '/linkedin-banner-size'])
    const links = all(html, /href="(\/[^"]*)"/g).filter((href) => !always.has(href))
    for (const href of links) {
      const key = { '/guides/linkedin-banner-ideas': 'ideas', '/guides/linkedin-image-sizes': 'image-sizes' }[href] ?? href.match(/^\/guides\/([a-z0-9-]+)$/)?.[1]
      expect(key, `${href} is not a page of the site`).toBeDefined()
      expect(isLive(key!), `${href} is not published`).toBe(true)
    }
  })

  it('reads properly where a link to an unpublished set is left out', () => {
    expect(page).not.toMatch(/\b(the|see|are|for|of|among) [.,:;]/i)
    expect(page).not.toMatch(/[:,] \./)
    expect(page).not.toContain('undefined')
    expect(page).not.toContain('false')
  })

  it('is long enough to answer the question and short enough to read', () => {
    const words = page.split(' ').filter(Boolean).length
    expect(words).toBeGreaterThanOrEqual(800)
    expect(words).toBeLessThanOrEqual(1600)
  })

  it('keeps to the house style: no em dashes, no exclamation marks, LinkedIn spelt with a capital I', () => {
    expect(page).not.toContain('—')
    expect(page).not.toContain('!')
    expect(page).not.toMatch(/Linkedin|linkedin(?!\.com)/)
  })
})
