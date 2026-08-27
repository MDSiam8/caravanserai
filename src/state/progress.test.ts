import './test-localstorage'
import { beforeEach, describe, expect, it } from 'vitest'
import type { Compass, Verification } from '@content/types'
import {
  useLangProgress,
  migrateLangProgress,
  emptyData,
  starStatus,
  strongerVerification,
  bridgesVisible,
} from './progress'

const claimedCompass: Compass = { listen: 3, speak: 3, read: 0, write: 0, understand: 2 }

beforeEach(() => {
  useLangProgress.setState(emptyData())
})

describe('migrateLangProgress', () => {
  it('migrates from empty (undefined persisted state) to a complete default shape', () => {
    const s = migrateLangProgress(undefined, 0)
    expect(s).toEqual({
      compass: {},
      contracts: {},
      stars: {},
      nights: {},
      sheets: {},
      carries: { arabicScript: false, latinCursive: false },
      replyLines: {},
      ladderBaselines: {},
    })
  })

  it('migrates garbage to the default shape without throwing', () => {
    expect(migrateLangProgress('not an object', 0)).toEqual(emptyData())
    expect(migrateLangProgress(null, 0)).toEqual(emptyData())
    expect(migrateLangProgress(42, 0)).toEqual(emptyData())
  })

  it('keeps existing data and fills only what is missing', () => {
    const partial = {
      stars: { bn: { 'bn-ka': { litAt: 'x', verification: 'self', lastReview: 'x', intervalDays: 3 } } },
    }
    const s = migrateLangProgress(partial, 1)
    expect(s.stars.bn['bn-ka'].intervalDays).toBe(3)
    expect(s.compass).toEqual({})
    expect(s.nights).toEqual({})
  })

  it('v1 to v2 drops the dead settings keys and keeps everything earned', () => {
    /* A real v1 record: earned state plus the settings blob no component
       ever read. The earned state survives byte for byte; settings go. */
    const v1 = {
      stars: { bn: { 'bn-ka': { litAt: 'x', verification: 'machine', lastReview: 'x', intervalDays: 7 } } },
      nights: { bn: { 'bn-n01': { completedAt: 'x', minutes: 27 } } },
      settings: { reducedAudio: true, listenerModeEnabled: true },
    }
    const s = migrateLangProgress(v1, 1)
    expect(s.stars.bn['bn-ka'].verification).toBe('machine')
    expect(s.nights.bn['bn-n01'].minutes).toBe(27)
    expect('settings' in s).toBe(false)
    expect(Object.keys(s).sort()).toEqual([
      'carries',
      'compass',
      'contracts',
      'ladderBaselines',
      'nights',
      'replyLines',
      'sheets',
      'stars',
    ])
  })

  it('v2 to v3 preserves every earned v2 key byte for byte and adds the three new ones', () => {
    /* A real v2 record: all five earned maps populated, no v3 keys. */
    const v2 = {
      compass: {
        bn: { selfReport: claimedCompass, confirmed: { listen: 3 }, verified: ['listen'] },
      },
      contracts: {
        bn: { templateId: 'bn-heritage-speaker', signedOn: '2026-08-01', promises: ['p1'] },
      },
      stars: { bn: { 'bn-ka': { litAt: 'x', verification: 'machine', lastReview: 'x', intervalDays: 7 } } },
      nights: { bn: { 'bn-n01': { completedAt: 'x', minutes: 58 } } },
      sheets: {
        bn: { 'bn-gate-7': { kind: 'gate', recordedAt: 'x', items: { i1: { pass: true, verification: 'self' } } } },
      },
    }
    const before = JSON.stringify(v2)
    const s = migrateLangProgress(v2, 2)
    expect(s.compass).toEqual(v2.compass)
    expect(s.contracts).toEqual(v2.contracts)
    expect(s.stars).toEqual(v2.stars)
    expect(s.nights).toEqual(v2.nights)
    expect(s.sheets).toEqual(v2.sheets)
    /* The three v3 keys arrive with honest defaults: nothing assumed. */
    expect(s.carries).toEqual({ arabicScript: false, latinCursive: false })
    expect(s.replyLines).toEqual({})
    expect(s.ladderBaselines).toEqual({})
    /* Migration never mutated the v2 input. */
    expect(JSON.stringify(v2)).toBe(before)
  })

  it('a v3 record keeps its carries, reply lines and ladder baselines through migrate', () => {
    const v3 = {
      ...emptyData(),
      carries: { arabicScript: true, latinCursive: false },
      replyLines: { bn: [{ nightId: 'bn-n02', text: 'আমি রুমি।' }] },
      ladderBaselines: { 'bn:bn-n05-ladder': 41 },
    }
    const s = migrateLangProgress(v3, 3)
    expect(s.carries).toEqual({ arabicScript: true, latinCursive: false })
    expect(s.replyLines.bn).toEqual([{ nightId: 'bn-n02', text: 'আমি রুমি।' }])
    expect(s.ladderBaselines['bn:bn-n05-ladder']).toBe(41)
  })

  it('malformed carries comes back as the default, never a guessed true', () => {
    const s = migrateLangProgress({ carries: { arabicScript: 'yes', latinCursive: 1 } }, 3)
    expect(s.carries).toEqual({ arabicScript: false, latinCursive: false })
  })
})

