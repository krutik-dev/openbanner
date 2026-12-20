import { H2, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import {
  balance, F, fit, fitSize, makeIcon, makeShape, makeText, measureTextWidth, nameLines, present, sized, tracked, vstack,
  type Face, type StackItem,
} from '@/lib/templateKit'
import type { BannerElement, TextElement } from '@/lib/types'

/** Where the content starts and ends: clear of the profile photo, with a margin on the right. */
const LEFT = 600
const RIGHT = 1528

/** A contact detail the visitor replaces with their own. */
interface Contact {
  icon: 'Mail' | 'Phone' | 'Globe'
  name: string
  text: string
}
const EMAIL: Contact = { icon: 'Mail', name: 'Email', text: 'you@email.com' }
const PHONE: Contact = { icon: 'Phone', name: 'Phone', text: '000 000 0000' }
const WEBSITE: Contact = { icon: 'Globe', name: 'Website', text: 'yourwebsite.com' }

interface ContactStyle {
  size: number
  color: string
  /** The icon's colour. */
  accent: string
}

/** One contact detail: its icon with the text beside it, and how wide the two are together. */
function contact(item: Contact, x: number, y: number, style: ContactStyle): { els: BannerElement[]; width: number } {
  const face = { fontFamily: F.geist, fontSize: style.size, fontWeight: 500, italic: false, letterSpacing: 0, uppercase: false }
  const width = Math.ceil(measureTextWidth({ ...face, text: item.text })) + 4
  return {
    width: 36 + width,
    els: [
      makeIcon({ icon: item.icon, x, y, width: 24, height: 24, color: style.accent, strokeWidth: 1.75 }),
      makeText({ ...face, text: item.text, name: item.name, x: x + 36, y: y + (24 - style.size) / 2, width, lineHeight: 1, fill: style.color }),
    ],
  }
}

/** The text, cut short with an ellipsis if it would be wider than `width` in this face. */
function clip(text: string, face: Omit<Parameters<typeof measureTextWidth>[0], 'text'>, width: number): string {
  if (measureTextWidth({ ...face, text }) <= width) return text
  let cut = text
  while (cut.length > 1 && measureTextWidth({ ...face, text: `${cut}…` }) > width) cut = cut.slice(0, -1).trimEnd()
  return `${cut}…`
}

/** A thin horizontal line, as an item in a stack. */
const hairline = (x: number, width: number, fill: string, gap: number, height = 1): StackItem => ({
  height,
  gap,
  build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x, y, width, height, fill })],
})

/**
 * Professional: /templates/professional. Built for "professional linkedin
 * banner" (880 US searches a month), "business" (110) and "corporate" (70),
 * and for the same search by function: marketing, finance, HR and engineering
 * (140 each), sales, recruiter, accounting and legal (110 each). Every design
 * was made for this page; each carries a name, a role, areas of work and, on
 * two of them, contact details.
 */
