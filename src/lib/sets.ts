import type { ReactNode } from 'react'
import { isLive, LIVE, previewingAll } from '@/content/live'
import { GENERAL_NOUN, imageBase, nounOf, shortIdOf } from './templateImages'
import type { Template } from './templateKit'
import { GENERAL_TEMPLATES } from './templates'

/**
 * A template set: templates made for one group of people (a profession) or in
 * one style, with a page of its own at /templates/<slug>. Each set is one file
 * in src/content/sets, picked up from there by name. It is published by adding
 * its slug to src/content/live.ts.
 */
export interface TemplateSet {
  /** The last part of the address, /templates/<slug>, and the file's name. Lower case, words joined by hyphens. */
  slug: string
  /** As it reads in "<name> LinkedIn banner templates": 'Nursing', 'Minimalist', 'Cyber security'. */
  name: string
  /** The page's h1 and the start of its title. Default: `${name} LinkedIn banner templates`. */
  heading?: string
  /**
   * What one of these is called, in lower case apart from "LinkedIn". Used in
   * image alt text and file names. Default: `${name.toLowerCase()} LinkedIn banner template`.
   */
  noun?: string
  /** The search result's description: one or two sentences, 120 to 160 characters, with the main search term early. */
  description: string
  /** One sentence for the set's card on /templates, 60 to 110 characters. */
  blurb: string
  /** The date the page's content last changed, as YYYY-MM-DD. */
  updated: string
  /** 150 to 300 words that could not be pasted onto another set's page. Use the pieces in features/welcome/prose. */
  intro: ReactNode
  /** Templates made for this set. Each id starts with `${slug}-`. */
  templates: Template[]
  /** Ids of general templates (src/lib/templates.ts) that also belong on this page. They are listed after the set's own. */
  include?: string[]
  /** Anything that belongs under the gallery: a list of quotes, a note. Start each part with an `H2` from prose. */
  more?: ReactNode
  /** Slugs of two sets to link to at the foot of the page. Ones that are not published are left out. */
  related: string[]
}

const files = import.meta.glob<{ default: TemplateSet }>('../content/sets/*.tsx', { eager: true })

/** Listed in this order when everything is previewed; the published order comes from src/content/live.ts. */
const ORDER = ['minimalist', 'backgrounds', 'nursing', 'tech', 'quotes', 'open-to-work', 'cyber-security', 'professional']
const rank = (slug: string, order: readonly string[]) => (order.includes(slug) ? order.indexOf(slug) : order.length)

/** Every set that has been written, published or not. */
export const ALL_SETS: TemplateSet[] = Object.values(files)
  .map((file) => file.default)
  .sort((a, b) => rank(a.slug, ORDER) - rank(b.slug, ORDER) || a.slug.localeCompare(b.slug))

/** The published sets, in the order they are listed on the site. */
export const SETS: TemplateSet[] = previewingAll ? ALL_SETS : ALL_SETS.filter((set) => isLive(set.slug)).sort((a, b) => rank(a.slug, LIVE) - rank(b.slug, LIVE))

export const setBySlug = (slug: string): TemplateSet | undefined => ALL_SETS.find((set) => set.slug === slug)

export const headingOf = (set: TemplateSet): string => set.heading ?? `${set.name} LinkedIn banner templates`

/** A set's own templates, then the general ones it includes. */
export function templatesOf(set: TemplateSet): Template[] {
  const included = (set.include ?? []).map((id) => {
    const template = GENERAL_TEMPLATES.find((t) => t.id === id)
    if (!template) throw new Error(`The ${set.slug} set includes "${id}", which is not a general template`)
    return template
  })
  return [...set.templates, ...included]
}

/** Every template a visitor can use: the general ones, then those of each published set. */
export const TEMPLATES: Template[] = [...GENERAL_TEMPLATES, ...SETS.flatMap((set) => set.templates)]

export interface TemplateImage {
  /** The template drawn at 1584 × 396 with its placeholder text, as a JPG. */
  full: string
  /** The same at half size as a WebP, for galleries. */
  thumb: string
  /** The name the full image is saved under by "Download as is". */
  fileName: string
  alt: string
}

const IMAGES = new Map<string, TemplateImage>()
function addImage(template: Template, noun: string, shortId: string) {
  const base = imageBase(noun, shortId)
  IMAGES.set(template.id, {
    full: `/banners/${base}.jpg`,
    thumb: `/banners/${base}.webp`,
    fileName: `${base}-1584x396.jpg`,
    alt: `${template.name} ${noun}. ${template.description}`,
  })
}
for (const template of GENERAL_TEMPLATES) addImage(template, GENERAL_NOUN, template.id)
for (const set of ALL_SETS)
  for (const template of set.templates) addImage(template, nounOf(set), shortIdOf(template.id, set.slug))

/**
 * The picture of a template, made by `npm run render` (scripts/render-templates.mjs)
 * and kept in public/banners. Run it again after changing a template.
 */
export function imageOf(template: Template): TemplateImage {
  const image = IMAGES.get(template.id)
  if (!image) throw new Error(`No image is known for the template "${template.id}"`)
  return image
}

/** Every template with a picture, published or not, for the render script and the tests. */
export const ALL_TEMPLATES: Template[] = [...GENERAL_TEMPLATES, ...ALL_SETS.flatMap((set) => set.templates)]
