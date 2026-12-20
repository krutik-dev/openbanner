import { H2, link, P, UL } from '@/features/welcome/prose'
import { PageLink } from '@/features/welcome/shared'
import type { TemplateSet } from '@/lib/sets'
import { BANNER, linear, makeShape, mesh } from '@/lib/templateKit'
import type { BannerElement, ShapeKind } from '@/lib/types'

/** The box of a shape that is `width` × `height`, turned by `rotation` degrees about its centre at (cx, cy). */
function turned(cx: number, cy: number, width: number, height: number, rotation: number) {
  const rad = (rotation * Math.PI) / 180
  const [cos, sin] = [Math.cos(rad), Math.sin(rad)]
  return { x: cx - (width / 2) * cos + (height / 2) * sin, y: cy - (width / 2) * sin - (height / 2) * cos, width, height, rotation }
}

/** Thin rings around one centre, fading as they grow. */
function rings(cx: number, cy: number, first: number, step: number, count: number, color: string): BannerElement[] {
  return Array.from({ length: count }, (_, i) => {
    const r = first + step * i
    return makeShape({ shape: 'ellipse', name: 'Ring', x: cx - r, y: cy - r, width: r * 2, height: r * 2, fill: null, stroke: color, strokeWidth: 1.5, opacity: 0.5 - (0.42 * i) / (count - 1) })
  })
}

/**
 * A honeycomb of outlined cells with some left out, thinning toward the left.
 * `keep` lists the rows to draw in each column, from the leftmost column;
 * `lit` names the cells ("column:row") that are filled in.
 */
function honeycomb(right: number, side: number, keep: number[][], lit: string[], line: string, fill: string): BannerElement[] {
  const width = side * 2
  const height = side * Math.sqrt(3)
  const left = right - (keep.length - 1) * side * 1.5 - width
  return keep.flatMap((rows, col) =>
    rows.map((row) => {
      const on = lit.includes(`${col}:${row}`)
      return makeShape({
        shape: 'hexagon', name: on ? 'Lit cell' : 'Cell', width, height,
        x: left + col * side * 1.5, y: row * height + (col % 2 ? height / 2 : 0) - height * 0.35,
        fill: on ? fill : null, stroke: on ? null : line, strokeWidth: on ? 0 : 1.5,
        opacity: on ? 1 : 0.14 + (0.38 * col) / (keep.length - 1),
      })
    }),
  )
}

/** Bands side by side, all leaning at the same angle, starting where the first one crosses the middle of the banner at `x`. */
function bands(x: number, angle: number, list: { width: number; color: string | null }[]): BannerElement[] {
  const rad = (angle * Math.PI) / 180
  let offset = 0
  return list.flatMap(({ width, color }) => {
    const centre = offset + width / 2
    offset += width
    if (!color) return []
    return [makeShape({ shape: 'rect', name: 'Band', ...turned(x + centre * Math.cos(rad), BANNER.height / 2 + centre * Math.sin(rad), width + 1, 900, angle), fill: color })]
  })
}

/**
 * Square tiles in a grid that ends at the banner's right edge. Each row is a
 * string of two-letter tiles: a colour from `colors`, then a shape. 0 to 3 are
 * a quarter circle in each of its four turns, `o` a circle, `x` a full square,
 * and `..` leaves the tile empty.
 */
function tiles(size: number, rows: string[], colors: Record<string, string>): BannerElement[] {
  return rows.flatMap((line, row) => {
    const cells = line.split(' ')
    const left = BANNER.width - cells.length * size
    return cells.flatMap((cell, col) => {
      const fill = colors[cell[0]]
      if (!fill) return []
      const [x, y] = [left + col * size, row * size]
      const kind = cell[1]
      if (kind === 'o') return [makeShape({ shape: 'ellipse', name: 'Circle', x: x + size * 0.14, y: y + size * 0.14, width: size * 0.72, height: size * 0.72, fill })]
      if (kind === 'x') return [makeShape({ shape: 'rect', name: 'Square', x, y, width: size, height: size, fill })]
      return [makeShape({ shape: 'quarter', name: 'Quarter', ...turned(x + size / 2, y + size / 2, size, size, Number(kind) * 90), fill })]
    })
  })
}

const blob = (name: string, cx: number, cy: number, width: number, height: number, rotation: number, style: Partial<Parameters<typeof makeShape>[0]>) =>
  makeShape({ shape: 'blob' as ShapeKind, name, ...turned(cx, cy, width, height, rotation), ...style })

/**
 * Backgrounds: /templates/backgrounds. Built for people who want a finished
 * image and not a tool: "linkedin banner background" (5,400 US searches a
 * month), "linkedin background photo" (4,400), "linkedin banner images"
 * (2,400), "free linkedin banner" (1,300), and the colour and style searches
 * "black" (140), "blue" (140) and "abstract" (110). Every design is free of
 * text, so each one downloads as it is.
 */
