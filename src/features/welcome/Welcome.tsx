import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { Logo } from '@/components/ui'
import { MAKER, REPO_URL } from '@/lib/constants'
import { isModifiedClick, navigate, routeOf, setOf } from '@/lib/route'
import { metaOf, type IndexablePage } from '@/lib/seo'
import { ALL_SETS, setBySlug, TEMPLATES } from '@/lib/sets'
import { blankDoc, GENERAL_TEMPLATES, TEMPLATE_GROUPS } from '@/lib/templates'
import { resumeEditing } from '@/store/persistence'
import { AnnotatedProfile } from './AnnotatedProfile'
import { BannerIdeas } from './BannerIdeas'
import { BannerSizeGuide } from './BannerSizeGuide'
import { ImageSizes } from './ImageSizes'
import { GuidesPage } from './GuidesPage'
import { Features, Privacy, Questions, TemplateStrip, TemplateTile, useTemplateFonts } from './Sections'
import { SetPage } from './SetPage'
import { enterEditor, PageLink, StartButton, useHasDesign } from './shared'

/** `notFound` is only ever rendered at build time, into the static 404 page. */
export type Page = IndexablePage | 'notFound'

const pageOf = (): Page => {
  const route = routeOf()
  return route === 'editor' ? 'home' : route
}

/**
 * The landing page, the templates pages and the guides, switched with the
 * History API so Back works. `scroller` is the page's own scroll container,
 * reset on each switch. `initial` is given when rendering at build time, where
 * there is no address bar to read.
 */
function usePage(scroller: RefObject<HTMLDivElement | null>, initial?: Page) {
  const [page, setPage] = useState<Page>(() => initial ?? pageOf())
  useEffect(() => {
    const onPop = () => setPage(pageOf())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    const title = page === 'notFound' ? undefined : metaOf(page)?.title
    if (title) document.title = title
    scroller.current?.scrollTo({ top: 0 })
  }, [page, scroller])
  const go = (next: IndexablePage) => {
    navigate(next)
    setPage(next)
  }
  return [page, go] as const
}

/** An in-app link: a plain click switches page, a modified click keeps the browser's behaviour (new tab and so on). */
const spa = (run: () => void) => (e: MouseEvent) => {
  if (isModifiedClick(e)) return
  e.preventDefault()
  run()
}

