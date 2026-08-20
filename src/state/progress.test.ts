import './test-localstorage'
import { beforeEach, describe, expect, it } from 'vitest'
import type { Compass, Verification } from '@content/types'
import {
  useLangProgress,
  migrateLangProgress,
  emptyData,
  starStatus,
  defaultSettings,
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
      settings: defaultSettings(),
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
      settings: { reducedAudio: true },
    }
    const s = migrateLangProgress(partial, 1)
    expect(s.stars.bn['bn-ka'].intervalDays).toBe(3)
    expect(s.settings).toEqual({ reducedAudio: true, listenerModeEnabled: false })
    expect(s.compass).toEqual({})
    expect(s.nights).toEqual({})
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
