import { ArrowLeft } from 'lucide-react'
import { isLive } from '@/content/live'
import { setRoute } from '@/lib/route'
import { headingOf, setBySlug, templatesOf, type TemplateSet } from '@/lib/sets'
import { H1, H2, link, P } from './prose'
import { TemplateTile, useTemplateFonts } from './Sections'
import { PageLink } from './shared'

/**
 * The page of one template set, at /templates/<slug>: what the set is for, its
 * templates as pictures that open in the editor or download as they are, and
 * links onward. The words come from the set's file in src/content/sets.
 */
export function SetPage({ set }: { set: TemplateSet }) {
  useTemplateFonts()
  const templates = templatesOf(set)
  const related = set.related.map(setBySlug).filter((other) => other !== undefined && isLive(other.slug)) as TemplateSet[]
  return (
    <article className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <PageLink to="templates" className="flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" /> All templates
      </PageLink>
      <div className="mt-6 max-w-3xl">
        <H1>{headingOf(set)}</H1>
        {set.intro}
      </div>

      <ul aria-label={headingOf(set)} className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template, i) => (
          <li key={template.id}>
            <TemplateTile template={template} describe download eager={i < 3} />
          </li>
        ))}
      </ul>

      <div className="max-w-3xl">
        {set.more}
        <H2 id="more-templates">More LinkedIn banner templates</H2>
        <P>
          {related.map((other) => (
            <span key={other.slug}>
              <PageLink to={setRoute(other.slug)} className={link}>
                {headingOf(other)}
              </PageLink>
              {' · '}
            </span>
          ))}
          <PageLink to="templates" className={link}>
            All LinkedIn banner templates
          </PageLink>
          {' · '}
          <PageLink to="guide" className={link}>
            LinkedIn banner size and safe zones
          </PageLink>
        </P>
      </div>
    </article>
  )
}
