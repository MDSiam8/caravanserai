/**
 * A real radiogroup, shared by the Ear, the Meaning check and the Gauntlet.
 *
 * Semantics over styling: role radiogroup, role radio with aria-checked,
 * roving tabindex, arrow keys move both focus and selection. Screen reader
 * and keyboard users get the same drill everyone else does.
 *
 * Presentation, per the Lamplit Observatory design source (r2-fusion):
 * short script options render as the astrolabe ring — brass plates riding a
 * rete that turns with a detent so the chosen plate sits under the pointer,
 * read by the alidade when the learner confirms. Longer or prose options
 * keep the same brass-detent language in linear form: seated plates in a
 * dark channel, the chosen one pressed home. The two forms share every
 * behavior; only the geometry differs.
 */
import { useEffect, useMemo, useRef, useState } from 'react'

export interface OptionGroupProps {
  label: string
  options: string[]
  selected: number | null
  onSelect: (index: number) => void
  disabled?: boolean
  /** Render options in Bengali script styling. */
  script?: boolean
  /** Presentation only: the alidade is dropped while a verdict is open. */
  dropped?: boolean
  /** Presentation only: this option earned its gold; the plate fires dark. */
  earnedIndex?: number | null
}

/** The astrolabe ring holds two to four short script plates; anything
 *  longer keeps the brass-detent language in linear form. */
export function ringEligible(options: string[], script?: boolean): boolean {
  return (
    script === true &&
    options.length >= 2 &&
    options.length <= 4 &&
    options.every((o) => Array.from(o).length <= 4 && !o.includes(' '))
  )
}

/* ── The engraved dial face behind the ring ──────────────────────────── */

const RAD = Math.PI / 180

function DialFace({ earned }: { earned: boolean }) {
  const ticks = useMemo(() => {
    const out: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = []
    for (let a = 0; a < 360; a += 6) {
      const major = a % 30 === 0
      const r1 = 190
      const r2 = major ? 172 : 180
      out.push({
        x1: 200 + r1 * Math.sin(a * RAD),
        y1: 200 - r1 * Math.cos(a * RAD),
        x2: 200 + r2 * Math.sin(a * RAD),
        y2: 200 - r2 * Math.cos(a * RAD),
        major,
      })
    }
    return out
  }, [])
  return (
    <div className="dialface" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="190" fill="none" stroke="var(--sr-brass-dark)" strokeWidth="2.6" />
        <circle cx="200" cy="200" r="187.4" fill="none" stroke="var(--sr-brass)" strokeWidth="1" opacity="0.8" />
        <circle cx="200" cy="200" r="96" fill="none" stroke="var(--sr-brass-dark)" strokeWidth="1.8" />
        <circle cx="200" cy="200" r="94.4" fill="none" stroke="var(--sr-brass)" strokeWidth="0.8" opacity="0.6" />
        {ticks.map((t, i) => (
          <line
            key={i}
            className={`grad${t.major ? ' gmajor' : ''}${earned ? ' grad-earned' : ''}`}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? 'var(--sr-brass)' : 'var(--sr-grad-dim)'}
            strokeWidth={t.major ? 1.8 : 1}
            opacity={t.major ? 0.9 : 0.6}
            style={{ transitionDelay: `${i * 11}ms` }}
          />
        ))}
        {/* pole star mark at twelve, where the alidade reads */}
        <circle cx="200" cy="26" r="3" fill="var(--sr-gold-hi)" opacity="0.9" />
      </svg>
    </div>
  )
}

function Alidade() {
  return (
    <div className="alidade" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs>
          <linearGradient id="og-alid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a6a2c" />
            <stop offset="35%" stopColor="#e5c46f" />
            <stop offset="60%" stopColor="#a37c31" />
            <stop offset="100%" stopColor="#57431a" />
          </linearGradient>
        </defs>
        <path d="M 200 22 L 208 44 L 205 258 L 195 258 L 192 44 Z" fill="url(#og-alid)" stroke="#3a2b0c" strokeWidth="1" />
        <circle cx="200" cy="200" r="17" fill="url(#og-alid)" stroke="#3a2b0c" strokeWidth="1.4" />
        <circle cx="200" cy="200" r="6" fill="#2c2009" />
        <circle cx="200" cy="272" r="9" fill="url(#og-alid)" stroke="#3a2b0c" strokeWidth="1" />
      </svg>
    </div>
  )
}

export function OptionGroup({
  label,
  options,
  selected,
  onSelect,
  disabled,
  script,
  dropped,
  earnedIndex,
}: OptionGroupProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const ring = ringEligible(options, script)

  /* The rete's cumulative spin: the chosen plate always takes the shortest
     detented path to the pointer. Presentation state only. */
  const spinRef = useRef(0)
  const [spin, setSpin] = useState(0)
  useEffect(() => {
    if (!ring || selected === null) return
    const target = -((selected * 360) / options.length)
    const cur = ((spinRef.current % 360) + 360) % 360
    const tgt = ((target % 360) + 360) % 360
    let d = tgt - cur
    if (d > 180) d -= 360
    if (d < -180) d += 360
    spinRef.current += d
    setSpin(spinRef.current)
  }, [ring, selected, options.length])

  const move = (from: number, delta: number) => {
    const n = options.length
    const to = (from + delta + n) % n
    onSelect(to)
    refs.current[to]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (disabled) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      move(i, 1)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      move(i, -1)
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      onSelect(i)
    }
  }

  const optionButton = (text: string, i: number, extra: string, style?: React.CSSProperties) => (
    <button
      key={i}
      ref={(el) => {
        refs.current[i] = el
      }}
      type="button"
      role="radio"
      aria-checked={selected === i}
      tabIndex={selected === i || (selected === null && i === 0) ? 0 : -1}
      className={`opt${selected === i ? ' opt-picked' : ''}${script ? ' opt-script' : ''}${
        earnedIndex === i ? ' opt-gilded' : ''
      }${extra}`}
      lang={script ? 'bn' : undefined}
      translate={script ? 'no' : undefined}
      style={style}
      disabled={disabled}
      onClick={() => onSelect(i)}
      onKeyDown={(e) => onKeyDown(e, i)}
    >
      {ring ? (
        text
      ) : (
        <>
          <span className="opt-detent" aria-hidden="true" />
          <span className="opt-text">{text}</span>
        </>
      )}
    </button>
  )

  if (ring) {
    return (
      <div
        className={`rete${dropped ? ' dropped' : ''}${earnedIndex != null ? ' earned' : ''}`}
      >
        <DialFace earned={earnedIndex != null} />
        <div
          className="ring"
          role="radiogroup"
          aria-label={`${label} Choosing turns the ring; the alidade reads whatever sits beneath the pointer.`}
          style={{ '--spin': `${spin}deg` } as React.CSSProperties}
        >
          {options.map((text, i) =>
            optionButton(text, i, ' opt-ring', {
              '--a': `${(i * 360) / options.length}deg`,
            } as React.CSSProperties)
          )}
        </div>
        <Alidade />
        <div className="pulse" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="optgroup" role="radiogroup" aria-label={label}>
      {options.map((text, i) => optionButton(text, i, ''))}
    </div>
  )
}