const primary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#111] px-5 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-[background-color,transform] duration-150 hover:bg-[#2b2b2b] active:scale-[0.98]'
const secondary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white px-5 text-[15px] font-semibold text-fg shadow-[0_0_0_1px_rgb(0_0_0/0.12)] transition-[background-color,transform] duration-150 hover:bg-[#f7f7f5] active:scale-[0.98]'

const navLink = 'rounded-lg px-3 py-2 transition-colors hover:bg-black/[0.04] hover:text-fg max-sm:px-2'

function Header() {
  // Someone who came here from the editor gets a way straight back to their design.
  const hasDesign = useHasDesign()
  return (
    <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <PageLink to="home" aria-label="Openbanner home">
        <Logo className="text-[16px]" />
      </PageLink>
      <nav className="flex items-center gap-1 text-sm font-medium text-muted">
        <PageLink to="templates" className={navLink}>
          Templates
        </PageLink>
        <PageLink to="guides" className={navLink}>
          Guides
        </PageLink>
        <a href={REPO_URL} target="_blank" rel="noreferrer" className={`flex items-center gap-1 ${navLink} max-sm:hidden`}>
          GitHub <ArrowUpRight className="size-3.5" />
        </a>
        {hasDesign && (
          <a href="/edit" onClick={spa(resumeEditing)} className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-[#111] px-3.5 font-semibold text-white transition-colors hover:bg-[#2b2b2b]">
            My design <ArrowRight className="size-3.5" />
          </a>
        )}
      </nav>
    </header>
  )
}

/** A loose hand-drawn underline, for the one phrase in the headline that matters most. */
function Scribble() {
  return (
    <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-[-2%] -bottom-[0.12em] h-[0.32em] w-[104%] text-[#a9d3ec]">
      <path d="M4 12 C 60 4, 120 5, 170 8 S 260 13, 296 6" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

function Home({ onTemplates }: { onTemplates: () => void }) {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 pt-[clamp(28px,6vh,72px)] text-center sm:px-6">
        <h1 className="animate-rise text-[clamp(38px,5.6vw,68px)] leading-[1.04] font-extrabold tracking-[-0.045em] text-balance">
          Design your LinkedIn banner{' '}
          <span className="relative inline-block whitespace-nowrap">
            <span className="relative z-10">on your profile</span>
            <Scribble />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[36rem] animate-rise text-[18px] leading-relaxed text-pretty text-muted [animation-delay:60ms]">
          A free banner maker that shows your design on a LinkedIn profile, so you can see what your photo covers before you upload it.
        </p>
        <div className="mt-7 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:100ms]">
          <StartButton className={primary} />
          <a href="/templates" className={secondary} onClick={spa(onTemplates)}>
            Browse templates
          </a>
        </div>
        <p className="mt-4 animate-rise text-[13px] text-subtle [animation-delay:140ms]">Free, no sign-up, and nothing leaves your browser.</p>
      </section>

      <section aria-label="Try it" className="mt-[clamp(40px,7vh,72px)] animate-rise px-4 [animation-delay:160ms] sm:px-6">
        <TemplateStrip onSeeAll={onTemplates} />
        <div className="mt-8">
          <AnnotatedProfile />
        </div>
      </section>

      <Features />
      <Privacy />
      <Questions />

      <section className="mx-auto max-w-3xl px-4 pt-28 text-center sm:px-6">
        <h2 className="text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-extrabold tracking-[-0.035em]">Ready when you are</h2>
        <p className="mt-3 text-[17px] text-muted">It takes about a minute to make a banner you'll keep.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <StartButton className={primary} />
          <a href="/templates" className={secondary} onClick={spa(onTemplates)}>
            Browse templates
          </a>
        </div>
      </section>
    </>
  )
}

const chip =
  'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-[color,background-color,box-shadow] outline-none focus-visible:shadow-[0_0_0_2px_var(--color-accent)]'
const chipOff = 'bg-white text-muted shadow-[0_0_0_1px_rgb(0_0_0/0.1)] hover:text-fg hover:shadow-[0_0_0_1px_rgb(0_0_0/0.25)]'
const chipOn = 'bg-[#111] text-white'

/** The label on a general group's filter. The group's full title is its heading. */
const SHORT: Record<string, string> = { pitch: 'Pitch first', name: 'Name first', message: 'One message' }

/** Every template in groups: the general ones by what a visitor reads first, then each set. */
const GALLERY = [
  ...TEMPLATE_GROUPS.map((group) => ({
    id: group.lead as string,
    label: SHORT[group.lead] ?? group.title,
    title: group.title,
    templates: GENERAL_TEMPLATES.filter((template) => template.lead === group.lead),
  })),
  ...ALL_SETS.map((set) => ({ id: set.slug, label: set.name, title: set.name, templates: set.templates })),
]

/**
 * The templates page is part of the app: pictures to pick from and as few
 * words as it can do with. What there is to read about a set is in its guide.
 */
function TemplatesPage() {
  useTemplateFonts()
  const [shown, setShown] = useState('all')
  const groups = shown === 'all' ? GALLERY : GALLERY.filter((group) => group.id === shown)
  return (
    <section className="mx-auto max-w-6xl px-4 pt-[clamp(24px,5vh,56px)] sm:px-6">
      <div className="text-center">
        <h1 className="text-[clamp(34px,4.6vw,56px)] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance">LinkedIn banner templates</h1>
        <p className="mx-auto mt-4 max-w-[32rem] text-[17px] leading-relaxed text-pretty text-muted">
          {TEMPLATES.length} free designs. Pick one and make it yours on a preview of your profile.
        </p>
      </div>

      <div
        role="group"
        aria-label="Show templates"
        className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <button type="button" aria-pressed={shown === 'all'} onClick={() => setShown('all')} className={`${chip} ${shown === 'all' ? chipOn : chipOff}`}>
          All
        </button>
        {GALLERY.map((group) => (
          <button
            key={group.id}
            type="button"
            aria-pressed={shown === group.id}
            onClick={() => setShown(group.id)}
            className={`${chip} ${shown === group.id ? chipOn : chipOff}`}
          >
            {group.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => enterEditor(blankDoc())}
          className={`${chip} border border-dashed border-black/20 text-muted hover:border-black/40 hover:text-fg`}
        >
          <Plus className="size-3.5" /> Blank banner
        </button>
      </div>

      {groups.map((group, i) => (
        <section key={group.id} aria-labelledby={`templates-${group.id}`} className={i === 0 ? 'mt-10' : 'mt-14'}>
          <h2 id={`templates-${group.id}`} className="flex items-baseline gap-2 text-[15px] font-semibold">
            {group.title}
            <span className="text-[13px] font-medium text-subtle">{group.templates.length}</span>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-5 sm:gap-y-6 lg:grid-cols-3 xl:grid-cols-4">
            {group.templates.map((template, n) => (
              <li key={template.id}>
                <TemplateTile template={template} eager={i === 0 && n < 8} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 pt-[clamp(28px,8vh,96px)] text-center sm:px-6">
      <p className="text-sm font-semibold text-subtle">404</p>
      <h1 className="mt-3 text-[clamp(32px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.04em]">This page doesn't exist</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-muted">The link may be old or mistyped. Everything Openbanner has is one click away:</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <PageLink to="home" className={primary}>
          Make a banner <ArrowRight className="size-4" />
        </PageLink>
        <PageLink to="templates" className={secondary}>
          Browse templates
        </PageLink>
      </div>
    </section>
  )
}

const footerLink = 'transition-colors hover:text-fg'

export function Welcome({ initialPage }: { initialPage?: Page } = {}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [page, go] = usePage(scroller, initialPage)
  const set = setBySlug(setOf(page) ?? '')
  const content = set ? (
    // Keyed, so going from one set to another starts the page afresh.
    <SetPage key={set.slug} set={set} />
  ) : page === 'templates' ? (
    <TemplatesPage />
  ) : page === 'guides' ? (
    <GuidesPage />
  ) : page === 'guide' ? (
    <BannerSizeGuide />
  ) : page === 'ideas' ? (
    <BannerIdeas />
  ) : page === 'image-sizes' ? (
    <ImageSizes />
  ) : page === 'notFound' ? (
    <NotFoundPage />
  ) : (
    <Home onTemplates={() => go('templates')} />
  )
  return (
    <div ref={scroller} className="h-full overflow-y-auto bg-app">
      <Header />
      <main>{content}</main>
      <footer className="mx-auto mt-28 flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-black/[0.07] px-4 py-8 text-sm text-subtle sm:px-6">
        <span className="flex items-center gap-3">
          <Logo className="text-[14px] text-fg" />
          <span>
            Free and open source, by{' '}
            <a href={MAKER.url} className="underline decoration-black/20 underline-offset-[3px] transition-colors hover:text-fg">
              {MAKER.name}
            </a>
            . Not affiliated with LinkedIn.
          </span>
        </span>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <PageLink to="home" className={footerLink}>
            LinkedIn banner maker
          </PageLink>
          <PageLink to="templates" className={footerLink}>
            Banner templates
          </PageLink>
          <PageLink to="guide" className={footerLink}>
            LinkedIn banner size
          </PageLink>
          <PageLink to="guides" className={footerLink}>
            Guides
          </PageLink>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={`flex items-center gap-1 ${footerLink}`}>
            GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </nav>
      </footer>
    </div>
  )
}
