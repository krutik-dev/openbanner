import { isLive } from '@/content/live'

/**
 * The app's addresses. The landing page, the templates page and the guides
 * each have a fixed address, and each template set lives at /templates/<slug>.
 * The editor lives at `/edit`, so browser Back leaves the editor for the page
 * the visitor came from. Each address is built into its own HTML file
 * (scripts/prerender.mjs), and any other path is a 404.
 *
 * The banner ideas guide, the image sizes guide and the template sets exist
 * only once they are published (src/content/live.ts).
 */
type FixedRoute = 'home' | 'templates' | 'guide' | 'ideas' | 'image-sizes' | 'editor'
export type Route = FixedRoute | `set:${string}`

const PATHS: Record<FixedRoute, string> = {
  home: '/',
  templates: '/templates',
  guide: '/linkedin-banner-size',
  ideas: '/linkedin-banner-ideas',
  'image-sizes': '/linkedin-image-sizes',
  editor: '/edit',
}

/** Fixed routes that exist only once published. */
const GATED: ReadonlySet<Route> = new Set(['ideas', 'image-sizes'])

export const setRoute = (slug: string): `set:${string}` => `set:${slug}`
export const setOf = (route: string): string | undefined => (route.startsWith('set:') ? route.slice(4) : undefined)

export function routeOf(path: string = location.pathname): Route {
  const clean = path.replace(/\/+$/, '') || '/'
  const set = clean.match(/^\/templates\/([a-z0-9-]+)$/)?.[1]
  if (set) return isLive(set) ? setRoute(set) : 'home'
  for (const route of Object.keys(PATHS) as FixedRoute[]) if (PATHS[route] === clean && (!GATED.has(route) || isLive(route))) return route
  return 'home'
}

export function pathOf(route: Route): string {
  const set = setOf(route)
  return set ? `/templates/${set}` : PATHS[route as FixedRoute]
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
