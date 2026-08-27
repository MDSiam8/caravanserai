/**
 * The Bench — the compositor's word builder.
 *
 * Sorts (pieces of movable type) sit in a drawer. The learner seats them
 * into the composing stick by tap or by pointer drag, then strikes. The
 * strike grades the seated sequence through gradeScribe, the one place
 * script answers are compared (the answer-key law). A wrong strike teaches:
 * the feedback names the slot where the stick and the word part ways, built
 * from gradeScribe's firstDiff. A clean strike earns.
 *
 * mode 'assemble' shows the target as a model above the stick.
 * mode 'forge' shows only the prompt: a spoken-word description (string) or
 * an audio reference. The learner builds the spelling cold.
 *
 * The touch lesson, learned in the r2-fusion demo: after a captured pointer
 * drag, the browser synthesizes a click that lands wherever the finger
 * lifted. All activation therefore happens on pointerup, and the model
 * carries a swallow flag so that synthesized click is consumed once and
 * does nothing. Seating is idempotent: a sort already out of the drawer
 * cannot be seated twice by a stray event.
 *
 * All state transitions live in reduceBench, a pure reducer, so the tap
 * path, the drag path and the swallowed click are unit-testable without a
 * DOM.
 */
import { useRef, useState } from 'react'
import type { AudioRef, BenchPayload } from '@content/types'
import { clusters, gradeScribe, type ScribeVerdict } from '@/engine/scribe'
import { useResolvedAudio } from '@/state/audio'
import { AudioInk } from './AudioInk'

/* ── The pure bench model ────────────────────────────────────────────── */

export interface BenchSession {
  pointerId: number
  sortIdx: number
  startX: number
  startY: number
  dragging: boolean
}

export interface BenchModel {
  /** Sort indices still in the drawer, drawer order (ascending). */
  tray: number[]
  /** Sort indices seated in the composing stick, left to right. */
  seated: number[]
  /** The live pointer gesture, or null. */
  session: BenchSession | null
  /**
   * True right after a pointerup acted, so the click the browser
   * synthesizes from the same tap or drag is consumed once and ignored.
   */
  swallowClick: boolean
}

/** Movement past this many pixels turns a press into a drag. */
export const DRAG_SLOP = 8

export function benchModel(sorts: string[]): BenchModel {
  return { tray: sorts.map((_, i) => i), seated: [], session: null, swallowClick: false }
}

export type BenchEvent =
  | { type: 'pointerdown'; pointerId: number; sortIdx: number; x: number; y: number }
  | { type: 'pointermove'; pointerId: number; x: number; y: number }
  /** drop: seated position to insert before, 'stick' to append, 'off' elsewhere. */
  | { type: 'pointerup'; pointerId: number; drop: number | 'stick' | 'off' }
  | { type: 'pointercancel'; pointerId: number }
  /** A click on a drawer sort (keyboard activation, or a synthesized tap click). */
  | { type: 'clickSort'; sortIdx: number }
  /** A click on a seated sort: lift it back to the drawer. */
  | { type: 'tapSeated'; position: number }
  | { type: 'clear' }

function seatSort(m: BenchModel, sortIdx: number, at: number | 'stick'): BenchModel {
  const ti = m.tray.indexOf(sortIdx)
  if (ti === -1) return m /* idempotent: already seated, or unknown */
  const tray = m.tray.filter((_, i) => i !== ti)
  const seated = [...m.seated]
  const pos = at === 'stick' ? seated.length : Math.max(0, Math.min(at, seated.length))
  seated.splice(pos, 0, sortIdx)
  return { ...m, tray, seated }
}

function unseatSort(m: BenchModel, position: number): BenchModel {
  if (position < 0 || position >= m.seated.length) return m
  const sortIdx = m.seated[position]
  const seated = m.seated.filter((_, i) => i !== position)
  const tray = [...m.tray, sortIdx].sort((a, b) => a - b)
  return { ...m, tray, seated }
}

