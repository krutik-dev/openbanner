/**
 * The page behind `npm run render` (scripts/render-templates.mjs). It draws
 * templates at full size so the script can save each one as a picture, and it
 * checks them for mistakes a picture would not show. It is served by the dev
 * server only and is not part of the built site.
 *
 *   /scripts/render.html                 every template
 *   /scripts/render.html?set=nursing     the templates of one set, loading only that set's file
 *   /scripts/render.html?set=general     the general templates
 */
import { createRoot } from 'react-dom/client'
import { StaticBanner } from '@/canvas/StaticBanner'
import { AVATAR, BANNER } from '@/lib/constants'
import { cssFont, FONT_BY_FAMILY, loadFonts } from '@/lib/fonts'
import { ICONS, iconsSettled } from '@/lib/icons'
import type { TemplateSet } from '@/lib/sets'
import { GENERAL_NOUN, imageBase, nounOf, shortIdOf } from '@/lib/templateImages'
import { GENERAL_TEMPLATES, instantiate, TEMPLATE_FONTS, type Template } from '@/lib/templates'
import type { BannerDoc } from '@/lib/types'

interface Job {
  file: string
  template: Template
}

async function jobs(): Promise<Job[]> {
  const only = new URLSearchParams(location.search).get('set')
  const general = GENERAL_TEMPLATES.map((template) => ({ file: imageBase(GENERAL_NOUN, template.id), template }))
  const ofSet = (set: TemplateSet) => set.templates.map((template) => ({ file: imageBase(nounOf(set), shortIdOf(template.id, set.slug)), template }))
  if (only === 'general') return general
  if (only) return ofSet(((await import(/* @vite-ignore */ `/src/content/sets/${only}.tsx`)) as { default: TemplateSet }).default)
  const { ALL_SETS } = await import('@/lib/sets')
  return [...general, ...ALL_SETS.flatMap(ofSet)]
}

/** Problems that would not be obvious from looking at the picture. */
function check({ template }: Job, doc: BannerDoc): string[] {
  const out: string[] = []
  const say = (text: string) => out.push(`${template.id}: ${text}`)
  const listed = new Set(TEMPLATE_FONTS.map((face) => face.family))
  // The photo's box on mobile, the larger of the two.
  const photo = { right: AVATAR.mobile.x + AVATAR.mobile.d, top: AVATAR.mobile.y }
  for (const el of doc.elements) {
    const label = el.name ?? el.type
    if (el.type === 'text') {
      if (!FONT_BY_FAMILY.has(el.fontFamily)) say(`"${label}" uses the font "${el.fontFamily}", which the app does not have`)
      else if (!listed.has(el.fontFamily)) say(`"${label}" uses "${el.fontFamily}", which is not in TEMPLATE_FONTS (src/lib/templateKit.ts), so it would be measured before it has loaded`)
      if (el.rotation === 0 && el.x < photo.right && el.y + el.height > photo.top) say(`"${label}" (x ${Math.round(el.x)}, y ${Math.round(el.y)}) sits where the profile photo covers the banner; keep text right of x ${photo.right + 20}`)
      if (el.rotation === 0 && (el.x < 0 || el.y < 0 || el.x + el.width > BANNER.width || el.y + el.height > BANNER.height)) say(`"${label}" runs off the banner (x ${Math.round(el.x)} to ${Math.round(el.x + el.width)}, y ${Math.round(el.y)} to ${Math.round(el.y + el.height)})`)
    }
    if (el.type === 'icon' && !ICONS[el.icon]) say(`the icon "${el.icon}" is not one of the app's icons (src/lib/icons.ts)`)
  }
  return out
}

const frames = (n: number) => new Promise<void>((done) => (function step(left: number) { if (left === 0) done(); else requestAnimationFrame(() => step(left - 1)) })(n))

async function run() {
  const list = await jobs()
  await loadFonts(TEMPLATE_FONTS)
  // Build once to learn which faces and characters are used, load those, then build again so the text is measured in its real font.
  const faces = list.flatMap(({ template }) => instantiate(template, null).elements.flatMap((el) => (el.type === 'text' ? [document.fonts.load(cssFont(el.fontFamily, el.fontWeight, el.italic), el.text)] : [])))
  await Promise.allSettled(faces)
  const docs = list.map(({ template }) => instantiate(template, null))
  const warnings = list.flatMap((job, i) => check(job, docs[i]))

  createRoot(document.getElementById('root')!).render(
    <>
      {list.map((job, i) => (
        <div key={job.file} data-file={job.file} style={{ width: BANNER.width, height: BANNER.height }}>
          <StaticBanner doc={docs[i]} width={BANNER.width} />
        </div>
      ))}
    </>,
  )
  await frames(3)
  await iconsSettled()
  await document.fonts.ready
  await frames(3)
  await new Promise((done) => setTimeout(done, 200))
  Object.assign(window, { __rendered: { files: list.map((job) => job.file), warnings } })
}

run().catch((error) => Object.assign(window, { __rendered: { error: String(error?.stack ?? error) } }))
