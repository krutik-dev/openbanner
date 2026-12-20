/**
 * Draws the templates and saves each as a picture: a 1584 x 396 JPG (what
 * "Download as is" gives) and a half-size WebP (what the galleries show).
 * JPG, because the grain on many templates makes a PNG over a megabyte.
 * The pictures are kept in public/banners and committed, so the site's build
 * does not need a browser. Run this again whenever a template changes.
 *
 *   npm run render                              every template, into public/banners
 *   npm run render -- --set nursing             one set (or "general"), loading only that set's file
 *   npm run render -- --set nursing --out DIR   somewhere else, to look at a set while working on it
 *
 * It also prints warnings: text behind the profile photo, text off the banner,
 * a font or icon the app does not have. It exits with an error if there are any.
 *
 * Needs Playwright's browser once: `npx playwright install chromium-headless-shell`.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const args = process.argv.slice(2)
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const set = option('--set')
const out = resolve(option('--out') ?? `${root}public/banners`)

// Its own cache, so several runs at once do not rebuild each other's dependencies.
const cacheDir = `${root}node_modules/.vite-render-${process.pid}`
const server = await createServer({ root, cacheDir, logLevel: 'error', server: { hmr: false, strictPort: false } })
await server.listen()
const origin = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await chromium.launch()

let failed = false
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
  page.on('pageerror', (error) => console.error(`page error: ${error.message}`))
  await page.goto(`${origin}/scripts/render.html${set ? `?set=${encodeURIComponent(set)}` : ''}`)
  await page.waitForFunction(() => window.__rendered, undefined, { timeout: 120_000 })
  const { files, warnings, error } = await page.evaluate(() => window.__rendered)
  if (error) throw new Error(error)

  await mkdir(out, { recursive: true })
  for (const file of files) {
    const { jpg, webp, width, height } = await page.evaluate((name) => {
      const canvas = document.querySelector(`[data-file="${name}"] canvas`)
      const half = document.createElement('canvas')
      half.width = canvas.width / 2
      half.height = canvas.height / 2
      const ctx = half.getContext('2d')
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(canvas, 0, 0, half.width, half.height)
      return { jpg: canvas.toDataURL('image/jpeg', 0.92), webp: half.toDataURL('image/webp', 0.86), width: canvas.width, height: canvas.height }
    }, file)
    if (width !== 1584 || height !== 396) throw new Error(`${file} was drawn at ${width} x ${height}, not 1584 x 396`)
    const bytes = (dataUrl) => Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64')
    await writeFile(`${out}/${file}.jpg`, bytes(jpg))
    await writeFile(`${out}/${file}.webp`, bytes(webp))
  }
  console.log(`saved ${files.length} templates (${files.length * 2} files) to ${out}`)
  if (warnings.length) {
    failed = true
    console.error(`\n${warnings.length} warning${warnings.length === 1 ? '' : 's'}:\n${warnings.map((w) => `  ${w}`).join('\n')}`)
  }
} finally {
  await browser.close()
  await server.close()
  await rm(cacheDir, { recursive: true, force: true })
}
process.exit(failed ? 1 : 0)
