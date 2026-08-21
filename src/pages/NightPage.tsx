/**
 * A night, played through the seven beats.
 *
 * The beat rail is the night thread: one knot per block strung under the
 * seven beat names, earned marks lighting amber as each block is finished,
 * the current knot ringed cyan (in-progress, per the color contract). The
 * header shows the night's honest minutes, summed from its blocks, and the
 * completion screen shows the minutes actually spent, because the two are
 * different numbers and both deserve to be true.
 *
 * Verdicts breathe here. A graded answer renders its teaching verdict and
 * the night waits, exactly as the Compass assay does; the next block comes
 * only on the learner's own Walk on. Advancing is never the platform's act.
 *
 * A sitting survives a reload: the current block index and the honest start
 * clock persist in sessionStorage on every advance, and a returning learner
 * chooses between picking up and starting the night over. Completion clears
 * the marker.
 *
 * Light is earned here and only here: stars go to the store only on graded
 * production. Dictation graded by the engine lights with 'machine'; a read
 * confirmed by the learner or a listener lights with that class. Traces and
 * copies are scaffold, and recognition is recognition; neither lights a
 * star. Gate nights additionally write every graded item to a scoresheet
 * under its honest verification class. A Decoder read set aside for the
 * night advances, is collected by block id, and is named plainly at
 * close-out; a debt named is not a debt hidden.
 */
import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { trackById } from '@content/index'
import type { Night, NightBlock, Track, Verification } from '@content/types'
import { useLangProgress } from '@/state/progress'
import { useTitle } from '@/lib/title'
import { Ear } from '@/components/Ear'
import { Meaning } from '@/components/Meaning'
import { Scribe } from '@/components/Scribe'
import { Decoder } from '@/components/Decoder'
import Recorder from '@/components/Recorder'
import ReviewBlock from '@/components/ReviewBlock'
import { RoadLine } from '@/components/chrome/RoadLine'
import { NightGround } from '@/components/chrome/ground'
import { MsFrame } from '@/scene/frame'
import './night.css'

/* ── Ledger lookups: script text to roman and to ledger ids ──────────── */

function ledgerTextMap(track: Track) {
  const map = new Map<string, { id: string; roman: string }>()
  for (const e of track.ledger) map.set(e.text.normalize('NFC'), { id: e.id, roman: e.roman })
  return map
}

/** Roman reading of a line, word by word, or undefined if any word is unknown. */
function romanFor(map: Map<string, { id: string; roman: string }>, text: string): string | undefined {
  const romans = text
    .trim()
    .split(/\s+/)
    .map((w) => map.get(w.normalize('NFC'))?.roman)
  return romans.every((r) => r !== undefined) ? romans.join(' ') : undefined
}

/** Ledger ids of the words in a line, for star lighting after dictation. */
function ledgerIdsFor(map: Map<string, { id: string; roman: string }>, text: string): string[] {
  const ids = text
    .trim()
    .split(/\s+/)
    .map((w) => map.get(w.normalize('NFC'))?.id)
    .filter((id): id is string => id !== undefined)
  return [...new Set(ids)]
}

/* ── Mid-night resume (sessionStorage; a reload never eats a sitting) ── */

interface ResumePoint {
  blockIndex: number
  startedAt: number
}

const resumeKey = (nightId: string) => `caravanserai-resume:${nightId}`

function readResume(nightId: string, blockCount: number): ResumePoint | null {
  try {
    const raw = sessionStorage.getItem(resumeKey(nightId))
    if (!raw) return null
    const p = JSON.parse(raw) as Partial<ResumePoint> | null
    if (
      p !== null &&
      typeof p === 'object' &&
      typeof p.blockIndex === 'number' &&
      typeof p.startedAt === 'number' &&
      p.blockIndex > 0 &&
      p.blockIndex < blockCount
    ) {
      return { blockIndex: p.blockIndex, startedAt: p.startedAt }
    }
    return null
  } catch {
    return null
  }
}

function writeResume(nightId: string, point: ResumePoint): void {
  try {
    sessionStorage.setItem(resumeKey(nightId), JSON.stringify(point))
  } catch {
    /* A blocked store loses the resume marker, never the night. */
  }
}

function clearResume(nightId: string): void {
  try {
    sessionStorage.removeItem(resumeKey(nightId))
  } catch {
    /* Same: losing the marker is the worst case. */
  }
}

/* ── The beat rail ───────────────────────────────────────────────────── */