const set: TemplateSet = {
  slug: 'backgrounds',
  name: 'Backgrounds',
  heading: 'LinkedIn banner backgrounds',
  noun: 'LinkedIn banner background',
  description:
    'Free LinkedIn banner backgrounds in black, blue, abstract and light designs. Download one at 1584 × 396 ready to upload, or open it to add your own text.',
  blurb: 'Ten finished backgrounds with no text: download one as it is, or open it to add your own.',
  updated: '2026-12-19',
  introTitle: 'Choosing a LinkedIn banner background',
  intro: (
    <>
      <P>
        These are finished LinkedIn banner images with no text on them: gradients, patterns and abstract shapes. The "Download as is" link under each one saves a
        1584 × 396 JPG, the size LinkedIn recommends for a profile's background photo. It is already the right size, and it has no watermark.
      </P>
      <P>
        A background still has to work around your profile photo, which sits on top of the banner's bottom-left corner and on a phone reaches almost a third
        of the way across. A cover photo with its subject on the left loses that subject behind your face. So each design here either keeps its shapes in the
        right two thirds or runs evenly across the whole width, and what ends up under your photo is plain colour or more of the same pattern.
      </P>
      <P>
        To choose between dark and light, look at your photo first, because the two are always seen together. A photo taken against a pale wall separates
        cleanly from a black or navy banner. One with a dark backdrop shows up better against a light one.
      </P>
      <P>
        If you would like your name or a line of text on it, pick the picture instead of the link. The same image opens in the editor on a preview of your
        profile, where you can type into the quiet part of the design and see where your photo falls on desktop and on mobile.
      </P>
    </>
  ),
  templates: [
    {
      id: 'backgrounds-onyx',
      name: 'Onyx',
      lead: 'none',
      ready: true,
      description: 'A black background with fine white rings spreading out from the bottom-right corner and fading as they go.',
      build: () => ({
        background: {
          fill: mesh('#08080A', [0.94, 1.0, 0.34, '#2A2A30'], [0.3, 0.0, 0.4, '#131316']),
          pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.08, size: 1 },
        },
        elements: rings(1480, 470, 110, 46, 12, '#FFFFFF'),
      }),
    },
    {
      id: 'backgrounds-eclipse',
      name: 'Eclipse',
      lead: 'none',
      ready: true,
      description: 'A black disc on a black background, ringed by a soft halo of pale light that is brightest along its upper right edge.',
      build: () => ({
        background: { fill: mesh('#060608', [0.795, 0.42, 0.2, '#4B5563'], [0.797, 0.435, 0.105, '#FFFFFF']), pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.05, size: 1 } },
        elements: [makeShape({ shape: 'ellipse', name: 'Disc', x: 1236 - 132, y: 198 - 132, width: 264, height: 264, fill: '#060608' })],
      }),
    },
    {
      id: 'backgrounds-hive',
      name: 'Hive',
      lead: 'none',
      ready: true,
      description: 'A charcoal background with an outlined honeycomb thinning out from the right edge and three cells filled in amber.',
      build: () => ({
        background: { fill: '#121419', pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.06, size: 1 } },
        elements: honeycomb(
          1640, 62,
          [[2], [0, 3], [1], [0, 2, 3], [1, 2], [0, 1, 3], [0, 2, 3, 4], [0, 1, 2], [0, 1, 2, 3, 4], [0, 1, 2, 3]],
          ['5:1', '7:0', '8:3'],
          '#FFFFFF', '#F5A524',
        ),
      }),
    },
    {
      id: 'backgrounds-slant',
      name: 'Slant',
      lead: 'none',
      ready: true,
      description: 'A navy background with leaning bands of blue across the right half, from deep blue to pale sky blue.',
      build: () => ({
        background: { fill: '#0A2568' },
        elements: bands(1010, 22, [
          { width: 40, color: '#12409F' },
          { width: 24, color: null },
          { width: 100, color: '#1A56C4' },
          { width: 150, color: '#2D74E6' },
          { width: 60, color: '#7FB2FF' },
          { width: 36, color: null },
          { width: 130, color: '#1A56C4' },
          { width: 320, color: '#12409F' },
        ]),
      }),
    },
    {
      id: 'backgrounds-tide',
      name: 'Tide',
      lead: 'none',
      ready: true,
      description: 'Rows of soft rippling waves across the whole width, on blue that deepens from bright on the right to navy on the left.',
      build: () => ({
        background: { fill: linear(90, '#0A164A', '#0A4DB3'), pattern: { kind: 'waves', color: '#9CC8FF', opacity: 0.15, size: 66 } },
        elements: [],
      }),
    },
    {
      id: 'backgrounds-flare',
      name: 'Flare',
      lead: 'none',
      ready: true,
      description: 'An abstract mesh gradient of pink, orange and violet glowing out of deep purple, brightest on the right.',
      build: () => ({
        background: {
          fill: mesh('#190B33', [0.05, 0.0, 0.3, '#2A1463'], [0.36, 1.05, 0.4, '#5B2BE0'], [1.0, 0.4, 0.5, '#C2256E'], [0.62, 0.05, 0.34, '#FF5C8A'], [0.96, 0.9, 0.36, '#FF9A3D'], [0.82, 0.35, 0.2, '#FF3D81']),
          pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.1, size: 1 },
        },
        elements: [],
      }),
    },
    {
      id: 'backgrounds-pebble',
      name: 'Pebble',
      lead: 'none',
      ready: true,
      description: 'Rounded pebble shapes in sage, sand and clay overlapping on the right of a warm off-white background.',
      build: () => ({
        background: { fill: '#F4F0E9', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
        elements: [
          blob('Sage pebble', 1350, 236, 430, 400, 18, { fill: '#B7C4AE' }),
          blob('Sand pebble', 1120, 330, 300, 260, -30, { fill: '#E6CDAA' }),
          blob('Clay pebble', 1492, 88, 220, 200, 60, { fill: '#CC7F62' }),
          blob('Outline', 1236, 150, 260, 240, -12, { fill: null, stroke: '#2F2A26', strokeWidth: 1.5 }),
          makeShape({ shape: 'ellipse', name: 'Dot', x: 972, y: 108, width: 26, height: 26, fill: '#2F2A26' }),
        ],
      }),
    },
    {
      id: 'backgrounds-arch',
      name: 'Arch',
      lead: 'none',
      ready: true,
      description: 'Three arches set one inside the other on the right, in beige tones a little darker than the pale neutral background.',
      build: () => ({
        background: { fill: '#EFE9E0', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
        elements: [
          makeShape({ shape: 'arch', name: 'Outer arch', x: 1100, y: 40, width: 420, height: 356, fill: '#E1D8CA' }),
          makeShape({ shape: 'arch', name: 'Middle arch', x: 1160, y: 100, width: 300, height: 296, fill: '#D3C8B6' }),
          makeShape({ shape: 'arch', name: 'Inner arch', x: 1220, y: 160, width: 180, height: 236, fill: '#C4B6A0' }),
        ],
      }),
    },
    {
      id: 'backgrounds-horizon',
      name: 'Horizon',
      lead: 'none',
      ready: true,
      description: 'A pale sun half set behind a dark red horizon on the right, under a warm sky that runs from coral to gold.',
      build: () => ({
        background: { fill: linear(0, '#FBD08A', '#F59A4A', '#E8613C'), pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.1, size: 1 } },
        elements: [
          makeShape({ shape: 'ellipse', name: 'Sun', x: 1100, y: 152, width: 220, height: 220, fill: linear(0, '#FFD27A', '#FFF1C9') }),
          makeShape({ shape: 'rect', name: 'Ground', x: 0, y: 266, width: BANNER.width, height: 130, fill: linear(0, '#5E1C12', '#8C2F1B') }),
          ...[180, 130, 84, 44].map((width, i) =>
            makeShape({ shape: 'rect', name: 'Reflection', x: 1210 - width / 2, y: 288 + i * 22, width, height: 6, radius: 3, fill: '#F7B267', opacity: 0.8 - i * 0.15 }),
          ),
        ],
      }),
    },
    {
      id: 'backgrounds-mosaic',
      name: 'Mosaic',
      lead: 'none',
      ready: true,
      description: 'A geometric pattern of quarter circles, circles and squares in teal, sand and coral, built up from the right on dark green.',
      build: () => ({
        background: { fill: '#0E3B3C' },
        elements: tiles(
          99,
          [
            '.. .. .. t2 .. s1 tx c0',
            '.. .. t0 .. m3 to s2 t1',
            '.. .. .. s0 tx c1 m0 sx',
            '.. t1 .. .. m2 t3 so t0',
          ],
          { t: '#1D6B66', m: '#2FA193', s: '#F0DFB8', c: '#E8734F' },
        ),
      }),
    },
  ],
  more: (
    <>
      <H2 id="by-colour">LinkedIn banner backgrounds by colour and style</H2>
      <UL>
        <li>
          <strong>Black LinkedIn banner backgrounds:</strong> Onyx and Eclipse are black. Hive is charcoal with a touch of amber.
        </li>
        <li>
          <strong>Blue backgrounds:</strong> Slant has bands of blue on navy. Tide is waves across the full width.
        </li>
        <li>
          <strong>Abstract backgrounds:</strong> Flare is a mesh gradient with no shapes at all. Pebble is loose, rounded shapes.
        </li>
        <li>
          <strong>Light and neutral:</strong> Arch is beige on beige. Pebble is off-white with muted colour.
        </li>
        <li>
          <strong>Warm:</strong> Horizon, in coral, gold and dark red.
        </li>
        <li>
          <strong>Geometric:</strong> Mosaic is a pattern of tiles. Hive is a honeycomb.
        </li>
      </UL>

      <H2 id="adding-text">Adding text to a background</H2>
      <P>
        Every design leaves a quiet area for a name or a short line. In the editor, keep the text right of the photo and make it large: the banner is drawn at
        about a quarter of its size on a phone, so small type disappears. The{' '}
        <PageLink to="guide" className={link}>
          LinkedIn banner size guide
        </PageLink>{' '}
        has the measurements. The editor warns you if text ends up behind the photo, and it exports a PNG or a JPG at 1584 × 396 or at twice that.
      </P>
    </>
  ),
  related: ['minimalist', 'professional'],
}

export default set