export function reduceBench(m: BenchModel, e: BenchEvent): BenchModel {
  switch (e.type) {
    case 'pointerdown': {
      if (!m.tray.includes(e.sortIdx)) return { ...m, swallowClick: false }
      return {
        ...m,
        swallowClick: false,
        session: { pointerId: e.pointerId, sortIdx: e.sortIdx, startX: e.x, startY: e.y, dragging: false },
      }
    }
    case 'pointermove': {
      const s = m.session
      if (!s || s.pointerId !== e.pointerId || s.dragging) return m
      const far = Math.hypot(e.x - s.startX, e.y - s.startY) > DRAG_SLOP
      return far ? { ...m, session: { ...s, dragging: true } } : m
    }
    case 'pointerup': {
      const s = m.session
      if (!s || s.pointerId !== e.pointerId) return m
      const settled: BenchModel = { ...m, session: null, swallowClick: true }
      /* A tap (never dragged) seats at the end of the stick, wherever the
         finger happens to lift. A drag seats where it was dropped, or
         cancels cleanly when dropped off-target. */
      if (!s.dragging) return seatSort(settled, s.sortIdx, 'stick')
      if (e.drop === 'off') return settled
      return seatSort(settled, s.sortIdx, e.drop)
    }
    case 'pointercancel': {
      const s = m.session
      if (!s || s.pointerId !== e.pointerId) return m
      return { ...m, session: null }
    }
    case 'clickSort': {
      if (m.swallowClick) return { ...m, swallowClick: false }
      return seatSort(m, e.sortIdx, 'stick')
    }
    case 'tapSeated': {
      if (m.swallowClick) return { ...m, swallowClick: false }
      return unseatSort(m, e.position)
    }
    case 'clear': {
      if (m.seated.length === 0) return m
      return { ...m, seated: [], tray: [...m.tray, ...m.seated].sort((a, b) => a - b) }
    }
  }
}

/* ── The strike: grading through the one grader ──────────────────────── */

export interface StrikeVerdict {
  pass: boolean
  verdict: ScribeVerdict
  /** Zero-based seated slot where the writing diverges, or null. */
  slot: number | null
  /** The teaching line, built from firstDiff. */
  feedback: string
}

/**
 * Map gradeScribe's firstDiff (a grapheme cluster index) back to a seated
 * slot. A cluster can span several sorts (a consonant sort plus a kar
 * sort), so the span of contributing slots is found first, then the blame
 * falls on the last slot in the span whose sort does not belong to the
 * expected cluster; failing that, the span's first slot.
 */
function divergingSlot(seatedTexts: string[], firstDiff: number, expectedAt: string): number | null {
  const counts = seatedTexts.map((_, k) => clusters(seatedTexts.slice(0, k + 1).join('')).length)
  const total = counts[counts.length - 1] ?? 0
  if (firstDiff >= total) return null /* the stick stops before the diff */
  const start = counts.findIndex((c) => c > firstDiff)
  if (start === -1) return null
  let end = start
  while (end + 1 < counts.length && counts[end + 1] === firstDiff + 1) end++
  if (expectedAt !== '(end)') {
    for (let k = end; k >= start; k--) {
      if (!expectedAt.includes(seatedTexts[k])) return k
    }
  }
  return start
}

export function strike(target: string, sorts: string[], seated: number[]): StrikeVerdict {
  const seatedTexts = seated.map((i) => sorts[i])
  const verdict = gradeScribe(target, seatedTexts.join(''))
  if (verdict.pass) {
    return {
      pass: true,
      verdict,
      slot: null,
      feedback: 'A clean strike. Every sort sits where the word wants it.',
    }
  }
  const expectedAt = verdict.expectedAt ?? '(end)'
  const receivedAt = verdict.receivedAt ?? '(end)'
  if (receivedAt === '(end)') {
    return {
      pass: false,
      verdict,
      slot: null,
      feedback: `The stick stops early. The next sort should build ${expectedAt}.`,
    }
  }
  const slot = divergingSlot(seatedTexts, verdict.firstDiff, expectedAt)
  if (slot === null) {
    return {
      pass: false,
      verdict,
      slot: null,
      feedback: `The stick stops early. The next sort should build ${expectedAt}.`,
    }
  }
  if (expectedAt === '(end)') {
    return {
      pass: false,
      verdict,
      slot,
      feedback: `The word ends before slot ${slot + 1}. Lift ${seatedTexts[slot]} back out.`,
    }
  }
  return {
    pass: false,
    verdict,
    slot,
    feedback: `The word turns at slot ${slot + 1}. That part of the stick reads ${receivedAt}. The word wants ${expectedAt} there.`,
  }
}

