/**
 * The continue door (nextUnwalkedNight) — the Landing and the Sky both hang
 * their "continue: night N" on this. A wrong answer here strands a returning
 * learner on a night they already walked, or points them past the built road.
 */
import { describe, expect, it } from 'vitest'
import type { Track } from '@content/types'
import type { NightCompletion } from '@/state/progress'
import { nextUnwalkedNight } from './road'

const night = (id: string, index: number) =>
  ({ id, index, title: id, promise: '', isGate: false, blocks: [] }) as unknown as Track['nights'][number]

const track = {
  id: 'bn',
  nights: [night('bn-n01', 1), night('bn-n02', 2), night('bn-n03', 3)],
} as unknown as Track

const done = (...ids: string[]): Record<string, NightCompletion> =>
  Object.fromEntries(ids.map((id) => [id, { completedAt: '2026-08-21T00:00:00.000Z', minutes: 30 }]))

describe('nextUnwalkedNight', () => {
  it('offers night 1 to a learner with no completions at all', () => {
    expect(nextUnwalkedNight(track, undefined)?.id).toBe('bn-n01')
    expect(nextUnwalkedNight(track, {})?.id).toBe('bn-n01')
  })

  it('offers the first unwalked night, in night order', () => {
    expect(nextUnwalkedNight(track, done('bn-n01'))?.id).toBe('bn-n02')
  })

  it('does not skip a gap: an unwalked earlier night outranks later progress', () => {
    // A learner who jumped ahead is sent back to the hole in the road.
    expect(nextUnwalkedNight(track, done('bn-n02'))?.id).toBe('bn-n01')
  })

  it('returns undefined when every built night is walked', () => {
    expect(nextUnwalkedNight(track, done('bn-n01', 'bn-n02', 'bn-n03'))).toBeUndefined()
  })
})
