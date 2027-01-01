/**
 * The guides that are published. Everything under src/content is written and
 * tested whether or not it is listed here; a guide that is not listed is left
 * out of the build, the sitemap and every link, so it cannot be reached.
 *
 * To publish a guide, add its key and deploy. Keys:
 *
 *   'minimalist', 'backgrounds', 'nursing', ...   a template set's guide, /guides/<key>  (src/content/sets/<key>.tsx)
 *   'ideas'                                        /guides/linkedin-banner-ideas
 *   'image-sizes'                                  /guides/linkedin-image-sizes
 *   'size-guide-extras'                            the extra sections of /linkedin-banner-size
 *
 * This is about the guides only. A set's templates are in the app (the
 * templates page and the editor) whether or not its guide is published.
 *
 * The order of the template sets here is the order their guides are listed on /guides.
 * To see the unpublished pages while working on them: `npm run dev:all`.
 */
export const LIVE: readonly string[] = ['minimalist', 'backgrounds', 'nursing', 'tech', 'ideas']

const PREVIEW_ALL = import.meta.env.VITE_PREVIEW === 'all'

/** True in a preview of everything (`npm run dev:all`), where the order below is used instead of LIVE's. */
export const previewingAll = PREVIEW_ALL

export const isLive = (key: string): boolean => PREVIEW_ALL || LIVE.includes(key)
