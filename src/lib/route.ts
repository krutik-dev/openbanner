import { isLive } from '@/content/live'

/**
 * The app's addresses. The landing page, the templates page and the editor are
 * the app; everything written to be read is a guide. The guides are listed at
 * /guides and live under it, each template set's guide at /guides/<slug>. The
 * size guide keeps the address it was first published at. The editor lives at
 * `/edit`, so browser Back leaves the editor for the page the visitor came
 * from. Each address is built into its own HTML file (scripts/prerender.mjs),
 * and any other path is a 404.
 *
 * The banner ideas guide, the image sizes guide and the template set guides
 * exist only once they are published (src/content/live.ts).
 */
type FixedRoute = 'home' | 'templates' | 'guides' | 'guide' | 'ideas' | 'image-sizes' | 'editor'
export type Route = FixedRoute | `set:${string}`

const PATHS: Record<FixedRoute, string> = {
  home: '/',
  templates: '/templates',
  guides: '/guides',
  guide: '/linkedin-banner-size',
  ideas: '/guides/linkedin-banner-ideas',
  'image-sizes': '/guides/linkedin-image-sizes',
  editor: '/edit',
}

/** Fixed routes that exist only once published. */
const GATED: ReadonlySet<Route> = new Set(['ideas', 'image-sizes'])

export const setRoute = (slug: string): `set:${string}` => `set:${slug}`
export const setOf = (route: string): string | undefined => (route.startsWith('set:') ? route.slice(4) : undefined)

export function routeOf(path: string = location.pathname): Route {
  const clean = path.replace(/\/+$/, '') || '/'
  for (const route of Object.keys(PATHS) as FixedRoute[]) if (PATHS[route] === clean && (!GATED.has(route) || isLive(route))) return route
  const set = clean.match(/^\/guides\/([a-z0-9-]+)$/)?.[1]
  return set && isLive(set) ? setRoute(set) : 'home'
}

export function pathOf(route: Route): string {
  const set = setOf(route)
  return set ? `/guides/${set}` : PATHS[route as FixedRoute]
}

/** Puts `route` in the address bar. Does nothing if it is already there, so repeated clicks don't pile up Back steps. */
export function navigate(route: Route, { replace = false }: { replace?: boolean } = {}): void {
  if (routeOf() === route) return
  if (replace) history.replaceState(null, '', pathOf(route))
  else history.pushState(null, '', pathOf(route))
}

/** True for clicks that should keep the browser's own link behaviour (new tab, new window, download). */
export function isModifiedClick(e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number }): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0
}
