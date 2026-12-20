import { BANNER } from './constants'
import { makeShape, makeText, measureTextHeight, measureTextWidth } from './factory'
import type { Background, BannerElement, Profile, TextElement } from './types'

/**
 * The pieces every template is built from: the fonts, the layout helpers and
 * the `Template` type. The general templates are in `templates.ts`; each
 * template set (src/content/sets) brings its own.
 *
 * Templates are functions of the profile, so every thumbnail and every new
 * design already carries the person's own name and headline.
 *
 * Layout rule shared by all of them: the profile photo covers the bottom-left
 * of the banner, so content lives in the right ~60% (x >= 590).
 */

export const F = {
  geist: 'Geist Variable',
  bricolage: 'Bricolage Grotesque Variable',
  grotesk: 'Space Grotesk Variable',
  sora: 'Sora Variable',
  jakarta: 'Plus Jakarta Sans Variable',
  outfit: 'Outfit Variable',
  archivo: 'Archivo Variable',
  syne: 'Syne Variable',
  instrument: 'Instrument Serif',
  playfair: 'Playfair Display Variable',
  fraunces: 'Fraunces Variable',
  mono: 'JetBrains Mono Variable',
  bebas: 'Bebas Neue',
  cormorant: 'Cormorant Garamond Variable',
  script: 'Ms Madi',
}

/** Faces the templates use, preloaded so text is measured with the real fonts. */
export const TEMPLATE_FONTS = [
  { family: F.geist, weight: 500 },
  { family: F.bricolage, weight: 700 },
  { family: F.grotesk, weight: 700 },
  { family: F.sora, weight: 700 },
  { family: F.jakarta, weight: 800 },
  { family: F.outfit, weight: 700 },
  { family: F.archivo, weight: 800 },
  { family: F.syne, weight: 800 },
  { family: F.instrument, weight: 400 },
  { family: F.instrument, weight: 400, italic: true },
  { family: F.playfair, weight: 600 },
  { family: F.fraunces, weight: 500 },
  { family: F.mono, weight: 500 },
  { family: F.bebas, weight: 400 },
  { family: F.cormorant, weight: 500 },
  { family: F.cormorant, weight: 500, italic: true },
  { family: F.script, weight: 400 },
]

export interface Persona {
  name: string
  firstName: string
  /** The first clause of the headline: the one-line pitch. */
  tagline: string
  /** Remaining clauses of the headline. */
  tags: string[]
  company?: string
}

export function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

export function personaOf(profile: Profile | null | undefined): Persona {
  const given = profile?.name.trim()
  const name = given || 'Your Name'
  const parts = (profile?.headline ?? '')
    .split(/\s*[|•·]\s*|\s+[-–—]\s+/)
    .map((part) => part.trim())
    .filter(Boolean)
  const tagline = truncate(parts[0] ?? 'What you do, in one line', 72)
  const tags = parts.length > 1 ? parts.slice(1, 4).map((t) => truncate(t, 28)) : profile?.headline ? [] : ['Your focus', 'Your craft']
  const company = tagline.match(/(?:\bat\b|@)\s*(.+)$/i)?.[1]?.trim()
  // Without a name, "Hi, I'm Your" would read wrong: the placeholder stays whole.
  return { name, firstName: given ? given.split(/\s+/)[0] : name, tagline, tags, company }
}

/** Picks a font size from [maxChars, size] steps so long headlines still fit. */
export function fit(text: string, steps: [number, number][]): number {
  return (steps.find(([max]) => text.length <= max) ?? steps[steps.length - 1])[1]
}

/**
 * Narrows a wrapped text box to the tightest width that keeps the same number
 * of lines, so "a long headline that wraps / Co" becomes two even lines.
 * The box stays anchored on the side (or centre) the text is aligned to.
 */
export function balance(el: TextElement): TextElement {
  if (el.height <= el.fontSize * el.lineHeight * 1.5) return el // single line
  let low = el.width / 2
  let high = el.width
  for (let i = 0; i < 8; i++) {
    const mid = (low + high) / 2
    if (measureTextHeight({ ...el, width: mid }) > el.height + 1) low = mid
    else high = mid
  }
  const width = Math.ceil(high) + 2
  const slack = el.width - width
  return { ...el, width, x: el.x + (el.align === 'right' ? slack : el.align === 'center' ? slack / 2 : 0) }
}

export const CONTENT_X = 600
export const CONTENT_W = 920
export const MID = BANNER.height / 2

export type StackItem =
  | { el: TextElement; gap?: number }
  | { height: number; gap?: number; build: (y: number) => BannerElement[] }

/** Lays items out top to bottom, vertically centred on `centerY`. */
export function vstack(items: StackItem[], centerY = MID): BannerElement[] {
  const heightOf = (item: StackItem) => ('el' in item ? item.el.height : item.height)
  const total = items.reduce((sum, item, i) => sum + heightOf(item) + (i < items.length - 1 ? (item.gap ?? 16) : 0), 0)
  let y = Math.round(centerY - total / 2)
  const out: BannerElement[] = []
  for (const item of items) {
    if ('el' in item) out.push({ ...item.el, y })
    else out.push(...item.build(y))
    y += heightOf(item) + (item.gap ?? 16)
  }
  return out
}

export interface PillStyle {
  font: string
  size: number
  weight: number
  color: string
  fill: string | null
  stroke?: string
  padX?: number
  height?: number
  gap?: number
  uppercase?: boolean
  letterSpacing?: number
}

