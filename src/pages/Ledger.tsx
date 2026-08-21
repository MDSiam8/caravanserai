/**
 * The Frequency Ledger, published whole — the app's central honesty
 * artifact. The contract's promise is measured coverage of this exact
 * list, so the list itself must be a real, readable page: every entry
 * with its glyph, romanization, gloss, kind, anchor, teaching night and
 * audio status, grouped under the night that teaches it.
 *
 * The deliberate choice: this page hides nothing and decorates nothing.
 * Pending audio is written down as a debt, an image anchor is named the
 * weakest tether, and rows for unwritten nights do not exist because the
 * ledger only holds what the built road actually teaches.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { LedgerEntry, Track } from '@content/types'
import { trackById } from '@content/index'
import { getAudio } from '@/state/audio'
import { useTitle } from '@/lib/title'
import { MsFrame } from '@/scene/frame'
import { NightGround } from '@/components/chrome/ground'
import { RoadLine } from '@/components/chrome/RoadLine'

const KIND_ORDER = ['letter', 'sign', 'conjunct', 'numeral', 'word', 'phrase'] as const
const KIND_PLURAL: Record<(typeof KIND_ORDER)[number], string> = {
  letter: 'letters',
  sign: 'signs',
  conjunct: 'conjuncts',
  numeral: 'numerals',
  word: 'words',
  phrase: 'phrases',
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

/* Page-owned styles, ledgx-prefixed; shared stylesheets belong to other
   surfaces. Manuscript index language: ink rules, vermilion rubrics. */
const LEDGER_CSS = `
.ledgx { background: transparent; }
.ledgx-counts { text-align: center; margin-top: var(--s3); font-size: var(--fs-2); color: var(--sr-cream-dim); letter-spacing: 0.04em; }
.ledgx-counts b { color: var(--sr-cream); font-weight: 600; }
/* .sroad section carries page-scale padding in the shared sheet; these
   are index groups inside one panel, so reset it. */
.ledgx .ledgx-night { padding: 0; overflow: visible; margin-top: var(--s6); }
.ledgx .ledgx-night:first-of-type { margin-top: var(--s3); }
.ledgx-nighthead { text-align: center; }
.ledgx-nighthead .rubric { margin-bottom: 2px; }
.ledgx-nighthead a { display: inline-block; padding: 6px 14px; font-family: var(--font-scribe); font-size: var(--fs-4); color: var(--sr-cream); text-decoration: none; }
.ledgx-nighthead a:hover { color: var(--sr-gold-hi); }
.ledgx-nighthead .plain { font-family: var(--font-scribe); font-size: var(--fs-4); color: var(--sr-cream); }
.ledgx-rows { list-style: none; margin-top: var(--s3); }
.ledgx-rows li {
  position: relative;
  display: grid;
  grid-template-columns: minmax(52px, auto) minmax(0, 1fr);
  gap: var(--s4);
  align-items: start;
  padding: var(--s3) var(--s2);
}
.ledgx-rows li::before {
  content: '';
  position: absolute;
  top: 0;
  left: 6%;
  right: 6%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(194, 180, 148, 0.32), transparent);
}
.ledgx-rows li:first-child::before { display: none; }
.ledgx-glyph { font-family: var(--font-bengali); font-size: var(--fs-6); line-height: 1.2; color: var(--sr-cream); text-align: center; }
.ledgx-body p { font-family: var(--font-scribe); font-size: var(--fs-3); color: var(--sr-cream); }
.ledgx-body .roman { font-weight: 600; }
.ledgx-meta { margin-top: 3px; font-size: var(--fs-1); color: var(--sr-cream-dim); font-family: var(--font-ui); }
.ledgx-back { text-align: center; margin-top: var(--s6); }
`

export default function LedgerPage() {
  useTitle('The Frequency Ledger')
  const track = trackById('bn')
  if (!track) return null
  return <LedgerView track={track} />
}

function LedgerView({ track }: { track: Track }) {
  const byId = useMemo(() => new Map(track.ledger.map((e) => [e.id, e])), [track])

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
        <div className="pagecol" style={{ maxWidth: 1000 }}>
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

          <div className="panel">
            <MsFrame />
            {nights.map(([nightIndex, rows]) => {
              const night = track.nights.find((n) => n.index === nightIndex)
              return (
                <section className="ledgx-night" key={nightIndex} aria-label={`Night ${nightIndex}`}>
                  <div className="ledgx-nighthead">
                    <p className="rubric">night {nightIndex}</p>
                    {night ? (
                      <Link to={`/night/${track.id}/${night.id}`}>{night.title}</Link>
                    ) : (
                      <p className="plain">not built yet</p>
                    )}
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
      </div>
    </>
  )
}
