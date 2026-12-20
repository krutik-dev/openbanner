import { H2, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import {
  balance, BANNER, CONTENT_W, CONTENT_X, F, fit, fitSize, makeShape, makeText, measureTextWidth, MID, pills, present, row, sized, truncate, vstack,
  type Face,
} from '@/lib/templateKit'
import type { BannerElement, TextElement } from '@/lib/types'

/** A straight line between two points, drawn as a thin rectangle turned to the right angle. */
function line(x1: number, y1: number, x2: number, y2: number, thickness: number, fill: string, opacity = 1): BannerElement {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  return makeShape({
    shape: 'rect', name: 'Line', fill, opacity, rotation: (angle * 180) / Math.PI,
    x: x1 + (thickness / 2) * Math.sin(angle), y: y1 - (thickness / 2) * Math.cos(angle), width: Math.hypot(x2 - x1, y2 - y1), height: thickness,
  })
}

/** As many of the tags as fit whole in `max` characters, joined by `separator`. */
function joined(tags: string[], separator: string, max: number): string {
  let out = ''
  for (const tag of tags) {
    const next = out ? out + separator + tag : tag
    if (next.length > max) break
    out = next
  }
  return out || truncate(tags[0] ?? '', max)
}

/** A circle given by its centre and diameter. */
function dot(cx: number, cy: number, d: number, fill: string | null, stroke: string | null = null, strokeWidth = 0, name = 'Node'): BannerElement {
  return makeShape({ shape: 'ellipse', name, x: cx - d / 2, y: cy - d / 2, width: d, height: d, fill, stroke, strokeWidth })
}

/**
 * Tech: /templates/tech. Built for "tech linkedin banner" (260 US searches a
 * month), "ai linkedin banner" (110), "software engineer" (90), "it" (90),
 * "computer science" (70) and "data analyst" (70). Each design borrows from a
 * screen its role looks at all day, and each sample headline is one of those
 * roles. The general Terminal template is listed with them.
 */
const set: TemplateSet = {
  slug: 'tech',
  name: 'Tech',
  description:
    'Tech LinkedIn banner templates for software engineers, data analysts, IT and AI roles. Six free designs to edit on a preview of your profile, no sign-up.',
  blurb: 'A diff, a commit history, a chart and a status page, for engineering, data, IT and AI roles.',
  updated: '2026-12-19',
  introTitle: 'What makes a good tech LinkedIn banner',
  intro: (
    <>
      <P>
        The headline under your name already says that you are a software engineer, a data analyst or in IT. The banner has room for one more line, so use it
        for what the title leaves out: what you build and who it is for. "Search infrastructure for online shops" tells a visitor more than a job title printed
        a second time.
      </P>
      <P>
        Name your stack only if it is the work you want more of. Two or three tools read as a specialism, and twelve read as a list. A link to your work
        belongs here only if it is short enough to read at a glance. Leave off the wall of technology logos, and anything in small monospace type: on a phone
        the whole banner is about 98 pixels tall, and a line of code at editor size shrinks to a grey smudge.
      </P>
      <P>To choose among these designs, start from your role:</P>
      <UL>
        <li>
          <strong>Software engineer.</strong> Diff, Commit and Terminal borrow from code review, version history and the command line.
        </li>
        <li>
          <strong>Computer science student.</strong> Commit has a third line under your name and pitch, for a graduation year or the role you are looking for.
        </li>
        <li>
          <strong>Data analyst.</strong> Chart sets your pitch beside a rising bar chart, with your tools as tags. It suits anyone in analytics or data science.
        </li>
        <li>
          <strong>IT.</strong> Uptime is laid out like a status page, for IT support, systems and infrastructure roles.
        </li>
        <li>
          <strong>AI and machine learning.</strong> Layers draws a small neural network with one path through it lit.
        </li>
      </UL>
    </>
  ),
  templates: [
    {
      id: 'tech-diff',
      name: 'Diff',
      lead: 'pitch',
      sample: 'Software Engineer | Rust | Distributed systems',
      description: 'A code review diff on white that removes a to-do line in red and adds your pitch in large type on a green band.',
      build: (p) => {
        const gutter = 668
        const codeX = 744
        const codeW = BANNER.width - 64 - codeX
        const face: Face = { fontFamily: F.mono, fontWeight: 700, tracking: -0.03 }
        const pitch = (size: number) => balance(makeText({ text: p.tagline, name: 'Tagline', x: codeX, width: codeW, ...sized(face, size), lineHeight: 1.12, fill: '#0F2E1A' }))
        // On one line when that leaves the type large; otherwise wrapped, and shrunk until it is three lines at most.
        let size = Math.max(46, fitSize([p.tagline], face, codeW - 8, 60))
        let tagline = pitch(size)
        while (tagline.height > 140 && size > 36) tagline = pitch((size -= 2))
        const small = (text: string, name: string, fill: string) => makeText({ text, name, x: codeX, width: codeW, fontFamily: F.mono, fontSize: 22, fontWeight: 500, lineHeight: 1, fill })
        const marker = `@@ -1 +1${p.tags.length ? ',2' : ''} @@`
        const markerW = measureTextWidth({ text: marker, fontFamily: F.mono, fontSize: 20, fontWeight: 500, italic: false, letterSpacing: 0, uppercase: false })
        const rows = present([
          { tint: '#EDF3FF', edge: '#DBE7FF', ink: '#5A6B8C', number: '', sign: '', pad: 18, el: makeText({ text: marker, name: 'Hunk', x: codeX, width: markerW + 4, fontFamily: F.mono, fontSize: 20, fontWeight: 500, lineHeight: 1, fill: '#5A6B8C' }) },
          { tint: '#FFEEEC', edge: '#FFD9D4', ink: '#B4281E', number: '1', sign: '-', pad: 15, el: small('TODO: add a banner', 'Removed line', '#B4281E') },
          { tint: '#E5F8E9', edge: '#C8EFD1', ink: '#1A7F37', number: '1', sign: '+', pad: 18, el: tagline },
          p.tags.length > 0 && { tint: '#E5F8E9', edge: '#C8EFD1', ink: '#1A7F37', number: '2', sign: '+', pad: 15, el: small(joined(p.tags, ' · ', 56), 'Details', '#1A6B31') },
        ])
        const total = rows.reduce((sum, r) => sum + r.el.height + r.pad * 2, 0)
        let y = Math.round(MID - total / 2)
        const elements: BannerElement[] = [makeShape({ shape: 'rect', name: 'Gutter', x: 0, y: 0, width: gutter, height: BANNER.height, fill: '#F4F5F7' })]
        for (const r of rows) {
          const h = r.el.height + r.pad * 2
          const first = r.el.fontSize * r.el.lineHeight
          elements.push(
            makeShape({ shape: 'rect', name: 'Row', x: gutter, y, width: BANNER.width - gutter, height: h, fill: r.tint }),
            makeShape({ shape: 'rect', name: 'Row gutter', x: 0, y, width: gutter, height: h, fill: r.edge }),
            { ...r.el, y: y + r.pad },
          )
          if (r.number) elements.push(makeText({ text: r.number, name: 'Line number', x: CONTENT_X, y: y + r.pad + (first - 17) / 2, width: 48, align: 'right', fontFamily: F.mono, fontSize: 17, fontWeight: 500, lineHeight: 1, fill: r.ink, opacity: 0.7 }))
          if (r.sign) elements.push(makeText({ text: r.sign, name: 'Sign', x: gutter + 8, y: y + r.pad, width: 56, align: 'center', fontFamily: F.mono, fontSize: r.el.fontSize, fontWeight: r.el.fontWeight, lineHeight: r.el.lineHeight, fill: r.ink }))
          y += h
        }
        // The name sits where a diff prints the function the change is in.
        const hunk = elements.find((el) => el.name === 'Hunk')!
        elements.push(makeText({ text: truncate(p.name, 40), name: 'Name', x: codeX + markerW + 18, y: hunk.y, width: codeW - markerW - 18, fontFamily: F.mono, fontSize: 20, fontWeight: 700, lineHeight: 1, fill: '#1F2A44' }))
        return { background: { fill: '#FFFFFF' }, elements }
      },
    },
    {
      id: 'tech-layers',
      name: 'Layers',
      lead: 'pitch',
      sample: 'Machine Learning Engineer | LLM evaluation',
      description: 'Your pitch in bold indigo on pale lavender, beside a small neural network with one path through it lit in violet.',
      build: (p) => {
        const ink = '#1B1840'
        const accent = '#6C47FF'
        const paper = '#EEECF7'
        const columns = [1228, 1324, 1420, 1516]
        const layers = [3, 5, 4, 2].map((count, i) => Array.from({ length: count }, (_, j) => ({ x: columns[i], y: MID + (j - (count - 1) / 2) * 58 })))
        // The node in each layer that the lit path runs through.
        const lit = [1, 3, 1, 0]
        const dim: BannerElement[] = []
        const bright: BannerElement[] = []
        layers.slice(0, -1).forEach((layer, i) =>
          layer.forEach((a, j) =>
            layers[i + 1].forEach((b, k) => {
              if (j === lit[i] && k === lit[i + 1]) bright.push(line(a.x, a.y, b.x, b.y, 3, accent))
              else dim.push(line(a.x, a.y, b.x, b.y, 1.25, ink, 0.2))
            }),
          ),
        )
        const nodes = layers.flatMap((layer, i) => layer.map((n, j) => (j === lit[i] ? dot(n.x, n.y, 26, accent) : dot(n.x, n.y, 24, paper, ink, 2))))
        return {
          background: { fill: paper, pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: [
            ...dim,
            ...bright,
            ...nodes,
            ...vstack(
              present([
                { el: makeText({ text: p.name, name: 'Name', x: CONTENT_X, width: 560, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: accent }), gap: 18 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: CONTENT_X, width: 560, fontFamily: F.grotesk, fontSize: fit(p.tagline, [[16, 66], [30, 54], [48, 46], [99, 40]]), fontWeight: 700, lineHeight: 1.04, letterSpacing: -1.5, fill: ink })), gap: 22 },
                p.tags.length > 0 && { el: makeText({ text: joined(p.tags, '  ·  ', 46), name: 'Details', x: CONTENT_X, width: 560, fontFamily: F.grotesk, fontSize: 21, fontWeight: 500, lineHeight: 1.2, fill: '#4B4770' }) },
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'tech-chart',
      name: 'Chart',
      lead: 'pitch',
      sample: 'Data Analyst | SQL | Python | dbt',
      description: 'Your pitch in bold white on navy with your tools as tags, beside a rising bar chart whose last bar is coral.',
      build: (p) => {
        const left = 1176
        const right = BANNER.width - 64
        const base = 330
        const heights = [54, 82, 70, 112, 98, 146, 130, 184, 236]
        const barW = 26
        const step = (right - left - barW) / (heights.length - 1)
        const textW = 520
        const tag = { font: F.jakarta, size: 16, weight: 600, color: '#DCE7FA', fill: null, stroke: 'rgba(220, 231, 250, 0.4)', height: 36, padX: 16 }
        // Only the tags that fit beside the chart.
        let used = 0
        const tags = p.tags.filter((label) => (used += measureTextWidth({ text: label, fontFamily: tag.font, fontSize: tag.size, fontWeight: tag.weight, italic: false, letterSpacing: 0, uppercase: false }) + tag.padX * 2 + 10) - 10 <= textW)
        return {
          background: { fill: '#0E1A2E' },
          elements: [
            ...[0, 1, 2, 3, 4].map((i) => makeShape({ shape: 'rect', name: 'Gridline', x: left, y: base - i * 66, width: right - left, height: 1, fill: i === 0 ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.1)' })),
            ...heights.map((h, i) => makeShape({ shape: 'rect', name: 'Bar', x: Math.round(left + i * step), y: base - h, width: barW, height: h, radius: 3, fill: i === heights.length - 1 ? '#FF7A5C' : '#31507F' })),
            ...vstack(
              present([
                { el: makeText({ text: p.name, name: 'Name', x: CONTENT_X, width: textW, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#8FAEDF' }), gap: 18 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: CONTENT_X, width: textW, fontFamily: F.jakarta, fontSize: fit(p.tagline, [[13, 68], [24, 54], [40, 46], [99, 40]]), fontWeight: 800, lineHeight: 1.06, letterSpacing: -1 })), gap: 26 },
                pills(tags, CONTENT_X, tag),
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'tech-uptime',
      name: 'Uptime',
      lead: 'name',
      sample: 'IT Support Specialist | Networks | M365',
      description: 'Your name on charcoal beside a green Operational light, above a status page strip of green bars with one in amber.',
      build: (p) => {
        const green = '#3DD68C'
        const count = 46
        const tickW = 12
        const step = (CONTENT_W - tickW) / (count - 1)
        const face: Face = { fontFamily: F.grotesk, fontWeight: 700, tracking: -0.03 }
        const size = fitSize([p.name], face, 660, 80, 32)
        const name = makeText({ text: p.name, name: 'Name', x: CONTENT_X, width: 690, ...sized(face, size), lineHeight: 1, fill: '#F4F6F8' })
        const status = 'Operational'
        const statusW = Math.ceil(measureTextWidth({ text: status, fontFamily: F.mono, fontSize: 20, fontWeight: 500, italic: false, letterSpacing: 0, uppercase: false }))
        const end = CONTENT_X + CONTENT_W
        const label = (text: string, y: number, align: 'left' | 'right') =>
          makeText({ text, name: 'Label', x: align === 'left' ? CONTENT_X : end - 300, y, width: 300, align, fontFamily: F.mono, fontSize: 16, fontWeight: 500, lineHeight: 1, fill: '#7D8794' })
        return {
          background: { fill: '#111418' },
          elements: vstack([
            {
              height: name.height,
              gap: 12,
              build: (y) => [
                { ...name, y },
                dot(end - statusW - 22, y + name.height / 2 + 1, 12, green, null, 0, 'Light'),
                makeText({ text: status, name: 'Status', x: end - statusW - 2, y: y + name.height / 2 - 10, width: statusW + 2, fontFamily: F.mono, fontSize: 20, fontWeight: 500, lineHeight: 1, fill: green }),
              ],
            },
            {
              height: 24,
              gap: 30,
              build: (y) =>
                row([p.tagline, ...p.tags], CONTENT_X, y, CONTENT_W, {
                  font: F.grotesk, size: 24, weight: 400, color: '#B4BCC8', gap: 14, separatorWidth: 5,
                  separator: (x, cy) => dot(x + 2.5, cy + 1, 5, '#5B6573', null, 0, 'Separator'),
                }),
            },
            {
              height: 48,
              gap: 14,
              build: (y) => Array.from({ length: count }, (_, i) => makeShape({ shape: 'rect', name: 'Day', x: Math.round(CONTENT_X + i * step), y, width: tickW, height: 48, radius: 4, fill: i === 31 ? '#F5B83D' : green })),
            },
            { height: 16, build: (y) => [label('90 days ago', y, 'left'), label('Today', y, 'right')] },
          ]),
        }
      },
    },
    {
      id: 'tech-commit',
      name: 'Commit',
      lead: 'name',
      sample: 'Computer Science Student | Graduating 2027',
      description: 'Your name, pitch and one more line as three commits on a branching history graph, in white and violet on near black.',
      build: (p) => {
        const mainX = 636
        const branchX = 688
        const textX = 748
        const textW = BANNER.width - 64 - textX
        const rail = '#3A4152'
        const violet = '#9C8CFF'
        const bg = '#0F1117'
        const face: Face = { fontFamily: F.grotesk, fontWeight: 700, tracking: -0.03 }
        const size = fitSize([p.name], face, textW - 8, 84, 36)
        const [name, tagline, details] = vstack(
          present([
            { el: makeText({ text: p.name, name: 'Name', x: textX, width: textW, ...sized(face, size), lineHeight: 1, fill: '#F5F6FA' }), gap: 22 },
            { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: textX, width: textW, fontFamily: F.grotesk, fontSize: 28, fontWeight: 500, lineHeight: 1.2, fill: violet })), gap: 22 },
            p.tags.length > 0 && { el: makeText({ text: joined(p.tags, '  ·  ', 60), name: 'Details', x: textX, width: textW, fontFamily: F.mono, fontSize: 19, fontWeight: 500, lineHeight: 1.2, fill: '#9AA3B5' }) },
          ]),
        ) as (TextElement | undefined)[]
        const centre = (el: TextElement) => el.y + el.height / 2
        const top = centre(name!)
        const middle = centre(tagline!)
        // The branch leaves the main line at the oldest commit and is merged back at the newest, your name.
        const fork = details ? centre(details) : Math.min(middle + 96, BANNER.height - 30)
        const rise = 44
        return {
          background: { fill: bg },
          elements: [
            makeShape({ shape: 'rect', name: 'Main line', x: mainX - 2, y: 0, width: 4, height: BANNER.height, fill: rail }),
            line(branchX, top + rise, mainX, top, 4, violet),
            line(branchX, top + rise, branchX, fork - rise, 4, violet),
            line(branchX, fork - rise, mainX, fork, 4, violet),
            dot(branchX, top + rise, 4, violet, null, 0, 'Joint'),
            dot(branchX, fork - rise, 4, violet, null, 0, 'Joint'),
            dot(mainX, top, 28, '#F5F6FA', bg, 5, 'Commit'),
            dot(branchX, middle, 26, violet, bg, 5, 'Commit'),
            ...(details ? [dot(mainX, fork, 24, bg, rail, 4, 'Commit')] : [dot(mainX, fork, 10, rail, null, 0, 'Joint')]),
            name!,
            tagline!,
            ...(details ? [details] : []),
          ],
        }
      },
    },
  ],
  include: ['terminal'],
  more: (
    <>
      <H2 id="what-to-write">What to write: lines for software engineers, data analysts, IT and AI roles</H2>
      <P>
        One line, in the words you would use to explain your work to someone outside your team. These are examples of the shape, to replace with your own.
      </P>
      <UL>
        <li>Software engineer: "I build the billing systems behind subscription apps."</li>
        <li>Data analyst: "I turn product data into decisions the team can act on."</li>
        <li>IT support: "I keep a 200-person office online: networks, laptops and Microsoft 365."</li>
        <li>AI and machine learning: "I test how language models fail before customers find out."</li>
        <li>Computer science student: "Computer science student, graduating 2027, looking for a backend internship."</li>
      </UL>
    </>
  ),
  related: ['cyber-security', 'minimalist'],
}

export default set
