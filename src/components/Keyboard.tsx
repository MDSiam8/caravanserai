/**
 * The on-screen Bengali keyboard for the Scribe.
 *
 * Layout is the spec's teaching order (02-TRACK-BANGLA section 3): one row
 * per night, nights 1 through 6, then the joiners. A learner on night 2
 * reads the board the way they learned the script: their oldest letters
 * first. The nukta letters are built from explicit escapes so their NFC
 * form (base + U+09BC, a composition exclusion) can never silently become
 * a precomposed codepoint.
 *
 * The keyboard never owns the input value. It emits actions; the Scribe
 * applies them to its input, which also accepts the OS keyboard.
 */

/* Nukta letters, NFC (base + nukta; composition exclusions). */
const RRA = 'ড়' /* the dotted Do */
const RRHA = 'ঢ়' /* the dotted Dho */
const YYA = 'য়' /* the dotted jo, the glide */
/* Dotted circle: the stand for a sign shown alone. Display only. */
const DC = '◌'

export interface KeyDef {
  /** What the key inserts. NFC, exactly. */
  value: string
  /** Roman name, for the accessible label. */
  roman: string
  /** A combining sign (kar or hasanta): shown riding a dotted circle. */
  sign?: boolean
}

export interface KeyRow {
  /** Which night taught this row, or null for a row not tied to one night. */
  night: number | null
  label: string
  /** The engraved margin marker; defaults to the night number. */
  marker?: string
  keys: KeyDef[]
}

export const KEY_ROWS: KeyRow[] = [
  {
    night: 1,
    label: 'Night 1',
    keys: [
      { value: 'অ', roman: 'o' },
      { value: 'ক', roman: 'ko' },
      { value: 'ত', roman: 'to' },
      { value: 'ন', roman: 'no' },
      { value: 'ম', roman: 'mo' },
      { value: 'র', roman: 'ro' },
    ],
  },
  {
    night: 2,
    label: 'Night 2',
    keys: [
      { value: 'আ', roman: 'a' },
      { value: 'া', roman: 'a kar', sign: true },
      { value: 'ি', roman: 'i kar', sign: true },
      { value: 'ী', roman: 'dirgho i kar', sign: true },
    ],
  },
  {
    night: 3,
    label: 'Night 3',
    keys: [
      { value: 'প', roman: 'po' },
      { value: 'ব', roman: 'bo' },
      { value: 'ল', roman: 'lo' },
      { value: 'স', roman: 'so' },
      { value: 'দ', roman: 'do' },
      { value: 'গ', roman: 'go' },
      { value: '।', roman: 'dari, the full stop' },
    ],
  },
  {
    night: 4,
    label: 'Night 4',
    keys: [
      { value: 'এ', roman: 'e' },
      { value: 'ই', roman: 'i' },
      { value: 'ঈ', roman: 'dirgho i' },
      { value: 'উ', roman: 'u' },
      { value: 'ঊ', roman: 'dirgho u' },
      { value: 'ও', roman: 'o' },
      { value: 'ু', roman: 'u kar', sign: true },
      { value: 'ূ', roman: 'dirgho u kar', sign: true },
      { value: 'ে', roman: 'e kar', sign: true },
      { value: 'ৈ', roman: 'oi kar', sign: true },
    ],
  },
  {
    night: 5,
    label: 'Night 5',
    keys: [
      { value: 'খ', roman: 'kho' },
      { value: 'ঘ', roman: 'gho' },
      { value: 'থ', roman: 'tho' },
      { value: 'ধ', roman: 'dho' },
      { value: 'ফ', roman: 'pho' },
      { value: 'ভ', roman: 'bho' },
      { value: 'চ', roman: 'cho' },
      { value: 'ছ', roman: 'chho' },
      { value: 'জ', roman: 'jo' },
      { value: 'ঝ', roman: 'jho' },
    ],
  },
  {
    night: 6,
    label: 'Night 6',
    keys: [
      { value: 'ট', roman: 'To' },
      { value: 'ঠ', roman: 'Tho' },
      { value: 'ড', roman: 'Do' },
      { value: 'ঢ', roman: 'Dho' },
      { value: RRA, roman: 'Ro, dotted Do' },
      { value: RRHA, roman: 'Rho, dotted Dho' },
      { value: 'য', roman: 'ontostho jo' },
      { value: YYA, roman: 'yo, dotted jo' },
    ],
  },
  {
    /* Borrowed strokes: shapes the letter-home sentences use before their
       teaching night. Marked as ahead, never claimed as taught. */
    night: null,
    label: 'Ahead',
    marker: '…',
    keys: [{ value: 'ো', roman: 'o kar, borrowed until its night', sign: true }],
  },
  {
    night: null,
    label: 'Joiner',
    marker: '্',
    keys: [{ value: '্', roman: 'hasanta, the vowel killer', sign: true }],
  },
]

/** Every character key, flat, for the coverage test. */
export const KEYS: KeyDef[] = KEY_ROWS.flatMap((r) => r.keys)

export type KeyAction =
  | { type: 'char'; value: string }
  | { type: 'backspace' }
  | { type: 'space' }

export function Keyboard({ onKey }: { onKey: (action: KeyAction) => void }) {
  /* mousedown is prevented so the Scribe's input keeps focus and caret. */
  const hold = (e: React.MouseEvent) => e.preventDefault()

  return (
    <div className="kbd" role="group" aria-label="Bengali keyboard, laid out in teaching order">
      {KEY_ROWS.map((row) => (
        <div className="kbd-row" key={row.label}>
          <span className="kbd-night" aria-hidden="true">
            {row.marker ?? row.night}
          </span>
          {row.keys.map((k) => (
            <button
              key={k.value}
              type="button"
              className={k.sign ? 'kbd-key kbd-sign' : 'kbd-key'}
              lang="bn" translate="no"
              aria-label={k.roman}
              onMouseDown={hold}
              onClick={() => onKey({ type: 'char', value: k.value })}
            >
              {k.sign ? DC + k.value : k.value}
            </button>
          ))}
        </div>
      ))}
      <div className="kbd-row kbd-tools">
        <span className="kbd-night" aria-hidden="true" />
        <button
          type="button"
          className="kbd-key kbd-space"
          aria-label="Space"
          onMouseDown={hold}
          onClick={() => onKey({ type: 'space' })}
        >
          space
        </button>
        <button
          type="button"
          className="kbd-key kbd-back"
          aria-label="Backspace"
          onMouseDown={hold}
          onClick={() => onKey({ type: 'backspace' })}
        >
          backspace
        </button>
      </div>
    </div>
  )
}