function BeatRail({ blocks, current }: { blocks: NightBlock[]; current: number }) {
  return (
    <ol className="thread" aria-label="The beats of this night">
      {blocks.map((b, i) => {
        const state = i < current ? 'done' : i === current ? 'now' : 'ahead'
        const newBeat = i === 0 || blocks[i - 1].beat !== b.beat
        return (
          <li key={b.id} className={`knot knot-${state}`} aria-current={i === current ? 'step' : undefined}>
            <span className="knot-mark" aria-hidden="true" />
            <span className={newBeat ? 'knot-beat' : 'knot-beat knot-beat-again'}>{b.beat}</span>
            <span className="sr-only">
              {b.title}, {state === 'done' ? 'complete' : state === 'now' ? 'in progress' : 'ahead'}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/* ── The letter specimen: one glyph, shown large and named ───────────── */

function Specimen({ specimen, lang }: { specimen: NonNullable<NightBlock['specimen']>; lang: string }) {
  return (
    <figure className="nb-specimen" translate="no">
      <p className="nb-specimen-glyph" lang={lang} translate="no">
        {specimen.glyph}
      </p>
      <figcaption className="nb-specimen-caption">
        <p className="nb-specimen-name">
          <span className="nb-specimen-roman">{specimen.roman}</span> · {specimen.name}
        </p>
        <p className="nb-specimen-anatomy">{specimen.anatomy}</p>
        <ol className="nb-specimen-strokes">
          {specimen.strokes.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}

/* ── The earned constellation: tonight's glyphs, risen as stars ──────────
   The completion screen's reward, drawn in the Sky's star language: one
   star per glyph earned this sitting, strung on a faint line, the glyph
   beneath each. Positions are deterministic from the ledger id, so the
   same night always rises the same fragment. This is the route's one
   sanctioned glow moment. */

function ConstellationFragment({ glyphs, lang }: { glyphs: { id: string; text: string; roman: string }[]; lang: string }) {
  const W = 640
  const H = 156
  const pts = glyphs.map((g, i) => {
    const n = glyphs.length
    const x = n === 1 ? W / 2 : 56 + (i * (W - 112)) / (n - 1)
    let h = 0
    for (const c of g.id) h = (h * 31 + c.charCodeAt(0)) >>> 0
    const y = 30 + (h % 52)
    return { x, y, g }
  })
  return (
    <svg
      className="night-constellation"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Tonight's constellation fragment: ${glyphs.map((g) => g.roman).join(', ')}.`}
    >
      {pts.length > 1 && (
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="rgba(244, 227, 174, 0.28)"
          strokeWidth="1"
        />
      )}
      {pts.map((p) => (
        <g key={p.g.id}>
          <circle cx={p.x} cy={p.y} r="11" fill="rgba(244, 227, 174, 0.1)" />
          <circle cx={p.x} cy={p.y} r="6" fill="rgba(244, 227, 174, 0.22)" />
          <circle cx={p.x} cy={p.y} r="2.6" fill="#f4e3ae" />
          <text x={p.x} y={p.y + 42} textAnchor="middle" className="night-constellation-glyph" lang={lang}>
            {p.g.text}
          </text>
        </g>
      ))}
    </svg>
  )
}

/* ── The night ───────────────────────────────────────────────────────── */

export function NightPage() {
  const { trackId, nightId } = useParams()
  const track = trackId ? trackById(trackId) : undefined
  const night: Night | undefined = track?.nights.find((n) => n.id === nightId)

  if (!track || !night) return <NightMissing />
  return <NightRunner track={track} night={night} />
}

function NightMissing() {
  useTitle('A night not drawn yet')
  return (
    <div className="sroad">
      <NightGround />
      <RoadLine here="night" />
      <main className="night night-missing">
        <h1>This night is not drawn yet.</h1>
        <p>
          The road has only as many nights as have been built and checked. <Link to="/">Back to the inn.</Link>
        </p>
      </main>
    </div>
  )
}

function NightRunner({ track, night }: { track: Track; night: Night }) {
  const saved = useMemo(() => readResume(night.id, night.blocks.length), [night.id, night.blocks.length])
  const [resumeOffer, setResumeOffer] = useState(saved !== null)
  const [current, setCurrent] = useState(0)
  const [blockDone, setBlockDone] = useState(false)
  const [finished, setFinished] = useState(false)
  const [spentMinutes, setSpentMinutes] = useState(0)
  const [litIds, setLitIds] = useState<string[]>([])
  const startedAt = useRef(Date.now())
  const closedOut = useRef(false)
  const scored = useRef(new Set<string>())
  const deferredIds = useRef<string[]>([])

  useTitle(`Night ${night.index} - ${track.road}`)

  const lightStar = useLangProgress((s) => s.lightStar)
  const completeNight = useLangProgress((s) => s.completeNight)
  const recordScore = useLangProgress((s) => s.recordScore)
  const sheet = useLangProgress((s) => s.sheets[track.id]?.[night.id])

  const textMap = useMemo(() => ledgerTextMap(track), [track])
  const plannedMinutes = night.blocks.reduce((sum, b) => sum + b.minutes, 0)
  const blocks = night.blocks

  const light = (ids: string[], verification: Verification) => {
    for (const id of ids) lightStar(track.id, id, verification)
    setLitIds((prev) => [...new Set([...prev, ...ids])])
  }

  /* Gates score the FIRST judgement of each item; later retries still teach
     and still advance, but the sheet keeps the honest exam result. */
  const score = (blockId: string, pass: boolean, verification: Verification) => {
    if (!night.isGate || scored.current.has(blockId)) return
    scored.current.add(blockId)
    recordScore(track.id, night.id, 'gate', blockId, pass, verification)
  }

  const advance = () => {
    setBlockDone(false)
    if (current + 1 < blocks.length) {
      setCurrent(current + 1)
      writeResume(night.id, { blockIndex: current + 1, startedAt: startedAt.current })
      return
    }
    if (!closedOut.current) {
      closedOut.current = true
      const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000))
      setSpentMinutes(minutes)
      completeNight(track.id, night.id, minutes, [...deferredIds.current])
    }
    clearResume(night.id)
    setFinished(true)
  }

  /* What the assay does: the mechanic renders its verdict and stays mounted;
     the night moves only on the learner's Walk on. */
  const finishBlock = () => setBlockDone(true)

  /* A Decoder read set aside for the night (no microphone, no listener).
     The block id is collected, the Decoder's own deferral note stays on
     screen behind the same Walk on, and the debt is named at close-out.
     Deferred is not failed, so a gate sheet records nothing here. */
  const deferBlock = (blockId: string) => {
    if (!deferredIds.current.includes(blockId)) deferredIds.current.push(blockId)
    finishBlock()
  }

  const renderMechanic = (block: NightBlock) => {
    const m = block.mechanic
    if (!m) return null
    switch (m.kind) {
      case 'ear': {
        const correct = m.options.find((o) => o.correct)?.text ?? ''
        return (
          <Ear
            key={block.id}
            payload={m}
            misconceptions={track.misconceptions}
            pendingRoman={romanFor(textMap, correct)}
            onFirstAnswer={(pass) => score(block.id, pass, 'machine')}
            onComplete={finishBlock}
          />
        )
      }
      case 'meaning':
        return (
          <Meaning
            key={block.id}
            payload={m}
            misconceptions={track.misconceptions}
            onFirstAnswer={(pass) => score(block.id, pass, 'machine')}
            onComplete={finishBlock}
          />
        )
      case 'scribe':
        return (
          <Scribe
            key={block.id}
            payload={m}
            misconceptions={track.misconceptions}
            pendingRoman={romanFor(textMap, m.target)}
            onFirstAttempt={(pass) => score(block.id, pass, 'machine')}
            onComplete={() => {
              if (m.mode === 'dictation') light(ledgerIdsFor(textMap, m.target), 'machine')
              finishBlock()
            }}
          />
        )
      case 'decoder':
        return (
          <Decoder
            key={block.id}
            payload={m}
            recordingId={`take-${block.id}`}
            reference={{ pending: true }}
            onVerdict={(pass, verification, detail) => {
              if (detail?.deferred) {
                deferBlock(block.id)
                return
              }
              score(block.id, pass, verification)
              if (pass) {
                light(m.ledgerIds, verification)
                finishBlock()
              }
            }}
          />
        )
      case 'record':
        return <Recorder key={block.id} payload={m} onDone={() => finishBlock()} />
      case 'review':
        return <ReviewBlock key={block.id} payload={m} trackId={track.id} onDone={finishBlock} />
    }
  }

  /* ── The completion screen ─────────────────────────────────────────── */
  if (finished) {
    const litGlyphs = litIds
      .map((id) => track.ledger.find((e) => e.id === id))
      .filter((e) => e !== undefined)
    const items = sheet ? Object.values(sheet.items) : []
    const byClass = (v: Verification) => items.filter((i) => i.verification === v)
    const deferredCount = deferredIds.current.length
    return (
      <div className="sroad">
        <NightGround />
        <RoadLine here="night" />
        <main className="night">
          <header className="night-head">
            <p className="night-eyebrow">
              {track.road} · Night {night.index}
            </p>
            <h1 className="gild night-title-gild">Night {night.index} is yours.</h1>
          </header>
          <BeatRail blocks={blocks} current={blocks.length} />
          <section className="night-close">
            <p>
              You spent {spentMinutes} {spentMinutes === 1 ? 'minute' : 'minutes'} on it, honestly
              counted against the {plannedMinutes} planned.
            </p>
            {litGlyphs.length > 0 ? (
              <div className="lit">
                <p>Stars lit or steadied this sitting, each by a graded production:</p>
                <ConstellationFragment
                  glyphs={litGlyphs.map((e) => ({ id: e.id, text: e.text, roman: e.roman }))}
                  lang={track.id}
                />
              </div>
            ) : (
              <p>No stars lit this sitting. Light comes from graded production, and it will come.</p>
            )}
            {deferredCount > 0 && (
              <p className="deferred-note">
                {deferredCount === 1
                  ? 'One reading was set aside tonight; the night is yours, with that debt named.'
                  : `${deferredCount} readings were set aside tonight; the night is yours, with those debts named.`}
              </p>
            )}
            {night.isGate && items.length > 0 && (
              <div className="sheet">
                <p className="sheet-title">The gate scoresheet, by verification class, never averaged:</p>
                <ul>
                  {(['machine', 'listener', 'self'] as const).map((v) => {
                    const of = byClass(v)
                    if (of.length === 0) return null
                    return (
                      <li key={v}>
                        {v === 'machine' ? 'Machine graded' : v === 'listener' ? 'Listener verified' : 'Self attested'}:{' '}
                        {of.filter((i) => i.pass).length} of {of.length} on the first try.
                      </li>
                    )
                  })}
                </ul>
                <p>
                  Whatever wavered tonight bends the road ahead. Nothing is failed and nothing is
                  hidden.
                </p>
              </div>
            )}
            <div className="night-close-actions">
              <Link className="inkbtn lead" to="/sky">
                Step under the sky
              </Link>
              <Link className="btn btn-quiet" to="/">
                Back to the inn
              </Link>
            </div>
          </section>
        </main>
      </div>
    )
  }

  /* ── The resume offer: an unfinished sitting found in this tab ─────── */
  if (resumeOffer && saved) {
    return (
      <div className="sroad">
        <NightGround />
        <RoadLine here="night" />
        <main className="night">
          <header className="night-head">
            <p className="night-eyebrow">
              {track.road} · Night {night.index}
              {night.isGate && <span className="gate-tag"> · GATE</span>}
            </p>
            <h1>{night.title}</h1>
          </header>
          <section className="block night-resume" aria-label="Pick up this night or start it over">
            <MsFrame />
            <h2>You were partway through this night.</h2>
            <p className="block-prose">
              This sitting paused at block {saved.blockIndex + 1} of {blocks.length}. Nothing was
              lost.
            </p>
            <div className="mech-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setCurrent(saved.blockIndex)
                  startedAt.current = saved.startedAt
                  setResumeOffer(false)
                }}
              >
                Pick up where you left off
              </button>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  clearResume(night.id)
                  startedAt.current = Date.now()
                  setResumeOffer(false)
                }}
              >
                Start the night over
              </button>
            </div>
          </section>
        </main>
      </div>
    )
  }

  const block = blocks[current]
  return (
    <div className="sroad">
      <NightGround />
      <RoadLine here="night" />
      <main className="night">
        <header className="night-head">
          <p className="night-eyebrow">
            {track.road} · Night {night.index}
            {night.isGate && <span className="gate-tag"> · GATE</span>}
          </p>
          <h1>{night.title}</h1>
          <p className="night-promise">{night.promise}</p>
          <p className="night-minutes">
            About {plannedMinutes} minutes of real work.{' '}
            {night.isGate && 'Nothing new tonight. Everything proven.'}
          </p>
        </header>

        <BeatRail blocks={blocks} current={current} />

        <section className="block" aria-label={`${block.beat}: ${block.title}`} translate="no">
          <MsFrame />
          <p className="block-beat">{block.beat}</p>
          <h2>{block.title}</h2>
          {block.specimen && <Specimen specimen={block.specimen} lang={track.id} />}
          {block.prose && <p className="block-prose">{block.prose}</p>}
          {block.mechanic ? (
            <>
              {renderMechanic(block)}
              {blockDone && (
                <div className="mech-actions block-walk">
                  <button type="button" className="btn" onClick={advance}>
                    Walk on
                  </button>
                </div>
              )}
            </>
          ) : (
            <button type="button" className="btn" onClick={advance}>
              Walk on
            </button>
          )}
        </section>
      </main>
    </div>
  )
}
