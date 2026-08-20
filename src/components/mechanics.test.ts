/**
 * The mechanics' own answer-key checks.
 *
 * The claims these tests hold up:
 * - The on-screen keyboard can type every typed Scribe answer in the shipped
 *   content (nights and proof bank). A target the board cannot produce would
 *   strand every learner without an OS Bengali keyboard.
 * - No keyboard key smuggles in a precomposed nukta codepoint or a non-NFC
 *   sequence; the grader normalizes, but the board must feed it honest input.
 * - The pending-audio fallback ("read by sound") can always find a roman
 *   reading: every dictation target word and every Ear correct answer in the
 *   nights exists in the ledger. If this breaks, a night silently loses its
 *   prompt the day someone renames a word.
 * - The Scribe's diff-to-misconception table only ever points at ids that
 *   exist in the registry, and fires on the confusions it claims to catch.
 */
import { describe, expect, it } from 'vitest'
import { bangla } from '@content/bangla'
import type { EarPayload, ScribePayload } from '@content/types'
import { KEYS, KEY_ROWS } from './Keyboard'
import { inferMisconception } from './Scribe'

const keyCodepoints = new Set<string>([...KEYS.flatMap((k) => [...k.value]), ' '])

function typedScribeTargets(): { where: string; target: string }[] {
  const out: { where: string; target: string }[] = []
  for (const night of bangla.nights)
    for (const block of night.blocks) {
      const m = block.mechanic
      if (m?.kind === 'scribe' && m.mode !== 'trace') out.push({ where: block.id, target: m.target })
    }
  for (const item of bangla.proofBank) {
    const p = item.payload as ScribePayload
    if (p.kind === 'scribe' && p.mode !== 'trace') out.push({ where: item.id, target: p.target })
  }
  return out
}

describe('the keyboard covers the content', () => {
  it('types every copy and dictation target in the nights and the proof bank', () => {
    const gaps: string[] = []
    for (const { where, target } of typedScribeTargets())
      for (const cp of target.normalize('NFC'))
        if (!keyCodepoints.has(cp)) gaps.push(`${where}: cannot type U+${cp.codePointAt(0)!.toString(16)} in "${target}"`)
    expect(gaps).toEqual([])
  })

  it('holds every key value in NFC with no precomposed nukta codepoints', () => {
    for (const k of KEYS) {
      expect(k.value.normalize('NFC')).toBe(k.value)
      /* The precomposed nukta codepoints, by escape, so an editor can never
         quietly normalize them into the sequences they exist to ban. */
      for (const banned of ['\u09DC', '\u09DD', '\u09DF'])
        expect(k.value.includes(banned)).toBe(false)
    }
  })

  it('lays the rows out in teaching order, nights ascending, joiner last', () => {
    const nights = KEY_ROWS.map((r) => r.night)
    const taught = nights.filter((n): n is number => n !== null)
    expect(taught).toEqual([...taught].sort((a, b) => a - b))
    expect(nights[nights.length - 1]).toBeNull()
  })

  it('marks exactly the combining signs as sign keys', () => {
    for (const k of KEYS) {
      const combining = /^[ঁ়া-্ৗ]+$/.test(k.value)
      expect(Boolean(k.sign)).toBe(combining)
    }
  })
})

describe('the read-by-sound fallback can always speak', () => {
  const byText = new Map(bangla.ledger.map((e) => [e.text.normalize('NFC'), e.roman]))

  it('finds a roman for every word of every dictation target in the nights', () => {
    const gaps: string[] = []
    for (const night of bangla.nights)
      for (const block of night.blocks) {
        const m = block.mechanic
        if (m?.kind !== 'scribe' || m.mode !== 'dictation') continue
        for (const word of m.target.trim().split(/\s+/))
          if (!byText.has(word.normalize('NFC'))) gaps.push(`${block.id}: "${word}" has no ledger roman`)
      }
    expect(gaps).toEqual([])
  })

  it('finds a roman for every Ear correct answer in the nights', () => {
    const gaps: string[] = []
    for (const night of bangla.nights)
      for (const block of night.blocks) {
        const m = block.mechanic
        if (m?.kind !== 'ear') continue
        const correct = (m as EarPayload).options.find((o) => o.correct)?.text ?? ''
        if (!byText.has(correct.normalize('NFC'))) gaps.push(`${block.id}: "${correct}" has no ledger roman`)
      }
    expect(gaps).toEqual([])
  })
})

describe('the diff-to-misconception table', () => {
  const registry = new Set(bangla.misconceptions.map((m) => m.id))

  it('names the confusions it claims to catch', () => {
    expect(inferMisconception('দি', 'দী')).toBe('bn.vowel-length-real')
    expect(inferMisconception('দু', 'দূ')).toBe('bn.vowel-length-real')
    expect(inferMisconception('জ', 'য')).toBe('bn.jo-by-ear')
    expect(inferMisconception('শ', 'স')).toBe('bn.sho-by-ear')
    expect(inferMisconception('ণ', 'ন')).toBe('bn.no-vs-murdhonno')
    expect(inferMisconception('নি', 'ই')).toBe('bn.kar-order-visual')
  })

  it('stays silent when the difference teaches nothing from the registry', () => {
    expect(inferMisconception('ক', 'ত')).toBeUndefined()
    expect(inferMisconception('ভ', 'ব')).toBeUndefined()
    expect(inferMisconception('মা', '(end)')).toBeUndefined()
  })

  it('only ever points at ids that exist in the registry', () => {
    /* Drive the table through every ordered pair of taught single letters
       and signs; whatever it returns must resolve. */
    const glyphs = bangla.ledger.map((e) => e.text.replace('◌', ''))
    for (const a of glyphs)
      for (const b of glyphs) {
        const id = inferMisconception(a, b)
        if (id !== undefined) expect(registry.has(id)).toBe(true)
      }
  })
})
