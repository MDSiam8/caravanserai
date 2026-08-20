/**
 * The Ear — hear a known word, choose which spelling it is.
 *
 * Mastery is a run of consecutive correct answers within this exercise,
 * never a calendar streak (01-PRODUCT-SPEC section 5). Options reshuffle
 * between rounds so the run proves reading, not memory of a position.
 *
 * Phase 1 honesty: most audio is declared pending because recording real
 * Bangla voices is human work still under way. When the audio is pending
 * the Ear says so plainly and hands the learner the roman reading instead,
 * so the drill still works by sound, spoken in the learner's own head.
 */
import { useMemo, useRef, useState } from 'react'
import type { EarPayload, Misconception } from '@content/types'
import { OptionGroup } from './OptionGroup'
import './mechanics.css'

export interface EarProps {
  payload: EarPayload
  misconceptions: Misconception[]
  /** Roman reading of the word the pending audio would speak. */
  pendingRoman?: string
  /** Consecutive correct answers that close the exercise. */
  streakTarget?: number
  /** Fired once, on the very first graded answer. Gates score this. */
  onFirstAnswer?: (pass: boolean) => void
  /** Fired once, when the run is complete. */
  onComplete: () => void
}

interface Verdict {
  correct: boolean
  feedback: string
  reply?: string
}

/** Deterministic shuffle so each round has its own stable order. */
function shuffled(count: number, round: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  let seed = round * 2654435761 + 97
  for (let i = count - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    const j = seed % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export function Ear({ payload, misconceptions, pendingRoman, streakTarget = 2, onFirstAnswer, onComplete }: EarProps) {
  const [round, setRound] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)
  const answeredOnce = useRef(false)
  const completed = useRef(false)

  const order = useMemo(() => shuffled(payload.options.length, round), [payload.options.length, round])
  const pending = typeof payload.audio === 'object'

  const check = () => {
    if (selected === null || verdict) return
    const opt = payload.options[order[selected]]
    const correct = opt.correct === true
    const reply = opt.misconceptionId
      ? misconceptions.find((m) => m.id === opt.misconceptionId)?.reply
      : undefined
    if (!answeredOnce.current) {
      answeredOnce.current = true
      onFirstAnswer?.(correct)
    }
    const nextStreak = correct ? streak + 1 : 0
    setStreak(nextStreak)
    setVerdict({ correct, feedback: opt.feedback, reply })
    if (correct && nextStreak >= streakTarget && !completed.current) {
      completed.current = true
      setDone(true)
      onComplete()
    }
  }

  const nextRound = () => {
    setRound((r) => r + 1)
    setSelected(null)
    setVerdict(null)
  }

  return (
    <div className="mech ear">
      {pending ? (
        <div className="pending-note">
          <span className="pending-tag">RECORDING STILL TO COME</span>
          <p>
            A real voice will read this soon. Recording it is human work, and it is on the list. For
            tonight, read by sound:{' '}
            {pendingRoman ? (
              <>
                say <strong className="roman">{pendingRoman}</strong> out loud, then find its spelling.
              </>
            ) : (
              <>say the word from this night out loud, then find its spelling.</>
            )}
          </p>
        </div>
      ) : (
        <p className="mech-lead">
          <audio controls src={`audio/${payload.audio}.mp3`} preload="none" />
        </p>
      )}

      <div className="streak" aria-label={`Run of correct answers: ${streak} of ${streakTarget}`}>
        {Array.from({ length: streakTarget }, (_, i) => (
          <span key={i} className={`pip${i < streak ? ' pip-earned' : ''}`} aria-hidden="true" />
        ))}
        <span className="streak-word">
          {streakTarget} right in a row closes this one. Run: {streak} of {streakTarget}.
        </span>
      </div>

      <OptionGroup
        label="Which spelling did you hear?"
        options={order.map((i) => payload.options[i].text)}
        selected={selected}
        onSelect={(i) => {
          if (!verdict) setSelected(i)
        }}
        disabled={!!verdict || done}
        script
      />

      <div className="mech-actions">
        {!verdict && !done && (
          <button type="button" className="btn" disabled={selected === null} onClick={check}>
            Check the spelling
          </button>
        )}
        {verdict && !done && (
          <button type="button" className="btn" onClick={nextRound}>
            {verdict.correct ? 'Again, to make it a run' : 'Try a fresh round'}
          </button>
        )}
      </div>

      <div aria-live="polite">
        {verdict && (
          <div className={`verdict ${verdict.correct ? 'verdict-pass' : 'verdict-fail'}`}>
            <p>{verdict.feedback}</p>
            {verdict.reply && <p className="reply">{verdict.reply}</p>}
          </div>
        )}
        {done && <p className="verdict verdict-pass mech-done">Run complete. Your ear and the page agree.</p>}
      </div>
    </div>
  )
}
