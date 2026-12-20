import { H2, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import {
  balance, F, fit, fitSize, makeIcon, makeShape, makeText, measureTextWidth, mesh, nameLines, present, sized, tracked, truncate, vstack,
  type Face, type StackItem,
} from '@/lib/templateKit'
import type { BannerElement, LinearGradient } from '@/lib/types'

/** One straight piece of a line drawing, with round ends, from one point to another. */
function stroke(from: [number, number], to: [number, number], thickness: number, fill: string): BannerElement {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1])
  const [ux, uy] = [(to[0] - from[0]) / length, (to[1] - from[1]) / length]
  const half = thickness / 2
  return makeShape({
    shape: 'rect', name: 'Pulse line', x: from[0] - half * ux + half * uy, y: from[1] - half * uy - half * ux,
    width: length + thickness, height: thickness, radius: half, rotation: (Math.atan2(uy, ux) * 180) / Math.PI, fill,
  })
}

/** A heartbeat trace: flat along `baseline`, with one beat starting at `x`. */
function pulseLine(x: number, baseline: number, thickness: number, fill: string): BannerElement[] {
  const beat: [number, number][] = [[0, 0], [14, -16], [28, 0], [56, 0], [68, 16], [96, -150], [122, 40], [136, 0], [170, 0], [186, -22], [204, 0]]
  const points: [number, number][] = [[-10, baseline], ...beat.map(([dx, dy]): [number, number] => [x + dx, baseline + dy]), [1600, baseline]]
  return points.slice(1).map((point, i) => stroke(points[i], point, thickness, fill))
}

/** A fill that is one colour on the left half of a shape and another on the right: the two halves of a capsule. */
const halves = (left: string, right: string): LinearGradient => ({
  type: 'linear',
  angle: 90,
  stops: [{ offset: 0, color: left }, { offset: 0.5, color: left }, { offset: 0.5, color: right }, { offset: 1, color: right }],
})

/** As many of the parts as fit on one line of `width`, joined by `separator`. The first part is always kept. */
function onOneLine(parts: string[], separator: string, width: number, face: { fontFamily: string; fontSize: number; fontWeight: number; letterSpacing?: number; uppercase?: boolean }): string {
  let kept = parts
  while (kept.length > 1 && measureTextWidth({ italic: false, letterSpacing: 0, uppercase: false, ...face, text: kept.join(separator) }) > width) kept = kept.slice(0, -1)
  return kept.join(separator)
}

/** A row of rounded labels centred on `cx`, dropping the last ones if the row would be wider than `maxWidth`. */
function centredPills(all: string[], cx: number, maxWidth: number, style: { font: string; size: number; weight: number; color: string; fill: string; height: number; padX: number; gap: number }): StackItem | null {
  if (all.length === 0) return null
  const face = { fontFamily: style.font, fontSize: style.size, fontWeight: style.weight, italic: false, letterSpacing: 0, uppercase: false }
  const widthOf = (label: string) => Math.ceil(measureTextWidth({ ...face, text: label })) + style.padX * 2
  const totalOf = (list: string[]) => list.reduce((sum, label) => sum + widthOf(label), 0) + style.gap * (list.length - 1)
  let labels = all
  while (labels.length > 1 && totalOf(labels) > maxWidth) labels = labels.slice(0, -1)
  const widths = labels.map(widthOf)
  const total = totalOf(labels)
  return {
    height: style.height,
    build: (y) => {
      let cursor = Math.round(cx - total / 2)
      return labels.flatMap((label, i) => {
        const pill = makeShape({ shape: 'rect', name: 'Tag', x: cursor, y, width: widths[i], height: style.height, radius: style.height / 2, fill: style.fill })
        const text = makeText({ ...face, text: label, name: label, x: cursor, y: y + (style.height - style.size) / 2, width: widths[i], align: 'center', lineHeight: 1, fill: style.color })
        cursor += widths[i] + style.gap
        return [pill, text]
      })
    },
  }
}

/**
 * Nursing: /templates/nursing. Built for "nursing linkedin banner" (320 US
 * searches a month), "healthcare" (260), "medical" (170) and "pharmacy" (70).
 * All six designs were made for it; their sample headlines cover a ward nurse,
 * a nurse practitioner, a paediatric nurse, an educator, a pharmacist and an
 * administrator.
 */
