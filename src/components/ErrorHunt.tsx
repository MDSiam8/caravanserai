/**
 * The Error Hunt — one word on the page is misspelled; find it.
 *
 * A wrong tap teaches why that word is actually right, so even the misses
 * leave the learner knowing more. The correct find shows the planted error
 * beside its true form, with the misconception's teaching (the payload's
 * feedback, authored to name the confusion) read aloud in full.
 *
 * The verdict for any tap is a pure function, unit-tested for both paths.
 */
import { useRef, useState } from 'react'
import type { ErrorHuntPayload } from '@content/types'

/* ── Pure verdicts ───────────────────────────────────────────────────── */

export interface HuntVerdict {
  found: boolean
  message: string
}

export function huntVerdict(payload: ErrorHuntPayload, tapped: number): HuntVerdict {
  if (tapped === payload.wrongIndex) {
    return { found: true, message: payload.feedback }
  }
  const word = payload.words[tapped]
  return {
    found: false,
    message: `${word} is written true. Sound it out against its letters; each one earns its place there. The planted error is still on the page.`,
  }
}

/* ── The hunt itself ─────────────────────────────────────────────────── */

export default function ErrorHunt({
  payload,
  onDone,
}: {
  payload: ErrorHuntPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
}) {
  const [verdict, setVerdict] = useState<HuntVerdict | null>(null)
  const [tried, setTried] = useState<number[]>([])
  const [done, setDone] = useState(false)
  const wrongTaps = useRef(0)
  const completed = useRef(false)

  const tap = (i: number) => {
    if (done) return
    const v = huntVerdict(payload, i)
    setVerdict(v)
    if (v.found) {
      if (completed.current) return
      completed.current = true
      setDone(true)
      onDone({
        pass: true,
        detail: { wrongTaps: wrongTaps.current, misconceptionId: payload.misconceptionId },
      })
    } else {
      wrongTaps.current += 1
      setTried((t) => (t.includes(i) ? t : [...t, i]))
    }
  }

  return (
    <div className="mech errorhunt">
      <p className="errorhunt-intro">One of these words is misspelled. Read with your ear and find it.</p>

      <div className="errorhunt-words" role="group" aria-label="The words. Tap the one that is spelled wrong.">
        {payload.words.map((w, i) => (
          <button
            key={i}
            type="button"
            className={
              done && i === payload.wrongIndex
                ? 'errorhunt-word errorhunt-word-found'
                : tried.includes(i)
                  ? 'errorhunt-word errorhunt-word-cleared'
                  : 'errorhunt-word'
            }
            lang="bn"
            translate="no"
            disabled={done}
            onClick={() => tap(i)}
          >
            {w}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {verdict && !verdict.found && (
          <div className="verdict verdict-fail">
            <p>{verdict.message}</p>
          </div>
        )}
        {done && (
          <div className="verdict verdict-pass">
            <p className="errorhunt-correction">
              Found it.{' '}
              <span className="errorhunt-planted" lang="bn" translate="no">
                {payload.words[payload.wrongIndex]}
              </span>{' '}
              should be written{' '}
              <strong className="errorhunt-true" lang="bn" translate="no">
                {payload.correctForm}
              </strong>
              .
            </p>
            <p className="reply">{payload.feedback}</p>
          </div>
        )}
      </div>
    </div>
  )
}
