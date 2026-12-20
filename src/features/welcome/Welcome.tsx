import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { Logo } from '@/components/ui'
import { BANNER, REPO_URL } from '@/lib/constants'
import { isLive } from '@/content/live'
import { isModifiedClick, navigate, routeOf, setOf, setRoute } from '@/lib/route'
import { metaOf, type IndexablePage } from '@/lib/seo'
import { imageOf, setBySlug, SETS, TEMPLATES, templatesOf } from '@/lib/sets'
import { blankDoc, GENERAL_TEMPLATES, TEMPLATE_GROUPS } from '@/lib/templates'
import { resumeEditing } from '@/store/persistence'
import { AnnotatedProfile } from './AnnotatedProfile'
import { BannerIdeas } from './BannerIdeas'
import { BannerSizeGuide } from './BannerSizeGuide'
import { ImageSizes } from './ImageSizes'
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
        <PageLink to="guide" className={navLink}>
          Size guide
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

const blankTile =
  'flex aspect-[1584/396] items-center justify-center gap-2 rounded-[10px] border-2 border-dashed border-black/15 text-sm font-semibold text-muted transition-colors group-hover:border-black/30 group-hover:text-fg group-focus-visible:border-accent'
const groupTitle = 'text-[clamp(22px,2.6vw,28px)] leading-[1.2] font-extrabold tracking-[-0.025em]'
const groupIntro = 'mt-2 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted'
const templateGrid = 'mt-7 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'

function TemplatesPage() {
  useTemplateFonts()
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <PageLink to="home" className="flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" /> Home
      </PageLink>
      <h1 className="mt-6 text-[clamp(32px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.04em]">LinkedIn banner templates</h1>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted">
        {TEMPLATES.length} free templates for your LinkedIn banner, which you may know as the cover photo or background photo. Each has placeholder text that is
        easy to replace, kept clear of your profile photo. Pick one to open it in the editor, then download it at LinkedIn's{' '}
        <PageLink to="guide" className="font-medium text-fg underline decoration-black/25 underline-offset-[3px] hover:decoration-black/60">
          1584 × 396 banner size
        </PageLink>
        .
      </p>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-pretty text-muted">
        A banner has room for one idea, so the templates are grouped by what a visitor reads first. Every colour, font and word can be changed once a template is
        open, and the editor shows the result on a profile preview as you work.
      </p>

      {SETS.length > 0 && (
        <section aria-labelledby="templates-sets" className="mt-14">
          <h2 id="templates-sets" className={groupTitle}>
            Templates by profession and style
          </h2>
          <p className={groupIntro}>Sets made for one field or one look, each with placeholder text that fits it. Every design opens in the editor, and those with no placeholder text can also be downloaded as they are.</p>
          <ul className={templateGrid}>
            {SETS.map((set) => (
              <li key={set.slug}>
                <PageLink to={setRoute(set.slug)} className="group block rounded-xl outline-none">
                  <span className="block overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgb(0_0_0/0.07)] transition-[box-shadow,transform] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_0_0_1px_rgb(0_0_0/0.1),0_12px_24px_-12px_rgb(0_0_0/0.3)] group-focus-visible:shadow-[0_0_0_2px_var(--color-accent)]">
                    <SetCover slug={set.slug} />
                  </span>
                  <span className="mt-2 flex items-center justify-between text-[15px] font-semibold text-fg">
                    {set.name}
                    <span className="text-[13px] font-medium text-muted">{templatesOf(set).length} designs</span>
                  </span>
                </PageLink>
                <p className="mt-1 text-[13px] leading-relaxed text-pretty text-muted">{set.blurb}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {TEMPLATE_GROUPS.map((group) => (
        <section key={group.lead} aria-labelledby={`templates-${group.lead}`} className="mt-14">
          <h2 id={`templates-${group.lead}`} className={groupTitle}>
            {group.title}
          </h2>
          <p className={groupIntro}>{group.intro}</p>
          <ul className={templateGrid}>
            {GENERAL_TEMPLATES.filter((template) => template.lead === group.lead).map((template) => (
              <li key={template.id}>
                <TemplateTile template={template} describe download />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="templates-blank" className="mt-14">
        <h2 id="templates-blank" className={groupTitle}>
          Or start from a blank banner
        </h2>
        <p className={groupIntro}>
          An empty 1584 × 396 canvas on the same profile preview, for when you already know what you want to make.
        </p>
        <ul className={templateGrid}>
          <li>
            <button
              type="button"
              onClick={(e) => enterEditor(blankDoc(), { from: e.currentTarget.querySelector<HTMLElement>('[data-banner]') })}
              className="group block w-full text-left outline-none"
            >
              <span data-banner className={blankTile}>
                <Plus className="size-4" /> Blank banner
              </span>
              <span className="mt-2 block text-[13px] font-medium text-muted group-hover:text-fg">Blank</span>
            </button>
          </li>
        </ul>
      </section>
    </section>
  )
}

/** The first template of a set, as the picture on its card. */
function SetCover({ slug }: { slug: string }) {
  const set = setBySlug(slug)!
  const image = imageOf(templatesOf(set)[0])
  return <img src={image.thumb} alt="" width={BANNER.width / 2} height={BANNER.height / 2} loading="lazy" decoding="async" className="block h-auto w-full" />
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
          <span>Free and open source. Not affiliated with LinkedIn.</span>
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
          {isLive('ideas') && (
            <PageLink to="ideas" className={footerLink}>
              LinkedIn banner ideas
            </PageLink>
          )}
          {isLive('image-sizes') && (
            <PageLink to="image-sizes" className={footerLink}>
              LinkedIn image sizes
            </PageLink>
          )}
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={`flex items-center gap-1 ${footerLink}`}>
            GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </nav>
      </footer>
    </div>
  )
}
