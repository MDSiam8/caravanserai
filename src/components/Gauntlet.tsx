/**
 * The Gauntlet — rapid rounds against an honest clock.
 *
 * Each round has its own visible countdown (windowSeconds). The streak
 * shown is real: consecutive correct answers, nothing invented. Speed never
 * eats teaching: every miss opens the misconception feedback and the clock
 * is frozen while that feedback is open, so reading the teaching costs the
 * learner nothing. Running out of time is a miss with an honest note, never
 * a punishment beyond the tally.
 *
 * The result is plain arithmetic: rounds correct out of total, plus the
 * misconception ids behind the misses. Both the clock freeze and the tally
 * are pure functions, unit-tested without a DOM.
 */
import { useEffect, useRef, useState } from 'react'
import type { GauntletPayload } from '@content/types'
import { readTimer, shuffled, type TimerReading } from './Ear'
import { OptionGroup, ringEligible } from './OptionGroup'

/* ── Pure clock with an honest freeze ────────────────────────────────── */

/**
 * The round clock. While feedback is open the clock is frozen at
 * `frozenAtMs`; time spent reading the teaching never burns the window.
 * `pausedMs` credits back any time the round spent frozen, for callers that
 * resume the same round after a freeze.
 */
export function readGauntletClock(
  windowSeconds: number,
  roundStartMs: number,
  pausedMs: number,
  frozenAtMs: number | null,
  nowMs: number
): TimerReading {
  const effectiveNow = frozenAtMs ?? nowMs
  return readTimer(windowSeconds, roundStartMs + pausedMs, effectiveNow)
}

/* ── Pure result math ────────────────────────────────────────────────── */

export interface GauntletOutcome {
  correct: boolean
  misconceptionId?: string
}

export interface GauntletTally {
  correct: number
  total: number
  missIds: string[]
}

export function tallyGauntlet(outcomes: GauntletOutcome[]): GauntletTally {
  return {
    correct: outcomes.filter((o) => o.correct).length,
    total: outcomes.length,
    missIds: outcomes.filter((o) => !o.correct && o.misconceptionId).map((o) => o.misconceptionId as string),
  }
}

/** The honest streak: consecutive correct answers at the tail of the run. */
export function streakOf(outcomes: GauntletOutcome[]): number {
  let s = 0
  for (let i = outcomes.length - 1; i >= 0 && outcomes[i].correct; i--) s++
  return s
}

/* ── The Gauntlet itself ─────────────────────────────────────────────── */

interface RoundVerdict {
  correct: boolean
  feedback: string
  timeout?: boolean
}

export default function Gauntlet({
  payload,
  onDone,
}: {
  payload: GauntletPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
}) {
  const [round, setRound] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [verdict, setVerdict] = useState<RoundVerdict | null>(null)
  const [done, setDone] = useState(false)
  const [nowTick, setNowTick] = useState(() => Date.now())
  const roundStart = useRef(Date.now())
  const frozenAt = useRef<number | null>(null)
  const outcomes = useRef<GauntletOutcome[]>([])
  const completed = useRef(false)

  const current = payload.rounds[round]
  const order = shuffled(current.options.length, round)
  const clock = readGauntletClock(payload.windowSeconds, roundStart.current, 0, frozenAt.current, nowTick)

  /* The ticking clock. Stops while feedback is open or the run is over. */
  useEffect(() => {
    if (done || verdict) return
    const id = window.setInterval(() => setNowTick(Date.now()), 200)
    return () => window.clearInterval(id)
  }, [done, verdict, round])

  /* The window running out is a miss with an honest note, shown like any
     other miss: feedback first, next round only after reading it. */
  useEffect(() => {
    if (done || verdict || !clock.overtime) return
    frozenAt.current = Date.now()
    outcomes.current = [...outcomes.current, { correct: false }]
    const answer = current.options.find((o) => o.correct)?.text ?? ''
    setVerdict({
      correct: false,
      timeout: true,
      feedback: `The clock ran out before you chose. The answer was ${answer}. Speed comes back once the shape is sure; take the next round at your own pace of eye.`,
    })
  }, [clock.overtime, done, verdict, current])

  const check = () => {
    if (selected === null || verdict || done) return
    frozenAt.current = Date.now()
    const opt = current.options[order[selected]]
    const correct = opt.correct === true
    outcomes.current = [...outcomes.current, { correct, misconceptionId: opt.misconceptionId }]
    setVerdict({ correct, feedback: opt.feedback })
  }

  const next = () => {
    if (done) return
    if (round + 1 >= payload.rounds.length) {
      if (completed.current) return
      completed.current = true
      setDone(true)
      const tally = tallyGauntlet(outcomes.current)
      onDone({ pass: tally.correct === tally.total, detail: tally })
      return
    }
    setRound((r) => r + 1)
    setSelected(null)
    setVerdict(null)
    roundStart.current = Date.now()
    frozenAt.current = null
    setNowTick(Date.now())
  }

  const streak = streakOf(outcomes.current)
  const tally = tallyGauntlet(outcomes.current)

  return (
    <div className="mech gauntlet">
      <p className="gauntlet-count">
        Round {Math.min(round + 1, payload.rounds.length)} of {payload.rounds.length}. Run of correct
        answers: {streak}.
      </p>

      <p
        className="mech-clock gauntlet-clock"
        aria-live="off"
        style={
          {
            '--burn': verdict ? 1 : Math.max(0, clock.secondsLeft / payload.windowSeconds),
          } as React.CSSProperties
        }
      >
        {verdict
          ? 'The clock is held while you read.'
          : clock.overtime
            ? 'The clock has run out.'
            : `On the clock: ${clock.secondsLeft} ${clock.secondsLeft === 1 ? 'second' : 'seconds'} left.`}
      </p>

      {!done && (
        <>
          <p className="gauntlet-prompt">{current.prompt}</p>
          <OptionGroup
            label="Choose, before the clock empties."
            options={order.map((i) => current.options[i].text)}
            selected={selected}
            onSelect={(i) => {
              if (!verdict) setSelected(i)
            }}
            disabled={!!verdict || done}
            script
            dropped={!!verdict}
            earnedIndex={verdict?.correct && !verdict.timeout ? selected : null}
          />
        </>
      )}

      <div aria-live="polite">
        {verdict && (
          <div className={`verdict ${verdict.correct ? 'verdict-pass' : 'verdict-fail'}`}>
            <p>{verdict.feedback}</p>
          </div>
        )}
        {done && (
          <p className="verdict verdict-pass mech-done">
            The gauntlet is run: {tally.correct} of {tally.total} rounds clean.
            {tally.correct === tally.total
              ? ' Every round, inside its window or out of it, was yours.'
              : ' The misses each named their confusion; they will come back around.'}
          </p>
        )}
      </div>

      <div className="mech-actions">
        {!verdict && !done && (
          <button type="button" className="bplate" disabled={selected === null} onClick={check}>
            {ringEligible(current.options.map((o) => o.text), true) ? 'Drop the alidade' : 'Check'}
          </button>
        )}
        {verdict && !done && (
          <button type="button" className="bplate" onClick={next}>
            {round + 1 >= payload.rounds.length ? 'Close the gauntlet' : 'Next round'}
          </button>
        )}
      </div>
    </div>
  )
}
