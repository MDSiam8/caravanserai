/**
 * The Scribe — script production, scaffold fading across three modes.
 *
 * trace: a canvas over a faint model glyph. Phase 1 judges coverage of the
 *   model's ink, generously; stroke order is not judged yet, and the copy
 *   says shape first. An untouched slate can never pass: no ink, no cover.
 * copy: the model shown, input below.
 * dictation: the audio prompt (or, while recordings are pending, an honest
 *   roman fallback) and input only. The scaffold is gone.
 *
 * Grading of typed script goes through gradeScribe from the engine, the one
 * place script answers are compared (the answer-key law). This file never
 * re-implements it. Wrong answers point at the first differing grapheme
 * cluster, and when that difference matches a registry misconception, the
 * registry's full teaching reply is shown.
 */
import { useEffect, useRef, useState } from 'react'
import type { Misconception, ScribePayload } from '@content/types'
import { gradeScribe, type ScribeVerdict } from '@/engine/scribe'
import { useResolvedAudio } from '@/state/audio'
import { AudioInk } from './AudioInk'
import { Keyboard, type KeyAction } from './Keyboard'
import './mechanics.css'

/* ── Diff-to-misconception inference ─────────────────────────────────── */

/**
 * Cluster-level confusions that map onto the bn.* registry. A rule fires
 * when one side of the pair appears in the expected cluster and the other
 * in the received cluster, either way round. The reply is only shown when
 * the id actually exists in the track's registry, so this table can never
 * invent teaching the registry does not carry.
 */
const DIFF_RULES: ReadonlyArray<readonly [string, string, string]> = [
  /* the spelling-only length pairs */
  ['ি', 'ী', 'bn.vowel-length-real'],
  ['ু', 'ূ', 'bn.vowel-length-real'],
  ['ই', 'ঈ', 'bn.vowel-length-real'],
  ['উ', 'ঊ', 'bn.vowel-length-real'],
  /* same sound, spelling history */
  ['জ', 'য', 'bn.jo-by-ear'],
  ['শ', 'ষ', 'bn.sho-by-ear'],
  ['শ', 'স', 'bn.sho-by-ear'],
  ['ষ', 'স', 'bn.sho-by-ear'],
  ['ণ', 'ন', 'bn.no-vs-murdhonno'],
  ['ং', 'ঙ', 'bn.anusvar-vs-ungo'],
  /* a position-trap sign swapped for its independent letter */
  ['ি', 'ই', 'bn.kar-order-visual'],
  ['ী', 'ঈ', 'bn.kar-order-visual'],
  ['ে', 'এ', 'bn.kar-order-visual'],
]

/** Exported for the unit tests: which registry id a cluster diff suggests. */
export function inferMisconception(expectedAt: string, receivedAt: string): string | undefined {
  for (const [a, b, id] of DIFF_RULES) {
    if ((expectedAt.includes(a) && receivedAt.includes(b)) || (expectedAt.includes(b) && receivedAt.includes(a)))
      return id
  }
  return undefined
}

/* ── Hints, revealed one at a time ───────────────────────────────────── */

