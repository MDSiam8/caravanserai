/**
 * The Frequency Ledger, published whole — the app's central honesty
 * artifact, bound as the Observatory's atlas plates. The contract's
 * promise is measured coverage of this exact list, so the list itself
 * must be a real, readable page: every entry with its glyph,
 * romanization, gloss, kind, anchor, teaching night and audio status,
 * one brass-framed plate per teaching night, with the lamp following
 * the plate you are reading.
 *
 * The deliberate choice: this page hides nothing and decorates nothing.
 * Pending audio is written down as a debt, an image anchor is named the
 * weakest tether, and rows for unwritten nights do not exist because the
 * ledger only holds what the built road actually teaches.
 *
 * Bridges: entries may carry cross-script memory hooks. A bridge renders
 * only for a learner who declared its script at the Compass (the carries
 * flags); a hook for a script you cannot read is noise, so it stays
 * folded, and a quiet note says a bridge rests there for other
 * travelers. Bridges are hooks, never history claims.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Bridge, LedgerEntry, Track } from '@content/types'
import { trackById } from '@content/index'
import { getAudio } from '@/state/audio'
import { bridgesVisible, useLangProgress, type Carries } from '@/state/progress'
import { useTitle } from '@/lib/title'
import { NightGround } from '@/components/chrome/ground'
import { RoadLine } from '@/components/chrome/RoadLine'
import { LampRail } from '@/components/chrome/lamp'

const KIND_ORDER = ['letter', 'sign', 'conjunct', 'numeral', 'word', 'phrase'] as const
const KIND_PLURAL: Record<(typeof KIND_ORDER)[number], string> = {
  letter: 'letters',
  sign: 'signs',
  conjunct: 'conjuncts',
  numeral: 'numerals',
  word: 'words',
  phrase: 'phrases',
}

const BRIDGE_KIND_WORD: Record<Bridge['kind'], string> = {
  'looks-like': 'looks like',
  'sounds-like': 'sounds like',
  contrast: 'keep them apart',
}

/** Who a folded bridge is for, named plainly for the quiet note. */
const BRIDGE_TRAVELER: Record<Exclude<Bridge['requires'], 'none'>, string> = {
  'arabic-script': 'travelers who read Arabic script',
  'latin-cursive': 'travelers who write cursive Latin',
}

function anchorPhrase(entry: LedgerEntry, byId: Map<string, LedgerEntry>): string {
  const a = entry.anchor
  if (a.type === 'spoken') return 'anchored to your own speech'
  if (a.type === 'prior') {
    const prior = byId.get(a.id)
    return prior ? `builds on ${prior.roman}` : 'builds on an earlier entry'
  }
  if (a.type === 'cognate') return `a cognate of ${a.source}`
  if (a.type === 'loan') return `a loan from ${a.source}`
  return 'anchored to a picture, the weakest tether'
}

function audioStatus(entry: LedgerEntry, seedPresent: Record<string, boolean>): string {
  const audio = entry.audio
  if (typeof audio === 'string') return 'audio recorded'
  if (audio.pending) return 'audio pending, a human recording is owed'
  // A seed reference plays the learner's OWN recording from this device.
  return seedPresent[audio.seed]
    ? 'plays your own recording, made on the road'
    : 'will play your own recording once you make it'
}

/** The quiet note for bridges the carries flags keep folded. */
function hiddenBridgeNote(hidden: Bridge[]): string {
  const whoSet = [...new Set(hidden.map((b) => (b.requires === 'none' ? '' : BRIDGE_TRAVELER[b.requires])))].filter(Boolean)
  const who = whoSet.join(' and ')
  const one = hidden.length === 1
  return `${one ? 'A bridge' : 'Bridges'} rest${one ? 's' : ''} here for ${who}. Declare that script at the Compass and it will show.`
}

/* Page-owned styles, ledgx-prefixed; the shared Observatory vocabulary
   (.chart, .fillet, .charth, .rubric, the half-shadow) lives in
   scribe-road.css. Atlas-plate language: brass hairline rules, engraved
   counts, bridge notes hung on a brass rule. */
