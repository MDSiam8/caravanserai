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
/* ReviewBlock pulls in the persisted progress store; the in-memory
   localStorage must exist before that module evaluates. */
import '@/state/test-localstorage'
import { describe, expect, it } from 'vitest'
import { bangla } from '@content/bangla'
import type { EarPayload, ScribePayload } from '@content/types'
import { resolveAudio } from '@/state/audio'
import type { StarState } from '@/state/progress'
import { KEYS, KEY_ROWS } from './Keyboard'
import { readTimer, shuffled } from './Ear'
import { pickReview } from './ReviewBlock'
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

describe("the Ear's round shuffle", () => {
  it('always deals a valid permutation', () => {
    for (const count of [2, 3, 4, 5])
      for (let round = 0; round < 40; round++)
        expect([...shuffled(count, round)].sort((a, b) => a - b)).toEqual(
          Array.from({ length: count }, (_, i) => i)
        )
  })

  it('is deterministic: the same round always gets the same order', () => {
    for (const count of [3, 4])
      for (let round = 0; round < 40; round++)
        expect(shuffled(count, round)).toEqual(shuffled(count, round))
  })

  it('never deals adjacent rounds the same order for 3 options', () => {
    /* The old shuffle overflowed 2^53 and dealt EVERY round [2,0,1], so a
       learner could ride one remembered position through the whole run. */
    for (let round = 1; round < 100; round++)
      expect(shuffled(3, round)).not.toEqual(shuffled(3, round - 1))
  })

  it('never deals adjacent rounds the same order for 4 options', () => {
    for (let round = 1; round < 100; round++)
      expect(shuffled(4, round)).not.toEqual(shuffled(4, round - 1))
  })

  it('actually varies the order across rounds (not one alternating pair)', () => {
    const seen = new Set(Array.from({ length: 24 }, (_, r) => shuffled(4, r).join(',')))
    expect(seen.size).toBeGreaterThan(4)
  })
})

describe('the timed clock (pure timer math)', () => {
  it('counts whole seconds down and reports elapsed honestly', () => {
    const t0 = 1_000_000
    expect(readTimer(10, t0, t0)).toEqual({ secondsLeft: 10, overtime: false, elapsedMs: 0 })
    expect(readTimer(10, t0, t0 + 100)).toEqual({ secondsLeft: 10, overtime: false, elapsedMs: 100 })
    expect(readTimer(10, t0, t0 + 1000)).toEqual({ secondsLeft: 9, overtime: false, elapsedMs: 1000 })
    expect(readTimer(10, t0, t0 + 9999)).toEqual({ secondsLeft: 1, overtime: false, elapsedMs: 9999 })
  })

  it('turns overtime exactly at zero and never goes negative', () => {
    const t0 = 5_000
    expect(readTimer(10, t0, t0 + 10_000)).toEqual({ secondsLeft: 0, overtime: true, elapsedMs: 10_000 })
    expect(readTimer(10, t0, t0 + 60_000)).toEqual({ secondsLeft: 0, overtime: true, elapsedMs: 60_000 })
  })

  it('clamps a clock skew before the start to zero elapsed', () => {
    expect(readTimer(10, 5_000, 4_000)).toEqual({ secondsLeft: 10, overtime: false, elapsedMs: 0 })
  })
})

describe('the one audio resolver', () => {
  const fakeBlob = new Blob(['own-voice-bytes'], { type: 'audio/webm' })

  it('resolves a string to the shipped asset path', async () => {
    await expect(resolveAudio('bn-n01-mon')).resolves.toEqual({ kind: 'asset', src: 'audio/bn-n01-mon.mp3' })
  })

  it('resolves a declared-pending reference to pending', async () => {
    await expect(resolveAudio({ pending: true })).resolves.toEqual({ kind: 'pending' })
  })

  it('resolves a seed to the learner\'s own stored blob', async () => {
    const asked: string[] = []
    const r = await resolveAudio({ seed: 'echo-n01' }, async (id) => {
      asked.push(id)
      return fakeBlob
    })
    expect(asked).toEqual(['echo-n01'])
    expect(r).toEqual({ kind: 'seed', blob: fakeBlob })
  })

  it('resolves an absent or empty seed recording to seed-missing, never an error', async () => {
    await expect(resolveAudio({ seed: 'never-recorded' }, async () => null)).resolves.toEqual({
      kind: 'seed-missing',
    })
    await expect(resolveAudio({ seed: 'empty' }, async () => new Blob([]))).resolves.toEqual({
      kind: 'seed-missing',
    })
    await expect(
      resolveAudio({ seed: 'evicted' }, async () => {
        throw new Error('store gone')
      })
    ).resolves.toEqual({ kind: 'seed-missing' })
  })
})

describe('the review queue', () => {
  const star = (lastReview: string, intervalDays: number): StarState => ({
    litAt: lastReview,
    verification: 'machine',
    lastReview,
    intervalDays,
  })
  const now = Date.parse('2026-08-21T00:00:00Z')
  const daysAgo = (d: number) => new Date(now - d * 24 * 60 * 60 * 1000).toISOString()

  it('puts overdue stars first, most overdue first, and honors the count', () => {
    const stars = {
      fresh: star(daysAgo(0), 7), // due in 7 days
      'long-overdue': star(daysAgo(30), 3), // 27 days past due
      'just-overdue': star(daysAgo(2), 1), // 1 day past due
    }
    expect(pickReview(stars, 3, now)).toEqual(['long-overdue', 'just-overdue', 'fresh'])
    expect(pickReview(stars, 2, now)).toEqual(['long-overdue', 'just-overdue'])
    expect(pickReview(stars, 1, now)).toEqual(['long-overdue'])
  })

  it('fills spare room with not-yet-due stars, soonest due first', () => {
    const stars = {
      'due-later': star(daysAgo(0), 16),
      'due-soon': star(daysAgo(2), 3),
    }
    expect(pickReview(stars, 5, now)).toEqual(['due-soon', 'due-later'])
  })

  it('is empty for no stars or a zero count', () => {
    expect(pickReview(undefined, 3, now)).toEqual([])
    expect(pickReview({}, 3, now)).toEqual([])
    expect(pickReview({ a: star(daysAgo(9), 1) }, 0, now)).toEqual([])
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
