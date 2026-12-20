import { H2, H3, link, P, UL } from '@/features/welcome/prose'
import { PageLink } from '@/features/welcome/shared'
import type { TemplateSet } from '@/lib/sets'
import { CONTENT_X, F, fitSize, makeIcon, makeShape, makeText, sized, tracked, truncate, vstack, type Face } from '@/lib/templateKit'

/**
 * Quotes: /templates/quotes. Built for "linkedin banner quotes" (1,000 US
 * searches a month), "motivational linkedin banner" (170) and "linkedin cover
 * photo quotes" (70). Six layouts for one short line, and a list of lines to
 * copy into them.
 *
 * Every line here was written for this site, except the seven quotations
 * below, each of which was read in the work it is credited to. Add a quotation
 * only on the same terms: an author who died more than 70 years ago, the
 * wording checked in the work itself, and the work and year given.
 */

/** A quotation from a named author, with where it was published. */
interface Quotation {
  text: string
  author: string
  /** The essay it is from, when the work is a collection. */
  essay?: string
  work: string
  /** The volume, when the work came out in parts in different years. */
  volume?: string
  /** The year the work, or that volume of it, was first published. */
  year: number
  chapter?: number
}

const FRANKLIN: Quotation = { text: 'Well done is better than well said.', author: 'Benjamin Franklin', work: "Poor Richard's Almanack", year: 1737 }
const JOHNSON: Quotation = { text: 'Few things are impossible to diligence and skill.', author: 'Samuel Johnson', work: 'Rasselas', year: 1759, chapter: 12 }
const EMERSON_WORK: Quotation = { text: 'Do your work, and I shall know you.', author: 'Ralph Waldo Emerson', essay: 'Self-Reliance', work: 'Essays: First Series', year: 1841 }
const EMERSON_TRUST: Quotation = { text: 'Trust men and they will be true to you.', author: 'Ralph Waldo Emerson', essay: 'Prudence', work: 'Essays: First Series', year: 1841 }
const EMERSON_ENTHUSIASM: Quotation = { text: 'Nothing great was ever achieved without enthusiasm.', author: 'Ralph Waldo Emerson', essay: 'Circles', work: 'Essays: First Series', year: 1841 }
const ALCOTT: Quotation = { text: 'I’m not afraid of storms, for I’m learning how to sail my ship.', author: 'Louisa May Alcott', work: 'Little Women', volume: 'part two', year: 1869, chapter: 44 }
const JAMES: Quotation = { text: 'The art of being wise is the art of knowing what to overlook.', author: 'William James', work: 'The Principles of Psychology', year: 1890, chapter: 22 }

/** The lines offered under the gallery. A plain string is a line written for this site. */
const LINES: { id: string; theme: string; lines: (string | Quotation)[] }[] = [
  {
    id: 'work-and-craft',
    theme: 'Work and craft',
    lines: [
      'Do the plain thing well.',
      'Care shows in the parts nobody checks.',
      'Useful first. Impressive can wait.',
      'Good work is mostly careful revision.',
      'Finishing is a skill. Practise it.',
      FRANKLIN,
      JOHNSON,
      EMERSON_WORK,
    ],
  },
  {
    id: 'learning',
    theme: 'Learning',
    lines: [
      'Still learning. That is the job.',
      'Ask the obvious question. Someone else needs it too.',
      'Not knowing yet is a fine place to start.',
      'Curiosity does most of the heavy lifting.',
      'Take notes. Memory is a poor filing system.',
      ALCOTT,
      JAMES,
    ],
  },
  {
    id: 'leading-a-team',
    theme: 'Leading a team',
    lines: [
      'Trust is built from small promises kept.',
      'Say thank you in specifics.',
      'A clear brief saves a week of guessing.',
      'Make it easy to tell you bad news.',
      'A good meeting ends with who does what.',
      EMERSON_TRUST,
    ],
  },
  {
    id: 'starting-something',
    theme: 'Starting something',
    lines: [
      'Begin with the problem, not the pitch.',
      'Start with the smallest version that helps someone.',
      'The first version is allowed to be rough.',
      'Small and finished beats grand and planned.',
      'Momentum is made of small finished things.',
      EMERSON_ENTHUSIASM,
    ],
  },
]

const COUNT = LINES.reduce((sum, group) => sum + group.lines.length, 0)

/** The middle of the part of the banner the photo never covers. */
const CX = 1060

