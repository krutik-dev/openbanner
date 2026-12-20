import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { isLive } from '@/content/live'
import { setRoute } from '@/lib/route'
import { headingOf, setBySlug, templatesOf, type TemplateSet } from '@/lib/sets'
import { TemplateTile, useTemplateFonts } from './Sections'
import { PageLink } from './shared'

const guideLink =
  'flex items-center justify-between gap-4 rounded-xl bg-white px-5 py-4 text-sm font-semibold ring-1 ring-line transition-shadow hover:shadow-md hover:ring-line-strong'

/**
 * The guide to one template set, at /guides/<slug>: what the set is for, its
 * templates as pictures that open in the editor or download as they are, and
 * links onward. The words come from the set's file in src/content/sets.
 */
export function SetPage({ set }: { set: TemplateSet }) {
  useTemplateFonts()
  const templates = templatesOf(set)
  const heading = headingOf(set)
  const related = set.related.map(setBySlug).filter((other) => other !== undefined && isLive(other.slug)) as TemplateSet[]
  return (
    <article className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <PageLink to="guides" className="flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" /> Guides
      </PageLink>
      <header className="mx-auto mt-6 max-w-4xl text-center sm:mt-10">
        <h1 className="text-[clamp(36px,5vw,60px)] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance">
          {heading}
        </h1>
        <svg aria-hidden viewBox="0 0 240 16" preserveAspectRatio="none" className="mx-auto -mt-0.5 h-3 w-36 sm:w-56">
          <path d="M4 11 Q85 2 147 7 T236 5" fill="none" stroke="#a9d3ec" strokeWidth="6" strokeLinecap="round" />
        </svg>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-balance text-muted sm:text-lg">{set.blurb}</p>
        <p className="mt-4 text-[13px] text-subtle">Free, no sign-up. Pick a design to edit it on a preview of your profile.</p>
      </header>

      <ul
        aria-label={heading}
        className={`mx-auto mt-10 grid gap-x-7 gap-y-9 sm:mt-14 sm:grid-cols-2 ${templates.length % 2 ? 'lg:grid-cols-3' : 'max-w-5xl'}`}
      >
        {templates.map((template, i) => (
          <li key={template.id}>
            <TemplateTile template={template} describe download eager={i < 3} />
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-16 max-w-2xl border-t border-line pt-10 sm:mt-24 [&_p]:text-base [&_p]:text-muted [&_ul]:text-base [&_ul]:text-muted [&_strong]:text-fg">
        <h2 className="text-[28px] leading-tight font-extrabold tracking-tight text-balance">{set.introTitle}</h2>
        {set.intro}
        <div className="[&>div]:mt-6 [&>div]:rounded-2xl [&>div]:p-6 [&>div]:ring-1 [&>div]:ring-line [&>div>h3]:mt-0">
          {set.more}
        </div>
      </div>

      <nav aria-labelledby="more-templates" className="mx-auto mt-20 max-w-4xl">
        <h2 id="more-templates" className="text-center text-[28px] leading-tight font-extrabold tracking-tight text-balance">
          More LinkedIn banner templates
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {related.map((other) => (
            <PageLink key={other.slug} to={setRoute(other.slug)} className={guideLink}>
              {headingOf(other)} <ArrowUpRight className="size-4 shrink-0 text-muted" />
            </PageLink>
          ))}
          <PageLink to="templates" className={guideLink}>
            All LinkedIn banner templates <ArrowUpRight className="size-4 shrink-0 text-muted" />
          </PageLink>
          <PageLink to="guide" className={guideLink}>
            LinkedIn banner size and safe zones <ArrowUpRight className="size-4 shrink-0 text-muted" />
          </PageLink>
        </div>
      </nav>
    </article>
  )
}
