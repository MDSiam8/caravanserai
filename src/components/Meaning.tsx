/**
 * The Meaning check (the Bridge's plain form) — known anchor, new sense.
 *
 * One question, honest options. Every wrong option teaches: it names the
 * confusion and gives the correct model, and when a registry misconception
 * is tagged, its full reply is shown too. "Correct!" or "Wrong." alone is
 * a failure of the platform, not of the learner (law 4).
 */
import { useRef, useState } from 'react'
import type { MeaningPayload, Misconception } from '@content/types'
import { OptionGroup, ringEligible } from './OptionGroup'
import './mechanics.css'

export interface MeaningProps {
  payload: MeaningPayload
  misconceptions: Misconception[]
  /** Fired once, on the very first graded answer. Gates score this. */
  onFirstAnswer?: (pass: boolean) => void
  /** Fired once, when answered correctly. */
  onComplete: () => void
}

interface Verdict {
  correct: boolean
  feedback: string
  reply?: string
}

export function Meaning({ payload, misconceptions, onFirstAnswer, onComplete }: MeaningProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [done, setDone] = useState(false)
  const answeredOnce = useRef(false)
  const completed = useRef(false)

  const check = () => {
    if (selected === null || verdict) return
    const opt = payload.options[selected]
    const correct = opt.correct === true
    const reply = opt.misconceptionId
      ? misconceptions.find((m) => m.id === opt.misconceptionId)?.reply
      : undefined
    if (!answeredOnce.current) {
      answeredOnce.current = true
      onFirstAnswer?.(correct)
    }
    setVerdict({ correct, feedback: opt.feedback, reply })
    if (correct && !completed.current) {
      completed.current = true
      setDone(true)
      onComplete()
    }
  }

  return (
    <div className="mech meaning">
      <p className="mech-lead">{payload.prompt}</p>

      <OptionGroup
        label={payload.prompt}
        options={payload.options.map((o) => o.text)}
        selected={selected}
        onSelect={(i) => {
          if (!verdict) setSelected(i)
        }}
        disabled={!!verdict || done}
        /* Presentation only: when every option is Bengali script, let the
           script lead at manuscript size, exactly as the Ear does. */
        script={payload.options.every((o) => /[ঀ-৿]/.test(o.text))}
        dropped={!!verdict}
        earnedIndex={verdict?.correct ? selected : null}
      />

      {/* The annotation reads before the road on: verdict first, directly
          under the chosen option, then the actions. */}
      <div aria-live="polite">
        {verdict && (
          <div className={`verdict ${verdict.correct ? 'verdict-pass' : 'verdict-fail'}`}>
            <p>{verdict.feedback}</p>
            {verdict.reply && <p className="reply">{verdict.reply}</p>}
          </div>
        )}
      </div>

      <div className="mech-actions">
        {!verdict && !done && (
          <button type="button" className="bplate" disabled={selected === null} onClick={check}>
            {ringEligible(
              payload.options.map((o) => o.text),
              payload.options.every((o) => /[ঀ-৿]/.test(o.text))
            )
              ? 'Drop the alidade'
              : 'Check'}
          </button>
        )}
        {verdict && !verdict.correct && (
          <button
            type="button"
            className="bplate"
            onClick={() => {
              setSelected(null)
              setVerdict(null)
            }}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  )
}
