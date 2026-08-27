/**
 * The Ear — hear a known word, choose which spelling it is.
 *
 * Mastery is a run of consecutive correct answers within this exercise,
 * never a calendar streak (01-PRODUCT-SPEC section 5). Options reshuffle
 * between rounds so the run proves reading, not memory of a position — and
 * `shuffled` GUARANTEES adjacent rounds differ, because the old shuffle's
 * multiply overflowed past 2^53 and quietly dealt every round the same
 * order, letting position memory answer the mastery round.
 *
 * Phase 1 honesty: most audio is declared pending because recording real
 * Bangla voices is human work still under way. When the audio is pending
 * the Ear says so plainly and hands the learner the roman reading instead,
 * so the drill still works by sound, spoken in the learner's own head.
 * A `{ seed }` reference plays the learner's own stored recording; if that
 * recording is not on this device, the same honest note appears.
 *
 * A timed payload shows a plain countdown. Running out never fails the
 * learner and never blocks the run; it only marks the result overtime,
 * and the elapsed time rides up with the completion.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import type { EarPayload, Misconception } from '@content/types'
import { useResolvedAudio } from '@/state/audio'
import { AudioInk } from './AudioInk'
import { OptionGroup, ringEligible } from './OptionGroup'
import './mechanics.css'

/* ── Deterministic shuffle, adjacent rounds guaranteed distinct ──────── */

/** mulberry32 — Math.imul keeps every step inside 32 bits, no overflow. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function drawOrder(count: number, round: number, salt: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i)
  const rand = mulberry32(Math.imul(round + 1, 0x9e3779b9) + Math.imul(salt, 0x85ebca6b) + 97)
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/**
 * Deterministic order for a round, exported for the unit tests. For two or
 * more options the order always differs from the previous round's, so a
 * learner can never ride one remembered position through the run.
 */
export function shuffled(count: number, round: number): number[] {
  let order = drawOrder(count, round, 0)
  if (count < 2 || round === 0) return order
  const prev = shuffled(count, round - 1)
  let salt = 1
  while (order.every((v, i) => v === prev[i])) order = drawOrder(count, round, salt++)
  return order
}

/* ── Timer math, pure and shared (Decoder imports this too) ──────────── */

export interface TimerReading {
  /** Whole seconds still on the clock, never negative. */
  secondsLeft: number
  /** True from the moment the clock hits zero. Honest, never punitive. */
  overtime: boolean
  elapsedMs: number
}

/** The one place timed mechanics turn timestamps into a countdown. */
export function readTimer(limitSeconds: number, startedAtMs: number, nowMs: number): TimerReading {
  const elapsedMs = Math.max(0, nowMs - startedAtMs)
  const leftMs = limitSeconds * 1000 - elapsedMs
  return {
    secondsLeft: Math.max(0, Math.ceil(leftMs / 1000)),
    overtime: leftMs <= 0,
    elapsedMs,
  }
}

/** Ticking countdown for a timed payload; null when the payload is untimed. */
function useCountdown(seconds: number | undefined, running: boolean): TimerReading | null {
  const startedAt = useRef(Date.now())
  const [reading, setReading] = useState<TimerReading | null>(() =>
    seconds === undefined ? null : readTimer(seconds, startedAt.current, Date.now())
  )
  useEffect(() => {
    if (seconds === undefined || !running) return
    const tick = () => setReading(readTimer(seconds, startedAt.current, Date.now()))
    tick()
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
  }, [seconds, running])
  return reading
}

/* ── The Ear ─────────────────────────────────────────────────────────── */

export interface EarProps {
  payload: EarPayload
  misconceptions: Misconception[]
  /** Roman reading of the word the pending audio would speak. */
  pendingRoman?: string
  /** Consecutive correct answers that close the exercise. */
  streakTarget?: number
  /** Fired once, on the very first graded answer. Gates score this. */
  onFirstAnswer?: (pass: boolean) => void
  /** Fired once, when the run is complete. Timed runs report their clock. */
  onComplete: (result?: { elapsedMs: number; overtime: boolean }) => void
}

interface Verdict {
  correct: boolean
  feedback: string
  reply?: string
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
  const audio = useResolvedAudio(payload.audio)
  const clock = useCountdown(payload.timed?.seconds, !done)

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
      onComplete(clock ? { elapsedMs: clock.elapsedMs, overtime: clock.overtime } : undefined)
    }
  }

  const nextRound = () => {
    setRound((r) => r + 1)
    setSelected(null)
    setVerdict(null)
  }

  return (
    <div className="mech ear">
      {audio.kind === 'asset' || audio.kind === 'seed' ? (
        <p className="mech-lead">
          <AudioInk src={audio.src} label={audio.kind === 'seed' ? 'Hear your own voice' : 'Hear the word'} />
        </p>
      ) : audio.kind === 'seed-missing' ? (
        <div className="pending-note">
          <span className="pending-tag">YOUR RECORDING IS NOT HERE</span>
          <p>
            This round plays a recording you make in an earlier night, and it is not on this device.
            For tonight, read by sound:{' '}
            {pendingRoman ? (
              <>
                say <strong className="roman">{pendingRoman}</strong> out loud, then find its spelling.
              </>
            ) : (
              <>say the word from this night out loud, then find its spelling.</>
            )}
          </p>
        </div>
      ) : audio.kind === 'resolving' ? (
        <p className="mech-lead">Finding your recording on this device.</p>
      ) : (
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
      )}

      {clock && payload.timed && (
        <p
          className="mech-clock"
          aria-live="off"
          style={{ '--burn': Math.max(0, 1 - clock.elapsedMs / (payload.timed.seconds * 1000)) } as React.CSSProperties}
        >
          {clock.overtime
            ? 'The clock has run out. Finish the run anyway; it will be marked overtime, nothing worse.'
            : `On the clock: ${clock.secondsLeft} ${clock.secondsLeft === 1 ? 'second' : 'seconds'} left.`}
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
        dropped={!!verdict}
        earnedIndex={verdict?.correct ? selected : null}
      />

      {/* The scribe's annotation reads before the road on: verdict first,
          directly under the chosen option, then the actions. */}
      <div aria-live="polite">
        {verdict && (
          <div className={`verdict ${verdict.correct ? 'verdict-pass' : 'verdict-fail'}`}>
            <p>{verdict.feedback}</p>
            {verdict.reply && <p className="reply">{verdict.reply}</p>}
          </div>
        )}
        {done && <p className="verdict verdict-pass mech-done">Run complete. Your ear and the page agree.</p>}
      </div>

      <div className="mech-actions">
        {!verdict && !done && (
          <button type="button" className="bplate" disabled={selected === null} onClick={check}>
            {ringEligible(payload.options.map((o) => o.text), true) ? 'Drop the alidade' : 'Check the spelling'}
          </button>
        )}
        {verdict && !done && (
          <button type="button" className="bplate" onClick={nextRound}>
            {verdict.correct ? 'Again, to make it a run' : 'Try a fresh round'}
          </button>
        )}
      </div>
    </div>
  )
}
