/**
 * Recall — Yesterday's Ink. The targets stay hidden; the learner writes
 * them from memory, one at a time, on the shared keyboard or their own.
 *
 * Grading goes through gradeScribe, the one grader (the answer-key law).
 * Each target allows exactly one reveal, and only after a real attempt:
 * attempt first, always. A revealed target still has to be written to move
 * on, and the result records honestly which targets needed the reveal.
 *
 * The reveal gate and the grading are pure and unit-tested.
 */
import { useRef, useState } from 'react'
import type { RecallPayload } from '@content/types'
import { gradeScribe, type ScribeVerdict } from '@/engine/scribe'
import { Keyboard, type KeyAction } from './Keyboard'

/* ── Pure reveal gate and grading ────────────────────────────────────── */

export interface RecallTargetState {
  attempts: number
  revealed: boolean
  passed: boolean
}

export const freshTarget = (): RecallTargetState => ({ attempts: 0, revealed: false, passed: false })

/** One reveal per target, and never before a real attempt. */
export function canReveal(s: RecallTargetState): boolean {
  return s.attempts >= 1 && !s.revealed && !s.passed
}

export function gradeRecall(target: string, typed: string): ScribeVerdict {
  return gradeScribe(target, typed)
}

/* ── The mechanic ────────────────────────────────────────────────────── */

export default function Recall({
  payload,
  onDone,
}: {
  payload: RecallPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
}) {
  const [index, setIndex] = useState(0)
  const [states, setStates] = useState<RecallTargetState[]>(() => payload.targets.map(freshTarget))
  const [value, setValue] = useState('')
  const [verdict, setVerdict] = useState<ScribeVerdict | null>(null)
  const [done, setDone] = useState(false)
  const completed = useRef(false)

  const target = payload.targets[index]
  const state = states[index]

  const patch = (p: Partial<RecallTargetState>) =>
    setStates((all) => all.map((s, i) => (i === index ? { ...s, ...p } : s)))

  const attempt = () => {
    if (done || state.passed) return
    const v = gradeRecall(target, value)
    setVerdict(v)
    patch({ attempts: state.attempts + 1, passed: v.pass || state.passed })
  }

  const reveal = () => {
    if (!canReveal(state)) return
    patch({ revealed: true })
  }

  const nextTarget = () => {
    if (index + 1 >= payload.targets.length) {
      if (completed.current) return
      completed.current = true
      setDone(true)
      onDone({
        pass: true,
        detail: {
          targets: states.map((s, i) => ({
            target: payload.targets[i],
            attempts: s.attempts,
            revealed: s.revealed,
          })),
        },
      })
      return
    }
    setIndex((i) => i + 1)
    setValue('')
    setVerdict(null)
  }

  const onKey = (a: KeyAction) => {
    if (done || state.passed) return
    if (a.type === 'backspace') {
      setValue((v) => {
        const points = Array.from(v)
        points.pop()
        return points.join('')
      })
    } else if (a.type === 'space') {
      setValue((v) => v + ' ')
    } else {
      setValue((v) => v + a.value)
    }
  }

  return (
    <div className="mech recall">
      <p className="recall-prompt">{payload.prompt}</p>
      <p className="recall-count">
        Word {index + 1} of {payload.targets.length}, from memory first.
      </p>

      {state.revealed && (
        <p className="recall-revealed" lang="bn" translate="no">
          {target}
        </p>
      )}

      <label className="write-label">
        <span>Write it here, on the keyboard below or your own.</span>
        <input
          className="write"
          lang="bn"
          translate="no"
          dir="ltr"
          type="text"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={value}
          disabled={done || state.passed}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <Keyboard onKey={onKey} />

      <div aria-live="polite">
        {verdict && !verdict.pass && !state.passed && (
          <div className="verdict verdict-fail">
            <p>
              Not yet. Cluster {verdict.firstDiff + 1} is where the ink and your memory part ways.
              {verdict.receivedAt === '(end)'
                ? ' Something is missing at the end.'
                : verdict.expectedAt === '(end)'
                  ? ' The word ends sooner than you wrote.'
                  : ''}
            </p>
          </div>
        )}
        {state.passed && !done && (
          <p className="verdict verdict-pass">
            {state.revealed
              ? 'Written, with one look at the page. Tomorrow, try it cold.'
              : 'From memory, clean. That ink is dry now.'}
          </p>
        )}
        {done && (
          <p className="verdict verdict-pass mech-done">
            All of yesterday&apos;s ink rewritten. The words that needed a look are marked, honestly.
          </p>
        )}
      </div>

      <div className="mech-actions">
        {!state.passed && !done && (
          <button type="button" className="bplate" disabled={value.trim() === ''} onClick={attempt}>
            Judge the writing
          </button>
        )}
        {canReveal(state) && (
          <button type="button" className="btn btn-quiet" onClick={reveal}>
            Show me, this once
          </button>
        )}
        {state.passed && !done && (
          <button type="button" className="bplate" onClick={nextTarget}>
            {index + 1 >= payload.targets.length ? 'Close the page' : 'Next word'}
          </button>
        )}
      </div>
    </div>
  )
}
