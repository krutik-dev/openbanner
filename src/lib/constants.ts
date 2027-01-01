import type { Device } from './types'

export const APP_NAME = 'Openbanner'

/** The public source repository. */
export const REPO_URL = 'https://github.com/krutik-dev/openbanner'

/**
 * Who made it. `id` is how krutikpatel.dev names the person in its own structured
 * data, so search engines read the two sites as one person's work.
 */
export const MAKER = { name: 'Krutik Patel', url: 'https://krutikpatel.dev/', id: 'https://krutikpatel.dev/#person' } as const

/** LinkedIn's own page for the cover image specification. */
export const LINKEDIN_SPEC_URL = 'https://www.linkedin.com/help/linkedin/answer/a568217/add-or-change-the-background-photo-on-your-profile'

/** LinkedIn's own page for company page image sizes, the cover image among them. */
export const LINKEDIN_PAGE_SPEC_URL = 'https://www.linkedin.com/help/linkedin/answer/a563309'

/** LinkedIn's recommended personal banner size. */
export const BANNER = { width: 1584, height: 396 } as const

/**
 * Where the profile photo sits over the banner, in banner pixels (bounding box
 * of the circle including its border ring). LinkedIn does not publish these, so
 * they are measured approximations of the current web and mobile layouts.
 */
export const AVATAR: Record<Device, { x: number; y: number; d: number; ring: number }> = {
  desktop: { x: 47, y: 175, d: 315, ring: 8 },
  mobile: { x: 64, y: 186, d: 424, ring: 12 },
}
