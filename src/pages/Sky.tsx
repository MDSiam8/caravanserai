/**
 * The Sky — the committed track's ledger as a field of stars, one per
 * promised entry, clustered around the spine of thirty night-stars.
 *
 * Laws made visible here:
 * - Light is earned: a star is unlit until a graded production lit it.
 * - Wavering is honest SRS decay, never punishment: a wavering star is
 *   still lit, still earned, just asking for a visit.
 * - The road is shown as it is: nights that are not built yet stand as
 *   unbuilt road, plainly labeled, with no pretend doors.
 *
 * The deliberate choices on this surface:
 * - The chart is navigation, not a picture. Night circles are links and
 *   stars are buttons that open their ledger entry inline, because a
 *   hover-only tooltip is dead on a phone.
 * - Before the first star lights, the chart does not show sixty invisible
 *   dots. It shows night 1's letterforms faintly constellated, and one
 *   line: walk night 1 to light the first.
 * - The night list is a manuscript index: vermilion night-number rubrics,
 *   serif titles, ink rules between rows. No uniform-border cards.
 * - The learner's progress can leave this browser: the Carry your
 *   progress section is the only door the backup system has.
 */
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { LedgerEntry, Track, Verification } from '@content/types'
import { trackById } from '@content/index'
import { starStatus, useLangProgress, type StarState, type StarStatus } from '@/state/progress'
import { exportBackupFile, importBackup, type ImportOutcome } from '@/state/backup'
import { nextUnwalkedNight } from '@/lib/road'
import { useTitle } from '@/lib/title'
import { MsFrame } from '@/scene/frame'
import { NightGround } from '@/components/chrome/ground'
import { RoadLine } from '@/components/chrome/RoadLine'

const TOTAL_NIGHTS = 30
const VBW = 1000
const VBH = 640

