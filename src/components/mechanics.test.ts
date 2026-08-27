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
import { benchModel, reduceBench, strike } from './Bench'
import { readGauntletClock, streakOf, tallyGauntlet } from './Gauntlet'
import { compareRung, readLadderBaseline, writeLadderBaseline } from './Ladder'
import { huntVerdict } from './ErrorHunt'
import { canReveal, freshTarget, gradeRecall } from './Recall'
import { appendReplyLine, nightIdFromHash, settleReply } from './Reply'
import { useLangProgress } from '@/state/progress'
import type { ErrorHuntPayload } from '@content/types'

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

/* ── The Bench ───────────────────────────────────────────────────────── */

describe('the Bench strike (grading through the one grader)', () => {
  /* মাছ (fish): the a-kar sort merges with the ম sort into one cluster,
     which is exactly the case the slot mapping must survive. */
  const sorts = ['ম', 'া', 'ি', 'ছ']

  it('passes an assemble strike whose seated sequence matches the target', () => {
    const r = strike('মাছ', sorts, [0, 1, 3])
    expect(r.pass).toBe(true)
    expect(r.verdict.firstDiff).toBe(-1)
  })

  it('passes a forge strike the same way: grading never depends on the mode', () => {
    /* Forge shows no model; the strike is the same sequence judgement. */
    expect(strike('দিন', ['দ', 'ি', 'ন'], [0, 1, 2]).pass).toBe(true)
  })

  it('fails a wrong seating and blames the diverging slot from firstDiff', () => {
    /* Seated মিছ against মাছ: cluster 0 differs, and inside that cluster
       the wrong sort is the kar in slot 2, not the base in slot 1. */
    const r = strike('মাছ', sorts, [0, 2, 3])
    expect(r.pass).toBe(false)
    expect(r.verdict.firstDiff).toBe(0)
    expect(r.slot).toBe(1)
    expect(r.feedback).toContain('slot 2')
    expect(r.feedback).toContain('মা')
  })

  it('teaches plainly when the stick stops early', () => {
    const r = strike('মাছ', sorts, [0, 1])
    expect(r.pass).toBe(false)
    expect(r.slot).toBeNull()
    expect(r.feedback).toContain('ছ')
  })

  it('names the extra sort when the stick runs past the word', () => {
    const s2 = ['ম', 'া', 'ছ', 'দ']
    const r = strike('মাছ', s2, [0, 1, 2, 3])
    expect(r.pass).toBe(false)
    expect(r.slot).toBe(3)
    expect(r.feedback).toContain('slot 4')
    expect(r.feedback).toContain('দ')
  })
})

describe('the Bench pointer model', () => {
  it('seats a sort on a plain tap: pointerup acts, the synthesized click is swallowed', () => {
    let m = benchModel(['ক', 'া'])
    m = reduceBench(m, { type: 'pointerdown', pointerId: 5, sortIdx: 0, x: 10, y: 10 })
    /* A finger wobble under the slop is still a tap. */
    m = reduceBench(m, { type: 'pointermove', pointerId: 5, x: 13, y: 11 })
    m = reduceBench(m, { type: 'pointerup', pointerId: 5, drop: 'off' })
    expect(m.seated).toEqual([0])
    expect(m.tray).toEqual([1])
    expect(m.swallowClick).toBe(true)
    /* The browser's synthesized click lands somewhere; it must do nothing. */
    const afterClick = reduceBench(m, { type: 'clickSort', sortIdx: 1 })
    expect(afterClick.seated).toEqual([0])
    expect(afterClick.swallowClick).toBe(false)
    /* A real keyboard click afterwards still works. */
    const kb = reduceBench(afterClick, { type: 'clickSort', sortIdx: 1 })
    expect(kb.seated).toEqual([0, 1])
  })

  it('drags a sort into a slot and swallows the click the drag synthesizes', () => {
    let m = benchModel(['ক', 'া', 'ন'])
    m = reduceBench(m, { type: 'clickSort', sortIdx: 2 }) /* seated: [ন] */
    m = reduceBench(m, { type: 'pointerdown', pointerId: 7, sortIdx: 0, x: 0, y: 0 })
    m = reduceBench(m, { type: 'pointermove', pointerId: 7, x: 30, y: 0 })
    expect(m.session?.dragging).toBe(true)
    m = reduceBench(m, { type: 'pointerup', pointerId: 7, drop: 0 })
    expect(m.seated).toEqual([0, 2])
    /* The synthesized click lifts over a seated chip; it must not unseat it. */
    const afterClick = reduceBench(m, { type: 'tapSeated', position: 0 })
    expect(afterClick.seated).toEqual([0, 2])
  })

  it('cancels cleanly when a drag drops off-target, and seating is idempotent', () => {
    let m = benchModel(['ক', 'ন'])
    m = reduceBench(m, { type: 'pointerdown', pointerId: 3, sortIdx: 1, x: 0, y: 0 })
    m = reduceBench(m, { type: 'pointermove', pointerId: 3, x: 50, y: 50 })
    m = reduceBench(m, { type: 'pointerup', pointerId: 3, drop: 'off' })
    expect(m.seated).toEqual([])
    expect(m.tray).toEqual([0, 1])
    /* Seating an already-seated sort is a no-op, never a duplicate. */
    let n = reduceBench(m, { type: 'clickSort', sortIdx: 0 })
    n = reduceBench(n, { type: 'clickSort', sortIdx: 0 })
    n = reduceBench(n, { type: 'clickSort', sortIdx: 0 })
    expect(n.seated).toEqual([0])
    expect(n.tray).toEqual([1])
  })

  it('lifts a seated sort back to the drawer on a seated tap', () => {
    let m = benchModel(['ক', 'ন'])
    m = reduceBench(m, { type: 'clickSort', sortIdx: 1 })
    m = reduceBench(m, { type: 'clickSort', sortIdx: 0 })
    expect(m.seated).toEqual([1, 0])
    m = reduceBench(m, { type: 'tapSeated', position: 0 })
    expect(m.seated).toEqual([0])
    expect(m.tray).toEqual([1])
  })
})