const LEDGER_CSS = `
.ledgx { background: transparent; }
.ledgx .chart { margin-top: var(--s6); }
.ledgx-counts { text-align: center; margin-top: var(--s3); font-size: var(--fs-2); color: var(--sr-skydim); letter-spacing: 0.04em; }
.ledgx-counts b { color: var(--sr-cream); font-weight: 600; }
.ledgx-nighthead a { display: inline-block; font-size: inherit; color: var(--sr-cream); text-decoration: none; }
.ledgx-nighthead a:hover { color: var(--sr-gold-hi); }
.ledgx-nighthead .plain { color: var(--sr-cream); }
.ledgx-rows { list-style: none; margin-top: var(--s4); }
.ledgx-rows li {
  display: grid;
  grid-template-columns: minmax(52px, auto) minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: var(--s3) var(--s4);
  align-items: start;
  padding: var(--s3) var(--s2);
  background: linear-gradient(90deg, rgba(201, 162, 81, 0.28), rgba(201, 162, 81, 0.05) 60%, transparent) no-repeat bottom / 100% 1px;
}
.ledgx-rows li:last-child { background: none; }
.ledgx-rows li > .ledgx-body:last-child { grid-column: 2 / -1; }
@media (max-width: 760px) {
  .ledgx-rows li { grid-template-columns: minmax(44px, auto) minmax(0, 1fr); }
  .ledgx-rows li > .ledgx-bridges { grid-column: 2; }
}
.ledgx-glyph { font-family: var(--font-bengali); font-size: var(--fs-6); line-height: 1.2; color: var(--sr-cream); text-align: center; }
.ledgx-body p { font-size: var(--fs-3); color: var(--sr-cream); }
.ledgx-body .roman { font-weight: 600; }
.ledgx-meta { margin-top: 3px; font-size: var(--fs-1); color: var(--sr-skydim); }
/* the bridges column: memory hooks hung on a brass rule */
.ledgx-bridges { display: grid; gap: var(--s3); }
.ledgx-bridge {
  padding-left: 12px;
  background: linear-gradient(to bottom, transparent 6%, rgba(201, 162, 81, 0.55) 6% 94%, transparent 94%) no-repeat left top / 2px 100%;
  font-size: var(--fs-2);
  font-style: italic;
  color: var(--sr-cream);
  line-height: 1.55;
}
.ledgx-bridge b {
  display: block;
  font-style: normal;
  font-weight: 600;
  font-size: var(--fs-1);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--sr-brass);
}
.ledgx-bridge-hidden {
  padding-left: 12px;
  background: linear-gradient(to bottom, transparent 6%, rgba(147, 162, 196, 0.35) 6% 94%, transparent 94%) no-repeat left top / 2px 100%;
  font-size: var(--fs-1);
  font-style: italic;
  color: var(--sr-skydim);
  line-height: 1.55;
}
.ledgx-back { text-align: center; margin-top: var(--s6); }
`

export default function LedgerPage() {
  useTitle('The Frequency Ledger')
  const track = trackById('bn')
  if (!track) return null
  return <LedgerView track={track} />
}

function BridgeCell({ bridges, carries }: { bridges: Bridge[]; carries: Carries }) {
  const shown = bridges.filter((b) => bridgesVisible(b, carries))
  const hidden = bridges.filter((b) => !bridgesVisible(b, carries))
  if (shown.length === 0 && hidden.length === 0) return null
  return (
    <div className="ledgx-bridges">
      {shown.map((b, i) => (
        <p className="ledgx-bridge" key={i} data-bridge data-bridge-kind={b.kind}>
          <b>{BRIDGE_KIND_WORD[b.kind]}</b>
          {b.note}
        </p>
      ))}
      {hidden.length > 0 && (
        <p className="ledgx-bridge-hidden" data-bridge-hidden>
          {hiddenBridgeNote(hidden)}
        </p>
      )}
    </div>
  )
}