describe('star lighting', () => {
  it('requires a verification class: an invalid class throws and lights nothing', () => {
    const light = () =>
      useLangProgress.getState().lightStar('bn', 'bn-ka', 'vibes' as unknown as Verification)
    expect(light).toThrow(/verification class/)
    expect(useLangProgress.getState().stars.bn).toBeUndefined()
  })

  it('lights with a real class and records litAt plus the class', () => {
    useLangProgress.getState().lightStar('bn', 'bn-ka', 'listener')
    const star = useLangProgress.getState().stars.bn['bn-ka']
    expect(star.verification).toBe('listener')
    expect(Date.parse(star.litAt)).not.toBeNaN()
    expect(star.intervalDays).toBe(1)
    expect(starStatus(star)).toBe('lit')
  })

  it('derives wavering from SRS due timestamps; the star stays lit', () => {
    useLangProgress.getState().lightStar('bn', 'bn-ka', 'self')
    const star = useLangProgress.getState().stars.bn['bn-ka']
    const past = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    const overdue = { ...star, lastReview: past, intervalDays: 1 }
    expect(starStatus(overdue)).toBe('wavering')
    // Wavering is derived, not stored: the record still holds its light.
    expect(overdue.litAt).toBe(star.litAt)
    expect(overdue.verification).toBe('self')
  })

  it('keeps the strongest class ever earned: machine re-lit by self stays machine', () => {
    const s = useLangProgress.getState()
    s.lightStar('bn', 'bn-ka', 'machine')
    useLangProgress.getState().lightStar('bn', 'bn-ka', 'self')
    const star = useLangProgress.getState().stars.bn['bn-ka']
    // The class never downgrades; the schedule still moved to the next rung.
    expect(star.verification).toBe('machine')
    expect(star.intervalDays).toBe(3)
  })

  it('upgrades the class when a stronger grading re-lights: self then machine is machine', () => {
    const s = useLangProgress.getState()
    s.lightStar('bn', 'bn-ka', 'self')
    useLangProgress.getState().lightStar('bn', 'bn-ka', 'machine')
    expect(useLangProgress.getState().stars.bn['bn-ka'].verification).toBe('machine')
  })

  it('ranks the classes machine over listener over self, both argument orders', () => {
    expect(strongerVerification('machine', 'self')).toBe('machine')
    expect(strongerVerification('self', 'machine')).toBe('machine')
    expect(strongerVerification('listener', 'self')).toBe('listener')
    expect(strongerVerification('self', 'listener')).toBe('listener')
    expect(strongerVerification('machine', 'listener')).toBe('machine')
    expect(strongerVerification('self', 'self')).toBe('self')
  })

  it('a failed review resets the rhythm but never unlights (never punitive)', () => {
    const s = useLangProgress.getState()
    s.lightStar('bn', 'bn-ka', 'self')
    s.reviewStar('bn', 'bn-ka', true)
    expect(useLangProgress.getState().stars.bn['bn-ka'].intervalDays).toBe(3)
    useLangProgress.getState().reviewStar('bn', 'bn-ka', false)
    const after = useLangProgress.getState().stars.bn['bn-ka']
    expect(after).toBeDefined()
    expect(after.intervalDays).toBe(1)
    expect(after.litAt).toBeTruthy()
    expect(starStatus(after)).toBe('lit')
  })
})