/* ── The Gauntlet ────────────────────────────────────────────────────── */

describe('the Gauntlet clock and tally', () => {
  const t0 = 100_000

  it('counts the window down while the round is live', () => {
    expect(readGauntletClock(5, t0, 0, null, t0 + 2000)).toEqual({
      secondsLeft: 3,
      overtime: false,
      elapsedMs: 2000,
    })
  })

  it('freezes while feedback is open: teaching never burns the window', () => {
    const atFreeze = readGauntletClock(5, t0, 0, t0 + 2000, t0 + 2000)
    /* Thirty seconds of reading later, the clock has not moved. */
    const muchLater = readGauntletClock(5, t0, 0, t0 + 2000, t0 + 32_000)
    expect(muchLater).toEqual(atFreeze)
    expect(muchLater.overtime).toBe(false)
  })

  it('credits frozen time back on resume', () => {
    expect(readGauntletClock(5, t0, 30_000, null, t0 + 32_500)).toEqual({
      secondsLeft: 3,
      overtime: false,
      elapsedMs: 2500,
    })
  })

  it('tallies rounds correct over total with the per-miss misconception ids', () => {
    expect(tallyGauntlet([])).toEqual({ correct: 0, total: 0, missIds: [] })
    expect(
      tallyGauntlet([
        { correct: true },
        { correct: false, misconceptionId: 'bn.jo-by-ear' },
        { correct: false } /* a timeout miss carries no id */,
        { correct: true, misconceptionId: 'bn.never-counted' },
      ])
    ).toEqual({ correct: 2, total: 4, missIds: ['bn.jo-by-ear'] })
  })

  it('shows the streak honestly: consecutive correct at the tail only', () => {
    expect(streakOf([])).toBe(0)
    expect(streakOf([{ correct: false }, { correct: true }, { correct: true }])).toBe(2)
    expect(streakOf([{ correct: true }, { correct: false }])).toBe(0)
  })
})

/* ── The Ladder ──────────────────────────────────────────────────────── */

describe('the Ladder baseline and rung comparison', () => {
  it('persists a baseline under trackId:blockId in the progress store', () => {
    /* zustand v5 persist reads window.localStorage, which this Node test
       environment does not have, so the middleware no-ops here (api.persist
       is absent) and the serialization leg runs only in the browser. What
       IS provable here: the baseline lands in the persisted store's state,
       the exact object the middleware snapshots, under the pinned key. */
    writeLadderBaseline('bn', 'bn-n09-b4', 41.2)
    expect(readLadderBaseline('bn', 'bn-n09-b4')).toBe(41.2)
    expect(useLangProgress.getState().ladderBaselines['bn:bn-n09-b4']).toBe(41.2)
  })

  it('keeps the FIRST timing as the baseline: later writes never replace it', () => {
    /* Racing yesterday's you only means something if yesterday's you stays
       on record; the store enforces it and the Ladder leans on it. */
    writeLadderBaseline('bn', 'bn-n09-b4', 12.0)
    expect(readLadderBaseline('bn', 'bn-n09-b4')).toBe(41.2)
  })

  it('keeps baselines apart by block id and never touches the rest of the store', () => {
    writeLadderBaseline('bn', 'bn-n10-b2', 39.0)
    expect(readLadderBaseline('bn', 'bn-n09-b4')).toBe(41.2)
    expect(readLadderBaseline('bn', 'bn-n10-b2')).toBe(39.0)
    expect(readLadderBaseline('bn', 'bn-never-run')).toBeUndefined()
    const s = useLangProgress.getState()
    expect(typeof s.stars).toBe('object')
    expect(typeof s.nights).toBe('object')
  })

  it('compares a rung to the baseline as plain arithmetic, in seconds', () => {
    expect(compareRung(41.2, 36.0)).toEqual({ delta: 41.2 - 36.0, faster: true })
    expect(compareRung(41.2, 44.1)).toEqual({ delta: 41.2 - 44.1, faster: false })
    expect(compareRung(41.2, 41.2)).toEqual({ delta: 0, faster: false })
  })
})

