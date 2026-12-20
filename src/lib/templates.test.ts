import { describe, expect, it } from 'vitest'
import { ALL_TEMPLATES as TEMPLATES } from './sets'
import { GENERAL_TEMPLATES, personaOf, TEMPLATE_GROUPS } from './templates'

describe('personaOf', () => {
  it('fills every slot with placeholder copy when there is no profile', () => {
    expect(personaOf(null)).toEqual({
      name: 'Your Name',
      firstName: 'Your Name',
      tagline: 'What you do, in one line',
      tags: ['Your focus', 'Your craft'],
      company: undefined,
    })
  })

  it('treats a blank name and headline like no profile', () => {
    expect(personaOf({ name: '   ', headline: '' })).toEqual(personaOf(null))
  })

  it('splits a headline into a tagline and up to three tags', () => {
    const persona = personaOf({ name: 'Ada Lovelace', headline: 'Engineer at Analytical | Math · Poetry | Engines | Extra' })
    expect(persona.name).toBe('Ada Lovelace')
    expect(persona.firstName).toBe('Ada')
    expect(persona.tagline).toBe('Engineer at Analytical')
    expect(persona.tags).toEqual(['Math', 'Poetry', 'Engines'])
    expect(persona.company).toBe('Analytical')
  })

  it('drops placeholder tags once a single-clause headline is given', () => {
    expect(personaOf({ name: 'Ada', headline: 'Engineer' }).tags).toEqual([])
  })
})

describe('TEMPLATES', () => {
  it('describes every template in one sentence of its own', () => {
    const descriptions = TEMPLATES.map((t) => t.description)
    for (const d of descriptions) {
      expect(d).toMatch(/^[A-Z'].{30,140}\.$/)
      expect(d.slice(0, -1)).not.toMatch(/[.!?]\s/)
    }
    expect(new Set(descriptions).size).toBe(TEMPLATES.length)
  })

  it('puts every template in exactly one group, and leaves no group empty', () => {
    const grouped = TEMPLATE_GROUPS.flatMap((g) => TEMPLATES.filter((t) => t.lead === g.lead))
    expect(grouped).toHaveLength(TEMPLATES.length)
    for (const g of TEMPLATE_GROUPS) expect(TEMPLATES.some((t) => t.lead === g.lead)).toBe(true)
  })

  it('has general templates for every group but the text-free one, which only the sets fill', () => {
    for (const g of TEMPLATE_GROUPS) expect(GENERAL_TEMPLATES.some((t) => t.lead === g.lead)).toBe(g.lead !== 'none')
  })
})
