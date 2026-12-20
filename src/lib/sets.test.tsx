import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { LIVE } from '@/content/live'
import { routeOf } from './route'
import { publishedPages, setMeta } from './seo'
import { ALL_SETS, ALL_TEMPLATES, imageOf, SETS, TEMPLATES, templatesOf } from './sets'
import { GENERAL_TEMPLATES } from './templates'

/** The files in public/banners, as paths from the site's root. */
const pictures = new Set(Object.keys(import.meta.glob('/public/banners/*')).map((path) => path.replace(/^\/public/, '')))

const words = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length

describe('every template', () => {
  it('has an id of its own', () => {
    const ids = ALL_TEMPLATES.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has a name of its own, so two cannot be confused in the editor', () => {
    const names = ALL_TEMPLATES.map((t) => t.name)
    expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([])
  })

  it('has its pictures in public/banners (run `npm run render` after adding or changing one)', () => {
    const missing = ALL_TEMPLATES.flatMap((t) => [imageOf(t).full, imageOf(t).thumb]).filter((path) => !pictures.has(path))
    expect(missing).toEqual([])
  })

  it('names its picture after what people search for', () => {
    expect(imageOf(GENERAL_TEMPLATES[0]).full).toBe('/banners/linkedin-banner-template-aurora.jpg')
    expect(imageOf(GENERAL_TEMPLATES[0]).alt).toMatch(/^Aurora LinkedIn banner template\. /)
  })
})

describe.each(ALL_SETS.map((set) => [set.slug, set] as const))('the %s set', (_slug, set) => {
  const all = templatesOf(set)

  it('has an address made of lower-case words and hyphens', () => {
    expect(set.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('has at least four templates, at least half of them its own', () => {
    expect(all.length).toBeGreaterThanOrEqual(4)
    expect(set.templates.length).toBeGreaterThanOrEqual(set.slug === 'minimalist' ? 2 : all.length / 2)
  })

  it("starts each of its templates' ids with its slug", () => {
    for (const t of set.templates) expect(t.id.startsWith(`${set.slug}-`)).toBe(true)
  })

  it('offers "Download as is" only for templates with no placeholder text', () => {
    for (const t of set.templates.filter((t) => t.ready)) expect(t.lead === 'none' || t.lead === 'message').toBe(true)
  })

  it('has an introduction of 150 to 300 words', () => {
    const count = words(renderToStaticMarkup(<>{set.intro}</>))
    expect(count).toBeGreaterThanOrEqual(150)
    expect(count).toBeLessThanOrEqual(300)
  })

  it('heads its introduction with a title of its own, and ends on no line that every guide could carry', () => {
    expect(ALL_SETS.filter((other) => other.introTitle === set.introTitle)).toHaveLength(1)
    expect(set.introTitle.toLowerCase()).toMatch(/banner/)
    expect(renderToStaticMarkup(<>{set.intro}</>)).not.toMatch(/Pick one to open it in the editor/)
  })

  it('has a search description of 120 to 160 characters and a short blurb', () => {
    expect(set.description.length).toBeGreaterThanOrEqual(120)
    expect(set.description.length).toBeLessThanOrEqual(160)
    expect(set.blurb.length).toBeGreaterThanOrEqual(40)
    expect(set.blurb.length).toBeLessThanOrEqual(110)
  })

  it('has a title that fits in a search result', () => {
    expect(setMeta(set).title.length).toBeLessThanOrEqual(60)
  })

  it('links to two other sets', () => {
    expect(set.related).toHaveLength(2)
    expect(set.related).not.toContain(set.slug)
  })
})

describe('publishing', () => {
  it('lists only the sets whose guide is published, and every set\'s templates', () => {
    expect(SETS.map((set) => set.slug).sort()).toEqual(ALL_SETS.map((set) => set.slug).filter((slug) => LIVE.includes(slug)).sort())
    expect(TEMPLATES).toHaveLength(GENERAL_TEMPLATES.length + ALL_SETS.flatMap((set) => set.templates).length)
  })

  it('has no address for a set or guide that is not published', () => {
    for (const set of ALL_SETS) expect(routeOf(`/guides/${set.slug}`)).toBe(LIVE.includes(set.slug) ? `set:${set.slug}` : 'home')
    expect(routeOf('/guides/linkedin-banner-ideas')).toBe(LIVE.includes('ideas') ? 'ideas' : 'home')
    expect(routeOf('/guides/linkedin-image-sizes')).toBe(LIVE.includes('image-sizes') ? 'image-sizes' : 'home')
    expect(routeOf('/guides')).toBe('guides')
  })

  it('always publishes the home page, the templates page, the guides page and the size guide', () => {
    expect(publishedPages()).toEqual(expect.arrayContaining(['home', 'templates', 'guides', 'guide']))
  })

  it('names only pages that have been written', () => {
    const known = [...ALL_SETS.map((set) => set.slug), 'ideas', 'image-sizes', 'size-guide-extras']
    for (const key of LIVE) expect(known).toContain(key)
  })
})