/* ── The Error Hunt ──────────────────────────────────────────────────── */

describe('the Error Hunt verdicts', () => {
  const payload = {
    kind: 'errorhunt',
    words: ['দিন', 'রাত', 'মাচ'],
    wrongIndex: 2,
    correctForm: 'মাছ',
    misconceptionId: 'bn.sho-by-ear',
    feedback: 'চ is cho and ছ is chho; the fish word breathes, so it takes ছ.',
  } as ErrorHuntPayload

  it('hands the authored misconception teaching to the correct find', () => {
    const v = huntVerdict(payload, 2)
    expect(v.found).toBe(true)
    expect(v.message).toBe(payload.feedback)
  })

  it('teaches why a rightly spelled word is right on a wrong tap, without spoiling the hunt', () => {
    const v = huntVerdict(payload, 0)
    expect(v.found).toBe(false)
    expect(v.message).toContain('দিন')
    expect(v.message).not.toContain('মাছ')
  })
})

/* ── Recall (Yesterday's Ink) ────────────────────────────────────────── */

describe('the Recall reveal gate and grading', () => {
  it('never reveals before a real attempt, and only reveals once', () => {
    expect(canReveal(freshTarget())).toBe(false)
    expect(canReveal({ attempts: 1, revealed: false, passed: false })).toBe(true)
    expect(canReveal({ attempts: 1, revealed: true, passed: false })).toBe(false)
    expect(canReveal({ attempts: 2, revealed: false, passed: true })).toBe(false)
  })

  it('grades through gradeScribe, cluster-honest', () => {
    expect(gradeRecall('দিন', 'দিন').pass).toBe(true)
    const v = gradeRecall('দিন', 'দীন')
    expect(v.pass).toBe(false)
    expect(v.firstDiff).toBe(0)
    expect(v.expectedAt).toBe('দি')
    expect(v.receivedAt).toBe('দী')
  })
})

/* ── The Reply ───────────────────────────────────────────────────────── */

describe('the Reply settlement and its honest classes', () => {
  it('grades a framed reply by machine, cluster by cluster', () => {
    expect(settleReply('মা', 'মা')).toMatchObject({ pass: true, cls: 'machine' })
    expect(settleReply('মা', '  মা ')).toMatchObject({ pass: true, cls: 'machine' })
    const failed = settleReply('মা', 'মি')
    expect(failed.pass).toBe(false)
    expect(failed.cls).toBe('machine')
    expect(failed.verdict?.firstDiff).toBe(0)
  })

  it('classes a freeform reply as self-attested, and asks for ink before passing', () => {
    expect(settleReply(null, 'আমি ভালো আছি')).toEqual({ pass: true, cls: 'self' })
    expect(settleReply(null, '   ')).toEqual({ pass: false, cls: 'self' })
  })

  it('reads the night id out of the hash route, or says unknown honestly', () => {
    expect(nightIdFromHash('#/night/bn-n07')).toBe('bn-n07')
    expect(nightIdFromHash('#/night/bn-n07/step-2')).toBe('bn-n07')
    expect(nightIdFromHash('#/')).toBe('unknown-night')
  })

  it('appends passed lines to the replyLines slot, per track, in order', () => {
    appendReplyLine('bn', 'bn-n07', 'প্রথম লাইন')
    appendReplyLine('bn', 'bn-n08', 'দ্বিতীয় লাইন')
    appendReplyLine('ar', 'ar-n01', 'سطر')
    const lines = useLangProgress.getState().replyLines
    expect(lines.bn).toEqual([
      { nightId: 'bn-n07', text: 'প্রথম লাইন' },
      { nightId: 'bn-n08', text: 'দ্বিতীয় লাইন' },
    ])
    expect(lines.ar).toEqual([{ nightId: 'ar-n01', text: 'سطر' }])
  })
})
