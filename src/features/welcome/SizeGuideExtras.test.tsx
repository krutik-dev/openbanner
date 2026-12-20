import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { afterAll, describe, expect, it, vi } from 'vitest'
import { isLive } from '@/content/live'
import { render } from '@/entry-server'
import { AVATAR, BANNER, REPO_URL } from '@/lib/constants'
import { PAGE_META } from '@/lib/seo'
import { CanvaSize, CLEAR_FROM_X, EXTRA_SECTIONS, PhotoMeasurement, SAFE_ZONE_PNG, SafeZoneOverlay, SafeZoneTemplate } from './SizeGuideExtras'

/** The text a reader gets: tags stripped, entities decoded, React's comment markers removed. */
const text = (html: string) =>
  html
    .replace(/<!--.*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')

const SECTIONS = Object.values(EXTRA_SECTIONS)

describe('the Canva question', () => {
  const html = renderToStaticMarkup(<CanvaSize />)

  it('is a sub-heading with an id the contents list can point to', () => {
    expect(html).toMatch(/^<h3 id="canva"[^>]*>What size is a LinkedIn banner in Canva\?<\/h3>/)
  })

  it('answers with the size LinkedIn asks for, whatever the tool', () => {
    expect(text(html)).toContain('1584 × 396 pixels')
    expect(text(html)).toContain('custom size of 1584 × 396 pixels')
  })

  it('stays short: one paragraph of three sentences', () => {
    expect(html.match(/<p[ >]/g)).toHaveLength(1)
    expect(text(html.slice(html.indexOf('<p'))).trim().split(/(?<=\.) /)).toHaveLength(3)
  })
})

describe('the safe zone template section', () => {
  const html = renderToStaticMarkup(<SafeZoneTemplate />)

  it('has its heading, with an id', () => {
    expect(html).toMatch(/^<h2 id="safe-zone-template"[^>]*>LinkedIn banner safe zone template<\/h2>/)
  })

  it('shows the overlay as an image with alt text and its real size', () => {
    const img = html.match(/<img[^>]*>/)?.[0] ?? ''
    expect(img).toContain('src="/linkedin-banner-safe-zone-1584x396.png"')
    expect(img).toContain(`width="${BANNER.width}"`)
    expect(img).toContain(`height="${BANNER.height}"`)
    const alt = img.match(/alt="([^"]*)"/)?.[1] ?? ''
    expect(alt.length).toBeGreaterThan(60)
    expect(alt).toContain('desktop')
    expect(alt).toContain('mobile')
    expect(alt).toContain(`x ${CLEAR_FROM_X}`)
  })

  it('offers the file as a download', () => {
    expect(html).toMatch(/<a href="\/linkedin-banner-safe-zone-1584x396\.png" download=""[^>]*>/)
    expect(SAFE_ZONE_PNG).toBe('/linkedin-banner-safe-zone-1584x396.png')
  })

  it('says how to use it, and that the editor shows the circles without it', () => {
    const page = text(html)
    expect(page).toContain('top layer')
    expect(page).toContain('out of both circles')
    expect(page).toContain('before you export')
    expect(page).toContain('The editor can show both circles over your banner while you work')
  })

  it('points to the section on where the circles come from', () => {
    expect(html).toContain(`href="#${EXTRA_SECTIONS.measurement.id}"`)
  })
})

describe('the overlay file', () => {
  // The file's bytes, read through Vite as a data address because the tests have no file system types.
  const files = import.meta.glob<string>('/public/linkedin-banner-safe-zone-*.png', { query: '?inline', import: 'default', eager: true })
  const png = Uint8Array.from(atob((files[`/public${SAFE_ZONE_PNG}`] ?? '').split(',')[1] ?? ''), (c) => c.charCodeAt(0))
  const uint32 = (at: number) => new DataView(png.buffer).getUint32(at)

  it('is a PNG the size of the banner, with transparency', () => {
    expect(String.fromCharCode(...png.subarray(1, 4))).toBe('PNG')
    expect(uint32(16)).toBe(BANNER.width)
    expect(uint32(20)).toBe(BANNER.height)
    // Colour type 6 is red, green, blue and alpha.
    expect(png[25]).toBe(6)
  })

  it('is small enough to load with the page', () => {
    expect(png.length).toBeLessThan(150 * 1024)
  })
})

describe('the drawing the overlay file is made from', () => {
  const svg = renderToStaticMarkup(<SafeZoneOverlay />)

  it('is the size of the banner', () => {
    expect(svg).toContain(`width="${BANNER.width}" height="${BANNER.height}" viewBox="0 0 ${BANNER.width} ${BANNER.height}"`)
  })

  it('puts each photo circle where the editor does', () => {
    for (const device of ['desktop', 'mobile'] as const) {
      const a = AVATAR[device]
      expect(svg).toContain(`<circle data-photo="${device}" cx="${a.x + a.d / 2}" cy="${a.y + a.d / 2}" r="${a.d / 2}"`)
    }
  })

  it('draws the line where the clear area starts, and labels all three', () => {
    expect(svg).toContain(`<line data-clear-from="true" x1="${CLEAR_FROM_X}" x2="${CLEAR_FROM_X}" y1="0" y2="${BANNER.height}"`)
    const labels = text(svg)
    expect(labels).toContain('Desktop photo')
    expect(labels).toMatch(/Mobile\s+photo/)
    expect(labels).toContain('Right of this line: clear on desktop and mobile')
  })

  it('keeps the line right of both circles', () => {
    expect(CLEAR_FROM_X).toBeGreaterThan(Math.max(...Object.values(AVATAR).map((a) => a.x + a.d)))
  })
})