const set: TemplateSet = {
  slug: 'professional',
  name: 'Professional',
  description:
    'Professional LinkedIn banner templates for finance, law, consulting, HR, sales and marketing: your role, sector and contact details, set out in plain colours.',
  blurb: 'Quiet, ordered designs for corporate roles: your role, sector and contact details.',
  updated: '2026-12-19',
  intro: (
    <>
      <P>
        A professional LinkedIn banner carries a few facts in a fixed order: your role, the sector or clients you serve, and contact details if you want
        enquiries. Add your firm's name only if you are allowed to use it. These six designs were made for corporate roles in finance, law, consulting,
        operations, HR, sales and marketing. They hold that information with alignment and thin rules, not decoration.
      </P>
      <P>
        Leave off your employer's logo, unless your employer provides a cover photo for staff, in which case use theirs. Leave off awards and slogans in small
        type as well. On a phone the whole banner is under 100 pixels tall, and type that small cannot be read there. The same goes for the contact rows on
        two of these designs: they are for people who open your profile on a computer.
      </P>
      <P>
        For law, finance and other regulated work, keep the colour dark and plain: navy, charcoal or deep green with white type. For sales and marketing, one
        brand colour is enough. Change the background to your company's colour and leave everything else neutral.
      </P>
      <P>To choose between them:</P>
      <UL>
        <li>Letterhead and Card have rows for an email address, phone number and website. They suit a consultant or anyone who runs their own business.</li>
        <li>Ledger and Agenda lead with what you do and set out your areas of work beside or beneath it.</li>
        <li>Partner and Charter lead with your name, for people who are looked up by name after a meeting.</li>
      </UL>
      <P>Pick one to open it in the editor, where every line and colour can be changed while you watch the result on a preview of your profile.</P>
    </>
  ),
  templates: [
    {
      id: 'professional-letterhead',
      name: 'Letterhead',
      lead: 'name',
      sample: 'Employment Lawyer | Advising employers',
      description: 'Your name in a classic serif on white under a burgundy band, with a ruled row for your email, phone and website.',
      build: (p) => {
        const ink = '#1C1B1A'
        const wine = '#6D1F2C'
        const face: Face = { fontFamily: F.playfair, fontWeight: 500, tracking: -0.015 }
        const size = fitSize([p.name], face, 560, 66, 36)
        const name = makeText({ text: p.name, name: 'Name', x: LEFT, width: 580, ...sized(face, size), lineHeight: 1.1, fill: ink })
        const tagline = balance(makeText({ text: p.tagline, name: 'Tagline', x: LEFT, width: 560, fontSize: 22, fontWeight: 500, lineHeight: 1.35, fill: '#55514D' }))
        const ruleY = 262
        // The name and role sit midway between the band and the rule; the details on the right end on the role's last line.
        const top = Math.round((12 + ruleY) / 2 + 4 - (name.height + 10 + tagline.height) / 2)
        const bottom = top + name.height + 10 + tagline.height
        const caps = { fontFamily: F.geist, fontSize: 15, fontWeight: 600, italic: false, letterSpacing: 3, uppercase: true }
        const tags = p.tags.length > 0 && tracked(makeText({ ...caps, text: p.tags.map((tag) => clip(tag, caps, RIGHT - 1200)).join('\n'), name: 'Details', x: 1180, width: RIGHT - 1180, align: 'right', lineHeight: 2, fill: wine }))
        let cursor = LEFT
        const contacts = [EMAIL, PHONE, WEBSITE].flatMap((item) => {
          const { els, width } = contact(item, cursor, ruleY + 30, { size: 19, color: ink, accent: wine })
          cursor += width + 56
          return els
        })
        return {
          background: { fill: '#FFFFFF' },
          elements: [
            makeShape({ shape: 'rect', name: 'Band', x: 0, y: 0, width: 1584, height: 12, fill: wine }),
            { ...name, y: top },
            { ...tagline, y: top + name.height + 10 },
            ...(tags ? [{ ...tags, y: Math.round(bottom + 1 - tags.height) }] : []),
            makeShape({ shape: 'rect', name: 'Rule', x: LEFT, y: ruleY, width: RIGHT - LEFT, height: 1, fill: ink }),
            ...contacts,
          ],
        }
      },
    },
    {
      id: 'professional-ledger',
      name: 'Ledger',
      lead: 'pitch',
      sample: 'Finance Director | FP&A | Manufacturing',
      description: 'A ruled table in navy on stone, with your role in a large serif between labelled rows for your name and focus.',
      build: (p) => {
        const ink = '#13233F'
        const valueX = 760
        const valueW = RIGHT - valueX
        const serif: Face = { fontFamily: F.fraunces, fontWeight: 500, tracking: -0.02 }
        const small = { x: valueX, width: valueW, fontSize: 23, fontWeight: 500, lineHeight: 1.3, fill: ink }
        // A label sits on the baseline of the first line of its value.
        const line = (label: string, value: TextElement): StackItem => ({
          height: value.height,
          gap: 16,
          build: (y) => [
            makeText({ text: label, name: `${label} label`, x: LEFT, y: Math.round(y + value.fontSize * (value.lineHeight / 2 + 0.35) - 13), width: 150, fontSize: 15, fontWeight: 600, letterSpacing: 2.5, uppercase: true, lineHeight: 1, fill: '#5E6B82' }),
            { ...value, y },
          ],
        })
        const thin = () => hairline(LEFT, RIGHT - LEFT, 'rgba(19, 35, 63, 0.28)', 16)
        const thick = () => hairline(LEFT, RIGHT - LEFT, ink, 16, 2)
        return {
          background: { fill: '#EFEBE2' },
          elements: vstack(
            present([
              thick(),
              line('Name', makeText({ ...small, text: p.name, name: 'Name' })),
              thin(),
              line('Role', makeText({ text: p.tagline, name: 'Tagline', x: valueX, width: valueW, ...sized(serif, fitSize([p.tagline], serif, valueW - 8, 58, 36)), lineHeight: 1.12, fill: ink })),
              p.tags.length > 0 && thin(),
              p.tags.length > 0 && line('Focus', makeText({ ...small, text: p.tags.join('  ·  '), name: 'Details' })),
              thick(),
            ]),
          ),
        }
      },
    },
    {
      id: 'professional-partner',
      name: 'Partner',
      lead: 'name',
      sample: 'Management Consultant | Operations | Supply chain',
      description: 'Your name in spaced capitals on navy, with a vertical rule dividing it from a ruled list of your role and areas of work.',
      build: (p) => {
        const face: Face = { fontFamily: F.archivo, fontWeight: 600, uppercase: true, tracking: 0.06 }
        const lines = nameLines(p.name)
        const size = fitSize(lines, face, 470, 62, 34)
        const listX = 1172
        const listW = RIGHT - listX
        const pale = '#B7C4DA'
        const name = vstack([{ el: tracked(makeText({ text: lines.join('\n'), name: 'Name', x: LEFT, width: 484, align: 'right', ...sized(face, size), lineHeight: 1.12, fill: '#FFFFFF' })) }])
        const list = vstack([
          { el: makeText({ text: p.tagline, name: 'Tagline', x: listX, width: listW, fontSize: 22, fontWeight: 600, lineHeight: 1.3, fill: '#FFFFFF' }), gap: 18 },
          ...p.tags.flatMap((tag, i): StackItem[] => [
            hairline(listX, listW, 'rgba(255, 255, 255, 0.22)', 16),
            { el: makeText({ text: tag, name: 'Detail', x: listX, width: listW, fontSize: 20, fontWeight: 400, lineHeight: 1.3, fill: pale }), gap: i < p.tags.length - 1 ? 16 : 0 },
          ]),
        ])
        // The divider is as tall as the taller column, and never shorter than the photo is clear of.
        const top = Math.min(84, ...[...name, ...list].map((el) => el.y - 14))
        const bottom = Math.max(312, ...[...name, ...list].map((el) => el.y + el.height + 14))
        return {
          background: { fill: '#0F1E36' },
          elements: [makeShape({ shape: 'rect', name: 'Divider', x: 1124, y: top, width: 1, height: bottom - top, fill: 'rgba(255, 255, 255, 0.3)' }), ...name, ...list],
        }
      },
    },
    {
      id: 'professional-charter',
      name: 'Charter',
      lead: 'name',
      sample: 'HR Business Partner | Tech sector',
      description: 'A deep green panel behind your photo, with your name in a fine serif on stone and your sector in outlined labels.',
      build: (p) => {
        const green = '#173B2F'
        const face: Face = { fontFamily: F.cormorant, fontWeight: 600, tracking: -0.01 }
        const size = fitSize([p.name], face, 900, 92, 46)
        const label = { fontFamily: F.geist, fontSize: 15, fontWeight: 600, italic: false, letterSpacing: 2.5, uppercase: true }
        const labels: StackItem | false = p.tags.length > 0 && {
          height: 38,
          build: (y) => {
            let cursor = LEFT
            return p.tags.flatMap((tag) => {
              const width = Math.ceil(measureTextWidth({ ...label, text: tag })) + 30
              const x = cursor
              cursor += width + 10
              if (x + width > RIGHT) return []
              return [
                makeShape({ shape: 'rect', name: 'Label', x, y, width, height: 38, radius: 2, fill: null, stroke: green, strokeWidth: 1.25 }),
                makeText({ ...label, text: tag, name: tag, x: x + 1, y: y + 12, width, align: 'center', lineHeight: 1, fill: green }),
              ]
            })
          },
        }
        return {
          background: { fill: '#F2EFE7' },
          elements: [
            makeShape({ shape: 'rect', name: 'Panel', x: 0, y: 0, width: 528, height: 396, fill: green }),
            ...vstack(
              present([
                { el: makeText({ text: p.name, name: 'Name', x: LEFT, width: RIGHT - LEFT, ...sized(face, size), lineHeight: 1.05, fill: '#15231C' }), gap: 10 },
                { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: LEFT, width: 860, fontSize: 24, fontWeight: 500, lineHeight: 1.3, fill: '#3A4A41' })), gap: 28 },
                labels,
              ]),
            ),
          ],
        }
      },
    },
    {
      id: 'professional-card',
      name: 'Card',
      lead: 'message',
      sample: 'Account Executive | Enterprise SaaS',
      description: "'Let's talk' in a large serif on charcoal, beside a stone panel with ruled rows for your email, phone and website.",
      build: (p) => {
        const coal = '#1E2023'
        const panelX = 1128
        const rowX = panelX + 56
        const rowW = RIGHT - rowX
        const details = (item: Contact, last = false): StackItem[] => [
          { height: 24, gap: 20, build: (y) => contact(item, rowX, y, { size: 19, color: coal, accent: coal }).els },
          ...(last ? [] : [hairline(rowX, rowW, 'rgba(30, 32, 35, 0.2)', 20)]),
        ]
        // The role, then as many of the areas of work as fit on two lines.
        const summary = p.tags.reduce((text, tag) => (`${text}  ·  ${tag}`.length <= 76 ? `${text}  ·  ${tag}` : text), p.tagline)
        return {
          background: { fill: coal },
          elements: [
            makeShape({ shape: 'rect', name: 'Panel', x: panelX, y: 0, width: 1584 - panelX, height: 396, fill: '#EAE6DD' }),
            ...vstack([
              { el: makeText({ text: p.name, name: 'Name', x: LEFT, width: 470, fontSize: 15, fontWeight: 600, letterSpacing: 3.5, uppercase: true, lineHeight: 1.4, fill: '#ABA69A' }), gap: 10 },
              { el: makeText({ text: "Let's talk", name: 'Headline', x: LEFT - 4, width: 500, fontFamily: F.instrument, fontWeight: 400, fontSize: 108, lineHeight: 1, letterSpacing: -1.5, fill: '#F5F2EA' }), gap: 18 },
              { el: balance(makeText({ text: summary, name: 'Details', x: LEFT, width: 470, fontSize: 19, fontWeight: 400, lineHeight: 1.4, fill: '#CBC6BB' })) },
            ]),
            ...vstack([...details(EMAIL), ...details(PHONE), ...details(WEBSITE, true)]),
          ],
        }
      },
    },
    {
      id: 'professional-agenda',
      name: 'Agenda',
      lead: 'pitch',
      sample: 'Marketing Manager | B2B | Demand generation',
      description: 'Your pitch in cream type on burgundy, above your areas of work set out in numbered columns under thin rules.',
      build: (p) => {
        const cream = '#F6EEE2'
        const pitch = fit(p.tagline, [[22, 66], [38, 54], [58, 44], [99, 38]])
        const gutter = 32
        const colW = (RIGHT - LEFT - gutter * 2) / 3
        const columns = p.tags.map((tag, i) => {
          const x = LEFT + i * (colW + gutter)
          return {
            x,
            text: makeText({ text: tag, name: 'Detail', x, width: colW, fontSize: 20, fontWeight: 500, lineHeight: 1.3, fill: cream }),
          }
        })
        const grid: StackItem | false = columns.length > 0 && {
          height: 44 + Math.max(...columns.map((column) => column.text.height)),
          build: (y) =>
            columns.flatMap((column, i) => [
              makeShape({ shape: 'rect', name: 'Rule', x: column.x, y, width: colW, height: 1, fill: 'rgba(246, 238, 226, 0.5)' }),
              makeText({ text: `0${i + 1}`, name: 'Number', x: column.x, y: y + 17, width: 60, fontSize: 15, fontWeight: 600, letterSpacing: 2, lineHeight: 1, fill: '#D9A9A1' }),
              { ...column.text, y: y + 44 },
            ]),
        }
        return {
          background: { fill: '#571924' },
          elements: vstack(
            present([
              { el: makeText({ text: p.name, name: 'Name', x: LEFT, width: 900, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, lineHeight: 1.3, fill: '#D9A9A1' }), gap: 14 },
              { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: LEFT, width: 900, fontFamily: F.jakarta, fontSize: pitch, fontWeight: 700, lineHeight: 1.08, letterSpacing: Math.round(pitch * -0.18) / 10, fill: cream })), gap: 34 },
              grid,
            ]),
          ),
        }
      },
    },
  ],
  more: (
    <>
      <H2 id="by-function">What to write, by function</H2>
      <P>
        The text on each design is a sample headline from one line of work. The pattern is the same in all of them: your role first, then your specialism,
        then the sector or the people you work for. Two or three parts are enough. Each one has to fit on a single short line.
      </P>
      <UL>
        <li>Finance: Finance Director | FP&amp;A | Manufacturing</li>
        <li>Accounting: Chartered Accountant | Audit | Financial services</li>
        <li>Legal: Employment Lawyer | Advising employers</li>
        <li>Consulting: Management Consultant | Operations | Supply chain</li>
        <li>HR: HR Business Partner | Tech sector</li>
        <li>Recruiting: Recruiter | Finance and accounting roles</li>
        <li>Sales: Account Executive | Enterprise SaaS</li>
        <li>Marketing: Marketing Manager | B2B | Demand generation</li>
        <li>Engineering: Structural Engineer | Commercial buildings</li>
      </UL>
    </>
  ),
  related: ['minimalist', 'backgrounds'],
}

export default set
