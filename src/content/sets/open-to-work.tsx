import { H2, H3, link, P, UL } from '@/features/welcome/prose'
import type { TemplateSet } from '@/lib/sets'
import type { TextElement } from '@/lib/types'
import { balance, F, fit, fitSize, makeShape, makeText, measureTextWidth, MID, sized, vstack, type Face } from '@/lib/templateKit'

/** LinkedIn's own page on its Open to Work feature. Everything the page says about the feature was read there on the `updated` date. */
const LINKEDIN_OPEN_TO_WORK_URL = 'https://www.linkedin.com/help/linkedin/answer/a507508/let-recruiters-know-you-re-open-to-work'

type Type = Pick<TextElement, 'fontFamily' | 'fontSize' | 'fontWeight' | 'letterSpacing' | 'uppercase'>

/**
 * The small print under the role: the name and the first two details of the
 * headline, "Your Name · Remote or London". When that is too long for one line
 * of `width`, the name takes a line of its own, and if the details are still
 * too long each takes one, so a break never falls inside a detail.
 */
function signature(name: string, tags: string[], type: Type, width: number): string {
  const details = tags.slice(0, 2)
  const fits = (text: string) => measureTextWidth({ ...type, italic: false, text }) <= width
  const line = [name, ...details].join('  ·  ')
  if (fits(line)) return line
  return fits(details.join('  ·  ')) ? `${name}\n${details.join('  ·  ')}` : [name, ...details].join('\n')
}

/**
 * Open to work: /templates/open-to-work. Built for "linkedin open to work
 * banner" (260 US searches a month) and "open to work banner" (170). Four
 * designs for someone looking for a job; the last carries no name or role, so
 * it can be downloaded as it is.
 */
