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
 */
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { LedgerEntry, Track } from '@content/types'
import { trackById } from '@content/index'
import { starStatus, useLangProgress, type StarStatus } from '@/state/progress'
import { MsFrame } from '@/scene/frame'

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
  return 'rgba(236,223,196,0.16)'
}

export function SkyPage() {
  const track = trackById('bn')
  if (!track) return null
  return <SkyView track={track} />
}

function SkyView({ track }: { track: Track }) {
  const stars = useLangProgress((s) => s.stars[track.id])
  const nightsDone = useLangProgress((s) => s.nights[track.id])
  const signed = useLangProgress((s) => s.contracts[track.id])

  const builtNights = track.nights
  const builtCount = builtNights.length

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

  return (
    <div className="sroad">
      <div className="pagecol" style={{ maxWidth: 1000 }}>
        <nav className="crumbs">
          <Link to="/">The Caravanserai</Link>
          <span aria-hidden="true" style={{ color: 'var(--sr-cream-dim)' }}>
            /
          </span>
          <Link to="/sky">The Sky</Link>
        </nav>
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

        <div className="panel skychart-wrap">
          <MsFrame />
          <svg
            className="skychart"
            viewBox={`0 0 ${VBW} ${VBH}`}
            role="img"
            aria-label={`The ledger star field for ${track.title}: ${litCount} of ${track.ledger.length} stars lit. Nights 1 to ${builtCount} are open; nights ${builtCount + 1} to 30 are not built yet.`}
          >
            <defs>
              <radialGradient id="sky-bg" cx="50%" cy="10%" r="120%">
                <stop offset="0%" stopColor="#101c38" />
                <stop offset="55%" stopColor="#091026" />
                <stop offset="100%" stopColor="#03040c" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width={VBW} height={VBH} fill="url(#sky-bg)" />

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

            {/* ledger stars, clustered around the night that teaches them */}
            {ledgerStars.map(({ entry, x, y, r, delay }) => {
              const status = starStatus(stars?.[entry.id])
              return (
                <circle
                  key={entry.id}
                  cx={x}
                  cy={y}
                  r={status === 'unlit' ? r * 0.8 : r}
                  fill={starFill(status)}
                  className={status === 'wavering' ? 'star-wavering' : undefined}
                  style={status === 'wavering' ? { animationDelay: `${delay}s` } : undefined}
                >
                  <title>
                    {entry.text.replace('◌', '')} · {entry.roman} · {entry.gloss} ·{' '}
                    {status === 'unlit' ? 'not yet earned' : status === 'lit' ? `lit (${stars?.[entry.id]?.verification})` : 'wavering, asking for a visit'}
                  </title>
                </circle>
              )
            })}

            {/* the night spine */}
            {Array.from({ length: TOTAL_NIGHTS }, (_, i) => {
              const index = i + 1
              const p = nightPos(index)
              const built = index <= builtCount
              const night = builtNights[i]
              const done = built && !!nightsDone?.[night.id]
              const gate = built ? night.isGate : index === 14 || index === 21 || index === 30
              return (
                <g key={index}>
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
                  <title>
                    {built
                      ? `Night ${index}: ${night.title}${done ? ' (walked)' : ''}`
                      : `Night ${index} is not built yet`}
                  </title>
                </g>
              )
            })}
          </svg>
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
        </div>

        <div className="panel">
          <MsFrame />
          <p className="rubric">the nights</p>
          <h2>Walk a night</h2>
          <ul className="nightlist">
            {builtNights.map((night) => {
              const done = nightsDone?.[night.id]
              const minutes = night.blocks.reduce((sum, b) => sum + b.minutes, 0)
              return (
                <li key={night.id}>
                  <Link className="nightcard" to={`/night/${track.id}/${night.id}`}>
                    <span className="nc-index">
                      night {night.index}
                      {night.isGate ? ' · a gate' : ''} · about {minutes} minutes
                    </span>
                    <span className="nc-title" style={{ display: 'block' }}>
                      {night.title}
                    </span>
                    <span className="nc-promise" style={{ display: 'block' }}>
                      {night.promise}
                    </span>
                    {done && (
                      <span className="nc-done" style={{ display: 'block' }}>
                        Walked on {done.completedAt.slice(0, 10)}. Walking again only adds.
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className="unbuilt-note">
            Nights {builtCount + 1} to 30 are not written yet. Their places stand on the chart as unbuilt road, drawn dashed because that is
            what they are. They open when their checks pass, and the ledger above already names everything they must deliver.
          </p>
        </div>
      </div>
    </div>
  )
}
