import { describe, expect, it } from 'vitest'
import { render } from './entry-server'
import { LINKEDIN_PAGE_SPEC_URL, REPO_URL } from './lib/constants'
import { ALL_SETS, headingOf, imageOf, SETS, TEMPLATES, templatesOf } from './lib/sets'
import { TEMPLATE_GROUPS } from './lib/templates'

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

  it('uses the other names people search for a banner by', () => {
    expect(page).toContain('cover photo')
    expect(page).toContain('background photo')
  })

  it('says plainly that it is an editor, not an AI generator', () => {
    expect(html).toMatch(/<h3[^>]*>Is Openbanner an AI banner generator\?<\/h3>/)
  })
})

describe('the templates page as prerendered HTML', () => {
  const html = render('templates')
  const page = text(html)

  it('describes every published template in words', () => {
    for (const t of TEMPLATES) expect(page).toContain(t.description)
  })

  it('groups the templates under headings, each with its introduction, and leaves out a heading with no templates', () => {
    for (const g of TEMPLATE_GROUPS) {
      const used = TEMPLATES.some((t) => t.lead === g.lead)
      expect(new RegExp(`<h2[^>]*>${g.title}</h2>`).test(html)).toBe(used)
      expect(page.includes(g.intro)).toBe(used)
    }
  })

  it('keeps its own layout: the groups and the blank banner are its only sections, whatever is published', () => {
    const headings = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])
    expect(headings).toEqual([...TEMPLATE_GROUPS.filter((g) => TEMPLATES.some((t) => t.lead === g.lead)).map((g) => g.title), 'Or start from a blank banner'])
    expect(html).not.toContain('download=')
  })

  it('links to every published set from the footer', () => {
    const footer = html.slice(html.indexOf('<footer'))
    for (const set of SETS) expect(footer).toContain(`href="/templates/${set.slug}"`)
    expect(count(html, 'href="/templates/')).toBe(SETS.length)
  })

  it('uses the other names people search for a banner by', () => {
    expect(page).toContain('cover photo')
    expect(page).toContain('background photo')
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

  it('uses the words people search the size by: dimensions, cover photo, aspect ratio', () => {
    expect(html).toMatch(/<h2[^>]*>LinkedIn banner dimensions: the official specification<\/h2>/)
    expect(page).toContain('cover photo')
    expect(page).toContain('Aspect ratio')
  })

  it('gives the company page cover size with its source, and links to the section from the contents', () => {
    expect(html).toMatch(/<h2 id="company-page"[^>]*>LinkedIn company page banner size<\/h2>/)
    expect(html).toContain('href="#company-page"')
    expect(page).toContain('1512 × 256 pixels')
    expect(html).toContain(`href="${LINKEDIN_PAGE_SPEC_URL}"`)
  })
})

describe('a template set as prerendered HTML', () => {
  const set = ALL_SETS[0]
  const html = render(`set:${set.slug}`)
  const page = text(html)

  it('is headed by what people search for', () => {
    expect(html).toMatch(new RegExp(`<h1[^>]*>${headingOf(set)}</h1>`))
  })

  it('shows every template as a real image with alt text, and describes it', () => {
    for (const t of templatesOf(set)) {
      expect(html).toContain(`src="${imageOf(t).thumb}"`)
      expect(html).toContain(`alt="${imageOf(t).alt.replace(/&/g, '&amp;').replace(/'/g, '&#x27;').replace(/"/g, '&quot;')}"`)
      expect(page).toContain(t.description)
    }
  })

  it('links back to all templates and to the size guide', () => {
    expect(html).toContain('href="/templates"')
    expect(html).toContain('href="/linkedin-banner-size"')
  })
})

describe('the templates page and home page images', () => {
  it('shows every published template as an image a crawler can index', () => {
    const html = render('templates')
    for (const t of TEMPLATES) expect(html).toContain(`src="${imageOf(t).thumb}"`)
  })

  it('shows template images on the home page', () => {
    expect(count(render('home'), 'src="/banners/')).toBeGreaterThanOrEqual(4)
  })
})