describe('night completion', () => {
  it('never lowers any star: the whole star field is byte-identical after', () => {
    const s = useLangProgress.getState()
    s.lightStar('bn', 'bn-ka', 'self')
    s.lightStar('bn', 'bn-kha', 'listener')
    s.lightStar('bn', 'bn-chithi', 'machine')
    const before = JSON.stringify(useLangProgress.getState().stars)

    useLangProgress.getState().completeNight('bn', 'bn-n01', 27)

    expect(JSON.stringify(useLangProgress.getState().stars)).toBe(before)
    const night = useLangProgress.getState().nights.bn['bn-n01']
    expect(night.minutes).toBe(27)
    expect(Date.parse(night.completedAt)).not.toBeNaN()
  })

  it('a re-sitting accumulates minutes and keeps the first completion date', () => {
    useLangProgress.getState().completeNight('bn', 'bn-n01', 27)
    const first = useLangProgress.getState().nights.bn['bn-n01'].completedAt
    useLangProgress.getState().completeNight('bn', 'bn-n01', 10)
    const night = useLangProgress.getState().nights.bn['bn-n01']
    expect(night.minutes).toBe(37)
    expect(night.completedAt).toBe(first)
  })

  it('records deferred blocks on the completion, honest about being partial', () => {
    useLangProgress.getState().completeNight('bn', 'bn-n03', 20, ['bn-n03-b5', 'bn-n03-b6'])
    const night = useLangProgress.getState().nights.bn['bn-n03']
    expect(night.deferredBlockIds).toEqual(['bn-n03-b5', 'bn-n03-b6'])
    expect(night.minutes).toBe(20)
  })

  it('a re-sitting that defers nothing clears the deferral record', () => {
    useLangProgress.getState().completeNight('bn', 'bn-n03', 20, ['bn-n03-b5'])
    useLangProgress.getState().completeNight('bn', 'bn-n03', 8)
    const night = useLangProgress.getState().nights.bn['bn-n03']
    expect(night.deferredBlockIds).toBeUndefined()
    expect(night.minutes).toBe(28)
  })
})

