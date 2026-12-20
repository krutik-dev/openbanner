/**
 * The pages that are published. Everything under src/content is written and
 * tested whether or not it is listed here; a page that is not listed is left
 * out of the build, the sitemap and every link, so it cannot be reached.
 *
 * To publish a page, add its key and deploy. Keys:
 *
 *   'minimalist', 'backgrounds', 'nursing', ...   a template set, /templates/<key>  (src/content/sets/<key>.tsx)
 *   'ideas'                                        /linkedin-banner-ideas
 *   'image-sizes'                                  /linkedin-image-sizes
 *   'size-guide-extras'                            the extra sections of /linkedin-banner-size
 *
 * The order of the template sets here is the order they are listed on the site.
 * To see the unpublished pages while working on them: `npm run dev:all`.
 */
export const LIVE: readonly string[] = ['minimalist']

const PREVIEW_ALL = import.meta.env.VITE_PREVIEW === 'all'

/** True in a preview of everything (`npm run dev:all`), where the order below is used instead of LIVE's. */
export const previewingAll = PREVIEW_ALL

export const isLive = (key: string): boolean => PREVIEW_ALL || LIVE.includes(key)