/** A row of rounded labels starting at x; right-aligned when `rightEdge` is given. */
export function pills(labels: string[], x: number, style: PillStyle, rightEdge?: number): StackItem | null {
  if (labels.length === 0) return null
  const { padX = 18, height = 40, gap = 10, letterSpacing = 0, uppercase = false } = style
  const text = { fontFamily: style.font, fontSize: style.size, fontWeight: style.weight, italic: false, letterSpacing, uppercase }
  const widths = labels.map((label) => Math.ceil(measureTextWidth({ ...text, text: label })) + padX * 2)
  const total = widths.reduce((a, b) => a + b, 0) + gap * (labels.length - 1)
  const start = rightEdge === undefined ? x : rightEdge - total
  return {
    height,
    build: (y) => {
      let cursor = start
      return labels.flatMap((label, i) => {
        const pill = makeShape({
          shape: 'rect', name: 'Tag', x: cursor, y, width: widths[i], height, radius: height / 2,
          fill: style.fill, stroke: style.stroke ?? null, strokeWidth: style.stroke ? 1.5 : 0,
        })
        const el = makeText({
          ...text, text: label, name: label, fill: style.color, align: 'center', lineHeight: 1,
          x: cursor, width: widths[i], y: y + (height - style.size) / 2,
        })
        cursor += widths[i] + gap
        return [pill, el]
      })
    },
  }
}

export const present = <T,>(items: (T | null | false | undefined)[]): T[] => items.filter(Boolean) as T[]

export interface Face {
  fontFamily: string
  fontWeight: number
  italic?: boolean
  uppercase?: boolean
  /** Letter spacing as a fraction of the font size. */
  tracking?: number
}

/** The largest size up to `max` (and no smaller than `min`) at which each line fits on one line in `width`. */
export function fitSize(lines: string[], face: Face, width: number, max: number, min = 1): number {
  const widest = Math.max(
    ...lines.map((text) =>
      measureTextWidth({ ...face, text, italic: face.italic ?? false, uppercase: face.uppercase ?? false, fontSize: max, letterSpacing: (face.tracking ?? 0) * max }),
    ),
  )
  return Math.max(min, Math.min(max, Math.floor((max * width) / widest)))
}

/**
 * Konva leaves letter spacing after the last character too, which pushes
 * tracked right-aligned or centred text off its edge. This nudges it back.
 */
export function tracked(el: TextElement): TextElement {
  const shift = el.align === 'right' ? el.letterSpacing : el.align === 'center' ? el.letterSpacing / 2 : 0
  return shift ? { ...el, x: el.x + shift } : el
}

/** Font props for a face at a given size, with its tracking turned into pixels. */
export function sized(face: Face, fontSize: number) {
  const { fontFamily, fontWeight, italic = false, uppercase = false, tracking = 0 } = face
  return { fontFamily, fontWeight, italic, uppercase, fontSize, letterSpacing: Math.round(tracking * fontSize * 10) / 10 }
}

/** Splits a name into a first line and the rest, for names set large on two lines. */
export function nameLines(name: string): string[] {
  const [first, ...rest] = name.split(/\s+/)
  return rest.length ? [first, rest.join(' ')] : [first]
}

export const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

export interface RowStyle {
  font: string
  size: number
  weight: number
  color: string
  letterSpacing?: number
  uppercase?: boolean
  /** Space on either side of each separator. */
  gap: number
  separator: (x: number, y: number) => BannerElement
  separatorWidth: number
}

/**
 * Text items in one line with a small mark between each, starting at x and
 * dropping trailing items that would run past `maxWidth`.
 */
export function row(labels: string[], x: number, y: number, maxWidth: number, style: RowStyle): BannerElement[] {
  const { letterSpacing = 0, uppercase = false } = style
  const face = { fontFamily: style.font, fontSize: style.size, fontWeight: style.weight, italic: false, letterSpacing, uppercase }
  const out: BannerElement[] = []
  let cursor = x
  for (const [i, label] of labels.entries()) {
    const width = Math.ceil(measureTextWidth({ ...face, text: label }))
    const lead = i === 0 ? 0 : style.gap * 2 + style.separatorWidth
    if (cursor + lead + width - letterSpacing > x + maxWidth) break
    if (i > 0) out.push(style.separator(cursor + style.gap, y + style.size / 2))
    cursor += lead
    out.push(makeText({ ...face, text: label, name: label, x: cursor, y, width: width + 2, fill: style.color, lineHeight: 1 }))
    cursor += width
  }
  return out
}

/** What a visitor reads first on the template: the pitch (the first line of the headline), the name, or a fixed message. `none` is a background with no text. */
export type TemplateLead = 'pitch' | 'name' | 'message' | 'none'

export interface Template {
  id: string
  name: string
  lead: TemplateLead
  /** One sentence on what the design looks like, shown on the templates page. Keep it true to the design. */
  description: string
  /**
   * The headline to show until the visitor gives their own, written the way a
   * LinkedIn headline is: "Registered Nurse | ICU | BSN". The first part becomes
   * the pitch and the rest become tags. Without it the generic placeholders show.
   */
  sample?: string
  /**
   * True when the picture can be used without editing: it has no placeholder
   * such as "Your Name" on it. These get a "Download as is" link.
   */
  ready?: boolean
  build: (persona: Persona) => { background: Background; elements: BannerElement[] }
}

/** Re-exported so a template file needs one import. */
export { makeIcon, makeShape, makeText, measureTextHeight, measureTextWidth } from './factory'
export { GRADIENTS, linear, mesh, MESHES } from './presets'
export { BANNER } from './constants'
