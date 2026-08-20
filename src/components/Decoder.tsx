/**
 * The Decoder — read the line aloud, then compare and confirm.
 *
 * Phase 1 has no speech recognizer, and this component says so instead of
 * faking one. The learner records their read (MediaRecorder, saved to
 * IndexedDB via the audio store; the recording never leaves the machine),
 * plays the reference when one exists, replays themselves, and then either
 * self-attests or hands the device to a listener. The listener gets a clean
 * judging view: play, follow the line, tap any word read wrongly, give the
 * verdict. Verdicts carry their honest verification class, 'self' or
 * 'listener', never 'machine'.
 *
 * Silence never passes: the confirm controls stay disabled until a real
 * recording of nonzero duration exists.
 */
import { useEffect, useRef, useState } from 'react'
import type { DecoderPayload } from '@content/types'
import { getAudio, putAudio } from '@/state/audio'
import './mechanics.css'

const MIN_TAKE_MS = 500

export interface DecoderProps {
  payload: DecoderPayload
  /** Where this block's take lives in the audio store. */
  recordingId: string
  /** Reference audio asset ids, or pending while human audio is recorded. */
  reference: string[] | { pending: true }
  /** Every verdict, honest class attached. Gates score each one. */
  onVerdict: (pass: boolean, verification: 'self' | 'listener') => void
}

type Phase = 'ready' | 'recording' | 'listener'