describe('compass and contract', () => {
  it('stores the self-report and marks assay-confirmed axes as verified', () => {
    const s = useLangProgress.getState()
    s.setCompass('bn', claimedCompass)
    useLangProgress.getState().confirmAxis('bn', 'listen', 3)
    const c = useLangProgress.getState().compass.bn
    expect(c.selfReport).toEqual(claimedCompass)
    expect(c.confirmed.listen).toBe(3)
    expect(c.verified).toEqual(['listen'])
  })

  it('an assay never lowers a placement below the claim', () => {
    useLangProgress.getState().setCompass('bn', claimedCompass)
    useLangProgress.getState().confirmAxis('bn', 'speak', 1)
    expect(useLangProgress.getState().compass.bn.confirmed.speak).toBe(3)
  })

  it('signs a dated contract with template id and the promise lines', () => {
    const promises = ['You will read a short letter aloud.', 'You will write your own name.']
    useLangProgress.getState().signContract('bn', 'bn-heritage-speaker', promises)
    const c = useLangProgress.getState().contracts.bn
    expect(c.templateId).toBe('bn-heritage-speaker')
    expect(c.signedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(c.promises).toEqual(promises)
    expect(c.archived).toBeUndefined()
  })

  it('re-signing archives the standing contract instead of overwriting it, oldest first', () => {
    const s = useLangProgress.getState()
    s.signContract('bn', 'bn-contract-letter-home', ['first promise'])
    useLangProgress.getState().signContract('bn', 'bn-contract-first-steps', ['second promise'])
    useLangProgress.getState().signContract('bn', 'bn-contract-letter-home', ['third promise'])
    const c = useLangProgress.getState().contracts.bn
    expect(c.templateId).toBe('bn-contract-letter-home')
    expect(c.promises).toEqual(['third promise'])
    expect(c.archived).toHaveLength(2)
    expect(c.archived?.[0].templateId).toBe('bn-contract-letter-home')
    expect(c.archived?.[0].promises).toEqual(['first promise'])
    expect(c.archived?.[1].templateId).toBe('bn-contract-first-steps')
    // Archived records are flat: no nested archive inside an archive entry.
    expect(c.archived?.every((a) => !('archived' in a))).toBe(true)
    // Signing on a different track never touches this one.
    useLangProgress.getState().signContract('ar', 'ar-x', ['other road'])
    expect(useLangProgress.getState().contracts.bn.archived).toHaveLength(2)
    expect(useLangProgress.getState().contracts.ar.archived).toBeUndefined()
  })
})

describe('scoresheets', () => {
  it('records per-item pass/fail with its verification class, classes kept distinct', () => {
    const s = useLangProgress.getState()
    s.recordScore('bn', 'bn-proof', 'proof', 'p-ear-1', true, 'machine')
    useLangProgress.getState().recordScore('bn', 'bn-proof', 'proof', 'p-decoder-1', true, 'self')
    const sheet = useLangProgress.getState().sheets.bn['bn-proof']
    expect(sheet.kind).toBe('proof')
    expect(sheet.items['p-ear-1']).toEqual({ pass: true, verification: 'machine' })
    expect(sheet.items['p-decoder-1']).toEqual({ pass: true, verification: 'self' })
  })

  it('refuses a score with no real verification class', () => {
    expect(() =>
      useLangProgress
        .getState()
        .recordScore('bn', 'bn-proof', 'proof', 'p-1', true, undefined as unknown as Verification)
    ).toThrow(/verification class/)
  })
})

describe('bridges gate', () => {
  const none = { requires: 'none' } as const
  const arabic = { requires: 'arabic-script' } as const
  const cursive = { requires: 'latin-cursive' } as const

  it("a 'none' bridge renders for everyone, flags or no flags", () => {
    expect(bridgesVisible(none, { arabicScript: false, latinCursive: false })).toBe(true)
    expect(bridgesVisible(none, { arabicScript: true, latinCursive: true })).toBe(true)
  })

  it('an arabic-script bridge renders only for a declared Arabic reader', () => {
    expect(bridgesVisible(arabic, { arabicScript: false, latinCursive: true })).toBe(false)
    expect(bridgesVisible(arabic, { arabicScript: true, latinCursive: false })).toBe(true)
  })

  it('a latin-cursive bridge renders only for a declared cursive hand', () => {
    expect(bridgesVisible(cursive, { arabicScript: true, latinCursive: false })).toBe(false)
    expect(bridgesVisible(cursive, { arabicScript: false, latinCursive: true })).toBe(true)
  })

  it('the flags cross no wires: each requirement reads only its own flag', () => {
    expect(bridgesVisible(arabic, { arabicScript: false, latinCursive: true })).toBe(false)
    expect(bridgesVisible(cursive, { arabicScript: true, latinCursive: false })).toBe(false)
  })
})

describe('carries, reply lines, ladder baselines', () => {
  it('carries default to false and setCarries merges without touching the other flag', () => {
    expect(useLangProgress.getState().carries).toEqual({ arabicScript: false, latinCursive: false })
    useLangProgress.getState().setCarries({ arabicScript: true })
    expect(useLangProgress.getState().carries).toEqual({ arabicScript: true, latinCursive: false })
    useLangProgress.getState().setCarries({ latinCursive: true })
    expect(useLangProgress.getState().carries).toEqual({ arabicScript: true, latinCursive: true })
  })

  it('reply lines append in order, keyed by track, carrying their night', () => {
    useLangProgress.getState().addReplyLine('bn', 'bn-n02', 'আমি রুমি।')
    useLangProgress.getState().addReplyLine('bn', 'bn-n03', 'আমার মা।')
    useLangProgress.getState().addReplyLine('ar', 'ar-n02', 'other road')
    const bn = useLangProgress.getState().replyLines.bn
    expect(bn).toEqual([
      { nightId: 'bn-n02', text: 'আমি রুমি।' },
      { nightId: 'bn-n03', text: 'আমার মা।' },
    ])
    expect(useLangProgress.getState().replyLines.ar).toHaveLength(1)
  })

  it('the first ladder timing is the baseline and keeps; later timings never replace it', () => {
    useLangProgress.getState().setLadderBaseline('bn', 'bn-n05-ladder', 44)
    useLangProgress.getState().setLadderBaseline('bn', 'bn-n05-ladder', 31)
    expect(useLangProgress.getState().ladderBaselines['bn:bn-n05-ladder']).toBe(44)
    /* A different ladder gets its own baseline. */
    useLangProgress.getState().setLadderBaseline('bn', 'bn-n06-ladder', 52)
    expect(useLangProgress.getState().ladderBaselines['bn:bn-n06-ladder']).toBe(52)
  })
})