const set: TemplateSet = {
  slug: 'open-to-work',
  name: 'Open to work',
  description:
    'Open to work LinkedIn banner templates that say which role you want, where and from when. Free to edit on a preview of your profile, or download one as it is.',
  blurb: 'Four banners that say you are looking for a job, and which one, in plain words.',
  updated: '2026-12-19',
  intro: (
    <>
      <P>
        An open to work banner tells anyone who opens your profile that you are looking for a job, and it has room to say which one. Put the role you want on
        it, in the words a recruiter would type into a search: "Product Designer", not "creative problem solver". Add where you want to work, whether that is
        a city or remote, and when you can start if you know the date. That is enough. On a phone the banner is under 100 pixels high, so three short facts
        are about all it can hold.
      </P>
      <P>
        Leave off the story of why you left your last job: it needs more words than a banner has. Leave off anything you would not want your current
        employer to see. The banner is not private. Everyone who can view your profile sees it, colleagues and managers included.
      </P>
      <P>The four designs differ in how much they say and how loudly:</P>
      <UL>
        <li>Status sets the role in the largest type, under a small "Open to work" label. The calmest of the four.</li>
        <li>Next reads as a sentence: "Looking for my next role", then the role.</li>
        <li>Panel says "Available for" on a green block, with the role beside it.</li>
        <li>Switch says "Open to work" and asks people to message you. It has no name or role on it, so you can download it as it is.</li>
      </UL>
      <P>
        Pick one to open it in the editor on a preview of your profile. The role comes from the first part of your headline, and every word can be changed.
      </P>
    </>
  ),
  templates: [
    {
      id: 'open-to-work-status',
      name: 'Status',
      lead: 'message',
      sample: 'Product Designer | Remote or London',
      description: "The role you want in large black type, centred on off-white under a small 'Open to work' label with a green dot.",
      build: (p) => {
        const cx = 1060
        const width = 880
        const label = { text: 'Open to work', fontFamily: F.geist, fontSize: 28, fontWeight: 600, italic: false, letterSpacing: 0, uppercase: false }
        const labelW = Math.ceil(measureTextWidth(label))
        const dot = 14
        const pillH = 58
        const pillW = 26 + dot + 12 + labelW + 28
        const pillX = Math.round(cx - pillW / 2)
        const small: Type = { fontFamily: F.geist, fontSize: 22, fontWeight: 500, letterSpacing: 0, uppercase: false }
        return {
          background: { fill: '#F6F5F0', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: vstack([
            {
              height: pillH,
              gap: 26,
              build: (y) => [
                makeShape({ shape: 'rect', name: 'Label', x: pillX, y, width: pillW, height: pillH, radius: pillH / 2, fill: '#FFFFFF', stroke: '#D9D6CB', strokeWidth: 1.5 }),
                makeShape({ shape: 'ellipse', name: 'Dot', x: pillX + 26, y: y + (pillH - dot) / 2, width: dot, height: dot, fill: '#1E9E5A' }),
                makeText({ ...label, name: 'Label text', x: pillX + 26 + dot + 12, y: y + (pillH - label.fontSize) / 2, width: labelW + 4, lineHeight: 1, fill: '#17201B' }),
              ],
            },
            { el: balance(makeText({ text: p.tagline, name: 'Role', x: cx - width / 2, width, align: 'center', fontFamily: F.geist, fontSize: fit(p.tagline, [[18, 92], [28, 76], [44, 60], [99, 46]]), fontWeight: 600, lineHeight: 1.04, letterSpacing: -2.5, fill: '#111411' })), gap: 24 },
            { el: balance(makeText({ ...small, text: signature(p.name, p.tags, small, width), name: 'Details', x: cx - width / 2, width, align: 'center', lineHeight: 1.4, fill: '#5C6059' })) },
          ]),
        }
      },
    },
    {
      id: 'open-to-work-next',
      name: 'Next',
      lead: 'message',
      sample: 'Senior Accountant | Available from March',
      description: "'Looking for my next role' in gold serif italic on navy, with the role in cream beneath it at the same size.",
      build: (p) => {
        const x = 600
        const width = 920
        const size = fit(p.tagline, [[18, 80], [28, 68], [44, 56], [99, 46]])
        const small: Type = { fontFamily: F.geist, fontSize: 15, fontWeight: 500, letterSpacing: 3.5, uppercase: true }
        return {
          background: {
            fill: { type: 'mesh', base: '#0B1528', blobs: [{ x: 0.72, y: 0.35, r: 0.42, color: '#16294B' }, { x: 0.05, y: 1.0, r: 0.3, color: '#080F1D' }] },
            pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.09, size: 1 },
          },
          elements: vstack([
            { el: makeText({ text: 'Looking for my next role', name: 'Message', x, width, fontFamily: F.instrument, italic: true, fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: -0.5, fill: '#E3C282' }), gap: 2 },
            { el: balance(makeText({ text: p.tagline, name: 'Role', x, width, fontFamily: F.instrument, fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: -0.5, fill: '#F6F0E3' })), gap: 28 },
            { height: 1.5, gap: 22, build: (y) => [makeShape({ shape: 'rect', name: 'Rule', x, y, width: 56, height: 1.5, fill: '#E3C282' })] },
            { el: balance(makeText({ ...small, text: signature(p.name, p.tags, small, width), name: 'Details', x, width, lineHeight: 1.6, fill: '#A9B7D1' })) },
          ]),
        }
      },
    },
    {
      id: 'open-to-work-panel',
      name: 'Panel',
      lead: 'message',
      sample: 'Customer Success Manager | SaaS',
      description: "'Available for' in cream on a deep green block that fills the left of the banner, with the role in green on cream to its right.",
      build: (p) => {
        const split = 968
        const face: Face = { fontFamily: F.bricolage, fontWeight: 700, tracking: -0.03 }
        const message = makeText({ text: 'Available\nfor', name: 'Message', x: 600, width: split - 44 - 600, align: 'right', ...sized(face, fitSize(['Available'], face, split - 44 - 600, 78)), lineHeight: 0.98, fill: '#F4EFE2' })
        const x = split + 48
        const width = 1528 - x
        const small: Type = { fontFamily: F.bricolage, fontSize: 22, fontWeight: 500, letterSpacing: 0, uppercase: false }
        return {
          background: { fill: '#F4EFE2', pattern: { kind: 'noise', color: '#000000', opacity: 0.05, size: 1 } },
          elements: [
            makeShape({ shape: 'rect', name: 'Block', x: 0, y: 0, width: split, height: 396, fill: '#0F5B43' }),
            { ...message, y: Math.round(MID - message.height / 2) },
            ...vstack([
              { el: balance(makeText({ text: p.tagline, name: 'Role', x, width, ...sized(face, fit(p.tagline, [[12, 72], [20, 62], [26, 54], [40, 46], [60, 38], [99, 32]])), lineHeight: 1.04, fill: '#0C3F2F' })), gap: 20 },
              { el: balance(makeText({ ...small, text: signature(p.name, p.tags, small, width), name: 'Details', x, width, lineHeight: 1.4, fill: '#4B6A5D' })) },
            ]),
          ],
        }
      },
    },
    {
      id: 'open-to-work-switch',
      name: 'Switch',
      lead: 'message',
      ready: true,
      description: "'Open to work' in bold white on near-black, beside a green switch turned on, above a line asking people to message you.",
      build: () => {
        const x = 600
        const track = { width: 164, height: 92 }
        const knob = 72
        const textX = x + track.width + 40
        const face: Face = { fontFamily: F.archivo, fontWeight: 800, tracking: -0.03 }
        const size = fitSize(['Open to work'], face, 1528 - textX, 104)
        const rowY = 112
        return {
          background: { fill: '#0C100D', pattern: { kind: 'noise', color: '#FFFFFF', opacity: 0.07, size: 1 } },
          elements: [
            makeShape({ shape: 'rect', name: 'Switch', x, y: rowY, width: track.width, height: track.height, radius: track.height / 2, fill: '#35D07F' }),
            makeShape({ shape: 'ellipse', name: 'Knob', x: x + track.width - knob - (track.height - knob) / 2, y: rowY + (track.height - knob) / 2, width: knob, height: knob, fill: '#FFFFFF' }),
            // The capitals' middle is a little below the middle of the line, so the text sits level with the switch.
            makeText({ text: 'Open to work', name: 'Message', x: textX, y: Math.round(rowY + track.height / 2 - size * 0.52), width: 1528 - textX + 8, ...sized(face, size), lineHeight: 1, fill: '#FFFFFF' }),
            makeText({ text: 'Message me about roles you are hiring for', name: 'Subline', x: textX + 2, y: rowY + track.height + 40, width: 700, fontFamily: F.archivo, fontSize: 26, fontWeight: 500, lineHeight: 1.2, fill: '#A5B0A8' }),
          ],
        }
      },
    },
  ],
  more: (
    <>
      <H2 id="banner-or-feature">How an open to work banner differs from LinkedIn's Open to Work feature</H2>
      <P>They are two separate things, and you can use either or both.</P>
      <P>
        Open to Work is a setting on LinkedIn. According to{' '}
        <a href={LINKEDIN_OPEN_TO_WORK_URL} target="_blank" rel="noreferrer" className={link}>
          LinkedIn Help
        </a>{' '}
        (checked on 19 December 2026), you turn it on from the Open to button on your profile by choosing Finding a new job, and you choose who can see it:
      </P>
      <UL>
        <li>
          <strong>All LinkedIn Members.</strong> LinkedIn says this "includes recruiters and people at your current company", and that it adds the #OpenToWork
          photo frame to your profile photo.
        </li>
        <li>
          <strong>Recruiters only.</strong> People using LinkedIn Recruiter. LinkedIn says it takes steps to prevent Recruiter users who work at your current
          company from seeing your shared career interests, but that it "can't guarantee complete privacy".
        </li>
        <li>
          <strong>Visible only to you.</strong> LinkedIn uses your job preferences to tailor the jobs it recommends.
        </li>
      </UL>
      <P>
        The settings LinkedIn lists for it are job titles, location types, locations, start date and employment types. LinkedIn says that if you give the
        types of job and the location you want, it will help your profile show up in search results when recruiters look for candidates.
      </P>
      <P>
        A banner is an image you design and upload yourself: the one LinkedIn calls a cover image, also known as a background photo or cover photo. It is
        visible to everyone who can see your profile. It changes nothing in your LinkedIn settings, so uploading one does not turn Open to Work on. What it
        gives you is room to say which role, where and from when, in your own words and your own design.
      </P>
      <H3>When to use each</H3>
      <UL>
        <li>
          If your current employer should not know you are looking, a banner is the wrong tool, because they can see it too. LinkedIn's setting has the
          Recruiters only option, with the caution about privacy quoted above.
        </li>
        <li>
          If your search is public, the two work together. The setting with All LinkedIn Members puts the frame on your photo, and the banner says what you
          are looking for.
        </li>
        <li>
          When you have found a job, change both. LinkedIn says you can edit or remove Open to Work at any time, and that if you stop responding to InMails
          from recruiters it will email you to confirm you are still open to work, and remove the feature if you do not confirm. The banner stays until you
          replace it.
        </li>
      </UL>
      <P>
        To see the two together before you upload anything, tick #OpenToWork above the banner in the Openbanner editor. It draws an approximation of
        LinkedIn's frame on the photo in the profile preview, so you can check the banner's colours beside it. The frame is a preview only and is never part
        of the image you download.
      </P>
    </>
  ),
  related: ['professional', 'minimalist'],
}

export default set
