import { H2, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import { balance, F, fit, makeShape, makeText, tracked, truncate, vstack } from '@/lib/templateKit'

/**
 * Minimalist: /guides/minimalist. Built for "minimalist linkedin banner"
 * (480 US searches a month), "simple" (260), "plain" (110) and "clean" (90).
 * Most of the set is general templates that are plainly minimalist; Rule and
 * Corner were made for it.
 */
const set: TemplateSet = {
  slug: 'minimalist',
  name: 'Minimalist',
  description:
    'Minimalist LinkedIn banner templates: simple, clean designs with one line of text and plenty of space. Free to edit on a preview of your profile, no sign-up.',
  blurb: 'Simple, clean designs: one typeface, two or three colours and a single line of text.',
  updated: '2026-12-19',
  introTitle: 'What makes a LinkedIn banner minimalist',
  intro: (
    <>
      <P>
        A minimalist LinkedIn banner keeps to one typeface, two or three colours and a single line of text. That suits the space. The banner is a strip four
        times wider than it is tall, your profile photo covers its bottom-left corner, and on a phone the whole image is under 100 pixels high. A simple design
        still reads at that size. A busy one does not.
      </P>
      <P>
        These designs have no photos and no icons. Each leads with either your name or your one-line pitch in large type, set in the right-hand part of the
        banner where the photo never reaches, on desktop or mobile.
      </P>
      <P>
        To choose between them: a light banner sits quietly against LinkedIn's white page, and a dark one makes your photo stand out. For the text, say what you
        do instead of repeating your job title, which is already printed under your name. Leave off anything that needs small type, such as a list of skills or
        a web address. On a plain banner there is nothing else to look at, so small type that cannot be read is the first thing a visitor notices.
      </P>
    </>
  ),
  templates: [
    {
      id: 'minimalist-rule',
      name: 'Rule',
      lead: 'pitch',
      description: 'Your pitch in plain black type on off-white, beside one thin vertical line, with your name above it in small capitals.',
      build: (p) => ({
        background: { fill: '#F7F7F5' },
        elements: [
          makeShape({ shape: 'rect', name: 'Rule', x: 600, y: 88, width: 2, height: 220, fill: '#111111' }),
          ...vstack([
            { el: makeText({ text: p.name, name: 'Name', x: 644, width: 860, fontSize: 16, fontWeight: 600, letterSpacing: 3.5, uppercase: true, fill: '#737373' }), gap: 18 },
            { el: balance(makeText({ text: p.tagline, name: 'Tagline', x: 644, width: 860, fontFamily: F.geist, fontSize: fit(p.tagline, [[24, 66], [40, 54], [60, 44], [99, 38]]), fontWeight: 500, lineHeight: 1.08, letterSpacing: -1.5, fill: '#111111' })) },
          ]),
        ],
      }),
    },
    {
      id: 'minimalist-corner',
      name: 'Corner',
      lead: 'name',
      description: 'Your name in light type in the bottom corner of a deep green banner, with your pitch in small capitals at the top.',
      build: (p) => {
        const size = fit(p.name, [[12, 92], [18, 78], [26, 60], [99, 46]])
        return {
          background: { fill: '#14241D' },
          elements: [
            tracked(makeText({ text: truncate(p.tagline, 60), name: 'Tagline', x: 700, y: 58, width: 820, align: 'right', fontSize: 15, fontWeight: 500, letterSpacing: 3.5, uppercase: true, lineHeight: 1.5, fill: '#9DB5A7' })),
            makeText({ text: p.name, name: 'Name', x: 700, y: 338 - size, width: 820, align: 'right', fontFamily: F.geist, fontSize: size, fontWeight: 300, lineHeight: 1, letterSpacing: -2.5, fill: '#F1EFE7' }),
          ],
        }
      },
    },
  ],
  include: ['frame', 'monogram', 'noir', 'editorial', 'ribbon', 'signal'],
  more: (
    <>
      <H2 id="simple-plain-clean">Simple, plain or clean: which design is which</H2>
      <P>People ask for the same thing in different words. This is the design that answers each.</P>
      <UL>
        <li>
          <strong>A plain LinkedIn banner</strong>, with nothing on it but type: Rule is black type on off-white beside one thin line, and Monogram is your
          initials on white.
        </li>
        <li>
          <strong>A simple banner in one colour</strong>: Corner is deep green with your name in the bottom corner, and Noir is charcoal with your pitch in a
          large serif.
        </li>
        <li>
          <strong>A clean, classic banner</strong>: Frame sets your name in a serif inside a thin black frame, and Editorial puts an italic headline on warm
          paper.
        </li>
        <li>
          <strong>Minimal with one accent</strong>: Ribbon has a single line-drawn ribbon on pale blush, and Signal has one lime circle on black.
        </li>
      </UL>

      <H2 id="not-empty">How to keep a simple banner from looking empty</H2>
      <P>A minimalist banner and an unfinished one have the same amount on them. What separates them is how the little that is there has been set.</P>
      <UL>
        <li>Make the one line large. Type that fills a good part of the right-hand side is the design. The same words set small look like a caption.</li>
        <li>Keep to one accent: a rule, a dot or a single colour. A second accent starts a pattern, and a pattern is no longer minimal.</li>
        <li>
          Use one alignment for everything on the banner. Two lines that start in different places look like a mistake when there is nothing else to look at.
        </li>
        <li>
          Check the contrast. Pale grey type on white looks refined at full size and vanishes on a phone, so keep the main line close to black on a light
          banner and close to white on a dark one.
        </li>
      </UL>
    </>
  ),
  related: ['professional', 'backgrounds'],
}

export default set