function Hints({ hints }: { hints: readonly string[] }) {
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

/* ── The trace slate ─────────────────────────────────────────────────── */

const SLATE_H = 240
const INK_WIDTH = 14
const PASS_COVERAGE = 0.5

interface TraceJudgement {
  coverage: number
  pass: boolean
}

function TraceBoard({ target, onJudged }: { target: string; onJudged: (j: TraceJudgement) => void }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const modelRef = useRef<HTMLCanvasElement>(null)
  const inkRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const hasInk = useRef(false)
  const dprRef = useRef(1)

  useEffect(() => {
    const wrap = wrapRef.current
    const model = modelRef.current
    const ink = inkRef.current
    if (!wrap || !model || !ink) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    dprRef.current = dpr
    const w = Math.max(wrap.clientWidth, 280)
    for (const c of [model, ink]) {
      c.width = Math.round(w * dpr)
      c.height = Math.round(SLATE_H * dpr)
      c.style.width = `${w}px`
      c.style.height = `${SLATE_H}px`
    }
    const mctx = model.getContext('2d')
    if (!mctx) return
    mctx.scale(dpr, dpr)
    /* Fit the model text to the slate, then draw it faint. */
    let size = 140
    mctx.font = `${size}px 'Noto Sans Bengali', 'Nirmala UI', 'Vrinda', sans-serif`
    const measured = mctx.measureText(target).width || 1
    const room = w * 0.92
    if (measured > room) size = Math.max(48, Math.floor((size * room) / measured))
    mctx.font = `${size}px 'Noto Sans Bengali', 'Nirmala UI', 'Vrinda', sans-serif`
    mctx.textAlign = 'center'
    mctx.textBaseline = 'middle'
    /* Faint brown guide ink on the vellum plate (presentation color only). */
    mctx.fillStyle = 'rgba(58, 44, 18, 0.30)'
    mctx.fillText(target, w / 2, SLATE_H / 2)
    const ictx = ink.getContext('2d')
    if (ictx) {
      ictx.scale(dpr, dpr)
      ictx.lineWidth = INK_WIDTH
      ictx.lineCap = 'round'
      ictx.lineJoin = 'round'
      ictx.strokeStyle = getComputedStyle(ink).color
    }
    hasInk.current = false
  }, [target])

  const point = (e: React.PointerEvent) => {
    const rect = inkRef.current!.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  const down = (e: React.PointerEvent) => {
    const ctx = inkRef.current?.getContext('2d')
    if (!ctx) return
    drawing.current = true
    hasInk.current = true
    inkRef.current?.setPointerCapture(e.pointerId)
    const { x, y } = point(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 0.1, y + 0.1)
    ctx.stroke()
  }

  const moveStroke = (e: React.PointerEvent) => {
    if (!drawing.current) return
    const ctx = inkRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = point(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const up = () => {
    drawing.current = false
  }

  const wipe = () => {
    const ink = inkRef.current
    const ctx = ink?.getContext('2d')
    if (!ink || !ctx) return
    ctx.clearRect(0, 0, ink.width, ink.height)
    ctx.beginPath()
    hasInk.current = false
  }

  const judge = () => {
    const model = modelRef.current
    const ink = inkRef.current
    if (!model || !ink) return
    if (!hasInk.current) {
      onJudged({ coverage: 0, pass: false })
      return
    }
    const mctx = model.getContext('2d')
    const ictx = ink.getContext('2d')
    if (!mctx || !ictx) return
    const mdata = mctx.getImageData(0, 0, model.width, model.height).data
    const idata = ictx.getImageData(0, 0, ink.width, ink.height).data
    const W = model.width
    const H = model.height
    const step = 3
    const r = Math.round(4 * dprRef.current)
    const offsets = [
      [0, 0],
      [r, 0],
      [-r, 0],
      [0, r],
      [0, -r],
    ]
    let modelInk = 0
    let covered = 0
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (mdata[(y * W + x) * 4 + 3] > 40) {
          modelInk++
          for (const [dx, dy] of offsets) {
            const nx = x + dx
            const ny = y + dy
            if (nx >= 0 && ny >= 0 && nx < W && ny < H && idata[(ny * W + nx) * 4 + 3] > 10) {
              covered++
              break
            }
          }
        }
      }
    }
    const coverage = modelInk === 0 ? 0 : covered / modelInk
    onJudged({ coverage, pass: coverage >= PASS_COVERAGE })
  }

  return (
    <div className="trace">
      <div className="slate vellum" ref={wrapRef}>
        <span className="clamp c-tl" aria-hidden="true" />
        <span className="clamp c-br" aria-hidden="true" />
        <canvas ref={modelRef} className="slate-model" aria-hidden="true" />
        <canvas
          ref={inkRef}
          className="slate-ink"
          role="img"
          aria-label={`Tracing slate for ${target}. Draw over the faint model with your finger or pen.`}
          onPointerDown={down}
          onPointerMove={moveStroke}
          onPointerUp={up}
          onPointerCancel={up}
        />
      </div>
      <p className="slate-hint">Start at the matra, the top line, and let each letter hang from it, the way a qalam would.</p>
      <div className="mech-actions">
        <button type="button" className="btn btn-quiet" onClick={wipe}>
          Wipe the slate
        </button>
        <button type="button" className="bplate" onClick={judge}>
          Judge the tracing
        </button>
      </div>
    </div>
  )
}

/* ── Text input editing helpers (codepoint-aware backspace) ──────────── */

function applyKey(el: HTMLInputElement, action: KeyAction): string {
  const start = el.selectionStart ?? el.value.length
  const end = el.selectionEnd ?? start
  let next: string
  let caret: number
  if (action.type === 'backspace') {
    if (start !== end) {
      next = el.value.slice(0, start) + el.value.slice(end)
      caret = start
    } else if (start > 0) {
      /* Delete one codepoint, not one cluster, so a kar can be lifted off
         its consonant without erasing the consonant too. */
      const before = el.value.slice(0, start)
      const points = Array.from(before)
      const last = points[points.length - 1] ?? ''
      next = before.slice(0, before.length - last.length) + el.value.slice(end)
      caret = start - last.length
    } else {
      return el.value
    }
  } else {
    const text = action.type === 'space' ? ' ' : action.value
    next = el.value.slice(0, start) + text + el.value.slice(end)
    caret = start + text.length
  }
  requestAnimationFrame(() => {
    el.focus()
    el.setSelectionRange(caret, caret)
  })
  return next
}

/* ── The Scribe itself ───────────────────────────────────────────────── */

export interface ScribeProps {
  payload: ScribePayload
  misconceptions: Misconception[]
  /** Roman reading of the dictation line, for the pending-audio fallback. */
  pendingRoman?: string
  /** Fired once, on the first judgement. Gates score this. */
  onFirstAttempt?: (pass: boolean) => void
  /** Fired once, on pass. Grading here is machine grading. */
  onComplete: () => void
}

interface TypedVerdict {
  kind: 'typed'
  verdict: ScribeVerdict
  reply?: string
}

interface TracedVerdict {
  kind: 'traced'
  coverage: number
  pass: boolean
}

export function Scribe({ payload, misconceptions, pendingRoman, onFirstAttempt, onComplete }: ScribeProps) {
  /* Dictation audio through the one shared resolver: asset, pending, or the
     learner's own seed recording. Null for trace/copy (hooks cannot nest in
     the prompt branch below). */
  const dictationAudio = useResolvedAudio(
    payload.mode === 'dictation' && typeof payload.prompt === 'object' ? payload.prompt.audio : null
  )
  const [value, setValue] = useState('')
  const [result, setResult] = useState<TypedVerdict | TracedVerdict | null>(null)
  const [done, setDone] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const attempted = useRef(false)
  const completed = useRef(false)

  const settle = (pass: boolean) => {
    if (!attempted.current) {
      attempted.current = true
      onFirstAttempt?.(pass)
    }
    if (pass && !completed.current) {
      completed.current = true
      setDone(true)
      onComplete()
    }
  }

  const checkTyped = () => {
    const verdict = gradeScribe(payload.target, value)
    let reply: string | undefined
    if (!verdict.pass && verdict.expectedAt && verdict.receivedAt) {
      const id = inferMisconception(verdict.expectedAt, verdict.receivedAt)
      reply = id ? misconceptions.find((m) => m.id === id)?.reply : undefined
    }
    setResult({ kind: 'typed', verdict, reply })
    settle(verdict.pass)
  }

  const onTraceJudged = (j: TraceJudgement) => {
    setResult({ kind: 'traced', coverage: j.coverage, pass: j.pass })
    settle(j.pass)
  }

  const onKey = (action: KeyAction) => {
    const el = inputRef.current
    if (!el || done) return
    setValue(applyKey(el, action))
  }

  const pct = (c: number) => `${Math.round(c * 100)}%`

  /* The prompt row: model glyphs for copy, audio or roman for dictation. */
  const prompt = (() => {
    if (payload.mode === 'trace') return null
    if (payload.mode === 'copy')
      return (
        <p className="model" lang="bn" translate="no">
          {typeof payload.prompt === 'string' ? payload.prompt : payload.target}
        </p>
      )
    /* dictation */
    if (dictationAudio.kind === 'asset' || dictationAudio.kind === 'seed') {
      return (
        <p className="mech-lead">
          <AudioInk
            src={dictationAudio.src}
            label={dictationAudio.kind === 'seed' ? 'Hear your own voice read the line' : 'Hear the line'}
          />
        </p>
      )
    }
    if (dictationAudio.kind === 'resolving') {
      return <p className="mech-lead">Finding your recording on this device.</p>
    }
    /* pending, or a seed recording that is not on this device: the same
       honest fallback either way — the line spoken in the learner's own head. */
    return (
      <div className="pending-note">
        <span className="pending-tag">
          {dictationAudio.kind === 'seed-missing' ? 'YOUR RECORDING IS NOT HERE' : 'RECORDING STILL TO COME'}
        </span>
        <p>
          {dictationAudio.kind === 'seed-missing'
            ? 'This line plays a recording you make in an earlier night, and it is not on this device. Read by sound instead: '
            : 'The voice for this line is still being recorded. Until it lands, read by sound: '}
          {pendingRoman ? (
            <>
              the line says <strong className="roman">{pendingRoman}</strong>. Say it in your own
              voice, then write what you said.
            </>
          ) : (
            <>say the line from this night out loud, then write what you said.</>
          )}
        </p>
      </div>
    )
  })()

  return (
    <div className="mech scribe">
      {payload.mode === 'trace' ? (
        <TraceBoard target={payload.target} onJudged={onTraceJudged} />
      ) : (
        <>
          {prompt}
          <label className="write-label">
            <span>Write it here, on the keyboard below or your own.</span>
            <input
              ref={inputRef}
              className="write"
              lang="bn" translate="no"
              dir="ltr"
              type="text"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={value}
              disabled={done}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
          <Keyboard onKey={onKey} />
          <div className="mech-actions">
            <button type="button" className="bplate" disabled={done || value.trim() === ''} onClick={checkTyped}>
              Judge the writing
            </button>
          </div>
        </>
      )}

      {/* The annotation reads before the hints: the judgement is fresh ink,
          the hints are the margin the learner can go back to. */}
      <div aria-live="polite">
        {result && result.kind === 'traced' && (
          <div className={`verdict ${result.pass ? 'verdict-pass' : 'verdict-fail'}`}>
            {result.pass ? (
              <p>
                Covered. {pct(result.coverage)} of the model ink sits under your line. Shape first,
                beauty later.
              </p>
            ) : (
              <p>
                Your line covered {pct(result.coverage)} of the model. Keep tracing until most of the
                faint ink sits under yours, then judge it again.
              </p>
            )}
          </div>
        )}
        {result && result.kind === 'typed' && !result.verdict.pass && (
          <div className="verdict verdict-fail">
            <p>
              Not yet. Cluster {result.verdict.firstDiff + 1} is where the page and your writing part
              ways.
            </p>
            <p className="diff">
              {result.verdict.receivedAt === '(end)' ? (
                <>
                  Something is missing there. The next shape should be{' '}
                  <strong lang="bn" translate="no" className="diff-glyph">
                    {result.verdict.expectedAt}
                  </strong>
                  .
                </>
              ) : result.verdict.expectedAt === '(end)' ? (
                <>
                  The line ends before that. You added{' '}
                  <strong lang="bn" translate="no" className="diff-glyph">
                    {result.verdict.receivedAt}
                  </strong>
                  .
                </>
              ) : (
                <>
                  The page expects{' '}
                  <strong lang="bn" translate="no" className="diff-glyph">
                    {result.verdict.expectedAt}
                  </strong>{' '}
                  and you wrote{' '}
                  <strong lang="bn" translate="no" className="diff-glyph">
                    {result.verdict.receivedAt}
                  </strong>
                  .
                </>
              )}
            </p>
            {result.reply && <p className="reply">{result.reply}</p>}
          </div>
        )}
        {done && (
          <p className="verdict verdict-pass mech-done">
            {payload.mode === 'trace'
              ? 'The slate agrees with the model. On to the next.'
              : 'The writing matches, every cluster. That one is yours now.'}
          </p>
        )}
      </div>

      <Hints hints={payload.hints} />
    </div>
  )
}