function mulberry(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function seedFrom(key: string): number {
  let h = 2166136261
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** The spine: a slow climb from the near dunes toward the serai's height. */
function nightPos(index: number): { x: number; y: number } {
  const t = (index - 1) / (TOTAL_NIGHTS - 1)
  const x = 70 + t * (VBW - 150)
  const y = 520 - 380 * t + 52 * Math.sin(t * 5.2)
  return { x, y }
}

function starFill(status: StarStatus): string {
  if (status === 'lit') return '#f4e3ae'
  if (status === 'wavering') return '#cda14b'
  // Unlit is dim, not invisible: the promise is real even before it lights.
  return 'rgba(236,223,196,0.45)'
}

const VERIFICATION_WORD: Record<Verification, string> = {
  machine: 'machine graded',
  listener: 'a listener vouched for it',
  self: 'self attested',
}

function statusLine(status: StarStatus, star: StarState | undefined, taughtNight: number): string {
  if (status === 'unlit') return `Not yet earned. Night ${taughtNight} teaches it.`
  const v = star ? VERIFICATION_WORD[star.verification] : ''
  const on = star ? star.litAt.slice(0, 10) : ''
  if (status === 'wavering') return `Lit on ${on}, ${v}. Wavering now, which is a star asking for a visit, not a fine.`
  return `Lit on ${on}, ${v}.`
}

/* Page-owned styles. Shared stylesheets belong to other surfaces; every
   class here is skyx-prefixed and lives with the page that uses it. */
const SKY_CSS = `
.skyx { background: transparent; }
.skyx .skychart { display: block; width: 100%; height: auto; }
.skyx .skychart [role='link'], .skyx .skychart [role='button'] { cursor: pointer; }
.skyx .skychart [role]:focus-visible { outline: 2px solid var(--sr-gold); outline-offset: 3px; }
.skyx .dot.unlit { background: rgba(236, 223, 196, 0.45); box-shadow: inset 0 0 0 1px rgba(236, 223, 196, 0.3); }
.skyx-continue { text-align: center; margin: var(--s4) 0 var(--s5); }
.skyx-continue .rubric { margin-bottom: 2px; }
.skyx-continue .inkbtn { font-size: var(--fs-5); }
.skyx-entry {
  margin-top: var(--s4);
  display: flex;
  gap: var(--s4);
  align-items: flex-start;
  padding: var(--s3) var(--s4);
  background: linear-gradient(to right, transparent, rgba(150, 170, 220, 0.2) 12% 88%, transparent) no-repeat top / 100% 1px,
    linear-gradient(to right, transparent, rgba(150, 170, 220, 0.2) 12% 88%, transparent) no-repeat bottom / 100% 1px;
}
.skyx-entry-glyph { font-family: var(--font-bengali); font-size: var(--fs-7); line-height: 1.15; color: var(--sr-cream); flex: none; }
.skyx-entry-glyph.is-lit { color: var(--sr-gold-hi); }
.skyx-entry-body { min-width: 0; }
.skyx-entry-body .roman { color: var(--sr-cream); font-weight: 600; }
.skyx-entry-body p { font-family: var(--font-scribe); font-size: var(--fs-3); color: var(--sr-cream); }
.skyx-entry-body .meta { margin-top: 3px; font-size: var(--fs-1); color: var(--sr-cream-dim); font-family: var(--font-ui); }
.skyx-entry-close { margin-left: auto; flex: none; font-size: var(--fs-3); letter-spacing: 0.14em; text-transform: uppercase; color: var(--sr-cream-dim); padding: 4px 6px; }
.skyx-entry-close:hover { color: var(--sr-cream); }
.skyx-ledgerline { text-align: center; margin-top: var(--s4); }
.skyx-index { list-style: none; margin-top: var(--s4); }
.skyx-index li { position: relative; }
.skyx-index li::before {
  content: '';
  position: absolute;
  top: 0;
  left: 6%;
  right: 6%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(194, 180, 148, 0.38), transparent);
  transition: filter var(--t-med) var(--ease-out);
}
.skyx-index li:first-child::before { display: none; }
.skyx-index li:hover::before, .skyx-index li:focus-within::before { filter: brightness(1.9); }
.skyx-index a { display: block; text-decoration: none; padding: var(--s4) var(--s2); }
.skyx-num { font-size: var(--fs-3); letter-spacing: 0.2em; text-transform: uppercase; color: var(--sr-verm-bright); }
.skyx-nt { display: block; font-family: var(--font-scribe); font-size: var(--fs-5); color: var(--sr-cream); margin-top: 2px; }
.skyx-np { display: block; font-family: var(--font-scribe); font-style: italic; font-size: var(--fs-3); color: var(--sr-cream-dim); margin-top: 3px; }
.skyx-done { display: block; color: var(--sr-gold); font-size: var(--fs-1); margin-top: 5px; }
.skyx-carry .prose { max-width: 62ch; margin-left: auto; margin-right: auto; }
.skyx-importmsg { margin-top: var(--s4); text-align: center; font-family: var(--font-scribe); font-size: var(--fs-3); color: var(--sr-cream); }
.skyx-importmsg .stepnav { margin-top: var(--s3); }
`

export function SkyPage() {
  const track = trackById('bn')
  if (!track) return null
  return <SkyView track={track} />
}

function SkyView({ track }: { track: Track }) {
  useTitle('The Sky')
  const navigate = useNavigate()
  const stars = useLangProgress((s) => s.stars[track.id])
  const nightsDone = useLangProgress((s) => s.nights[track.id])
  const signed = useLangProgress((s) => s.contracts[track.id])
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const builtNights = track.nights
  const builtCount = builtNights.length
  /* The same continue answer the Landing gives, via the shared helper. */
  const nextNight = nextUnwalkedNight(track, nightsDone)

  const ledgerStars = useMemo(() => {
    return track.ledger.map((entry: LedgerEntry) => {
      const rnd = mulberry(seedFrom(entry.id))
      const anchor = nightPos(entry.taughtNight)
      const angle = rnd() * 6.283
      const dist = 26 + rnd() * 64
      const x = Math.min(VBW - 14, Math.max(14, anchor.x + Math.cos(angle) * dist))
      const y = Math.min(VBH - 40, Math.max(16, anchor.y + Math.sin(angle) * dist * 0.9))
      return { entry, x, y, r: 2.1 + rnd() * 1.6, delay: rnd() * 3 }
    })
  }, [track])

  const litCount = ledgerStars.filter((s) => starStatus(stars?.[s.entry.id]) !== 'unlit').length
  const waveringCount = ledgerStars.filter((s) => starStatus(stars?.[s.entry.id]) === 'wavering').length
  const nothingLitYet = litCount === 0

  /* Before the first light: night 1's letterforms, faintly constellated.
     They hang as two readable lines across the open upper sky — letters
     above, the words they build below — instead of piling up where the
     seeded cluster positions would drop them, at the foot of the road. */
  const firstNightStars = useMemo(() => {
    const night1 = ledgerStars.filter((s) => s.entry.taughtNight === 1)
    const letters = night1.filter((s) => s.entry.kind === 'letter')
    const words = night1.filter((s) => s.entry.kind !== 'letter')
    const place = (list: typeof night1, x0: number, x1: number, yMid: number, amp: number, phase: number) =>
      list.map((s, i) => {
        const rnd = mulberry(seedFrom('empty:' + s.entry.id))
        const t = list.length === 1 ? 0.5 : i / (list.length - 1)
        return {
          ...s,
          x: x0 + t * (x1 - x0) + (rnd() - 0.5) * 18,
          y: yMid + amp * Math.sin(phase + i * 1.15) + (rnd() - 0.5) * 16,
        }
      })
    return [...place(letters, 150, 520, 150, 26, 0.6), ...place(words, 120, 600, 252, 20, 2.1)]
  }, [ledgerStars])

  const selected = selectedId ? ledgerStars.find((s) => s.entry.id === selectedId) : undefined

  const activate = (e: React.KeyboardEvent, fn: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      fn()
    }
  }

  return (
    <>
      <NightGround />
      <RoadLine here="sky" />
      <div className="sroad skyx">
        <style>{SKY_CSS}</style>
        <div className="pagecol" style={{ maxWidth: 1000 }}>
          <div className="pagehead">
            <h1>
              The sky over <span className="gild">{track.road}</span>
            </h1>
            <p className="lede">
              One star for every entry the ledger promises. {litCount} of {track.ledger.length} are lit so far, each by a graded production,
              never by time served.
              {waveringCount > 0 &&
                ` ${waveringCount} ${waveringCount === 1 ? 'is' : 'are'} wavering, which is a star asking for a visit, not a fine.`}
            </p>
            {!signed && (
              <p className="stepnote">
                You have not signed a contract yet. The sky is open to walk under, and the <Link to="/compass" className="inkbtn" style={{ fontSize: 'inherit' }}>Compass</Link> will write yours when you are ready.
              </p>
            )}
          </div>

          {nextNight ? (
            <div className="skyx-continue">
              <p className="rubric">the road tonight</p>
              <Link className="inkbtn" to={`/night/${track.id}/${nextNight.id}`} data-continue>
                Walk night {nextNight.index}: {nextNight.title}
              </Link>
            </div>
          ) : (
            <p className="stepnote skyx-continue" data-continue-done>
              Every built night is walked. Nights {builtCount + 1} to 30 are not written yet; wavering stars above would welcome a visit.
            </p>
          )}

          <div className="panel skychart-wrap">
            <MsFrame />
            <svg
              className="skychart"
              viewBox={`0 0 ${VBW} ${VBH}`}
              role="group"
              aria-label={`The ledger star field for ${track.title}: ${litCount} of ${track.ledger.length} stars lit. Nights 1 to ${builtCount} are open; nights ${builtCount + 1} to 30 are not built yet. Tap a star for its entry; tap a night circle to walk it.`}
            >
              {/* the built road, walked star to star */}
              <polyline
                points={builtNights.map((n) => {
                  const p = nightPos(n.index)
                  return `${p.x},${p.y}`
                }).join(' ')}
                fill="none"
                stroke="rgba(205,161,75,0.4)"
                strokeWidth="1.4"
              />
              {/* the unbuilt road, drawn as it is: a dashed intention */}
              <polyline
                points={Array.from({ length: TOTAL_NIGHTS - builtCount + 1 }, (_, i) => {
                  const p = nightPos(builtCount + i)
                  return `${p.x},${p.y}`
                }).join(' ')}
                fill="none"
                stroke="rgba(147,162,196,0.30)"
                strokeWidth="1.2"
                strokeDasharray="3 7"
              />

              {nothingLitYet ? (
                /* The empty sky: night 1's letterforms, drawn as a faint
                   constellation, in place of a field of near-invisible dots. */
                <g>
                  {/* one faint thread per row, so the cords never cross */}
                  <polyline
                    points={firstNightStars.filter((s) => s.entry.kind === 'letter').map((s) => `${s.x},${s.y}`).join(' ')}
                    fill="none"
                    stroke="rgba(236,223,196,0.18)"
                    strokeWidth="1"
                  />
                  <polyline
                    points={firstNightStars.filter((s) => s.entry.kind !== 'letter').map((s) => `${s.x},${s.y}`).join(' ')}
                    fill="none"
                    stroke="rgba(236,223,196,0.18)"
                    strokeWidth="1"
                  />
                  {firstNightStars.map(({ entry, x, y }) => (
                    <g
                      key={entry.id}
                      role="button"
                      tabIndex={0}
                      data-star={entry.id}
                      aria-label={`${entry.roman}, ${entry.gloss}. Not yet earned; night 1 teaches it.`}
                      onClick={() => setSelectedId(entry.id)}
                      onKeyDown={(e) => activate(e, () => setSelectedId(entry.id))}
                    >
                      <circle cx={x} cy={y} r={18} fill="transparent" />
                      <text
                        x={x}
                        y={y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="26"
                        fill="rgba(236,223,196,0.58)"
                        style={{ fontFamily: 'var(--font-bengali)' }}
                      >
                        {entry.text.replace('◌', '')}
                      </text>
                    </g>
                  ))}
                  <text
                    x={760}
                    y={430}
                    textAnchor="middle"
                    fontSize="21"
                    fontStyle="italic"
                    fill="rgba(194,180,148,0.92)"
                    style={{ fontFamily: 'var(--font-scribe)' }}
                  >
                    Walk night 1 to light the first.
                  </text>
                </g>
              ) : (
                /* ledger stars, clustered around the night that teaches them */
                ledgerStars.map(({ entry, x, y, r, delay }) => {
                  const status = starStatus(stars?.[entry.id])
                  return (
                    <g
                      key={entry.id}
                      role="button"
                      tabIndex={0}
                      data-star={entry.id}
                      aria-label={`${entry.roman}, ${entry.gloss}. ${statusLine(status, stars?.[entry.id], entry.taughtNight)}`}
                      onClick={() => setSelectedId(entry.id)}
                      onKeyDown={(e) => activate(e, () => setSelectedId(entry.id))}
                    >
                      <circle cx={x} cy={y} r={16} fill="transparent" />
                      <circle
                        cx={x}
                        cy={y}
                        r={status === 'unlit' ? r * 0.9 : r}
                        fill={starFill(status)}
                        className={status === 'wavering' ? 'star-wavering' : undefined}
                        style={status === 'wavering' ? { animationDelay: `${delay}s` } : undefined}
                      />
                    </g>
                  )
                })
              )}

              {/* the night spine */}
              {Array.from({ length: TOTAL_NIGHTS }, (_, i) => {
                const index = i + 1
                const p = nightPos(index)
                const built = index <= builtCount
                const night = builtNights[i]
                const done = built && !!nightsDone?.[night.id]
                const gate = built ? night.isGate : index === 14 || index === 21 || index === 30
                const mark = (
                  <>
                    {built ? (
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={gate ? 8 : 6.4}
                        fill={done ? '#f4e3ae' : '#16214a'}
                        stroke={done ? 'rgba(244,227,174,0.9)' : 'rgba(205,161,75,0.75)'}
                        strokeWidth="1.6"
                      />
                    ) : (
                      <circle cx={p.x} cy={p.y} r={gate ? 6 : 4.4} fill="none" stroke="rgba(147,162,196,0.4)" strokeWidth="1.1" strokeDasharray="2 3" />
                    )}
                    <text
                      x={p.x}
                      y={p.y + (built ? 22 : 18)}
                      textAnchor="middle"
                      fontSize={built ? 12 : 10}
                      fill={built ? 'rgba(236,223,196,0.85)' : 'rgba(147,162,196,0.55)'}
                      fontFamily="Georgia, serif"
                    >
                      {index}
                    </text>
                  </>
                )
                return built ? (
                  <g
                    key={index}
                    role="link"
                    tabIndex={0}
                    data-night={index}
                    aria-label={`Night ${index}: ${night.title}${done ? ', walked' : ''}. Open this night.`}
                    onClick={() => navigate(`/night/${track.id}/${night.id}`)}
                    onKeyDown={(e) => activate(e, () => navigate(`/night/${track.id}/${night.id}`))}
                  >
                    <circle cx={p.x} cy={p.y} r={20} fill="transparent" />
                    {mark}
                  </g>
                ) : (
                  <g key={index} data-night={index}>
                    {mark}
                    <title>{`Night ${index} is not built yet`}</title>
                  </g>
                )
              })}
            </svg>

            {selected && (
              <div className="skyx-entry" role="status" data-star-entry>
                {(() => {
                  const { entry } = selected
                  const status = starStatus(stars?.[entry.id])
                  const night = builtNights.find((n) => n.index === entry.taughtNight)
                  return (
                    <>
                      <span className={`skyx-entry-glyph${status !== 'unlit' ? ' is-lit' : ''}`} lang="bn" translate="no">
                        {entry.text.replace('◌', '')}
                      </span>
                      <div className="skyx-entry-body">
                        <p>
                          <span className="roman">{entry.roman}</span> · {entry.gloss}
                        </p>
                        <p className="meta">
                          {entry.kind} · taught on night {entry.taughtNight} · {statusLine(status, stars?.[entry.id], entry.taughtNight)}
                          {status === 'unlit' && night && (
                            <>
                              {' '}
                              <Link to={`/night/${track.id}/${night.id}`} className="inkbtn" style={{ fontSize: 'inherit', padding: 0 }}>
                                Walk night {night.index}
                              </Link>
                            </>
                          )}
                        </p>
                      </div>
                      <button className="skyx-entry-close" onClick={() => setSelectedId(null)} aria-label="Close this entry">
                        close
                      </button>
                    </>
                  )
                })()}
              </div>
            )}

            <div className="skylegend">
              <span>
                <span className="dot unlit" aria-hidden="true" />
                unlit, not yet earned
              </span>
              <span>
                <span className="dot lit" aria-hidden="true" />
                lit by a graded production
              </span>
              <span>
                <span className="dot wavering" aria-hidden="true" />
                wavering, asking for a visit
              </span>
            </div>
            <p className="skyx-ledgerline">
              <Link className="inkbtn" to="/ledger/bn">
                The full promise, itemized
              </Link>
            </p>
          </div>

          <div className="panel">
            <MsFrame />
            <p className="rubric">the nights</p>
            <h2>Walk a night</h2>
            <ol className="skyx-index">
              {builtNights.map((night) => {
                const done = nightsDone?.[night.id]
                const minutes = night.blocks.reduce((sum, b) => sum + b.minutes, 0)
                return (
                  <li key={night.id}>
                    <Link to={`/night/${track.id}/${night.id}`}>
                      <span className="skyx-num">
                        night {night.index}
                        {night.isGate ? ' · a gate' : ''} · about {minutes} minutes
                      </span>
                      <span className="skyx-nt">{night.title}</span>
                      <span className="skyx-np">{night.promise}</span>
                      {done && <span className="skyx-done">Walked on {done.completedAt.slice(0, 10)}. Walking again only adds.</span>}
                    </Link>
                  </li>
                )
              })}
            </ol>
            <p className="unbuilt-note">
              Nights {builtCount + 1} to 30 are not written yet. Their places stand on the chart as unbuilt road, drawn dashed because that is
              what they are. They open when their checks pass, and the ledger above already names everything they must deliver.
            </p>
          </div>

          <CarrySection />
        </div>
      </div>
    </>
  )
}

/* ── Carry your progress: the backup system's one door ───────────────── */

type ImportUi =
  | { stage: 'idle' }
  | { stage: 'confirm'; text: string; message: string }
  | { stage: 'done'; message: string }
  | { stage: 'error'; message: string }

function CarrySection() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [ui, setUi] = useState<ImportUi>({ stage: 'idle' })

  const applyOutcome = (outcome: ImportOutcome, text: string) => {
    if (outcome.ok) {
      setUi({ stage: 'done', message: outcome.message })
    } else if (outcome.reason === 'needs-replace') {
      setUi({ stage: 'confirm', text, message: outcome.message })
    } else {
      setUi({ stage: 'error', message: outcome.message })
    }
  }

  const onFile = async (file: File | undefined) => {
    if (!file) return
    const text = await file.text()
    applyOutcome(importBackup(text), text)
  }

  return (
    <div className="panel skyx-carry">
      <MsFrame />
      <p className="rubric">carry your progress</p>
      <h2>Your road lives in this browser</h2>
      <p className="prose">
        Everything you have earned is stored here, on this machine. No account holds a copy, and nothing is sent anywhere. If this
        browser's data is cleared, the road clears with it. A backup file is your own copy: keep it where you like, restore it on any
        machine. It carries your stars, your contract, your nights and your scoresheets. Your voice recordings stay on the device that
        made them, and no key or secret ever enters the file.
      </p>
      <div className="stepnav">
        <button className="inkbtn" data-export onClick={() => exportBackupFile()}>
          Write a backup file
        </button>
        <button className="inkbtn" data-import onClick={() => fileRef.current?.click()}>
          Restore from a backup
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          style={{ display: 'none' }}
          onChange={(e) => {
            void onFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>

      {ui.stage === 'confirm' && (
        <div className="skyx-importmsg" role="status" data-import-confirm>
          <p>{ui.message}</p>
          <div className="stepnav">
            <button className="inkbtn" data-import-replace onClick={() => applyOutcome(importBackup(ui.text, { replace: true }), ui.text)}>
              Replace what is here
            </button>
            <button className="inkbtn" onClick={() => setUi({ stage: 'idle' })}>
              Keep what is here
            </button>
          </div>
        </div>
      )}
      {ui.stage === 'done' && (
        <div className="skyx-importmsg" role="status" data-import-done>
          <p>{ui.message}</p>
          <div className="stepnav">
            <button className="inkbtn" onClick={() => window.location.reload()}>
              Step back onto the road
            </button>
          </div>
        </div>
      )}
      {ui.stage === 'error' && (
        <p className="skyx-importmsg" role="status" data-import-error>
          {ui.message}
        </p>
      )}
    </div>
  )
}
