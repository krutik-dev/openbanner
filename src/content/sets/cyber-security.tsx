import { H2, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import {
  balance, BANNER, CONTENT_X, F, fit, fitSize, makeIcon, makeShape, makeText, measureTextWidth, MID, present, row, sized, tracked, truncate, vstack,
  type Face,
} from '@/lib/templateKit'
import type { BannerElement } from '@/lib/types'

/** The right-hand limit for text: 56 pixels in from the banner's edge. */
const RIGHT = BANNER.width - 56

/** A colour part of the way from one hex colour to another, for a scale of tints. */
function mix(from: string, to: string, t: number): string {
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const [a, b] = [channels(from), channels(to)]
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('')}`
}

/** As many of the tags as fit in `max` characters, joined with a dot between them. */
function joined(tags: string[], max: number): string {
  let out = ''
  for (const tag of tags) {
    const next = out ? `${out} · ${tag}` : tag
    if (next.length > max) break
    out = next
  }
  return out || truncate(tags[0] ?? '', max)
}

/** A straight line between two points, as a thin rectangle turned to the right angle. */
function line(ax: number, ay: number, bx: number, by: number, width: number, fill: string, name: string): BannerElement {
  const angle = Math.atan2(by - ay, bx - ax)
  return makeShape({
    shape: 'rect', name, fill, height: width, width: Math.hypot(bx - ax, by - ay), rotation: (angle * 180) / Math.PI,
    // A rectangle turns about its top-left corner, so start half its thickness to one side of the point.
    x: ax + (width / 2) * Math.sin(angle), y: ay - (width / 2) * Math.cos(angle),
  })
}

/**
 * Cyber security: /templates/cyber-security. Built for "cyber security linkedin
 * banner" (210 US searches a month), where every current result is a stock-image
 * site, Pinterest, Etsy or TikTok. All four designs were made for it.
 */
const set: TemplateSet = {
  slug: 'cyber-security',
  name: 'Cyber security',
  description:
    'Cyber security LinkedIn banner templates for SOC, red team, cloud and GRC roles. Four free designs to edit on a preview of your profile, with no sign-up.',
  blurb: 'Four designs for security work: an alert feed, an attack path, a redacted page and a risk matrix.',
  updated: '2026-12-19',
  introTitle: 'What to put on a cyber security LinkedIn banner',
  intro: (
    <>
      <P>
        A cyber security LinkedIn banner has room for one fact about you. Make it the one your job title leaves out: the side of the field you work on. Blue
        team, red team, GRC, cloud or application security tells a visitor more than "cybersecurity professional". If you want a particular kind of work, name
        it: detection engineering, web application testing, ISO 27001 audits. Add a certification only if it is what you want to be found for. A row of
        acronyms needs small type, and on a phone the whole banner is under 100 pixels tall.
      </P>
      <P>Your cover photo is public, so treat it like a conference slide. Leave off:</P>
      <UL>
        <li>Anything about an employer's or a client's systems: the tools they run, their network, the incidents you worked on.</li>
        <li>Screenshots of real consoles, dashboards or terminals, even cropped. The alert feed and network diagram in these designs are drawings, not captures.</li>
        <li>A handle you would not want tied to your real name, which LinkedIn prints just below the banner.</li>
      </UL>
      <P>
        To choose between the designs: Feed shows your role as the one highlighted row in an alert queue, for SOC, detection and incident response work. Path
        draws an attack path through a small network, for penetration testers and red teams. Redacted blacks out a page and leaves your name and role, for
        consultants and anyone whose work is confidential. Matrix sets a serif headline beside a risk matrix, for GRC, audit and information security management. Two are
        dark and two are light.
      </P>
    </>
  ),
  templates: [
    {
      id: 'cyber-security-feed',
      name: 'Feed',
      lead: 'pitch',
      sample: 'Security Analyst | SOC | Incident response',
      description: 'Your pitch as the highlighted row of an alert feed on near-black, marked HIGH in amber, between monospace rows for your name and focus.',
      build: (p) => {
        const amber = '#F5A524'
        const edge = 572
        const textX = 712
        const pitch = balance(makeText({ text: p.tagline, name: 'Tagline', x: textX, width: RIGHT - textX, fontFamily: F.grotesk, fontWeight: 600, fontSize: fit(p.tagline, [[18, 72], [28, 60], [44, 50], [99, 42]]), lineHeight: 1.04, letterSpacing: -1.5, fill: '#F4F4F5' }))
        const small = 62
        const big = Math.max(148, Math.round(pitch.height) + 56)
        const details = joined(p.tags, 52)
        const top = Math.round(MID - (small + big + (details ? small : 0)) / 2)
        const rule = (y: number) => makeShape({ shape: 'rect', name: 'Rule', x: edge, y, width: BANNER.width - edge, height: 1, fill: 'rgba(255, 255, 255, 0.13)' })
        /** A severity label, centred on y. */
        const level = (label: string, y: number, high = false) => [
          makeShape({ shape: 'rect', name: 'Level', x: CONTENT_X, y: y - 14, width: 76, height: 28, radius: 5, fill: high ? amber : null, stroke: high ? null : 'rgba(255, 255, 255, 0.26)', strokeWidth: high ? 0 : 1.5 }),
          tracked(makeText({ text: label, name: 'Level label', x: CONTENT_X, y: y - 7, width: 76, align: 'center', fontFamily: F.mono, fontSize: 15, fontWeight: 600, letterSpacing: 1.5, lineHeight: 1, fill: high ? '#111111' : '#A1A1AA' })),
        ]
        /** One of the small rows: a label, a line of text and the time it was logged. */
        const entry = (text: string, name: string, time: string, y: number, fill: string) => [
          ...level('INFO', y + small / 2),
          makeText({ text, name, x: textX, y: y + small / 2 - 10, width: 660, fontFamily: F.mono, fontSize: 20, fontWeight: 500, lineHeight: 1, fill }),
          makeText({ text: time, name: 'Time', x: RIGHT - 120, y: y + small / 2 - 8, width: 120, align: 'right', fontFamily: F.mono, fontSize: 15, fontWeight: 500, lineHeight: 1, fill: '#63636B' }),
        ]
        const pitchY = top + small + Math.round((big - pitch.height) / 2)
        return {
          background: { fill: '#0C0E11', pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.05, size: 1 } },
          elements: [
            makeShape({ shape: 'rect', name: 'Highlight', x: edge, y: top + small, width: BANNER.width - edge, height: big, fill: 'rgba(245, 165, 36, 0.07)' }),
            makeShape({ shape: 'rect', name: 'Marker', x: edge, y: top + small, width: 4, height: big, fill: amber }),
            rule(top),
            rule(top + small),
            rule(top + small + big),
            ...entry(truncate(p.name, 52), 'Name', '08:14:52', top, '#E4E4E7'),
            ...level('HIGH', pitchY + (pitch.fontSize * pitch.lineHeight) / 2, true),
            { ...pitch, y: pitchY },
            ...(details ? [...entry(details, 'Details', '08:15:03', top + small + big, '#A1A1AA'), rule(top + small * 2 + big)] : []),
          ],
        }
      },
    },
    {
      id: 'cyber-security-path',
      name: 'Path',
      lead: 'name',
      sample: 'Penetration Tester | Web and cloud | OSCP',
      description: 'Your name in bold white on navy beside a small network of nodes, with one route through it traced in coral to a target node.',
      build: (p) => {
        const navy = '#0B1A33'
        const coral = '#FF6B4A'
        const pale = '#93AEEB'
        // The network sits on a grid of 84 pixels, so every link is level, upright or at 45 degrees.
        const at = (col: number, row: number): [number, number] => [1180 + col * 84, 72 + row * 84]
        const link = (a: [number, number], b: [number, number], hot = false) =>
          line(...at(...a), ...at(...b), hot ? 3 : 2, hot ? coral : 'rgba(147, 174, 235, 0.4)', hot ? 'Path' : 'Link')
        const node = (col: number, row: number, kind: 'plain' | 'hop' | 'target' = 'plain') => {
          const [x, y] = at(col, row)
          const dot = (radius: number, fill: string | null, stroke: string | null, strokeWidth = 0) =>
            makeShape({ shape: 'ellipse', name: 'Node', x: x - radius, y: y - radius, width: radius * 2, height: radius * 2, fill, stroke, strokeWidth })
          if (kind === 'target') return [dot(22, null, 'rgba(255, 107, 74, 0.45)', 1.5), dot(11, coral, null)]
          return [dot(8, navy, kind === 'hop' ? coral : pale, kind === 'hop' ? 3 : 2)]
        }
        const face: Face = { fontFamily: F.sora, fontWeight: 700, tracking: -0.035 }
        const width = 540
        const size = fitSize([p.name], face, width, 78, 46)
        const tags = row(p.tags, CONTENT_X, 0, width, {
          font: F.mono, size: 16, weight: 500, color: pale, letterSpacing: 1, uppercase: true, gap: 14, separatorWidth: 8,
          separator: (x, y) => makeShape({ shape: 'ellipse', name: 'Separator', x, y: y - 4, width: 8, height: 8, fill: null, stroke: coral, strokeWidth: 1.5 }),
        })
        return {
          background: { fill: navy, pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.06, size: 1 } },
          elements: [
            // The rest of the network, some of it running off the banner.
            link([1, 1], [1, 0]), link([1, 0], [2, 0]), link([2, 0], [3, 1]), link([3, 1], [4, 0]), link([4, 0], [5.5, 0]),
            link([0, 1], [0, 2]), link([0, 2], [1, 3]), link([1, 3], [2, 2]), link([2, 2], [3, 3]), link([3, 3], [4, 2]), link([3, 3], [4, 3]), link([4, 3], [5.5, 3]),
            // The route taken, from the way in to the target.
            link([0, 1], [1, 1], true), link([1, 1], [2, 2], true), link([2, 2], [3, 1], true), link([3, 1], [4, 2], true),
            ...node(1, 0), ...node(2, 0), ...node(4, 0), ...node(0, 2), ...node(1, 3), ...node(3, 3), ...node(4, 3),
            ...node(0, 1, 'hop'), ...node(1, 1, 'hop'), ...node(2, 2, 'hop'), ...node(3, 1, 'hop'), ...node(4, 2, 'target'),
            ...vstack(
              present([
                { el: balance(makeText({ text: p.name, name: 'Name', x: CONTENT_X - Math.round(size * 0.04), width: width + 20, ...sized(face, size), lineHeight: 1.02, fill: '#FFFFFF' })), gap: 16 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: CONTENT_X, width, fontFamily: F.sora, fontSize: 26, fontWeight: 400, lineHeight: 1.3, fill: '#D6E0F7' })), gap: 26 },
                tags.length > 0 && { height: 16, build: (y: number) => tags.map((el) => ({ ...el, y: el.y + y })) },
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'cyber-security-redacted',
      name: 'Redacted',
      lead: 'name',
      sample: 'Security Engineer | Cloud security | Detection engineering',
      description: 'Your name in heavy black type on off-white paper, with your pitch and focus the only other words left on a page of blacked-out lines.',
      build: (p) => {
        const ink = '#141414'
        const h = 22
        /** One blacked-out word. */
        const bar = (y: number, from: number, to: number) => makeShape({ shape: 'rect', name: 'Redaction', x: from, y, width: to - from, height: h, fill: ink })
        /** A line of blacked-out words from one x to another, their lengths taken in turn from `lengths`. */
        const words = (y: number, from: number, to: number, lengths: number[]) => {
          const out: BannerElement[] = []
          let x = from
          for (let i = 0; to - x >= 48; i++) {
            const length = lengths[i % lengths.length]
            // A word that would leave a stub at the end of the line runs to the end instead.
            const end = to - (x + length) < 76 ? to : x + length
            out.push(bar(y, x, end))
            x = end + 14
          }
          return out
        }
        const face: Face = { fontFamily: F.archivo, fontWeight: 800, tracking: -0.03 }
        const size = fitSize([p.name], face, RIGHT - CONTENT_X, 74, 40)
        const pitchFace: Face = { fontFamily: F.mono, fontWeight: 500 }
        const pitchSize = fitSize([p.tagline], pitchFace, RIGHT - CONTENT_X, 24, 17)
        const pitchEnd = CONTENT_X + measureTextWidth({ text: p.tagline, ...sized(pitchFace, pitchSize) })
        const details = joined(p.tags, 58)
        const detailsEnd = CONTENT_X + measureTextWidth({ text: details, fontFamily: F.mono, fontSize: 16, fontWeight: 500, italic: false, letterSpacing: 1.5, uppercase: true })
        const [left, gutter] = [64, CONTENT_X - 18]
        return {
          background: { fill: '#F3F1EB', pattern: { kind: 'noise', color: '#000000', opacity: 0.06, size: 1 } },
          elements: [
            ...words(60, left, RIGHT, [150, 84, 196, 166, 246, 96, 216]),
            ...words(98, left, RIGHT, [96, 256, 196, 136, 296, 136]),
            makeText({ text: p.name, name: 'Name', x: CONTENT_X - Math.round(size * 0.04), y: 140 + Math.round((74 - size) / 2), width: RIGHT - CONTENT_X + 40, ...sized(face, size), lineHeight: 1, fill: ink }),
            ...words(238, left, gutter, [210, 126, 140]),
            makeText({ text: p.tagline, name: 'Tagline', x: CONTENT_X, y: 238 + (h - pitchSize) / 2, width: RIGHT - CONTENT_X + 20, ...sized(pitchFace, pitchSize), lineHeight: 1, fill: ink }),
            ...words(238, pitchEnd + 18, RIGHT, [176, 110, 236, 140]),
            ...words(276, left, RIGHT, [120, 300, 188, 296, 176, 126]),
            ...words(314, left, gutter, [250, 254]),
            ...(details
              ? [
                  makeText({ text: details, name: 'Details', x: CONTENT_X, y: 314 + (h - 16) / 2, width: RIGHT - CONTENT_X + 20, fontFamily: F.mono, fontSize: 16, fontWeight: 500, letterSpacing: 1.5, uppercase: true, lineHeight: 1, fill: ink }),
                  // The page's last line stops short of the margin.
                  ...words(314, detailsEnd + 18, 1380, [150, 200]),
                ]
              : words(314, CONTENT_X, 1100, [220, 150])),
          ],
        }
      },
    },
    {
      id: 'cyber-security-matrix',
      name: 'Matrix',
      lead: 'pitch',
      sample: 'GRC Analyst | ISO 27001 | Risk',
      description: 'Your pitch in a dark green serif on pale grey-green, under a small shield and your name, beside a five-by-five risk matrix of green squares.',
      build: (p) => {
        const ink = '#11281F'
        const soft = '#48614F'
        const cell = 42
        const gap = 7
        const side = cell * 5 + gap * 4
        const gridX = RIGHT - side
        const gridY = Math.round(MID - side / 2)
        const width = gridX - 64 - CONTENT_X
        const cells = Array.from({ length: 25 }, (_, i) => {
          const [col, rowIndex] = [i % 5, Math.floor(i / 5)]
          // Risk rises with impact (to the right) and likelihood (upwards).
          const risk = (col + (4 - rowIndex)) / 8
          return makeShape({ shape: 'rect', name: 'Cell', x: gridX + col * (cell + gap), y: gridY + rowIndex * (cell + gap), width: cell, height: cell, radius: 6, fill: mix('#DCE6DD', '#14503A', risk ** 1.25) })
        })
        const tags = row(p.tags, CONTENT_X, 0, width, {
          font: F.geist, size: 17, weight: 500, color: soft, letterSpacing: 2.5, uppercase: true, gap: 14, separatorWidth: 7,
          separator: (x, y) => makeShape({ shape: 'rect', name: 'Separator', x, y: y - 4, width: 7, height: 7, radius: 1.5, fill: '#2F7A5B' }),
        })
        return {
          background: { fill: '#F1F4EF', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: [
            ...cells,
            // The risk being looked at: a ring on one square.
            makeShape({ shape: 'ellipse', name: 'Marker', x: gridX + 3 * (cell + gap) + 13, y: gridY + (cell + gap) + 13, width: 16, height: 16, fill: null, stroke: '#F1F4EF', strokeWidth: 2.5 }),
            ...vstack(
              present([
                {
                  height: 24,
                  gap: 18,
                  build: (y: number) => [
                    makeIcon({ icon: 'Shield', x: CONTENT_X, y, width: 24, height: 24, color: '#2F7A5B', strokeWidth: 2.25 }),
                    makeText({ text: truncate(p.name, 40), name: 'Name', x: CONTENT_X + 36, y: y + 4, width: width - 36, fontSize: 16, fontWeight: 600, letterSpacing: 3, uppercase: true, lineHeight: 1, fill: soft }),
                  ],
                },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: CONTENT_X, width, fontFamily: F.fraunces, fontWeight: 500, fontSize: fit(p.tagline, [[13, 86], [22, 70], [36, 56], [56, 46], [99, 40]]), lineHeight: 1.04, letterSpacing: -1.5, fill: ink })), gap: 26 },
                tags.length > 0 && { height: 17, build: (y: number) => tags.map((el) => ({ ...el, y: el.y + y })) },
              ]),
            ),
          ],
        }
      },
    },
  ],
  more: (
    <>
      <H2 id="what-to-write">What to write, by side of the field</H2>
      <P>
        One line: your role, then the part of security you work on. These are examples of the shape, to replace with your own. Whether you write it as cyber
        security or cybersecurity, use the spelling the job adverts in your country use, because that is what a recruiter will type.
      </P>
      <UL>
        <li>
          <strong>Blue team:</strong> SOC Analyst · Detection and incident response
        </li>
        <li>
          <strong>Red team:</strong> Penetration Tester · Web applications and APIs
        </li>
        <li>
          <strong>GRC:</strong> GRC Analyst · ISO 27001 and SOC 2 audits
        </li>
        <li>
          <strong>Cloud:</strong> Cloud Security Engineer · AWS
        </li>
        <li>
          <strong>Application security:</strong> Application Security Engineer · Secure code review
        </li>
        <li>
          <strong>Starting out:</strong> Cyber security student · Security+ · Looking for a SOC analyst role
        </li>
      </UL>
    </>
  ),
  related: ['tech', 'minimalist'],
}

export default set
