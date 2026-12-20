import { Download } from 'lucide-react'
import { AVATAR, BANNER, REPO_URL } from '@/lib/constants'
import { PAGE_META } from '@/lib/seo'
import { H2, H3, link, P } from './prose'

/**
 * Three additions to the size guide (BannerSizeGuide.tsx): the Canva question,
 * a safe-zone overlay to download, and where the photo positions come from.
 * The guide shows them only when 'size-guide-extras' is published in
 * src/content/live.ts.
 */

/** Each section's anchor and heading, shared with the guide's contents list. */
export const EXTRA_SECTIONS = {
  canva: { id: 'canva', title: 'What size is a LinkedIn banner in Canva?' },
  template: { id: 'safe-zone-template', title: 'LinkedIn banner safe zone template' },
  measurement: { id: 'measurement', title: 'How the photo positions were measured, and how to check them' },
} as const

/** Content right of this x clears both photos with a margin. The guide gives the same figure as where the templates start their text. */
export const CLEAR_FROM_X = 590

/** The overlay file in public/, written by scripts/render-safe-zone.mjs. */
export const SAFE_ZONE_PNG = `/linkedin-banner-safe-zone-${BANNER.width}x${BANNER.height}.png`

const CONSTANTS_URL = `${REPO_URL}/blob/main/src/lib/constants.ts`
const SIZE = `${BANNER.width} × ${BANNER.height}`

/** What each photo circle covers, in banner pixels. */
const cover = (device: keyof typeof AVATAR) => {
  const a = AVATAR[device]
  return { left: a.x, right: a.x + a.d, top: a.y, cx: a.x + a.d / 2, cy: a.y + a.d / 2, r: a.d / 2 }
}
const DESKTOP = cover('desktop')
const MOBILE = cover('mobile')

const UPDATED = new Date(`${PAGE_META.guide.updated}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const INK = { desktop: '#be185d', mobile: '#c2410c', clear: '#2f6b3a' }

/**
 * The drawing saved as the overlay PNG: both photo circles and the line the
 * clear area starts at, on nothing, at one unit per banner pixel. Every mark
 * has a white edge under it so it shows on a dark design as well as a light one.
 * It is not shown on the site; scripts/render-safe-zone.mjs draws it in a
 * browser and saves the picture.
 */
export function SafeZoneOverlay() {
  const edge = { fill: 'none', stroke: '#fff', strokeOpacity: 0.9, strokeWidth: 7 }
  const label = { fontSize: 22, fontWeight: 600, paintOrder: 'stroke', stroke: '#fff', strokeWidth: 4, strokeLinejoin: 'round' as const }
  // The mobile label goes in the sliver of the mobile circle that the desktop circle leaves uncovered.
  const sliverX = (DESKTOP.right + MOBILE.right) / 2
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={BANNER.width} height={BANNER.height} viewBox={`0 0 ${BANNER.width} ${BANNER.height}`} fontFamily="'Inter Variable', sans-serif" style={{ display: 'block' }}>
      <circle data-photo="mobile" cx={MOBILE.cx} cy={MOBILE.cy} r={MOBILE.r} fill="rgba(234, 88, 12, 0.12)" />
      <circle data-photo="desktop" cx={DESKTOP.cx} cy={DESKTOP.cy} r={DESKTOP.r} fill="rgba(219, 39, 119, 0.14)" />
      <circle cx={MOBILE.cx} cy={MOBILE.cy} r={MOBILE.r} {...edge} />
      <circle cx={MOBILE.cx} cy={MOBILE.cy} r={MOBILE.r} fill="none" stroke={INK.mobile} strokeWidth={3} strokeDasharray="14 9" />
      <circle cx={DESKTOP.cx} cy={DESKTOP.cy} r={DESKTOP.r} {...edge} />
      <circle cx={DESKTOP.cx} cy={DESKTOP.cy} r={DESKTOP.r} fill="none" stroke={INK.desktop} strokeWidth={3} />
      <line data-clear-from x1={CLEAR_FROM_X} x2={CLEAR_FROM_X} y1={0} y2={BANNER.height} stroke="#fff" strokeOpacity={0.9} strokeWidth={7} />
      <line x1={CLEAR_FROM_X} x2={CLEAR_FROM_X} y1={0} y2={BANNER.height} stroke={INK.clear} strokeWidth={3} />
      <text x={DESKTOP.cx} y={(DESKTOP.top + BANNER.height) / 2 + 8} textAnchor="middle" fill={INK.desktop} {...label}>
        Desktop photo
      </text>
      <text textAnchor="middle" fill={INK.mobile} {...label}>
        <tspan x={sliverX} y={BANNER.height - 44}>
          Mobile
        </tspan>
        <tspan x={sliverX} y={BANNER.height - 18}>
          photo
        </tspan>
      </text>
      <text x={CLEAR_FROM_X + 16} y={36} fill={INK.clear} {...label}>
        Right of this line: clear on desktop and mobile
      </text>
    </svg>
  )
}

/** The Canva question from Google's results page. It goes under the specification, because the answer is the specification. */
export function CanvaSize() {
  return (
    <>
      <H3 id={EXTRA_SECTIONS.canva.id}>{EXTRA_SECTIONS.canva.title}</H3>
      <P>
        The same as anywhere else: <strong>{SIZE} pixels</strong>. LinkedIn sets the size, not the tool you design in, so it does not change between Canva,
        another design tool and Openbanner. If the tool you use offers a LinkedIn banner preset at a different size, or has none, set a custom size of {SIZE}{' '}
        pixels before you start.
      </P>
    </>
  )
}

const download =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-5 py-2 text-[15px] font-semibold text-fg shadow-[0_0_0_1px_rgb(0_0_0/0.12)] transition-[background-color,transform] duration-150 hover:bg-[#f7f7f5] active:scale-[0.98]'

/** The overlay to download, shown on a chequered backing so its transparency is visible, and how to use it. */
export function SafeZoneTemplate() {
  return (
    <>
      <H2 id={EXTRA_SECTIONS.template.id}>{EXTRA_SECTIONS.template.title}</H2>
      <P>
        If you design your banner in another tool, this file shows what the photo will cover. It is a transparent PNG, {SIZE} pixels, with the desktop and mobile
        photo positions drawn on it and a line at x {CLEAR_FROM_X}. Everything right of that line is clear on both.
      </P>
      <figure className="mt-8">
        <div className="overflow-hidden rounded-xl bg-[repeating-conic-gradient(#e9e9e7_0_25%,#fff_0_50%)] bg-[length:16px_16px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]">
          <img
            src={SAFE_ZONE_PNG}
            alt={`A transparent ${BANNER.width} by ${BANNER.height} pixel overlay for a LinkedIn banner. Two circles in the bottom-left corner mark where the profile photo sits: x ${DESKTOP.left} to ${DESKTOP.right} on desktop and x ${MOBILE.left} to ${MOBILE.right} on mobile. A vertical line at x ${CLEAR_FROM_X} marks where the area clear of both begins.`}
            width={BANNER.width}
            height={BANNER.height}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 text-sm leading-relaxed text-subtle">
          The solid circle is the photo on desktop, the dashed circle is the photo on mobile, and the line is x {CLEAR_FROM_X}. The squares behind it are only
          here to show that the file is transparent.
        </figcaption>
      </figure>
      <p className="mt-6">
        <a href={SAFE_ZONE_PNG} download className={download}>
          <Download className="size-4 shrink-0" aria-hidden="true" />
          Download the safe zone template
        </a>
      </p>
      <P>
        Place it as the top layer of your design, at the full size of the canvas. Keep your name, your logo and any other text out of both circles; staying right
        of the line does that with room to spare. Delete or hide the layer before you export, or the circles will be saved into your banner.
      </P>
      <P>
        The circles are approximations, so treat their edges as close, not exact.{' '}
        <a className={link} href={`#${EXTRA_SECTIONS.measurement.id}`}>
          How they were measured
        </a>{' '}
        is at the end of this guide. In Openbanner you do not need the file. The editor can show both circles over your banner while you work, and it warns
        you when text or an icon is behind either one.
      </P>
    </>
  )
}