function LedgerView({ track }: { track: Track }) {
  const byId = useMemo(() => new Map(track.ledger.map((e) => [e.id, e])), [track])
  const carries = useLangProgress((s) => s.carries)

  const nights = useMemo(() => {
    const grouped = new Map<number, LedgerEntry[]>()
    for (const entry of track.ledger) {
      const rows = grouped.get(entry.taughtNight) ?? []
      rows.push(entry)
      grouped.set(entry.taughtNight, rows)
    }
    return [...grouped.entries()].sort(([a], [b]) => a - b)
  }, [track])

  const kindCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const entry of track.ledger) counts.set(entry.kind, (counts.get(entry.kind) ?? 0) + 1)
    return KIND_ORDER.filter((k) => counts.has(k)).map((k) => `${counts.get(k)} ${KIND_PLURAL[k]}`)
  }, [track])

  /* Which learner recordings actually exist on this device, for honest
     seed-audio status lines. A missing store is never an error state. */
  const seedIds = useMemo(
    () =>
      track.ledger.flatMap((e) =>
        typeof e.audio === 'object' && !e.audio.pending ? [e.audio.seed] : []
      ),
    [track]
  )
  const [seedPresent, setSeedPresent] = useState<Record<string, boolean>>({})
  useEffect(() => {
    let alive = true
    if (seedIds.length === 0) return
    Promise.all(
      seedIds.map(async (id) => {
        try {
          const blob = await getAudio(id)
          return [id, blob !== null && blob.size > 0] as const
        } catch {
          return [id, false] as const
        }
      })
    ).then((pairs) => {
      if (alive) setSeedPresent(Object.fromEntries(pairs))
    })
    return () => {
      alive = false
    }
  }, [seedIds])

  const builtCount = track.nights.length

  return (
    <>
      <NightGround />
      <RoadLine here="ledger" />
      <div className="sroad ledgx">
        <style>{LEDGER_CSS}</style>
        <LampRail />
        <div className="pagecol">
          <div className="pagehead">
            <h1>
              The <span className="gild">Frequency Ledger</span>
            </h1>
            <p className="lede">
              The full promise, itemized. Every entry the built road teaches is written here, with its anchor, its teaching night and the
              honest state of its audio. Nothing counts toward your contract unless it stands on this page, and no entry may quietly
              vanish: a guard proves each one is taught, reviewed and examinable.
            </p>
            <p className="ledgx-counts">
              <b>{track.ledger.length}</b> entries so far: {kindCounts.join(', ')}. Nights {builtCount + 1} to 30 will add their rows when
              they are written.
            </p>
          </div>

          {nights.map(([nightIndex, rows]) => {
            const night = track.nights.find((n) => n.index === nightIndex)
            return (
              <section className="chart" data-station key={nightIndex} aria-label={`Night ${nightIndex}`}>
                <div className="fillet" aria-hidden="true">
                  <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
                </div>
                <div className="ledgx-nighthead">
                  <p className="rubric">night {nightIndex}</p>
                  <h2 className="charth">
                    {night ? (
                      <Link to={`/night/${track.id}/${night.id}`}>{night.title}</Link>
                    ) : (
                      <span className="plain">not built yet</span>
                    )}
                  </h2>
                </div>
                <ul className="ledgx-rows">
                  {rows.map((entry) => (
                    <li key={entry.id} data-ledger-entry={entry.id}>
                      <span className="ledgx-glyph" lang="bn" translate="no">
                        {entry.text.replace('◌', '')}
                      </span>
                      <div className="ledgx-body">
                        <p>
                          <span className="roman">{entry.roman}</span> · {entry.gloss}
                        </p>
                        <p className="ledgx-meta">
                          {entry.kind} · {anchorPhrase(entry, byId)} · {audioStatus(entry, seedPresent)}
                        </p>
                      </div>
                      {entry.bridges && entry.bridges.length > 0 && <BridgeCell bridges={entry.bridges} carries={carries} />}
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
          <p className="ledgx-back">
            <Link className="inkbtn" to="/sky">
              Back to the sky, where these light
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}
