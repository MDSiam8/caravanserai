/**
 * The Recorder — the learner seeds their own voice into the road ahead.
 *
 * A record block captures one take (MediaRecorder), previews it, and keeps
 * it in IndexedDB under payload.saveAs, where later nights replay it through
 * `{ seed: saveAs }` audio references. The recording never leaves the
 * machine (07 §3.2).
 *
 * Hardware never fails a learner: when the microphone is denied or absent,
 * payload.skipNote is shown and the block still completes with
 * saved: false. There is also a quiet always-enabled skip, because a
 * kitchen table at midnight is not always a place a voice can be raised.
 *
 * Nothing here grades and nothing here lights a star; a recording is a
 * seed, not a production.
 */
import { useEffect, useRef, useState } from 'react'
import type { RecordPayload } from '@content/types'
import { putAudio } from '@/state/audio'
import { AudioInk } from './AudioInk'
import './mechanics.css'

const MIN_TAKE_MS = 500

type Phase = 'ready' | 'recording' | 'saving'

export default function Recorder({
  payload,
  onDone,
}: {
  payload: RecordPayload
  onDone: (r: { saved: boolean }) => void
}) {
  const [phase, setPhase] = useState<Phase>('ready')
  const [takeUrl, setTakeUrl] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [micFailed, setMicFailed] = useState(false)
  const recorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const startedAt = useRef(0)
  const blobRef = useRef<Blob | null>(null)
  const urlRef = useRef<string | null>(null)
  const settled = useRef(false)

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    },
    []
  )

  const adoptUrl = (url: string | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = url
    setTakeUrl(url)
  }

  const finish = (saved: boolean) => {
    if (settled.current) return
    settled.current = true
    /* Skipping while a take still runs must not leave the microphone open. */
    if (recorder.current && recorder.current.state !== 'inactive') recorder.current.stop()
    onDone({ saved })
  }

  const record = async () => {
    setNote(null)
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
          setNote('That take came back empty. Take a breath and record it again.')
          setPhase('ready')
          return
        }
        blobRef.current = blob
        adoptUrl(URL.createObjectURL(blob))
        setPhase('ready')
      }
      startedAt.current = Date.now()
      rec.start()
      setPhase('recording')
    } catch {
      setMicFailed(true)
    }
  }

  const keep = async () => {
    const blob = blobRef.current
    if (!blob || phase === 'saving') return
    setPhase('saving')
    try {
      await putAudio(payload.saveAs, blob)
      finish(true)
    } catch {
      setPhase('ready')
      setNote(
        'The take plays but could not be kept on this device. Storage may be full or blocked. You can try again, or carry on without it.'
      )
    }
  }

  return (
    <div className="mech recorder">
      <p className="mech-lead">{payload.prompt}</p>

      {micFailed && (
        <div className="pending-note">
          <span className="pending-tag">NO MICROPHONE TONIGHT</span>
          <p>{payload.skipNote}</p>
        </div>
      )}

      <div className="mech-actions">
        {phase === 'recording' ? (
          <button type="button" className="btn btn-recording" onClick={() => recorder.current?.stop()}>
            Stop recording
          </button>
        ) : (
          <button type="button" className="btn" onClick={record} disabled={phase === 'saving'}>
            {takeUrl ? 'Record a new take' : 'Record it'}
          </button>
        )}
      </div>

      {takeUrl && phase !== 'recording' && (
        <div className="take">
          <AudioInk src={takeUrl} label="Play your take" />
        </div>
      )}

      <div className="mech-actions">
        <button
          type="button"
          className="btn"
          disabled={!takeUrl || phase !== 'ready'}
          onClick={keep}
        >
          Keep this take
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => finish(false)}>
          Carry on without recording
        </button>
      </div>

      <div aria-live="polite">{note && <p className="verdict verdict-fail">{note}</p>}</div>
    </div>
  )
}
