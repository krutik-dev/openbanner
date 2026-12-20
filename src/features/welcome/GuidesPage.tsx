import { ArrowRight } from 'lucide-react'
import { isLive } from '@/content/live'
import { BANNER } from '@/lib/constants'
import { setRoute, type Route } from '@/lib/route'
import { headingOf, imageOf, SETS, templatesOf } from '@/lib/sets'
import { PageLink } from './shared'

interface Entry {
  to: Exclude<Route, 'editor'>
  title: string
  blurb: string
  /** A banner-shaped picture for the card. */
  image: string
}

/** The written guides that are published: the size guide first. */
function written(): Entry[] {
  const all: (Entry & { live: boolean })[] = [
    {
      to: 'guide',
      title: 'LinkedIn banner size and safe zones',
      blurb: 'The exact dimensions, and what your profile photo covers on desktop and on mobile.',
      image: '/linkedin-banner-safe-zone-1584x396.png',
      live: true,
    },
    {
      to: 'ideas',
      title: 'LinkedIn banner ideas',
      blurb: 'What to put on your banner and what to leave off, with an example of each to open and edit.',
      image: '/banners/linkedin-banner-template-editorial.webp',
      live: isLive('ideas'),
    },
    {
      to: 'image-sizes',
      title: 'LinkedIn image sizes',
      blurb: 'Every LinkedIn image size in one table, each read from LinkedIn Help.',
      image: '/banners/linkedin-banner-template-blueprint.webp',
      live: isLive('image-sizes'),
    },
  ]
  return all.filter((entry) => entry.live).map(({ live: _live, ...entry }) => entry)
}

/** One guide for each kind of banner: a profession or a style, with the templates made for it. */
const types = (): Entry[] =>
  SETS.map((set) => ({ to: setRoute(set.slug), title: headingOf(set), blurb: set.blurb, image: imageOf(templatesOf(set)[0]).thumb }))

const sectionTitle = 'text-[clamp(22px,2.6vw,28px)] leading-[1.2] font-extrabold tracking-[-0.03em]'

function Cards({ entries }: { entries: Entry[] }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((entry) => (
        <li key={entry.to}>
          <PageLink
            to={entry.to}
            className="group flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgb(0_0_0/0.07)] transition-[box-shadow,transform] duration-200 outline-none hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(0_0_0/0.1),0_16px_32px_-16px_rgb(0_0_0/0.25)] focus-visible:shadow-[0_0_0_2px_var(--color-accent)]"
          >
            <img
              src={entry.image}
              alt=""
              width={BANNER.width / 2}
              height={BANNER.height / 2}
              decoding="async"
              className="block h-auto w-full rounded-lg shadow-[0_0_0_1px_rgb(0_0_0/0.07)]"
            />
            <span className="mt-4 flex items-start justify-between gap-3 text-[15px] leading-snug font-semibold text-fg">
              {entry.title}
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-fg" />
            </span>
            <span className="mt-1.5 text-[13px] leading-relaxed text-pretty text-muted">{entry.blurb}</span>
          </PageLink>
        </li>
      ))}
    </ul>
  )
}

/**
 * /guides: everything on the site that is written to be read, one card each,
 * in two sections: the types of banner, and how to size and plan one.
 */
export function GuidesPage() {
  const kinds = types()
  return (
    <section className="mx-auto max-w-6xl px-4 pt-[clamp(24px,5vh,56px)] sm:px-6">
      <div className="text-center">
        <h1 className="text-[clamp(34px,4.6vw,56px)] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance">LinkedIn banner guides</h1>
        <p className="mx-auto mt-4 max-w-[32rem] text-[17px] leading-relaxed text-pretty text-muted">
          Sizes, safe zones and templates by profession and style, for when you want to read before you design.
        </p>
      </div>
      {kinds.length > 0 && (
        <section aria-labelledby="guides-types" className="mt-14">
          <h2 id="guides-types" className={sectionTitle}>
            Types of banners
          </h2>
          <Cards entries={kinds} />
        </section>
      )}
      <section aria-labelledby="guides-size" className="mt-14">
        <h2 id="guides-size" className={sectionTitle}>
          Size and planning
        </h2>
        <Cards entries={written()} />
      </section>
    </section>
  )
}