const set: TemplateSet = {
  slug: 'nursing',
  name: 'Nursing',
  description:
    'Nursing LinkedIn banner templates for nurses, pharmacists and other healthcare roles: six free designs to edit on a preview of your profile, no sign-up.',
  blurb: 'Six calm designs for nurses and other healthcare workers, with room for your specialty and credentials.',
  updated: '2026-12-19',
  introTitle: 'What to put on a nursing LinkedIn banner',
  intro: (
    <>
      <P>
        Your headline already gives your job title, so use the banner, the cover photo behind your profile picture, for what the title leaves out: your
        specialty and unit, the setting you work in, and the credentials you write after your name. If you are looking for work, say what kind: a new graduate
        post, travel contracts, a move into education. Keep it to one line. On a phone the banner is under 100 pixels tall, and a list of every certificate you
        hold will not be read.
      </P>
      <P>
        Leave off anything that could identify a patient, or your employer without its permission. A photo taken at work can show a face, a name band or a
        screen in the background, and a hospital logo or uniform can read as speaking for the organisation, so check your employer's social media policy
        before using either. Leave your licence or registration number off as well. These designs are made of type, colour and simple shapes, with no
        photographs, so there is no background to check.
      </P>
      <P>
        To choose between them: Pulse, Bloom and Dose lead with your role, which suits most clinical staff. Sage and Rounds lead with your name, a better fit
        if you teach, manage a service or speak at conferences, where people look you up by name. Onward says you are open to new roles, and the words can be
        changed to the post you want. They were drawn for nursing, and the same designs suit other healthcare and medical roles: the samples include a
        pharmacist and a healthcare administrator.
      </P>
    </>
  ),
  templates: [
    {
      id: 'nursing-pulse',
      name: 'Pulse',
      lead: 'pitch',
      sample: 'Registered Nurse | ICU | BSN',
      description: 'Your pitch in bold white on deep navy, above a coral heartbeat line that runs the width of the banner.',
      build: (p) => ({
        background: {
          fill: mesh('#081A33', [0.72, 0.25, 0.42, '#14386B'], [0.05, 1.0, 0.36, '#0B2449']),
          pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.08, size: 1 },
        },
        elements: [
          ...pulseLine(1316, 312, 3, '#FF8F7A'),
          ...vstack(
            present([
              { el: makeText({ text: p.name, name: 'Name', x: 600, width: 700, fontSize: 17, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#9CC3F0' }), gap: 16 },
              { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: 600, width: 700, fontFamily: F.sora, fontSize: fit(p.tagline, [[20, 66], [36, 54], [56, 44], [99, 36]]), fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 })), gap: 20 },
              p.tags.length > 0 && { el: makeText({ text: onOneLine(p.tags, '   ·   ', 700, { fontFamily: F.sora, fontSize: 21, fontWeight: 500 }), name: 'Details', x: 600, width: 720, fontFamily: F.sora, fontSize: 21, fontWeight: 500, fill: 'rgba(255, 255, 255, 0.8)' }) },
            ]),
            168,
          ),
        ],
      }),
    },
    {
      id: 'nursing-sage',
      name: 'Sage',
      lead: 'name',
      sample: 'Healthcare Administrator | Patient safety',
      description: 'Your name in a dark green serif on pale sage, right-aligned, with a deep green panel behind your photo and a shield on its edge.',
      build: (p) => {
        const green = '#264539'
        const pale = '#E7EDE3'
        const right = 1520
        const width = 820
        return {
          background: { fill: pale, pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: [
            makeShape({ shape: 'rect', name: 'Panel', x: 0, y: 0, width: 520, height: 396, fill: green }),
            makeShape({ shape: 'ellipse', name: 'Seal', x: 474, y: 152, width: 92, height: 92, fill: pale, stroke: green, strokeWidth: 2 }),
            makeIcon({ icon: 'Shield', x: 500, y: 178, width: 40, height: 40, color: green, strokeWidth: 1.75 }),
            ...vstack(
              present([
                { el: makeText({ text: p.name, name: 'Name', x: right - width, width, align: 'right', fontFamily: F.fraunces, fontSize: fit(p.name, [[14, 80], [22, 64], [99, 50]]), fontWeight: 500, lineHeight: 1.04, letterSpacing: -1, fill: green }), gap: 20 },
                { height: 2, gap: 20, build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x: right - 64, y, width: 64, height: 2, fill: '#7E9C8A' })] },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: right - width, width, align: 'right', fontSize: 24, fontWeight: 500, lineHeight: 1.3, fill: '#3C5A4D' })), gap: 14 },
                p.tags.length > 0 && { el: tracked(makeText({ text: onOneLine(p.tags, '  ·  ', width - 20, { fontFamily: F.geist, fontSize: 15, fontWeight: 600, letterSpacing: 3, uppercase: true }), name: 'Details', x: right - width, width, align: 'right', fontSize: 15, fontWeight: 600, letterSpacing: 3, uppercase: true, fill: '#6B8676' })) },
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'nursing-bloom',
      name: 'Bloom',
      lead: 'pitch',
      sample: 'Paediatric Nurse | PICU',
      description: 'Your pitch centred on cream between soft blue, peach, mint and yellow shapes, with a small coral heart and your unit as a tag.',
      build: (p) => {
        const cx = 1040
        const ink = '#23395B'
        return {
          background: { fill: '#FFF7EE' },
          elements: [
            makeShape({ shape: 'blob', name: 'Shape', x: -90, y: 230, width: 430, height: 300, fill: '#FFE8AE' }),
            makeShape({ shape: 'blob', name: 'Shape', x: 330, y: -150, width: 360, height: 290, rotation: 20, fill: '#CDEBDD' }),
            makeShape({ shape: 'blob', name: 'Shape', x: 1330, y: -130, width: 380, height: 300, fill: '#CFE6F7' }),
            makeShape({ shape: 'blob', name: 'Shape', x: 1390, y: 262, width: 300, height: 250, rotation: -14, fill: '#FFD9C4' }),
            makeIcon({ icon: 'Heart', x: 1450, y: 52, width: 46, height: 46, rotation: 12, color: '#F0837A', strokeWidth: 2.25 }),
            makeShape({ shape: 'sparkle', name: 'Sparkle', x: 690, y: 80, width: 30, height: 30, fill: '#F6C453' }),
            makeShape({ shape: 'sparkle', name: 'Sparkle', x: 730, y: 62, width: 16, height: 16, fill: '#F6C453' }),
            ...vstack(
              present([
                { el: tracked(makeText({ text: p.name, name: 'Name', x: cx - 380, width: 760, align: 'center', fontFamily: F.outfit, fontSize: 17, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#5C7FA8' })), gap: 14 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: cx - 380, width: 760, align: 'center', fontFamily: F.outfit, fontSize: fit(p.tagline, [[20, 76], [36, 62], [56, 48], [99, 40]]), fontWeight: 700, lineHeight: 1.06, letterSpacing: -1.5, fill: ink })), gap: 22 },
                centredPills(p.tags, cx, 780, { font: F.outfit, size: 18, weight: 600, color: ink, fill: '#D7E9F8', height: 42, padX: 20, gap: 10 }),
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'nursing-rounds',
      name: 'Rounds',
      lead: 'name',
      sample: 'Clinical Nurse Educator | Simulation | MSN',
      description: 'Your name stacked in bold white on deep teal, beside a ruled list of your role, focus and credentials under a small stethoscope.',
      build: (p) => {
        const face: Face = { fontFamily: F.jakarta, fontWeight: 800, tracking: -0.035 }
        const size = fitSize(nameLines(p.name), face, 480, 92, 44)
        const listX = 1160
        const listW = 360
        const rule = (gap: number): StackItem => ({ height: 1, gap, build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x: listX, y, width: listW, height: 1, fill: 'rgba(255, 255, 255, 0.28)' })] })
        const line = (text: string): StackItem => ({ el: balance(makeText({ text, name: 'Detail', x: listX, width: listW, fontSize: 16, fontWeight: 600, letterSpacing: 2.5, uppercase: true, lineHeight: 1.45, fill: '#DDF3EF' })), gap: 13 })
        const name = makeText({ text: nameLines(p.name).join('\n'), name: 'Name', x: 600 - Math.round(size * 0.04), width: 540, ...sized(face, size), lineHeight: 0.98, fill: '#FFFFFF' })
        return {
          background: {
            fill: mesh('#083A3F', [0.2, 0.1, 0.45, '#12686A'], [0.95, 1.0, 0.4, '#0C5158']),
            pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.08, size: 1 },
          },
          elements: [
            { ...name, y: Math.round(198 - name.height / 2) },
            ...vstack([
              { height: 42, gap: 18, build: (y) => [makeIcon({ icon: 'Stethoscope', x: listX - 2, y, width: 42, height: 42, color: '#7FE0D0', strokeWidth: 1.75 })] },
              rule(13),
              ...[truncate(p.tagline, 56), ...p.tags].flatMap((text) => [line(text), rule(13)]),
            ]),
          ],
        }
      },
    },
    {
      id: 'nursing-dose',
      name: 'Dose',
      lead: 'pitch',
      sample: 'Pharmacist | Community pharmacy',
      description: 'Your pitch in a navy serif on warm white, beside a scatter of capsules and tablets in navy, coral and sage.',
      build: (p) => {
        const navy = '#1E2A4A'
        const cream = '#FFFDF7'
        const capsule = (x: number, y: number, width: number, height: number, rotation: number, color: string) =>
          makeShape({ shape: 'rect', name: 'Capsule', x, y, width, height, radius: height / 2, rotation, fill: halves(color, cream), stroke: navy, strokeWidth: 2 })
        return {
          background: { fill: '#F6F1E7', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: [
            capsule(1216, 150, 190, 64, -28, navy),
            capsule(1420, 44, 168, 58, 34, '#E8846B'),
            capsule(1330, 268, 156, 54, -8, '#9CB8A4'),
            makeShape({ shape: 'ellipse', name: 'Tablet', x: 1214, y: 252, width: 66, height: 66, fill: cream, stroke: navy, strokeWidth: 2 }),
            makeShape({ shape: 'rect', name: 'Score', x: 1228, y: 284, width: 38, height: 2, rotation: 0, fill: navy }),
            makeShape({ shape: 'ellipse', name: 'Tablet', x: 1500, y: 196, width: 44, height: 44, fill: '#E8846B', stroke: navy, strokeWidth: 2 }),
            ...vstack(
              present([
                { el: makeText({ text: p.name, name: 'Name', x: 600, width: 560, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#C2613F' }), gap: 16 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: 600, width: 560, fontFamily: F.fraunces, fontSize: fit(p.tagline, [[14, 78], [24, 62], [44, 48], [99, 38]]), fontWeight: 500, lineHeight: 1.06, letterSpacing: -1, fill: navy })), gap: 20 },
                p.tags.length > 0 && { el: makeText({ text: onOneLine(p.tags, '   ·   ', 560, { fontFamily: F.geist, fontSize: 21, fontWeight: 500 }), name: 'Details', x: 600, width: 580, fontSize: 21, fontWeight: 500, fill: '#56607A' }) },
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'nursing-onward',
      name: 'Onward',
      lead: 'message',
      sample: 'Nurse Practitioner | Family medicine',
      description: "'Open to new roles' in large navy type on soft blue, with your role above it, your name beneath and a heartbeat badge in the corner.",
      build: (p) => {
        const cx = 1040
        const navy = '#12305C'
        return {
          background: {
            fill: mesh('#EAF2FB', [0.95, 0.0, 0.42, '#B9D5F4'], [0.3, 1.05, 0.36, '#D2E4F8']),
            pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 },
          },
          elements: [
            makeShape({ shape: 'ellipse', name: 'Badge', x: 1460, y: 44, width: 60, height: 60, fill: navy }),
            makeIcon({ icon: 'HeartPulse', x: 1475, y: 59, width: 30, height: 30, color: '#FFFFFF', strokeWidth: 2 }),
            ...vstack([
              { el: tracked(makeText({ text: truncate(p.tagline, 48), name: 'Tagline', x: cx - 380, width: 760, align: 'center', fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#3B6BAD' })), gap: 16 },
              { el: makeText({ text: 'Open to new roles', name: 'Headline', x: cx - 420, width: 840, align: 'center', fontFamily: F.bricolage, fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -2.5, fill: navy }), gap: 22 },
              { height: 2, gap: 20, build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x: cx - 28, y, width: 56, height: 2, fill: '#3B6BAD' })] },
              { el: makeText({ text: onOneLine([p.name, ...p.tags], '   ·   ', 760, { fontFamily: F.geist, fontSize: 21, fontWeight: 500 }), name: 'Details', x: cx - 400, width: 800, align: 'center', fontSize: 21, fontWeight: 500, lineHeight: 1.3, fill: '#40587C' }) },
            ]),
          ],
        }
      },
    },
  ],
  more: (
    <>
      <H2 id="what-to-write">What to write: lines for nurses at each stage</H2>
      <P>A line made of your role, your unit or specialty, and your credentials reads well at banner size. Some examples to adapt:</P>
      <UL>
        <li>Nursing student · Graduating 2027 · Paediatrics</li>
        <li>New graduate nurse · Looking for a medical-surgical post</li>
        <li>Registered Nurse · ICU · BSN</li>
        <li>Travel nurse · Emergency department · Open to contracts</li>
        <li>Nurse Practitioner · Family medicine</li>
        <li>Nurse Educator · Clinical skills and simulation</li>
      </UL>

      <H2 id="healthcare">For pharmacy, medical and other healthcare roles</H2>
      <P>
        Nothing in these designs is tied to nursing except the sample text. The heartbeat line on Pulse, the shield on Sage and the stethoscope on Rounds read
        as healthcare in general, and Dose, with its capsules and tablets, is the natural one for pharmacy. The same rule holds for the line: your role, then
        the setting or specialty, then a credential if it matters to the reader.
      </P>
      <UL>
        <li>Pharmacist · Community pharmacy</li>
        <li>Pharmacy Technician · Hospital dispensary</li>
        <li>Medical Assistant · Outpatient cardiology</li>
        <li>Physiotherapist · Sports injuries</li>
        <li>Healthcare Administrator · Patient safety</li>
      </UL>
    </>
  ),
  related: ['backgrounds', 'minimalist'],
}

export default set