const set: TemplateSet = {
  slug: 'quotes',
  name: 'Quotes',
  heading: 'LinkedIn banner quotes',
  noun: 'LinkedIn banner quote',
  description:
    `LinkedIn banner quotes: six layouts for one short line, four ready to download as they are, and ${COUNT} lines about work, learning and leading to copy. Free.`,
  blurb: 'Six layouts for one short line, with a list of lines about work and learning to copy.',
  updated: '2026-12-19',
  introTitle: 'Using a quote on your LinkedIn banner',
  intro: (
    <>
      <P>
        A quote on a banner has to be short. On a phone 390 pixels wide the whole banner is about 98 pixels tall, so type that is 60 pixels high in the file is
        shown about 15 pixels high. One line of six or eight words is still readable at that size. A paragraph is not. As a working limit, keep the quote under
        about 60 characters.
      </P>
      <P>
        Where it sits matters as much. Your profile photo covers the bottom-left corner of the banner, almost a third of the way across on a phone, so each of
        these layouts sets the quote in the right-hand part, where the photo never reaches.
      </P>
      <P>
        A quote is a good choice when your headline already says what you do and you want the banner to say how you go about it: a line you work by, or one
        your team hears from you often. It also suits a cover photo you would like to keep through a change of job. If a visitor cannot tell what you do from
        your headline, a banner that states it will serve you better than a quote, and the{' '}
        <PageLink to="templates" className={link}>
          general templates
        </PageLink>{' '}
        lead with your pitch or your name.
      </P>
      <P>
        Mark, Lines, Slab and Credit carry no name, so you can download them as they are. Note and Split add your name in small type, as a signature. The line
        on Credit is Benjamin Franklin's, shown with its source. The other five were written for Openbanner and are free to use. Pick a design to open it in
        the editor, where you can replace the quote with your own and see it on a profile preview. There are more lines to copy under the designs.
      </P>
    </>
  ),
  templates: [
    {
      id: 'quotes-mark',
      name: 'Mark',
      lead: 'message',
      ready: true,
      description: 'A two-line quote in a dark serif on warm paper, beside one oversized terracotta quotation mark.',
      build: () => {
        const face: Face = { fontFamily: F.playfair, fontWeight: 600, tracking: -0.015 }
        const lines = ['Care shows in the parts', 'nobody checks.']
        const x = 812
        const size = fitSize(lines, face, 1520 - x, 68, 44)
        return {
          background: { fill: '#F3EEE4', pattern: { kind: 'noise', color: '#000000', opacity: 0.06, size: 1 } },
          elements: [
            makeText({ text: '“', name: 'Quotation mark', x: 590, y: 136, width: 220, fontFamily: F.playfair, fontWeight: 600, fontSize: 400, lineHeight: 0.6, fill: '#C2552D' }),
            ...vstack([{ el: makeText({ text: lines.join('\n'), name: 'Quote', x, width: 1528 - x, ...sized(face, size), lineHeight: 1.14, fill: '#1F1B16' }) }]),
          ],
        }
      },
    },
    {
      id: 'quotes-lines',
      name: 'Lines',
      lead: 'message',
      ready: true,
      description: 'A quote in cream serif italics, centred between two thin gold rules on deep burgundy.',
      build: () => {
        const rule = (y: number) => makeShape({ shape: 'rect', name: 'Rule', x: CX - 250, y, width: 500, height: 1.5, fill: '#D3A972' })
        return {
          background: { fill: '#3B1320', pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.08, size: 1 } },
          elements: vstack([
            { height: 2, gap: 30, build: (y) => [rule(y)] },
            { el: makeText({ text: 'Trust is built from\nsmall promises kept.', name: 'Quote', x: CX - 460, width: 920, align: 'center', fontFamily: F.cormorant, italic: true, fontWeight: 500, fontSize: 88, lineHeight: 1, letterSpacing: -0.5, fill: '#F6EBDD' }), gap: 40 },
            { height: 2, build: (y) => [rule(y)] },
          ]),
        }
      },
    },
    {
      id: 'quotes-slab',
      name: 'Slab',
      lead: 'message',
      ready: true,
      description: 'A short quote in very large heavy black type on solid yellow, with nothing else on the banner.',
      build: () => {
        const face: Face = { fontFamily: F.archivo, fontWeight: 800, tracking: -0.01 }
        const lines = ['Do the plain', 'thing well.']
        const size = fitSize(lines, face, 880, 140, 80)
        return {
          background: { fill: '#FFD23F' },
          elements: vstack([{ el: makeText({ text: lines.join('\n'), name: 'Quote', x: 600 - Math.round(size * 0.05), width: 960, ...sized(face, size), lineHeight: 0.94, fill: '#111111' }) }]),
        }
      },
    },
    {
      id: 'quotes-note',
      name: 'Note',
      lead: 'message',
      description: 'A quote handwritten in blue ink on dotted notebook paper, signed underneath with your name in small capitals.',
      build: (p) => {
        const face: Face = { fontFamily: F.script, fontWeight: 400 }
        const lines = ['Still learning.', 'That is the job.']
        const size = fitSize(lines, face, 820, 136, 90)
        const x = 660
        return {
          background: { fill: '#FAF7F0', pattern: { kind: 'dots', color: '#1F2A44', opacity: 0.22, size: 33 } },
          elements: vstack([
            { el: makeText({ text: lines.join('\n'), name: 'Quote', x, width: 860, ...sized(face, size), lineHeight: 0.86, fill: '#1D3A8A' }), gap: 36 },
            {
              height: 18,
              build: (y) => [
                makeShape({ shape: 'rect', name: 'Rule', x, y: y + 8, width: 40, height: 1.5, fill: '#1D3A8A' }),
                makeText({ text: truncate(p.name, 40), name: 'Name', x: x + 56, y, width: 780, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, lineHeight: 1.15, fill: '#3F4A63' }),
              ],
            },
          ]),
        }
      },
    },
    {
      id: 'quotes-credit',
      name: 'Credit',
      lead: 'message',
      ready: true,
      description: 'A Benjamin Franklin line in spaced navy capitals on pale grey, right-aligned above his name and the source.',
      build: () => {
        const ink = '#14213D'
        const face: Face = { fontFamily: F.jakarta, fontWeight: 800, uppercase: true, tracking: 0.14 }
        const lines = ['Well done is better', 'than well said.']
        const size = fitSize(lines, face, 900, 58, 40)
        const right = { x: CONTENT_X, width: 1528 - CONTENT_X, align: 'right' as const }
        return {
          background: { fill: '#E7EAEE' },
          elements: vstack([
            { el: tracked(makeText({ text: lines.join('\n'), name: 'Quote', ...right, ...sized(face, size), lineHeight: 1.22, fill: ink })), gap: 26 },
            { height: 2, gap: 22, build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x: 1528 - 56, y, width: 56, height: 2, fill: '#C2552D' })] },
            { el: tracked(makeText({ text: FRANKLIN.author, name: 'Author', ...right, fontSize: 17, fontWeight: 700, letterSpacing: 3.5, uppercase: true, lineHeight: 1.2, fill: ink })), gap: 6 },
            { el: makeText({ text: `${FRANKLIN.work}, ${FRANKLIN.year}`, name: 'Source', ...right, fontFamily: F.cormorant, italic: true, fontWeight: 500, fontSize: 24, lineHeight: 1.2, fill: '#46536B' }) },
          ]),
        }
      },
    },
    {
      id: 'quotes-split',
      name: 'Split',
      lead: 'message',
      description: 'A banner split into a dark teal third with a quotation mark and a sand panel with a bold quote and your name.',
      build: (p) => {
        const teal = '#0E4B50'
        const face: Face = { fontFamily: F.bricolage, fontWeight: 700, tracking: -0.025 }
        const lines = ['Begin with the problem,', 'not the pitch.']
        const x = 624
        const size = fitSize(lines, face, 1520 - x, 68, 44)
        return {
          background: { fill: '#F3EADB' },
          elements: [
            makeShape({ shape: 'rect', name: 'Panel', x: 0, y: 0, width: 548, height: 396, fill: teal }),
            makeIcon({ icon: 'Quote', x: 64, y: 48, width: 104, height: 104, color: '#F3EADB', strokeWidth: 2 }),
            ...vstack([
              { el: makeText({ text: lines.join('\n'), name: 'Quote', x, width: 1528 - x, ...sized(face, size), lineHeight: 1.08, fill: '#0B3438' }), gap: 28 },
              { el: makeText({ text: truncate(p.name, 44), name: 'Name', x, width: 1528 - x, fontSize: 17, fontWeight: 600, letterSpacing: 3.5, uppercase: true, lineHeight: 1.2, fill: '#2F6266' }) },
            ]),
          ],
        }
      },
    },
  ],
  more: (
    <>
      <H2 id="quotes">Quotes to put on a LinkedIn banner</H2>
      <P>
        Here are {COUNT} lines short enough for a banner. A line with no name after it was written for Openbanner. It is original and free to use, on your
        banner or anywhere else, with no credit needed. A line in quotation marks is by an author who died more than 70 years ago, and is given with the work
        it comes from and the year that work was published. Copy any of them into one of the layouts above.
      </P>
      {LINES.map((group) => (
        <div key={group.id}>
          <H3 id={group.id}>{group.theme}</H3>
          <UL>
            {group.lines.map((line) =>
              typeof line === 'string' ? (
                <li key={line}>{line}</li>
              ) : (
                <li key={line.text}>
                  “{line.text}” {line.author}, {line.essay && `“${line.essay}”, in `}
                  <cite>{line.work}</cite>
                  {line.volume && `, ${line.volume}`} ({line.year}){line.chapter && `, chapter ${line.chapter}`}
                </li>
              ),
            )}
          </UL>
        </div>
      ))}
      <H3 id="choosing-a-quote">Motivational quotes: choosing one that says something about you</H3>
      <P>
        Keep it under about 60 characters, so that it still reads on a phone. Prefer a line about what you do, or how you do it, over a general motivational
        one: a line that any profile could carry tells a visitor nothing about yours. If the words are someone else's, credit them on the banner, with the
        author's name in small type under the quote as the Credit layout does. Check the wording against the work it comes from first, because quotations are
        often reworded, or given to the wrong author, as they are passed around.
      </P>
    </>
  ),
  related: ['minimalist', 'backgrounds'],
}

export default set
