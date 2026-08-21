/**
 * AudioInk — the manuscript's play control.
 *
 * A bare <audio controls> is browser chrome on an illuminated page. This
 * control is ink instead: a small qalam-nib play mark, a serif label, and
 * a thin gold progress underline that fills as the recording plays. The
 * real <audio> element is hidden and does all the work; this component
 * never decodes, never grades, never stores. Presentation only.
 */
import { useRef, useState } from 'react'

export interface AudioInkProps {
  src: string
  /** Serif label naming what plays, e.g. "Hear the word". */
  label: string
}

export function AudioInk({ src, label }: AudioInkProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) void a.play().catch(() => setPlaying(false))
    else a.pause()
  }

  const onTime = () => {
    const a = audioRef.current
    if (!a || !isFinite(a.duration) || a.duration <= 0) return
    setProgress(a.currentTime / a.duration)
  }

  return (
    <span className="audioink">
      <button
        type="button"
        className="audioink-btn"
        aria-label={playing ? `Pause: ${label}` : `Play: ${label}`}
        onClick={toggle}
      >
        <svg className="audioink-glyph" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          {playing ? (
            <g fill="currentColor">
              <rect x="3.2" y="2.6" width="3.4" height="10.8" rx="0.8" />
              <rect x="9.4" y="2.6" width="3.4" height="10.8" rx="0.8" />
            </g>
          ) : (
            <path d="M4 2.4 L 13.4 8 L 4 13.6 Z" fill="currentColor" />
          )}
        </svg>
        <span className="audioink-label">{label}</span>
        <span className="audioink-rule" aria-hidden="true">
          <span className="audioink-burn" style={{ width: `${Math.round(progress * 100)}%` }} />
        </span>
      </button>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setProgress(0)
        }}
        onTimeUpdate={onTime}
      />
    </span>
  )
}

export default AudioInk
