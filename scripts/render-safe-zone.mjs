/**
 * Draws the safe-zone overlay the size guide offers for download and saves it
 * as public/linkedin-banner-safe-zone-1584x396.png: a transparent picture the
 * size of the banner, with the desktop and mobile photo circles and the line
 * the clear area starts at. The file is committed, so the site's build does not
 * need a browser.
 *
 *   node scripts/render-safe-zone.mjs
 *
 * No position is written here. The drawing is `SafeZoneOverlay` in
 * src/features/welcome/SizeGuideExtras.tsx, which takes the circles from AVATAR
 * in src/lib/constants.ts. Run this again whenever AVATAR or the drawing changes.
 *
 * Needs Playwright's browser once: `npx playwright install chromium-headless-shell`.
 */
import { rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))

// Its own cache, so it can run at the same time as the dev server or another script.
const cacheDir = `${root}node_modules/.vite-safe-zone-${process.pid}`
const server = await createServer({ root, cacheDir, logLevel: 'error', server: { hmr: false, strictPort: false } })
await server.listen()
const origin = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await chromium.launch()

// A page that exists only while this script runs: the drawing on nothing, in the site's font.
const pagePath = '/scripts/safe-zone.html'
const pageHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Safe-zone overlay</title>
    <style>body { margin: 0; background: transparent; }</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">
      import '@fontsource-variable/inter/wght.css'
      import { createElement } from 'react'
      import { createRoot } from 'react-dom/client'
      import { SafeZoneOverlay } from '/src/features/welcome/SizeGuideExtras.tsx'

      createRoot(document.getElementById('root')).render(createElement(SafeZoneOverlay))
      await document.fonts.load('600 22px "Inter Variable"')
      window.__drawn = true
    </script>
  </body>
</html>`

try {
  const { BANNER } = await server.ssrLoadModule('/src/lib/constants.ts')
  const out = `${root}public/linkedin-banner-safe-zone-${BANNER.width}x${BANNER.height}.png`

  const page = await browser.newPage({ viewport: { width: BANNER.width, height: BANNER.height }, deviceScaleFactor: 1 })
  page.on('pageerror', (error) => console.error(`page error: ${error.message}`))
  // Vite prepares the page as it would a file on disk, so the script in it can import from src.
  const html = await server.transformIndexHtml(pagePath, pageHtml)
  await page.route(`${origin}${pagePath}`, (route) => route.fulfill({ contentType: 'text/html', body: html }))
  await page.goto(`${origin}${pagePath}`)
  await page.waitForFunction(() => window.__drawn && document.querySelector('#root svg'), undefined, { timeout: 120_000 })

  const png = await page.locator('#root svg').screenshot({ omitBackground: true })
  // A PNG states its width and height at bytes 16 and 20, and whether it has transparency at byte 25.
  const [width, height, colourType] = [png.readUInt32BE(16), png.readUInt32BE(20), png[25]]
  if (width !== BANNER.width || height !== BANNER.height) throw new Error(`the overlay was drawn at ${width} x ${height}, not ${BANNER.width} x ${BANNER.height}`)
  if (colourType !== 6) throw new Error('the overlay was saved without transparency')
  await writeFile(out, png)
  console.log(`saved ${out} (${width} x ${height}, ${Math.round(png.length / 1024)} KB)`)
} finally {
  await browser.close()
  await server.close()
  await rm(cacheDir, { recursive: true, force: true })
}
