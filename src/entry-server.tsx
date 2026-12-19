/**
 * Build-time rendering of the indexable pages, used by scripts/prerender.mjs.
 * The tree matches what App renders on the welcome screen, so the browser can
 * hydrate the HTML instead of replacing it.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Tooltip } from 'radix-ui'
import { Welcome, type Page } from '@/features/welcome/Welcome'
import { EDITOR_TITLE, PAGE_META } from '@/lib/seo'

export function render(page: Page): string {
  return renderToString(
    <StrictMode>
      <Tooltip.Provider delayDuration={350} skipDelayDuration={200}>
        <Welcome initialPage={page} />
      </Tooltip.Provider>
    </StrictMode>,
  )
}

export { EDITOR_TITLE, PAGE_META }
export { guideStructuredData, homeStructuredData } from '@/lib/structuredData'
