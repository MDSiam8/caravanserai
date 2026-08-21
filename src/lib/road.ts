/**
 * Where the road continues — the one shared answer to "which night next?".
 *
 * The Sky and the Landing both surface a continue door for a learner who is
 * already on the road. Both must agree, so the choice lives here, pure and
 * unit-tested: the first BUILT night with no completion record, in night
 * order. Undefined means every built night is walked, and the caller should
 * point at the sky instead of at a night that does not exist.
 */
import type { Night, Track } from '@content/types'
import type { NightCompletion } from '@/state/progress'

export function nextUnwalkedNight(
  track: Track,
  completions: Record<string, NightCompletion> | undefined
): Night | undefined {
  return track.nights.find((n) => !completions?.[n.id])
}
