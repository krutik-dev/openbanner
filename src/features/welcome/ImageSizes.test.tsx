import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LINKEDIN_PAGE_SPEC_URL, LINKEDIN_SPEC_URL } from '@/lib/constants'
import { PAGE_META } from '@/lib/seo'
import { ImageSizes } from './ImageSizes'

/** The text a crawler that runs no JavaScript gets: tags stripped, entities decoded, non-breaking spaces made plain. */
const text = (html: string) =>
  html
    .replace(/<!--.*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\u00a0|&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')

const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((match) => match[1])

describe('the image sizes guide as prerendered HTML', () => {
  const html = renderToStaticMarkup(<ImageSizes />)
  const page = text(html)
  const tables = all(html, /<table[^>]*>(.*?)<\/table>/gs)
  const rows = all(tables[0] ?? '', /<tr[^>]*>(.*?)<\/tr>/gs)
  /** The rows that state a size. The others are the column headings and the heading of each group. */
  const sizeRows = rows.filter((row) => row.includes('<td'))

  it('has one h1, which names what the page is about', () => {
    const headings = all(html, /<h1[^>]*>(.*?)<\/h1>/g)
    expect(headings).toHaveLength(1)
    expect(text(headings[0])).toContain('LinkedIn image sizes')
  })

  it('puts every size in one table', () => {
    expect(tables).toHaveLength(1)
    expect(sizeRows.length).toBeGreaterThanOrEqual(15)
  })

  it('gives the profile banner and the company page cover as LinkedIn does', () => {
    const table = text(tables[0])
    expect(table).toContain('1584 × 396')
    expect(table).toContain('1512 × 256')
  })

  it('links every size to the LinkedIn page it was read from', () => {
    for (const row of sizeRows) expect(row, text(row)).toMatch(/<a[^>]* href="https:\/\/www\.linkedin\.com\/help\/[^"]+"/)
    expect(tables[0]).toContain(`href="${LINKEDIN_SPEC_URL}"`)
    expect(tables[0]).toContain(`href="${LINKEDIN_PAGE_SPEC_URL}"`)
  })

  it('links to nowhere but LinkedIn, the repository and its own pages', () => {
    const outside = all(html, /<a[^>]* href="(https?:[^"]+)"/g).filter((href) => !href.startsWith('https://www.linkedin.com/help/'))
    for (const href of outside) expect(href).toMatch(/^https:\/\/github\.com\//)
  })

  it('says a size is not published instead of leaving the cell empty', () => {
    for (const row of sizeRows) for (const value of all(row, /<td[^>]*>(.*?)<\/td>/gs)) expect(text(value).trim(), text(row)).not.toBe('')
    expect(text(tables[0])).toContain('No size published')
  })

  it('lets the table scroll sideways inside its own box', () => {
    expect(html).toMatch(/<div[^>]* class="[^"]*overflow-x-auto[^"]*"[^>]*><table/)
  })

  it('says the date the sizes were checked', () => {
    const { updated } = PAGE_META['image-sizes']
    const [year, , day] = updated.split('-').map(Number)
    expect(html).toContain(`<time dateTime="${updated}">`)
    const shown = text(all(html, /<time[^>]*>(.*?)<\/time>/g)[0])
    expect(shown).toContain(String(year))
    expect(shown).toContain(String(day))
    expect(page).toMatch(new RegExp(`read from LinkedIn's own help pages on ${shown}`))
  })

  it('links to the banner size guide and the templates', () => {
    expect(html).toContain(`href="${PAGE_META.guide.path}"`)
    expect(PAGE_META.guide.path).toBe('/linkedin-banner-size')
    expect(html).toContain('href="/templates"')
  })

  it('gives every contents link a section to land on', () => {
    const ids = new Set(all(html, / id="([^"]+)"/g))
    for (const target of all(html, / href="#([^"]+)"/g)) expect(ids, target).toContain(target)
  })

  it('ends with a way to start a banner', () => {
    expect(page).toContain('Start designing')
  })

  it('has no em dashes or exclamation marks', () => {
    expect(page).not.toMatch(/[—!]/)
  })
})
