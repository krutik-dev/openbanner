/**
 * Turns the single-page build into one static HTML file per address, so search
 * engines, AI crawlers and link previews (which often don't run JavaScript) get
 * the real page and the right tags. Runs after `vite build` and the SSR build
 * of src/entry-server.tsx; see the `build` script in package.json.
 *
 *   dist/index.html                  /                       prerendered, indexable
 *   dist/templates.html              /templates              prerendered, indexable
 *   dist/linkedin-banner-size.html   /linkedin-banner-size   prerendered, indexable
 *   dist/guides.html                 /guides                 prerendered, indexable
 *   dist/guides/<guide>.html         /guides/<guide>         prerendered, indexable: one per published guide
 *   dist/edit.html                   /edit                   app shell, noindex
 *   dist/404.html                    anything else           static, no JavaScript, noindex
 *   dist/sitemap.xml, dist/robots.txt
 *
 * Which pages exist is decided by src/content/live.ts; this script writes
 * whatever src/entry-server.tsx says is published.
 *
 * The site's address comes from SITE_URL, so a fork can deploy its own copy:
 *   SITE_URL=https://banners.example.com npm run build
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist/`
const ssrEntry = `${root}dist-ssr/entry-server.js`

const SITE_URL = (process.env.SITE_URL || 'https://openbanner.krutikpatel.dev').replace(/\/+$/, '')
if (!/^https?:\/\/[^/]+$/.test(SITE_URL)) throw new Error(`SITE_URL must be an origin like https://example.com, got "${SITE_URL}"`)

const { render, pages, PAGE_META, EDITOR_TITLE } = await import(ssrEntry)

const SITE_NAME = 'Openbanner'
const OG_IMAGE = { url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'Openbanner: design your LinkedIn banner on a preview of your profile' }
const url = (path) => `${SITE_URL}${path}`

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** JSON-LD inside a script tag: `<` is escaped so no string can close the tag. */
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const template = await readFile(`${dist}index.html`, 'utf8')

// Every page's text is set in Inter. Without a preload the browser finds the font
// only after it has read the stylesheet, paints in a fallback first, and the
// text moves when the font arrives. The file name carries a hash, so look it up.
const interFont = (await readdir(`${dist}assets`)).find((name) => /^inter-latin-wght-normal-[\w-]+\.woff2$/.test(name))
if (!interFont) throw new Error('prerender: the Inter latin font is missing from dist/assets, so it cannot be preloaded')
const fontPreload = `<link rel="preload" href="/assets/${interFont}" as="font" type="font/woff2" crossorigin />`

/** Replaces exactly one match, or fails the build: a silent miss would ship a page with the wrong tags. */
function replaceOnce(html, pattern, replacement, what) {
  const matches = html.match(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`))
  if (matches?.length !== 1) throw new Error(`prerender: expected one ${what} in dist/index.html, found ${matches?.length ?? 0}`)
  return html.replace(pattern, () => replacement)
}

function page({ title, description, head = [], body = '', scripts = true }) {
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`, '<title>')
  html = replaceOnce(html, /<meta\s+name="description"[\s\S]*?\/?>/, `<meta name="description" content="${escape(description)}" />`, 'meta description')
  html = replaceOnce(html, /<\/head>/, `  ${[fontPreload, ...head].join('\n    ')}\n  </head>`, '</head>')
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, 'root element')
  if (!scripts) {
    html = html.replace(/\s*<script type="module"[^>]*><\/script>/g, '').replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    html = html.replace(/\s*<!--[\s\S]*?-->\s*<script>[\s\S]*?<\/script>\s*<style>\[data-resuming\][^<]*<\/style>/, '')
  }
  return html
}

function socialTags({ title, description, path, type = 'website' }) {
  return [
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url(path)}" />`,
    `<meta property="og:image" content="${OG_IMAGE.url}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${escape(OG_IMAGE.alt)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
}

const published = pages(SITE_URL)

const files = {
  ...Object.fromEntries(
    published.map(({ file, path, title, description, type, structuredData, html }) => [
      file,
      page({
        title,
        description,
        head: [`<link rel="canonical" href="${url(path)}" />`, ...socialTags({ title, description, path, type }), ...(structuredData ? [jsonLd(structuredData)] : [])],
        body: html,
      }),
    ]),
  ),
  // The editor is an app screen with nothing to index. No canonical: a canonical
  // pointing elsewhere alongside noindex sends mixed signals.
  'edit.html': page({
    title: EDITOR_TITLE,
    description: PAGE_META.home.description,
    head: ['<meta name="robots" content="noindex" />', ...socialTags({ ...PAGE_META.home })],
  }),
  '404.html': page({
    title: `Page not found | ${SITE_NAME}`,
    description: PAGE_META.home.description,
    head: ['<meta name="robots" content="noindex" />'],
    body: render('notFound'),
    scripts: false,
  }),
  'sitemap.xml': [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...published.map(({ path, updated }) => `  <url><loc>${url(path)}</loc><lastmod>${updated}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n'),
  'robots.txt': ['User-agent: *', 'Allow: /', '', `Sitemap: ${url('/sitemap.xml')}`, ''].join('\n'),
}

for (const [name, content] of Object.entries(files)) {
  await mkdir(dirname(`${dist}${name}`), { recursive: true })
  await writeFile(`${dist}${name}`, content)
}
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log(`prerendered ${Object.keys(files).length} files for ${SITE_URL}`)
