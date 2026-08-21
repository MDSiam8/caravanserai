/**
 * The review sitting — up to `count` of the most wavering stars, revisited.
 *
 * Selection is honest SRS: the stars most overdue for review come first
 * (wavering before lit, most overdue first), chosen once when the block
 * mounts so the list never reshuffles mid-sitting. Each item is a recall:
 * the meaning and roman are shown, the learner writes or says the script in
 * their head, reveals, and answers honestly. The answer updates only the
 * review schedule through reviewStar — a slip resets the rhythm, never the
 * light, and never the verification class (law 3: wavering is honest decay,
 * not punishment).
 *
 * With nothing lit yet, or nothing due, the block says so plainly and moves
 * on. A review can never strand a learner.
 */
import { useState } from 'react'
import { trackById } from '@content/index'
import type { ReviewPayload } from '@content/types'
import { useLangProgress, type StarState } from '@/state/progress'
import './mechanics.css'

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Pick up to `count` star ids in review order: most overdue first (their
 * due timestamp, ascending). Stars not yet due still qualify when there is
 * room — a review sitting is never wasted — but everything overdue outranks
 * everything that is not. Exported pure for the unit tests.
 */
export function pickReview(
  stars: Record<string, StarState> | undefined,
  count: number,
  now: number = Date.now()
): string[] {
  if (!stars || count <= 0) return []
  const due = (s: StarState) => Date.parse(s.lastReview) + s.intervalDays * DAY_MS
  return Object.entries(stars)
    .map(([id, s]) => ({ id, dueAt: due(s), overdue: now >= due(s) }))
    .sort((a, b) => Number(b.overdue) - Number(a.overdue) || a.dueAt - b.dueAt)
    .slice(0, count)
    .map((e) => e.id)
}

type Step = { idx: number; revealed: boolean }

export default function ReviewBlock({
  payload,
  trackId,
  onDone,
}: {
  payload: ReviewPayload
  trackId: string
  onDone: () => void
}) {
  const reviewStar = useLangProgress((s) => s.reviewStar)
  const track = trackById(trackId)
  /* Chosen once, on mount: reviewing must not reshuffle the queue. Stars
     whose ledger entry no longer exists cannot be recalled honestly, so
     they are left out rather than rubber-stamped. */
  const [queue] = useState(() =>
    pickReview(useLangProgress.getState().stars[trackId], payload.count).filter((id) =>
      track?.ledger.some((e) => e.id === id)
    )
  )
  const [step, setStep] = useState<Step>({ idx: 0, revealed: false })
  const [held, setHeld] = useState(0)
  const [finished, setFinished] = useState(queue.length === 0)

  const entryOf = (ledgerId: string) => track?.ledger.find((e) => e.id === ledgerId)

  const advance = () => {
    if (step.idx + 1 < queue.length) setStep({ idx: step.idx + 1, revealed: false })
    else setFinished(true)
  }

  const answer = (heldIt: boolean) => {
    reviewStar(trackId, queue[step.idx], heldIt)
    if (heldIt) setHeld((h) => h + 1)
    advance()
  }

  if (finished) {
    return (
      <div className="mech review">
        {queue.length === 0 ? (
          <p className="mech-lead">
            Nothing asks for review tonight. Light comes from graded production, and once stars are
            lit they will call you back here in their own time.
          </p>
        ) : (
          <p className="mech-lead">
            {held} of {queue.length} held steady. Whatever slipped is back on a one day rhythm, still
            lit, still yours. A slip resets the rhythm, never the light.
          </p>
        )}
        <div className="mech-actions">
          <button type="button" className="btn" onClick={onDone}>
            Carry on
          </button>
        </div>
      </div>
    )
  }

  const entry = entryOf(queue[step.idx])
  return (
    <div className="mech review">
      <p className="mech-lead">{payload.intro}</p>
      <p className="mech-lead">
        Star {step.idx + 1} of {queue.length}.
      </p>

      {entry ? (
        <>
          <p className="review-cue">
            It means <strong>{entry.gloss}</strong> and sounds like{' '}
            <strong className="roman">{entry.roman}</strong>. Write it, or trace it in the air, before
            you look.
          </p>
          {step.revealed && (
            <p className="review-answer" lang="bn" translate="no">
              {entry.text}
            </p>
          )}
          <div className="mech-actions">
            {!step.revealed ? (
              <button type="button" className="btn" onClick={() => setStep({ ...step, revealed: true })}>
                Show the answer
              </button>
            ) : (
              <>
                <button type="button" className="btn" onClick={() => answer(true)}>
                  I had it
                </button>
                <button type="button" className="btn btn-quiet" onClick={() => answer(false)}>
                  It slipped away
                </button>
              </>
            )}
          </div>
        </>
      ) : (
        /* Unreachable after the mount filter; advance without touching the
           star rather than grading a recall that never happened. */
        <div className="mech-actions">
          <button type="button" className="btn" onClick={advance}>
            Carry on
          </button>
        </div>
      )}
    </div>
  )
}
