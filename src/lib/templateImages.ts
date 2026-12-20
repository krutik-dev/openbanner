/**
 * How a template's picture is named. Kept apart from sets.ts so the render
 * script can name the pictures of one set without loading the others.
 */
const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

/** What one of a set's templates is called: "nursing LinkedIn banner template". */
export const nounOf = (set: { name: string; noun?: string }): string => set.noun ?? `${set.name.toLowerCase()} LinkedIn banner template`

/** What a general template is called. */
export const GENERAL_NOUN = 'LinkedIn banner template'

/** A template's id without its set's prefix: `nursing-ward` is `ward`. */
export const shortIdOf = (templateId: string, setSlug: string): string => (templateId.startsWith(`${setSlug}-`) ? templateId.slice(setSlug.length + 1) : templateId)

/** The file name, without its extension: `nursing-linkedin-banner-template-ward`. */
export const imageBase = (noun: string, shortId: string): string => `${slugify(noun)}-${shortId}`
