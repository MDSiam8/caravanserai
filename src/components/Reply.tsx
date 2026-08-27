/**
 * The Reply — the learner writes back.
 *
 * Two honest paths:
 * - A frame: pick one of the offered lines and write it in script. Graded
 *   by the machine through gradeScribe, cluster by cluster.
 * - Freeform: write your own line. Stored exactly as written and marked
 *   self-attested; the result says plainly which class it is. Neither path
 *   is dressed up as the other.
 *
 * On pass the line is appended to the lang-progress `replyLines` slot under
 * the track, carrying the night it was written in, through the store's own
 * addReplyLine action.
 */
import { useRef, useState } from 'react'
import type { ReplyPayload } from '@content/types'
import { gradeScribe, type ScribeVerdict } from '@/engine/scribe'
import { useLangProgress } from '@/state/progress'
import { Keyboard, type KeyAction } from './Keyboard'

/* ── Pure settlement ─────────────────────────────────────────────────── */

export interface ReplySettle {
  pass: boolean
  /** machine: graded against a frame. self: the learner's own word. */
  cls: 'machine' | 'self'
  verdict?: ScribeVerdict
}

/** frameText null means freeform: kept as written, self-attested. */
export function settleReply(frameText: string | null, typed: string): ReplySettle {
  if (frameText === null) {
    return { pass: typed.trim().length > 0, cls: 'self' }
  }
  const verdict = gradeScribe(frameText, typed)
  return { pass: verdict.pass, cls: 'machine', verdict }
}

/** The night id as it rides in the hash route, or an honest unknown. */
export function nightIdFromHash(hash: string): string {
  const m = hash.match(/(?:^|[/#])((?:bn|ar|he|tr)-n\d+)(?:$|[/?])/)
  return m ? m[1] : 'unknown-night'
}

/* ── The replyLines slot, through the store's own action ─────────────── */

export function appendReplyLine(trackId: string, nightId: string, text: string): void {
  useLangProgress.getState().addReplyLine(trackId, nightId, text)
}

/* ── The Reply itself ────────────────────────────────────────────────── */

export default function Reply({
  payload,
  onDone,
  trackId,
  nightId,
}: {
  payload: ReplyPayload
  onDone: (r: { pass: boolean; detail?: unknown }) => void
  /** Defaults to the track read from the hash route's night id, else 'bn'. */
  trackId?: string
  /** Defaults to the night id read from the hash route. */
  nightId?: string
}) {
  const [mode, setMode] = useState<'framed' | 'freeform'>('framed')
  const [frame, setFrame] = useState<number | null>(null)
  const [value, setValue] = useState('')
  const [settle, setSettle] = useState<ReplySettle | null>(null)
  const [done, setDone] = useState(false)
  const completed = useRef(false)

  const night = nightId ?? nightIdFromHash(typeof window === 'undefined' ? '' : window.location.hash)
  const track = trackId ?? (night.includes('-') ? night.slice(0, night.indexOf('-')) : 'bn')

  const finish = (s: ReplySettle, text: string) => {
    if (!s.pass || completed.current) return
    completed.current = true
    appendReplyLine(track, night, text)
    setDone(true)
    onDone({ pass: true, detail: { cls: s.cls, nightId: night } })
  }

  const send = () => {
    if (done) return
    if (mode === 'framed') {
      if (frame === null) return
      const s = settleReply(payload.frames[frame].text, value)
      setSettle(s)
      finish(s, payload.frames[frame].text)
    } else {
      const s = settleReply(null, value)
      setSettle(s)
      finish(s, value.trim())
    }
  }

  const onKey = (a: KeyAction) => {
    if (done) return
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

  const switchMode = (m: 'framed' | 'freeform') => {
    if (done || m === mode) return
    setMode(m)
    setSettle(null)
    setValue('')
  }

  return (
    <div className="mech replyline">
      <p className="replyline-intro">{payload.intro}</p>

      <div className="replyline-modes" role="group" aria-label="How to write your reply">
        <button
          type="button"
          className={mode === 'framed' ? 'btn replyline-mode replyline-mode-on' : 'btn btn-quiet replyline-mode'}
          disabled={done}
          onClick={() => switchMode('framed')}
        >
          Use a frame
        </button>
        <button
          type="button"
          className={mode === 'freeform' ? 'btn replyline-mode replyline-mode-on' : 'btn btn-quiet replyline-mode'}
          disabled={done}
          onClick={() => switchMode('freeform')}
        >
          Write my own
        </button>
      </div>

      {mode === 'framed' && (
        <div className="replyline-frames" role="radiogroup" aria-label="The frames on offer">
          {payload.frames.map((f, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={frame === i}
              className={frame === i ? 'replyline-frame replyline-frame-on' : 'replyline-frame'}
              disabled={done}
              onClick={() => {
                setFrame(i)
                setSettle(null)
              }}
            >
              <span lang="bn" translate="no" className="replyline-frame-text">
                {f.text}
              </span>
              <span className="replyline-frame-gloss">{f.gloss}</span>
            </button>
          ))}
        </div>
      )}

      {mode === 'freeform' && (
        <p className="replyline-note">
          Your own line, kept exactly as you write it. No machine checks it; it rests on your word,
          and the record says so.
        </p>
      )}

      <label className="write-label">
        <span>
          {mode === 'framed'
            ? 'Write the frame you chose, in script.'
            : 'Write your reply, in script, as best you can.'}
        </span>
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
          disabled={done}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <Keyboard onKey={onKey} />

      <div aria-live="polite">
        {settle && !settle.pass && settle.cls === 'machine' && settle.verdict && (
          <div className="verdict verdict-fail">
            <p>
              Not yet. Cluster {settle.verdict.firstDiff + 1} is where your line and the frame part
              ways.
              {settle.verdict.receivedAt !== '(end)' && settle.verdict.expectedAt !== '(end)' && (
                <>
                  {' '}
                  The frame has{' '}
                  <strong lang="bn" translate="no">
                    {settle.verdict.expectedAt}
                  </strong>{' '}
                  and you wrote{' '}
                  <strong lang="bn" translate="no">
                    {settle.verdict.receivedAt}
                  </strong>
                  .
                </>
              )}
            </p>
          </div>
        )}
        {settle && !settle.pass && settle.cls === 'self' && (
          <div className="verdict verdict-fail">
            <p>Write a line first, even a short one. A reply needs ink.</p>
          </div>
        )}
        {done && settle && (
          <p className="verdict verdict-pass mech-done">
            {settle.cls === 'machine'
              ? 'Sent. The machine checked your line against the frame, cluster by cluster, and they agree.'
              : 'Sent, and kept exactly as you wrote it. This line rests on your own word, not a machine check, and the record says so.'}
          </p>
        )}
      </div>

      <div className="mech-actions">
        {!done && (
          <button
            type="button"
            className="bplate"
            disabled={value.trim() === '' || (mode === 'framed' && frame === null)}
            onClick={send}
          >
            Send the reply
          </button>
        )}
      </div>
    </div>
  )
}