describe('the section on how the photo positions were measured', () => {
  const html = renderToStaticMarkup(<PhotoMeasurement />)
  const page = text(html)

  it('has its heading, with an id', () => {
    expect(html).toMatch(/^<h2 id="measurement"[^>]*>How the photo positions were measured, and how to check them<\/h2>/)
  })

  it('says what the repository supports: unpublished by LinkedIn, approximate, in banner pixels, the editor’s own numbers', () => {
    expect(page).toContain('LinkedIn does not publish')
    expect(page).toContain('approximations')
    expect(page).toContain('banner pixels')
    expect(page).toContain('the same numbers the editor uses')
  })

  it('links to the repository: the file with the numbers, and where to report a difference', () => {
    expect(html).toContain(`href="${REPO_URL}/blob/main/src/lib/constants.ts"`)
    expect(html).toContain(`href="${REPO_URL}/issues"`)
  })

  it('gives the reader the figures to compare against, read from the constants', () => {
    const { desktop, mobile } = AVATAR
    expect(page).toContain(`about x ${desktop.x} to ${desktop.x + desktop.d}, from y ${desktop.y} down, on desktop`)
    expect(page).toContain(`about x ${mobile.x} to ${mobile.x + mobile.d}, from y ${mobile.y} down, on mobile`)
  })

  it('dates the review with the guide’s own date', () => {
    expect(html).toContain(`<time dateTime="${PAGE_META.guide.updated}">`)
  })
})

describe('the size guide with the extra sections', () => {
  /** The guide as the build renders it, with only the 'size-guide-extras' switch set by hand. */
  const guide = async (on: boolean) => {
    vi.resetModules()
    vi.doMock('@/content/live', async (original) => {
      const real = await original<typeof import('@/content/live')>()
      return { ...real, isLive: (key: string) => (key === 'size-guide-extras' ? on : real.isLive(key)) }
    })
    return (await import('@/entry-server')).render('guide')
  }
  afterAll(() => vi.doUnmock('@/content/live'))

  const contentsLink = (s: { id: string; title: string }) => new RegExp(`<li[^>]*><a class="hover:text-fg" href="#${s.id}">${s.title.replace('?', '\\?')}</a></li>`)

  it('shows them, as published or not as src/content/live.ts says', () => {
    const html = render('guide')
    for (const s of SECTIONS) expect(html.includes(`id="${s.id}"`)).toBe(isLive('size-guide-extras'))
  })

  it('has none of them while they are unpublished: no heading, no contents link, no overlay', async () => {
    const html = await guide(false)
    for (const s of SECTIONS) {
      expect(text(html)).not.toContain(s.title)
      expect(html).not.toContain(`id="${s.id}"`)
      expect(html).not.toContain(`href="#${s.id}"`)
    }
    expect(html).not.toContain(SAFE_ZONE_PNG)
    expect(html).not.toContain('Canva')
  })

  it('has each of them once when published, with a contents link, in the order of the page', async () => {
    const html = await guide(true)
    const page = text(html)
    for (const s of SECTIONS) {
      expect(html.split(`id="${s.id}"`)).toHaveLength(2)
      expect(html).toMatch(contentsLink(s))
    }
    const order = ['id="specification"', 'id="canva"', 'id="photo-coverage"', 'id="safe-zones"', 'id="safe-zone-template"', 'id="text-size"', 'id="common-problems"', 'id="measurement"', 'id="guide-cta"']
    const places = order.map((id) => html.indexOf(id))
    expect(places.every((at) => at > 0)).toBe(true)
    expect(places).toEqual([...places].sort((a, b) => a - b))
    const links = ['#specification', '#canva', '#photo-coverage', '#safe-zones', '#safe-zone-template', '#text-size', '#common-problems', '#measurement'].map((href) => html.indexOf(`href="${href}"`))
    expect(links).toEqual([...links].sort((a, b) => a - b))
    expect(page).toContain(`x ≥ ${CLEAR_FROM_X}`)
  })

  it('changes nothing else on the page: without the new pieces, the published guide is the unpublished one', async () => {
    const off = await guide(false)
    let on = await guide(true)
    for (const piece of [<CanvaSize />, <SafeZoneTemplate />, <PhotoMeasurement />]) {
      const markup = renderToString(piece)
      expect(on.split(markup)).toHaveLength(2)
      on = on.replace(markup, '')
    }
    for (const s of SECTIONS) on = on.replace(contentsLink(s), '')
    expect(on).toBe(off)
  })
})