/* ── Hints, revealed one at a time ───────────────────────────────────── */

function BenchHints({ hints }: { hints: readonly string[] }) {
  const [shown, setShown] = useState(0)
  return (
    <div className="hints">
      {hints.slice(0, shown).map((h, i) => (
        <p key={i} className="hint">
          {h}
        </p>
      ))}
      {shown < hints.length && (
        <button type="button" className="btn btn-quiet" onClick={() => setShown((s) => s + 1)}>
          {shown === 0 ? 'Need a hint?' : 'Another hint'}
        </button>
      )}
    </div>
  )
}

/* ── The Bench itself ────────────────────────────────────────────────── */

export default function Bench({
  payload,
  onDone,
}: {
  payload: BenchPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
}) {
  const modelRef = useRef<BenchModel | null>(null)
  if (modelRef.current === null) modelRef.current = benchModel(payload.sorts)
  const [, force] = useState(0)
  const [result, setResult] = useState<StrikeVerdict | null>(null)
  const [done, setDone] = useState(false)
  const [ghost, setGhost] = useState<{ x: number; y: number; sortIdx: number } | null>(null)
  const attempts = useRef(0)
  const completed = useRef(false)

  const promptAudio: AudioRef | null = typeof payload.prompt === 'object' ? payload.prompt : null
  const audio = useResolvedAudio(payload.mode === 'forge' ? promptAudio : null)

  const dispatch = (e: BenchEvent) => {
    const before = modelRef.current!
    const after = reduceBench(before, e)
    modelRef.current = after
    /* A change to the stick makes the last verdict stale ink. */
    if (after.seated !== before.seated) setResult(null)
    force((x) => x + 1)
  }

  const down = (e: React.PointerEvent, sortIdx: number) => {
    if (done) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    dispatch({ type: 'pointerdown', pointerId: e.pointerId, sortIdx, x: e.clientX, y: e.clientY })
  }

  const move = (e: React.PointerEvent) => {
    dispatch({ type: 'pointermove', pointerId: e.pointerId, x: e.clientX, y: e.clientY })
    const s = modelRef.current!.session
    if (s && s.pointerId === e.pointerId && s.dragging)
      setGhost({ x: e.clientX, y: e.clientY, sortIdx: s.sortIdx })
  }

  const up = (e: React.PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)
    const raw = el?.closest?.('[data-bench-drop]')?.getAttribute('data-bench-drop') ?? null
    const drop: number | 'stick' | 'off' = raw === null ? 'off' : raw === 'stick' ? 'stick' : Number(raw)
    dispatch({ type: 'pointerup', pointerId: e.pointerId, drop })
    setGhost(null)
  }

  const cancel = (e: React.PointerEvent) => {
    dispatch({ type: 'pointercancel', pointerId: e.pointerId })
    setGhost(null)
  }

  const doStrike = () => {
    if (done) return
    attempts.current += 1
    const r = strike(payload.target, payload.sorts, modelRef.current!.seated)
    setResult(r)
    if (r.pass && !completed.current) {
      completed.current = true
      setDone(true)
      onDone({ pass: true, detail: { attempts: attempts.current } })
    }
  }

  const m = modelRef.current!

  return (
    <div className="mech bench">
      {payload.mode === 'assemble' ? (
        <>
          <p className="bench-model" lang="bn" translate="no">
            {payload.target}
          </p>
          {typeof payload.prompt === 'string' && payload.prompt !== '' && (
            <p className="bench-prompt">{payload.prompt}</p>
          )}
        </>
      ) : typeof payload.prompt === 'string' ? (
        <p className="bench-prompt">{payload.prompt}</p>
      ) : audio.kind === 'asset' || audio.kind === 'seed' ? (
        <p className="bench-prompt">
          <AudioInk src={audio.src} label={audio.kind === 'seed' ? 'Hear your own voice say the word' : 'Hear the word'} />
        </p>
      ) : audio.kind === 'resolving' ? (
        <p className="bench-prompt">Finding your recording on this device.</p>
      ) : (
        <div className="pending-note">
          <span className="pending-tag">
            {audio.kind === 'seed-missing' ? 'YOUR RECORDING IS NOT HERE' : 'RECORDING STILL TO COME'}
          </span>
          <p>Say the word from this night out loud, then set it in type.</p>
        </div>
      )}

      <div className={`bench-bay${done ? ' bench-earned' : ''}`}>
        <div className="bench-side">
          <p className="b-label">the sort drawer</p>
          <div
            className="sortdrawer bench-drawer"
            role="list"
            aria-label="The sort drawer. Tap a sort to seat it in the channel, or drag it to a seat."
          >
            {payload.sorts.map((sort, sortIdx) =>
              m.tray.includes(sortIdx) ? (
                <button
                  key={sortIdx}
                  type="button"
                  className="sortkey bench-sort"
                  lang="bn"
                  translate="no"
                  style={{ touchAction: 'none' }}
                  disabled={done}
                  onPointerDown={(e) => down(e, sortIdx)}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={cancel}
                  onClick={() => dispatch({ type: 'clickSort', sortIdx })}
                >
                  {sort}
                </button>
              ) : (
                /* Lifted from the drawer: the fitted socket stays, the letter
                   engraved as its label (fusion source). Decoration only; the
                   seated sort itself is the interactive element. */
                <span key={sortIdx} className="sortkey spent" lang="bn" translate="no" aria-hidden="true">
                  {sort}
                </span>
              )
            )}
            {m.tray.length === 0 && <span className="sr-only">Every sort is out of the drawer.</span>}
          </div>
        </div>

        <div className="bench-side">
          <p className="b-label">the matrix channel</p>
          <div className="bench-channelrow">
            <div
              className="channel bench-stick"
              data-bench-drop="stick"
              role="list"
              aria-label="The matrix channel. Seated sorts read left to right."
            >
              <div
                key={`platen-${attempts.current}`}
                className={attempts.current > 0 ? 'platen platen-slam' : 'platen'}
                aria-hidden="true"
              />
              {m.seated.length === 0 && (
                <span className="bench-stick-empty">The channel is empty. Seat your sorts here.</span>
              )}
              {m.seated.map((sortIdx, position) => (
                <button
                  key={`${sortIdx}-${position}`}
                  type="button"
                  className={`mslot filled bench-slot${
                    result && !result.pass && result.slot === position ? ' want' : ''
                  }`}
                  data-bench-drop={position}
                  lang="bn"
                  translate="no"
                  aria-label={`Seat ${position + 1}: ${payload.sorts[sortIdx]}. Press to lift it back to the drawer.`}
                  disabled={done}
                  onClick={() => dispatch({ type: 'tapSeated', position })}
                >
                  {payload.sorts[sortIdx]}
                </button>
              ))}
              {/* the waiting seat: where the next sort lands (decoration; a
                  drop here resolves to the channel's own 'stick' target) */}
              {!done && <span className="mslot mslot-next" aria-hidden="true" />}
            </div>
            <button
              type="button"
              className="benchlever"
              disabled={done || m.seated.length === 0}
              onClick={doStrike}
              aria-label={
                m.seated.length === 0 ? 'Strike the plate. Seat a sort first.' : 'Strike the plate.'
              }
            >
              <span className="handle" aria-hidden="true" />
              <span className="l-label">Strike the plate</span>
            </button>
          </div>
          <div className="b-actions">
            <button
              type="button"
              className="btn btn-quiet"
              disabled={done || m.seated.length === 0}
              onClick={() => dispatch({ type: 'clear' })}
            >
              Lift the sorts back
            </button>
          </div>
        </div>
      </div>

      {ghost && (
        <span
          className="bench-ghost"
          lang="bn"
          translate="no"
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: ghost.x,
            top: ghost.y,
            transform: 'translate(-50%, -120%)',
            pointerEvents: 'none',
          }}
        >
          {payload.sorts[ghost.sortIdx]}
        </span>
      )}

      <div aria-live="polite">
        {result && !result.pass && (
          <div className="verdict verdict-fail slip-struck">
            <p>{result.feedback}</p>
            <p className="reply">Grey ink is proof ink. Nothing is wasted. Lift the sorts and set again.</p>
          </div>
        )}
        {done && (
          <div className="verdict verdict-pass slip-struck">
            <p className="bench-word" lang="bn" translate="no">
              {payload.target}
            </p>
            <p className="mech-done">A clean strike. The word stands in your own type now.</p>
          </div>
        )}
      </div>

      <BenchHints hints={payload.hints} />
    </div>
  )
}
