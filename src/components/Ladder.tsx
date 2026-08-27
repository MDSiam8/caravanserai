/**
 * The Ladder — the decoder text read three times, against yourself.
 *
 * Rung 1 sets the baseline; rungs 2 and 3 race it. The times are measured
 * by the machine, to the tenth of a second. The clean-reading claim is the
 * learner's own word (no ASR in Phase 1), and the result says both plainly:
 * machine-measured time, self-attested accuracy. Neither is dressed up as
 * the other.
 *
 * The baseline lives in the lang-progress store's `ladderBaselines` slot,
 * keyed `trackId:blockId`, through the store's own setLadderBaseline —
 * which keeps the FIRST timing forever, so a learner who returns tomorrow
 * races the same yesterday's self.
 */
import { useEffect, useRef, useState } from 'react'
import type { LadderPayload } from '@content/types'
import { useLangProgress } from '@/state/progress'

/* ── The baseline slot, through the store's own action ───────────────── */

/** The learner's baseline read for this block, in seconds, if one stands. */
export function readLadderBaseline(trackId: string, blockId: string): number | undefined {
  return useLangProgress.getState().ladderBaselines[`${trackId}:${blockId}`]
}

/** Record a timing; the store keeps only the first as the baseline. */
export function writeLadderBaseline(trackId: string, blockId: string, seconds: number): void {
  useLangProgress.getState().setLadderBaseline(trackId, blockId, seconds)
}

/* ── Pure rung comparison ────────────────────────────────────────────── */

export interface RungComparison {
  /** Positive when this rung beat the baseline. Seconds. */
  delta: number
  faster: boolean
}

export function compareRung(baselineSeconds: number, rungSeconds: number): RungComparison {
  return { delta: baselineSeconds - rungSeconds, faster: rungSeconds < baselineSeconds }
}

export function formatSeconds(seconds: number): string {
  return `${seconds.toFixed(1)}s`
}

/* ── The Ladder itself ───────────────────────────────────────────────── */

const RUNGS = 3

export default function Ladder({
  payload,
  onDone,
  trackId,
  blockId,
}: {
  payload: LadderPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
  /** The track the night belongs to. Defaults to 'bn'. */
  trackId?: string
  /**
   * The night block's id, the pinned baseline key. When the page renders
   * blind without it, the text itself keys the baseline; stable, if plainer.
   */
  blockId?: string
}) {
  const track = trackId ?? 'bn'
  const block = blockId ?? `ladder:${payload.text}`
  const [times, setTimes] = useState<number[]>(() => {
    /* A baseline stored from an earlier sitting counts as rung 1 done. */
    const kept = readLadderBaseline(track, block)
    return kept === undefined ? [] : [kept]
  })
  const resumed = useRef(times.length > 0)
  const [running, setRunning] = useState<{ startedAt: number } | null>(null)
  const [nowTick, setNowTick] = useState(() => Date.now())
  const [done, setDone] = useState(false)
  const completed = useRef(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setNowTick(Date.now()), 100)
    return () => window.clearInterval(id)
  }, [running])

  const rung = times.length /* 0-based: the rung about to run */
  const baseline = times[0]

  const start = () => {
    if (done || running) return
    setRunning({ startedAt: Date.now() })
    setNowTick(Date.now())
  }

  const stumbled = () => {
    /* An honest do-over: the timer is discarded, the rung runs again. */
    setRunning(null)
  }

  const readClean = () => {
    if (!running || done) return
    const seconds = (Date.now() - running.startedAt) / 1000
    const nextTimes = [...times, seconds]
    if (rung === 0) writeLadderBaseline(track, block, seconds)
    setTimes(nextTimes)
    setRunning(null)
    if (nextTimes.length >= RUNGS && !completed.current) {
      completed.current = true
      setDone(true)
      onDone({
        pass: true,
        detail: {
          verification: 'self',
          baselineSeconds: nextTimes[0],
          times: nextTimes,
        },
      })
    }
  }

  return (
    <div className="mech ladder">
      <p className="ladder-intro">
        Read this aloud three times. The first read sets your baseline. The next two race it. The
        machine holds the stopwatch; the clean reading is your own word.
      </p>

      <p className="ladder-text" lang="bn" translate="no">
        {payload.text}
      </p>

      {resumed.current && !done && rung === 1 && !running && (
        <p className="ladder-note">
          Your baseline from an earlier sitting stands: {formatSeconds(baseline)}. Rungs two and
          three race it now.
        </p>
      )}

      <ol className="ladder-rungs">
        {Array.from({ length: RUNGS }, (_, i) => {
          const t = times[i]
          return (
            <li key={i} className={t !== undefined ? 'ladder-rung ladder-rung-done' : 'ladder-rung'}>
              {i === 0 ? 'Baseline' : `Rung ${i + 1}`}
              {t !== undefined && (
                <>
                  : {formatSeconds(t)}
                  {i > 0 &&
                    (compareRung(baseline, t).faster
                      ? `, ${formatSeconds(compareRung(baseline, t).delta)} inside your baseline`
                      : ', not past the baseline this time, and honestly said')}
                </>
              )}
            </li>
          )
        })}
      </ol>

      {running && (
        <p className="ladder-clock" aria-live="off">
          Reading: {formatSeconds(Math.max(0, nowTick - running.startedAt) / 1000)}
        </p>
      )}

      <div aria-live="polite">
        {done && (
          <p className="verdict verdict-pass mech-done">
            Three rungs climbed. Times measured by the machine; the clean readings rest on your own
            word, and that is said wherever this result travels.
          </p>
        )}
      </div>

      <div className="mech-actions">
        {!done && !running && (
          <button type="button" className="bplate" onClick={start}>
            {rung === 0 ? 'Start the baseline read' : `Start rung ${rung + 1}`}
          </button>
        )}
        {running && (
          <>
            <button type="button" className="btn btn-quiet" onClick={stumbled}>
              I stumbled, run it again
            </button>
            <button type="button" className="bplate" onClick={readClean}>
              I read it clean
            </button>
          </>
        )}
      </div>
    </div>
  )
}
