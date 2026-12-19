import { describe, expect, it } from 'vitest'
import { render } from './entry-server'
import { REPO_URL } from './lib/constants'
import { TEMPLATE_GROUPS, TEMPLATES } from './lib/templates'

/** The text a crawler that runs no JavaScript gets: tags stripped, entities decoded, React's comment markers removed. */
const text = (html: string) =>
  html
    .replace(/<!--.*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')

const count = (haystack: string, needle: string) => haystack.split(needle).length - 1

describe('the home page as prerendered HTML', () => {
  const html = render('home')
  const page = text(html)

  it('offers a labelled way to start in the hero, not only at the bottom of the page', () => {
    expect(count(page, 'Start designing')).toBeGreaterThanOrEqual(2)
    expect(page.indexOf('Start designing')).toBeLessThan(page.indexOf('Start from a template'))
  })

  it('says what Openbanner is in a sentence that stands on its own', () => {
    expect(page).toContain('Openbanner is a free, open-source LinkedIn banner maker.')
  })

  it('answers the questions people ask before trying a free tool, as plain headings', () => {
    for (const q of ['What is Openbanner?', 'Is it really free?', 'Are my designs uploaded anywhere?', 'What size does it export?', 'Is Openbanner affiliated with LinkedIn?'])
      expect(html).toMatch(new RegExp(`<h3[^>]*>${q.replace('?', '\\?')}</h3>`))
  })

  it('links to the repository', () => {
    expect(html).toContain(`href="${REPO_URL}"`)
  })
})

describe('the templates page as prerendered HTML', () => {
  const html = render('templates')
  const page = text(html)

  it('describes every template in words', () => {
    for (const t of TEMPLATES) expect(page).toContain(t.description)
  })

  it('groups the templates under headings, each with its introduction', () => {
    for (const g of TEMPLATE_GROUPS) {
      expect(html).toMatch(new RegExp(`<h2[^>]*>${g.title}</h2>`))
      expect(page).toContain(g.intro)
    }
  })
})

describe('the size guide as prerendered HTML', () => {
  const html = render('guide')
  const page = text(html)

  it('offers the tool before the reader has scrolled through the whole guide', () => {
    expect(count(page, 'Start designing')).toBeGreaterThanOrEqual(2)
    expect(page.indexOf('Start designing')).toBeLessThan(page.indexOf('On this page'))
  })

  it('lists its smallest recommended text size in the table it points to', () => {
    expect(html).toMatch(/<td[^>]*>44<!-- --> px<\/td>|<td[^>]*>44 px<\/td>/)
  })

  it('phrases the common problems as the questions people search for', () => {
    for (const q of ['Why does my LinkedIn banner look blurry?', 'Why is part of my LinkedIn banner cut off?', 'Why is my text hidden behind my profile photo?'])
      expect(page).toContain(q)
  })
})
