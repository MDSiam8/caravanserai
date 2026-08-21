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
 * recording of nonzero duration exists. But hardware never fails a learner
 * either: the defer control is enabled always, so a night without a working
 * microphone ends honestly deferred instead of dead-ended.
 *
 * A timed payload counts down while the recording runs; at zero the take
 * stops itself and is marked overtime. Overtime informs, it never fails.
 */
import { useEffect, useRef, useState } from 'react'
import type { AudioRef, DecoderPayload } from '@content/types'
import { getAudio, putAudio, useResolvedAudio } from '@/state/audio'
import { AudioInk } from './AudioInk'
import { readTimer, type TimerReading } from './Ear'
import './mechanics.css'

const MIN_TAKE_MS = 500

/** Extra facts riding along with a verdict; every field optional and honest. */
export interface VerdictDetail {
  /**
   * The learner could not speak here tonight (no microphone, no privacy,
   * no voice). Always paired with pass: false so nothing lights, and the
   * consumer records the block deferred rather than failed.
   */
  deferred?: boolean
  /** Length of the judged take, when this sitting produced one. */
  elapsedMs?: number
  /** The timed clock ran out during the take. */
  overtime?: boolean
}

export interface DecoderProps {
  payload: DecoderPayload
  /** Where this block's take lives in the audio store. */
  recordingId: string
  /**
   * Reference audio: shipped asset ids, pending, or the learner's own seed.
   * The object arms are AudioRef's ({ pending: true } | { seed: string });
   * existing `{ pending: true }` call sites stay valid unchanged.
   */
  reference: string[] | Exclude<AudioRef, string>
  /** Every verdict, honest class attached. Gates score each one. */
  onVerdict: (pass: boolean, verification: 'self' | 'listener', detail?: VerdictDetail) => void
}

type Phase = 'ready' | 'recording' | 'listener'

export function Decoder({ payload, recordingId, reference, onVerdict }: DecoderProps) {
  const [phase, setPhase] = useState<Phase>('ready')
  const [takeUrl, setTakeUrl] = useState<string | null>(null)
  const [takeMs, setTakeMs] = useState<number | null>(null)
  const [overtime, setOvertime] = useState(false)
  const [clock, setClock] = useState<TimerReading | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [tapped, setTapped] = useState<ReadonlySet<number>>(new Set())
  const [outcome, setOutcome] = useState<{
    pass: boolean
    verification: 'self' | 'listener'
    missed: string[]
    deferred?: boolean
  } | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const startedAt = useRef(0)
  const urlRef = useRef<string | null>(null)
  const overtimeRef = useRef(false)

  const words = payload.text.trim().split(/\s+/)
  const canListener = payload.verify.includes('listener')
  const canSelf = payload.verify.includes('self')
  const hasTake = takeUrl !== null && (takeMs === null || takeMs >= MIN_TAKE_MS)

  const seedRef: AudioRef | null = !Array.isArray(reference) && !reference.pending ? reference : null
  const seedAudio = useResolvedAudio(seedRef)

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

  /* The honest clock: ticks only while the take runs, stops it at zero. */
  useEffect(() => {
    if (phase !== 'recording' || !payload.timed) {
      if (phase !== 'recording') setClock(null)
      return
    }
    const seconds = payload.timed.seconds
    const tick = () => {
      const reading = readTimer(seconds, startedAt.current, Date.now())
      setClock(reading)
      if (reading.overtime && !overtimeRef.current) {
        overtimeRef.current = true
        setOvertime(true)
        recorder.current?.stop()
      }
    }
    tick()
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
  }, [phase, payload.timed])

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
      overtimeRef.current = false
      setOvertime(false)
      rec.start()
      setPhase('recording')
    } catch {
      setNote(
        'The microphone did not open. If it stays closed, that is fine: use the quiet button below to set this read aside for tonight.'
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
    onVerdict(pass, verification, {
      ...(takeMs !== null ? { elapsedMs: takeMs } : {}),
      ...(payload.timed ? { overtime } : {}),
    })
  }

  /* Hardware never fails a learner: deferred, honestly, nothing lit. */
  const defer = () => {
    setOutcome({ pass: false, verification: 'self', missed: [], deferred: true })
    setPhase('ready')
    setTapped(new Set())
    onVerdict(false, 'self', { deferred: true })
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
        <p className="read-line" lang="bn" translate="no">
          {words.map((w, i) => (
            <button
              key={i}
              type="button"
              className={`word${tapped.has(i) ? ' word-missed' : ''}`}
              aria-pressed={tapped.has(i)}
              lang="bn" translate="no"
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
        {takeUrl && <AudioInk src={takeUrl} label="Play the recording" />}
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
      <p className="read-line read-target" lang="bn" translate="no">
        {payload.text}
      </p>

      {Array.isArray(reference) ? (
        <div className="reference">
          {reference.map((id, i) => (
            <AudioInk
              key={id}
              src={`audio/${id}.mp3`}
              label={reference.length > 1 ? `The reference voice, part ${i + 1}` : 'The reference voice'}
            />
          ))}
        </div>
      ) : seedAudio.kind === 'seed' ? (
        <div className="reference">
          <AudioInk src={seedAudio.src} label="Your own voice is the reference" />
        </div>
      ) : seedAudio.kind === 'resolving' ? (
        <p className="mech-lead">Finding your recording on this device.</p>
      ) : seedAudio.kind === 'seed-missing' ? (
        <div className="pending-note">
          <span className="pending-tag">YOUR RECORDING IS NOT HERE</span>
          <p>
            The reference for this line is a recording you make in an earlier night, and it is not on
            this device. For tonight your fresh voice is the reference. Read the line aloud, slowly,
            and let the playback tell you the truth.
          </p>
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

      {payload.timed && phase === 'recording' && clock && (
        <p
          className="mech-clock"
          aria-live="off"
          style={{ '--burn': Math.max(0, 1 - clock.elapsedMs / (payload.timed.seconds * 1000)) } as React.CSSProperties}
        >
          {clock.overtime
            ? 'Time. The take has stopped itself and will be marked overtime, nothing worse.'
            : `On the clock: ${clock.secondsLeft} ${clock.secondsLeft === 1 ? 'second' : 'seconds'} left.`}
        </p>
      )}
      {payload.timed && phase !== 'recording' && (
        <p className="mech-clock">
          This read is on the clock: {payload.timed.seconds} seconds from the moment you press
          record.{overtime && ' Your last take ran past it, so it stands marked overtime.'}
        </p>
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
          <AudioInk src={takeUrl} label="Play your take" />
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
          <button type="button" className="btn btn-quiet" onClick={defer}>
            I cannot speak here tonight
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {note && <p className="verdict verdict-fail">{note}</p>}
        {outcome && (
          <div className={`verdict ${outcome.pass ? 'verdict-pass' : 'verdict-fail'}`}>
            {outcome.deferred ? (
              <p>
                Set aside for tonight, and the record says exactly that: deferred, not failed. This
                read will wait for a night when your voice can join it.
              </p>
            ) : outcome.pass ? (
              <p>
                Read confirmed, verified by {outcome.verification === 'listener' ? 'a listener' : 'you'}.
                The record says exactly that, nothing grander.
              </p>
            ) : outcome.verification === 'listener' ? (
              <p>
                The listener marked{' '}
                <strong lang="bn" translate="no" className="diff-glyph">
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
