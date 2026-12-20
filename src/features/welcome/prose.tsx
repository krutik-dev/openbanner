import type { ReactNode } from 'react'

/**
 * The pieces long-form pages are written with (the guides, and the text of a
 * template set), so they all read as one site.
 */

/** For a link inside a sentence. Use with `PageLink` for a page of the site, or a plain `<a>` for another site. */
export const link = 'font-medium text-fg underline decoration-black/25 underline-offset-[3px] transition-colors hover:decoration-black/60'

/** The page's main heading. */
export function H1({ children }: { children: ReactNode }) {
  return <h1 className="text-[clamp(32px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance">{children}</h1>
}

/** A section heading. `id` is what a contents link points to. */
export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-6 text-[clamp(22px,2.6vw,28px)] leading-[1.2] font-extrabold tracking-[-0.025em] text-balance">
      {children}
    </h2>
  )
}

export function H3({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="mt-9 scroll-mt-6 text-[19px] leading-[1.3] font-bold tracking-[-0.015em] text-balance">
      {children}
    </h3>
  )
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[17px] leading-[1.7] text-pretty text-[#3d3c39]">{children}</p>
}

/** A bulleted list. Give it `<li>` children. */
export function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-pretty text-[#3d3c39] marker:text-black/30">{children}</ul>
}
