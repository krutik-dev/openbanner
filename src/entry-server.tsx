/**
 * Build-time rendering of the indexable pages, used by scripts/prerender.mjs.
 * The tree matches what App renders on the welcome screen, so the browser can
 * hydrate the HTML instead of replacing it.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Tooltip } from 'radix-ui'
import { Welcome, type Page } from '@/features/welcome/Welcome'
import { EDITOR_TITLE, metaOf, PAGE_META, publishedPages } from '@/lib/seo'
import { openGraphTypeOf, structuredDataOf } from '@/lib/structuredData'

export function render(page: Page): string {
  return renderToString(
    <StrictMode>
      <Tooltip.Provider delayDuration={350} skipDelayDuration={200}>
        <Welcome initialPage={page} />
      </Tooltip.Provider>
    </StrictMode>,
  )
}

/**
 * Every published page with what the build needs to write it: its address, the
 * file it is saved as (`/templates/nursing` is `templates/nursing.html`), its
 * tags and its HTML. `siteUrl` is the site's origin with no trailing slash.
 */
export function pages(siteUrl: string) {
  return publishedPages().map((page) => {
    const meta = metaOf(page)
    if (!meta) throw new Error(`"${page}" is published in src/content/live.ts but has not been written`)
    return {
      ...meta,
      file: meta.path === '/' ? 'index.html' : `${meta.path.slice(1)}.html`,
      type: openGraphTypeOf(page),
      structuredData: structuredDataOf(siteUrl, page),
      html: render(page),
    }
  })
}

export { EDITOR_TITLE, PAGE_META }
