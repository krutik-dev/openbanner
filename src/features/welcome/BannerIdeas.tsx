import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { isLive } from '@/content/live'
import { LINKEDIN_SPEC_URL } from '@/lib/constants'
import { setRoute } from '@/lib/route'
import { PAGE_META } from '@/lib/seo'
import { TEMPLATES } from '@/lib/sets'
import { GENERAL_TEMPLATES, type Template } from '@/lib/templates'
import { H1, H2, H3, link, P, UL } from './prose'
import { TemplateTile, useTemplateFonts } from './Sections'
import { PageLink, StartButton } from './shared'

/** LinkedIn's help page for the open to work setting, the source for what is said here about the photo frame. Read on 2026-12-19. */
const LINKEDIN_OPEN_TO_WORK_URL = 'https://www.linkedin.com/help/linkedin/answer/a507508'

const UPDATED = new Date(`${PAGE_META.ideas.updated}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

const primary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#111] px-5 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-[background-color,transform] duration-150 hover:bg-[#2b2b2b] active:scale-[0.98]'

function templateById(id: string): Template {
  const template = GENERAL_TEMPLATES.find((t) => t.id === id)
  if (!template) throw new Error(`The banner ideas guide shows "${id}", which is not a general template`)
  return template
}

/** A link to a template set's page. Only use it inside an `isLive(slug)` check: an unpublished set has no page. */
function SetLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <PageLink to={setRoute(slug)} className={link}>
      {children}
    </PageLink>
  )
}

/** The sets made for one profession, as they read in a sentence. */
const PROFESSION_SETS: [slug: string, label: string][] = [
  ['nursing', 'nursing banners'],
  ['tech', 'tech banners'],
  ['cyber-security', 'cyber security banners'],
]

/** A sentence linking to the profession sets that are published. Draws nothing until one is. */
function ProfessionSets() {
  const live = PROFESSION_SETS.filter(([slug]) => isLive(slug))
  if (live.length === 0) return null
  return (
    <P>
      Some fields have a set of their own, with the wording already written:{' '}
      {live.map(([slug, label], i) => (
        <span key={slug}>
          {i > 0 && (i === live.length - 1 ? ' and ' : ', ')}
          <SetLink slug={slug}>{label}</SetLink>
        </span>
      ))}
      .
    </P>
  )
}

interface Idea {
  /** The heading's id, which the contents list points to. */
  id: string
  title: string
  /** The general template that shows the idea. Each is used once. */
  template: string
  /** What the idea is and who it suits. */
  body: ReactNode
  /** One example of the wording. */
  example: ReactNode
  /** The mistake to avoid. */
  avoid: ReactNode
  /** A link to the idea's own template set, drawn only once that set is published. */
  more?: ReactNode
}

/** Example wording, set apart from the sentence around it. */
function Words({ children }: { children: ReactNode }) {
  return <span className="font-medium text-fg">"{children}"</span>
}

const IDEAS: Idea[] = [
  {
    id: 'what-you-do',
    title: 'Say what you do in one line',
    template: 'headline',
    body: (
      <>
        One line that tells a stranger what you do, in plainer words than a job title. It suits anyone whose headline is a title and a company name, which
        says where you work but not what the work is.
      </>
    ),
    example: (
      <>
        <Words>Bookkeeping for independent restaurants</Words>.
      </>
    ),
    avoid: (
      <>
        A list of everything you do. Three services separated by vertical bars is a headline, and LinkedIn already prints your headline under your name.
      </>
    ),
    more: <ProfessionSets />,
  },
  {
    id: 'your-name',
    title: 'Lead with your name',
    template: 'signal',
    body: (
      <>
        Your name in large type, with one short line under it. It suits people who are looked up by name: speakers, authors, consultants. Your name is
        already printed below the banner, so the second line has to carry the information.
      </>
    ),
    example: (
      <>
        Your name, with <Words>Structural engineer, timber buildings</Words> beneath it.
      </>
    ),
    avoid: <>A second line that repeats your headline word for word. The headline is printed just below.</>,
    more: isLive('minimalist') && (
      <P>
        The plainest name-led designs are among the <SetLink slug="minimalist">minimalist LinkedIn banner templates</SetLink>.
      </P>
    ),
  },
  {
    id: 'who-you-help',
    title: 'Show who you help',
    template: 'aurora',
    body: (
      <>
        Name the people you work for, not only the work. It suits freelancers, agencies, coaches and people in sales: the visitor you want can tell that the
        line is about them. Aurora has room for two short tags under it, for the places or sectors you cover.
      </>
    ),
    example: (
      <>
        <Words>Websites for dentists and physiotherapists</Words>.
      </>
    ),
    avoid: (
      <>
        <Words>Helping businesses grow</Words>. A line that could sit on anyone's profile tells nobody it is meant for them.
      </>
    ),
  },
  {
    id: 'working-on-now',
    title: 'Say what you are working on now',
    template: 'editorial',
    body: (
      <>
        A banner does not have to be permanent. Use it for this season's work: a book, a product launch, a research topic, a talk. It suits founders, writers
        and researchers.
      </>
    ),
    example: (
      <>
        <Words>Writing a field guide to city trees, out in spring</Words>.
      </>
    ),
    avoid: <>Leaving it up after the date has passed. If the line names a month or an event, decide now when you will change it.</>,
  },
  {
    id: 'contact-details',
    title: 'Give your contact details',
    template: 'blueprint',
    body: (
      <>
        If you want enquiries, put the way to reach you where nobody has to look for it. It suits freelancers, tradespeople and small businesses. A banner
        is a picture, not a link, so whatever you print has to be short enough to type.
      </>
    ),
    example: (
      <>
        Your name, <Words>Wedding and event florist</Words>, then <Words>hello@example.com</Words>.
      </>
    ),
    avoid: (
      <>
        Small type. An email address is long, and it is tempting to shrink it to fit. Print one or two details, large enough to read on a phone.
      </>
    ),
  },
  {
    id: 'hiring',
    title: "Say that you're hiring",
    template: 'hiring',
    body: (
      <>
        For founders, managers and recruiters with roles to fill. Everyone who opens your profile sees the banner, whatever they came for.
      </>
    ),
    example: (
      <>
        <Words>We're hiring: two backend engineers, Lisbon or remote</Words>.
      </>
    ),
    avoid: (
      <>
        Stopping at <Words>We're hiring</Words>. Name the roles, or the reader cannot tell whether it concerns them. Take it down when they are filled.
      </>
    ),
  },
  {
    id: 'invitation-to-connect',
    title: 'Invite people to connect',
    template: 'connect',
    body: (
      <>
        An invitation, with a reason. It suits people who are new to a field or a city, community organisers, and anyone who wants conversations more than
        enquiries.
      </>
    ),
    example: (
      <>
        <Words>Let's connect</Words>, with <Words>Always glad to talk about museum education</Words> under it.
      </>
    ),
    avoid: <>The invitation on its own. Say what you would like to talk about, so the other person has something to open with.</>,
  },
  {
    id: 'open-to-work',
    title: 'Say that you are open to work',
    template: 'glow',
    body: (
      <>
        If you are looking for a job, say what kind. LinkedIn has its own setting for this: share it with all members and it adds an #OpenToWork frame to
        your profile photo. The frame says that you are looking. A banner can say what for. It suits an open search: everyone who opens your profile sees the
        banner, and that can include people at your current employer.
      </>
    ),
    example: (
      <>
        On Glow, <Words>Open to product design roles</Words> as the line under your name, with <Words>Manchester</Words> and <Words>Remote</Words> as the
        tags.
      </>
    ),
    avoid: (
      <>
        <Words>Open to work</Words> and nothing else. Name the role, and the place if it matters.
      </>
    ),
    more: isLive('open-to-work') && (
      <P>
        There are <SetLink slug="open-to-work">open to work LinkedIn banner templates</SetLink> made for this.
      </P>
    ),
  },
  {
    id: 'quote',
    title: 'Use a quote you work by',
    template: 'midnight',
    body: (
      <>
        One sentence about how you work. It suits teachers, coaches, team leaders and people whose job title already explains itself. Your own words are the
        better choice: nobody can say you misquoted them.
      </>
    ),
    example: (
      <>
        <Words>Measure twice, cut once</Words>. It is a proverb, so there is no author to get wrong.
      </>
    ),
    avoid: (
      <>
        A quote you have not checked. If you cannot find where the person said it, use a line of your own. Keep it short too: a long quote only fits in
        small type.
      </>
    ),
    more: isLive('quotes') && (
      <P>
        The <SetLink slug="quotes">LinkedIn banner quotes</SetLink> set has layouts made for a quotation.
      </P>
    ),
  },
  {
    id: 'no-text',
    title: 'Use a plain background with no text',
    template: 'streak',
    body: (
      <>
        A colour, a gradient or a pattern, and nothing to read. Your name and headline are printed just under the banner, so a banner without words is
        complete, and the hardest kind to get wrong. It suits anyone who would rather not keep a line of text up to date.
      </>
    ),
    example: <>No words at all. Open Streak, delete its line of text and keep the light.</>,
    avoid: (
      <>
        A busy photo. Your profile photo sits on top of the bottom-left corner, so a face or a logo there ends up behind it.
      </>
    ),
    more: isLive('backgrounds') && (
      <P>
        For designs that are made without text, see the <SetLink slug="backgrounds">LinkedIn banner backgrounds</SetLink>.
      </P>
    ),
  },
]

/** The banner ideas guide, at /linkedin-banner-ideas: what to put on a banner, each idea shown with a template that opens in the editor. */
export function BannerIdeas() {
  useTemplateFonts()
  return (
    <article className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
      <p className="mb-5 text-sm font-medium text-subtle">
        <PageLink to="home" className="transition-colors hover:text-fg">
          Openbanner
        </PageLink>{' '}
        / Guide
      </p>
      <H1>LinkedIn banner ideas: what to put on yours</H1>
      <p className="mt-4 text-sm text-subtle">
        Updated <time dateTime={PAGE_META.ideas.updated}>{UPDATED}</time>
      </p>
      <p className="mt-6 text-[19px] leading-[1.6] text-pretty text-[#2f2e2b]">
        Your LinkedIn banner should say <strong>one thing</strong>: what you do, who you help, or what you would like from the person reading. Put it in words
        large enough to read on a phone, and keep them to the right, clear of your profile photo, which covers the bottom-left corner. Below are{' '}
        {IDEAS.length} ideas for that one thing, each with an example.
      </p>
      <P>
        LinkedIn calls the banner the cover image, and you may know it as the cover photo or the background. Each picture below is a free Openbanner
        template: click one to open it in the editor.
      </P>

      <nav aria-label="On this page" className="mt-8 rounded-2xl bg-black/[0.03] px-5 py-4 text-[15px]">
        <p className="font-semibold">On this page</p>
        <ul className="mt-2 grid gap-1.5 text-muted">
          <li>
            <a className="hover:text-fg" href="#ideas">
              {IDEAS.length} LinkedIn banner ideas, with examples
            </a>
            <ol className="mt-1.5 grid list-decimal gap-x-8 gap-y-1.5 pl-6 sm:grid-cols-2">
              {IDEAS.map((idea) => (
                <li key={idea.id}>
                  <a className="hover:text-fg" href={`#${idea.id}`}>
                    {idea.title}
                  </a>
                </li>
              ))}
            </ol>
          </li>
          <li><a className="hover:text-fg" href="#questions">Questions about LinkedIn banners</a></li>
          <li><a className="hover:text-fg" href="#leave-off">What to leave off your banner</a></li>
          <li><a className="hover:text-fg" href="#make-yours">Make yours</a></li>
        </ul>
      </nav>

      <H2 id="ideas">{IDEAS.length} LinkedIn banner ideas, with examples</H2>
      <P>Pick one. Two ideas on one banner leave half the room for each.</P>
      {IDEAS.map((idea, i) => (
        <section key={idea.id} aria-labelledby={idea.id}>
          <H3 id={idea.id}>
            {i + 1}. {idea.title}
          </H3>
          <P>{idea.body}</P>
          <div className="mt-5 max-w-[520px]">
            <TemplateTile template={templateById(idea.template)} />
          </div>
          <dl className="mt-4 grid gap-2 text-[17px] leading-[1.7] text-pretty text-[#3d3c39]">
            <div>
              <dt className="inline font-semibold text-fg">Example: </dt>
              <dd className="inline">{idea.example}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-fg">Avoid: </dt>
              <dd className="inline">{idea.avoid}</dd>
            </div>
          </dl>
          {idea.more}
        </section>
      ))}

      <H2 id="questions">Questions about LinkedIn banners</H2>
      <H3>What is an appropriate banner for LinkedIn?</H3>
      <P>
        One you would be comfortable with a client, a colleague and a stranger all seeing, because all three can. In practice that is a calm background, one
        line about your work, and nothing that needs explaining. It also depends on the field, so if you are unsure, look at the profiles of people who do
        the job you have or want.
        {isLive('professional') && (
          <>
            {' '}
            The <SetLink slug="professional">professional LinkedIn banner templates</SetLink> are a plain place to start.
          </>
        )}
      </P>
      <H3>Does a LinkedIn banner matter?</H3>
      <P>
        There is no public data that measures it, so be wary of any figure you see quoted. What anyone can see is this: the banner is the largest image at the
        top of your profile and sits above your name, so it is on screen before a visitor has read a word. If you never set one, LinkedIn fills the space
        with a plain default image that says nothing about you. A banner of your own takes a few minutes to make.
      </P>
      <H3>What should I write on a LinkedIn banner?</H3>
      <P>
        One line that a stranger would understand: what you do, who you help, or what you are looking for. Write it the way you would say it aloud. Add your
        name or a second short line if the design has room, then stop. The more you write, the smaller the type has to be.
      </P>

      <H2 id="leave-off">What to leave off your banner</H2>
      <UL>
        <li>
          <strong>Small type.</strong> On a phone the banner is drawn at about a quarter of its real size: about 98 pixels tall on a 390-pixel-wide screen.
          Keep your main line at 64 pixels or more in the banner, and nothing under about 44.
        </li>
        <li>
          <strong>Text in the bottom-left corner.</strong> Your profile photo sits there, and it covers more of the banner on a phone than on a laptop.
        </li>
        <li>
          <strong>A paragraph.</strong> A banner is read at a glance. Sentences belong further down your profile.
        </li>
        <li>
          <strong>A collage.</strong> Six small photos at this size are six photos nobody can make out. Use one image or none.
        </li>
      </UL>

      <H2 id="make-yours">Make yours</H2>
      <P>
        The {IDEAS.length} examples above all keep their text clear of the photo. They are among Openbanner's {TEMPLATES.length}{' '}
        <PageLink to="templates" className={link}>
          LinkedIn banner templates
        </PageLink>
        . For where the photo sits on desktop and on mobile, read the{' '}
        <PageLink to="guide" className={link}>
          LinkedIn banner size guide
        </PageLink>
        .
      </P>

      <section aria-labelledby="ideas-cta" className="mt-16 rounded-3xl bg-tint-blue px-6 py-9 sm:px-9">
        <h2 id="ideas-cta" className="text-[clamp(22px,2.6vw,28px)] leading-[1.2] font-extrabold tracking-[-0.025em]">
          Try your line on your own profile
        </h2>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-[#3a4752]">
          Openbanner is a free banner maker that shows your design on a preview of a LinkedIn profile, on desktop and on mobile, and warns you when text is
          behind your photo. No account, no watermark.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <StartButton className={primary} />
          <PageLink
            to="templates"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-5 text-[15px] font-semibold text-fg shadow-[0_0_0_1px_rgb(0_0_0/0.12)] transition-colors hover:bg-white/80"
          >
            Browse templates
          </PageLink>
        </div>
      </section>

      <p className="mt-10 text-sm leading-relaxed text-subtle">
        Sources: the #OpenToWork photo frame is described in{' '}
        <a className="underline underline-offset-2 hover:text-fg" href={LINKEDIN_OPEN_TO_WORK_URL} target="_blank" rel="noreferrer">
          LinkedIn Help <ArrowUpRight className="inline size-3" />
        </a>
        , and the banner's size in{' '}
        <a className="underline underline-offset-2 hover:text-fg" href={LINKEDIN_SPEC_URL} target="_blank" rel="noreferrer">
          LinkedIn's help page for cover images <ArrowUpRight className="inline size-3" />
        </a>
        . The photo position and the text sizes are Openbanner's own measurements and estimates.
      </p>
    </article>
  )
}