/** Where the photo positions come from, how a reader can check them, and where to report a difference. */
export function PhotoMeasurement() {
  return (
    <>
      <H2 id={EXTRA_SECTIONS.measurement.id}>{EXTRA_SECTIONS.measurement.title}</H2>
      <P>
        LinkedIn does not publish where the profile photo sits over the banner, so the positions in this guide are Openbanner's own. They are approximations,
        measured from LinkedIn's current desktop and mobile layouts. They are given in banner pixels: positions in the {SIZE} image you upload, not on your
        screen. Each one runs to the edge of the photo's circle, border ring included.
      </P>
      <P>
        They are the same numbers the editor uses to show the photo over your banner and to warn you when text is behind it. The file that holds them is public:{' '}
        <a className={link} href={CONSTANTS_URL} target="_blank" rel="noreferrer">
          src/lib/constants.ts
        </a>
        . This guide and the overlay above take their figures from it too.
      </P>
      <H3>Check them against your own profile</H3>
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-[17px] leading-[1.7] text-pretty text-[#3d3c39] marker:text-black/40">
        <li>
          Make a {SIZE} image with a ruler drawn on it: a vertical line every 50 pixels across, each labelled with its x position, and a horizontal line every
          50 pixels down, each labelled with its y position. A finer ruler gives a closer reading.
        </li>
        <li>Upload it as your LinkedIn banner. If LinkedIn offers to crop or zoom the image, leave it as it is.</li>
        <li>
          Open your profile on a computer and note which marks the photo covers: the first and last vertical lines it reaches, and the highest horizontal one. Then
          do the same in the LinkedIn mobile app.
        </li>
        <li>
          Compare them with the figures in this guide: about x {DESKTOP.left} to {DESKTOP.right}, from y {DESKTOP.top} down, on desktop, and about x {MOBILE.left} to{' '}
          {MOBILE.right}, from y {MOBILE.top} down, on mobile.
        </li>
      </ol>
      <P>
        LinkedIn says the image's appearance "may change based on the size of your web browser window and screen resolution", so what you see can vary from one
        screen to another.
      </P>
      <P>
        The figures were last reviewed on <time dateTime={PAGE_META.guide.updated}>{UPDATED}</time>. If your profile shows something different,{' '}
        <a className={link} href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">
          open an issue on the repository
        </a>{' '}
        and say whether you saw it on desktop or on mobile, and which marks the photo covered. A correction changes the editor and this guide together, because
        both read the same file.
      </P>
    </>
  )
}