export function Decoder({ payload, recordingId, reference, onVerdict }: DecoderProps) {
  const [phase, setPhase] = useState<Phase>('ready')
  const [takeUrl, setTakeUrl] = useState<string | null>(null)
  const [takeMs, setTakeMs] = useState<number | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [tapped, setTapped] = useState<ReadonlySet<number>>(new Set())
  const [outcome, setOutcome] = useState<{ pass: boolean; verification: 'self' | 'listener'; missed: string[] } | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const startedAt = useRef(0)
  const urlRef = useRef<string | null>(null)

  const words = payload.text.trim().split(/\s+/)
  const canListener = payload.verify.includes('listener')
  const canSelf = payload.verify.includes('self')
  const hasTake = takeUrl !== null && (takeMs === null || takeMs >= MIN_TAKE_MS)

  const adoptUrl = (url: string | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = url
    setTakeUrl(url)
  }

  /* A take from an earlier sitting still counts; it was gated when saved. */
  useEffect(() => {
    let alive = true
    getAudio(recordingId)
      .then((blob) => {
        if (alive && blob && blob.size > 0) {
          adoptUrl(URL.createObjectURL(blob))
          setTakeMs(null)
        }
      })
      .catch(() => {
        /* An evicted store loses old takes, never the night. */
      })
    return () => {
      alive = false
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recordingId])

  const record = async () => {
    setNote(null)
    setOutcome(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const rec = new MediaRecorder(stream)
      recorder.current = rec
      chunks.current = []
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data)
      }
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const ms = Date.now() - startedAt.current
        const blob = new Blob(chunks.current, { type: rec.mimeType || 'audio/webm' })
        if (blob.size === 0 || ms < MIN_TAKE_MS) {
          setNote('That take came back empty. Nothing passes on silence here, so record it again.')
          setPhase('ready')
          return
        }
        adoptUrl(URL.createObjectURL(blob))
        setTakeMs(ms)
        setPhase('ready')
        putAudio(recordingId, blob).catch(() => {
          setNote('The take plays now but could not be kept for later. Storage may be full or blocked.')
        })
      }
      startedAt.current = Date.now()
      rec.start()
      setPhase('recording')
    } catch {
      setNote(
        'The microphone did not open. Without a recording this read cannot be confirmed, so check the browser permission and try again.'
      )
    }
  }

  const stop = () => {
    recorder.current?.stop()
  }

  const settle = (pass: boolean, verification: 'self' | 'listener', missed: string[] = []) => {
    setOutcome({ pass, verification, missed })
    setPhase('ready')
    setTapped(new Set())
    onVerdict(pass, verification)
  }

  /* ── The listener's judging view: deliberately bare ──────────────── */
  if (phase === 'listener') {
    return (
      <div className="mech decoder listener">
        <h3 className="listener-title">You are the listener now.</h3>
        <p className="mech-lead">
          Play the recording. Follow the line word by word. Tap any word that was read wrongly, then
          give the verdict. An honest ear is the kindest one.
        </p>
        <p className="read-line" lang="bn">
          {words.map((w, i) => (
            <button
              key={i}
              type="button"
              className={`word${tapped.has(i) ? ' word-missed' : ''}`}
              aria-pressed={tapped.has(i)}
              lang="bn"
              onClick={() => {
                const next = new Set(tapped)
                if (next.has(i)) next.delete(i)
                else next.add(i)
                setTapped(next)
              }}
            >
              {w}
            </button>
          ))}
        </p>
        {takeUrl && <audio controls src={takeUrl} />}
        <div className="mech-actions">
          <button type="button" className="btn" onClick={() => settle(tapped.size === 0, 'listener', words.filter((_, i) => tapped.has(i)))}>
            {tapped.size === 0 ? 'Every word was right' : `Give the verdict: ${tapped.size} marked`}
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => {
              setTapped(new Set())
              setPhase('ready')
            }}
          >
            Hand it back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mech decoder">
      <p className="read-line read-target" lang="bn">
        {payload.text}
      </p>

      {Array.isArray(reference) ? (
        <div className="reference">
          <span className="pending-tag">THE REFERENCE VOICE</span>
          {reference.map((id) => (
            <audio key={id} controls src={`audio/${id}.mp3`} preload="none" />
          ))}
        </div>
      ) : (
        <div className="pending-note">
          <span className="pending-tag">REFERENCE STILL TO COME</span>
          <p>
            The reference voice for this line is still being recorded by a real speaker. For tonight
            your own voice is the reference. Read the line aloud, slowly, and let the playback tell
            you the truth.
          </p>
        </div>
      )}

      <div className="mech-actions">
        {phase === 'recording' ? (
          <button type="button" className="btn btn-recording" onClick={stop}>
            Stop recording
          </button>
        ) : (
          <button type="button" className="btn" onClick={record}>
            {takeUrl ? 'Record a new take' : 'Record your read'}
          </button>
        )}
      </div>

      {takeUrl && phase !== 'recording' && (
        <div className="take">
          <span className="pending-tag">YOUR TAKE</span>
          <audio controls src={takeUrl} />
        </div>
      )}

      <div className="confirm">
        <p className="mech-lead">
          Replay yourself against the line. Every word, in order, no stalls?
          {!hasTake && ' The confirm buttons wake up once a real take exists.'}
        </p>
        <div className="mech-actions">
          {canSelf && (
            <>
              <button type="button" className="btn" disabled={!hasTake} onClick={() => settle(true, 'self')}>
                It matched, mark it read
              </button>
              <button type="button" className="btn btn-quiet" disabled={!hasTake} onClick={() => settle(false, 'self')}>
                Not yet, I stumbled
              </button>
            </>
          )}
          {canListener && (
            <button type="button" className="btn btn-quiet" disabled={!hasTake} onClick={() => setPhase('listener')}>
              Hand it to a listener
            </button>
          )}
        </div>
      </div>

      <div aria-live="polite">
        {note && <p className="verdict verdict-fail">{note}</p>}
        {outcome && (
          <div className={`verdict ${outcome.pass ? 'verdict-pass' : 'verdict-fail'}`}>
            {outcome.pass ? (
              <p>
                Read confirmed, verified by {outcome.verification === 'listener' ? 'a listener' : 'you'}.
                The record says exactly that, nothing grander.
              </p>
            ) : outcome.verification === 'listener' ? (
              <p>
                The listener marked{' '}
                <strong lang="bn" className="diff-glyph">
                  {outcome.missed.join(' ')}
                </strong>
                . Practice those words, then record a fresh take.
              </p>
            ) : (
              <p>An honest miss beats a false pass. Take a breath and record another run.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
