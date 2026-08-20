/**
 * A real radiogroup, shared by the Ear and the Meaning check.
 *
 * Semantics over styling: role radiogroup, role radio with aria-checked,
 * roving tabindex, arrow keys move both focus and selection. Screen reader
 * and keyboard users get the same drill everyone else does.
 */
import { useRef } from 'react'

export interface OptionGroupProps {
  label: string
  options: string[]
  selected: number | null
  onSelect: (index: number) => void
  disabled?: boolean
  /** Render options in Bengali script styling. */
  script?: boolean
}

export function OptionGroup({ label, options, selected, onSelect, disabled, script }: OptionGroupProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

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

  return (
    <div className="optgroup" role="radiogroup" aria-label={label}>
      {options.map((text, i) => (
        <button
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          type="button"
          role="radio"
          aria-checked={selected === i}
          tabIndex={selected === i || (selected === null && i === 0) ? 0 : -1}
          className={`opt${selected === i ? ' opt-picked' : ''}${script ? ' opt-script' : ''}`}
          lang={script ? 'bn' : undefined}
          disabled={disabled}
          onClick={() => onSelect(i)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          <span className="opt-dot" aria-hidden="true" />
          <span className="opt-text">{text}</span>
        </button>
      ))}
    </div>
  )
}
