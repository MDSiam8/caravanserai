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
 * Light is earned here and only here: stars go to the store only on graded
 * production. Dictation graded by the engine lights with 'machine'; a read
 * confirmed by the learner or a listener lights with that class. Traces and
 * copies are scaffold, and recognition is recognition; neither lights a
 * star. Gate nights additionally write every graded item to a scoresheet
 * under its honest verification class.
 */
import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { trackById } from '@content/index'
import type { Night, NightBlock, Track, Verification } from '@content/types'
import { useLangProgress } from '@/state/progress'
import { Ear } from '@/components/Ear'
import { Meaning } from '@/components/Meaning'
import { Scribe } from '@/components/Scribe'
import { Decoder } from '@/components/Decoder'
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

/* ── The night ───────────────────────────────────────────────────────── */

export function NightPage() {
  const { trackId, nightId } = useParams()
  const track = trackId ? trackById(trackId) : undefined
  const night: Night | undefined = track?.nights.find((n) => n.id === nightId)

  if (!track || !night) {
    return (
      <main className="night night-missing">
        <h1>This night is not drawn yet.</h1>
        <p>
          The road has only as many nights as have been built and checked. <Link to="/">Back to the inn.</Link>
        </p>
      </main>
    )
  }
  return <NightRunner track={track} night={night} />
}

function NightRunner({ track, night }: { track: Track; night: Night }) {
  const [current, setCurrent] = useState(0)
  const [finished, setFinished] = useState(false)
  const [spentMinutes, setSpentMinutes] = useState(0)
  const [litIds, setLitIds] = useState<string[]>([])
  const startedAt = useRef(Date.now())
  const closedOut = useRef(false)
  const scored = useRef(new Set<string>())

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
    if (current + 1 < blocks.length) {
      setCurrent(current + 1)
      return
    }
    if (!closedOut.current) {
      closedOut.current = true
      const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000))
      setSpentMinutes(minutes)
      completeNight(track.id, night.id, minutes)
    }
    setFinished(true)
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
            onComplete={advance}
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
            onComplete={advance}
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
              advance()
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
            onVerdict={(pass, verification) => {
              score(block.id, pass, verification)
              if (pass) {
                light(m.ledgerIds, verification)
                advance()
              }
            }}
          />
        )
    }
  }

  /* ── The completion screen ─────────────────────────────────────────── */
  if (finished) {
    const litGlyphs = litIds
      .map((id) => track.ledger.find((e) => e.id === id))
      .filter((e) => e !== undefined)
    const items = sheet ? Object.values(sheet.items) : []
    const byClass = (v: Verification) => items.filter((i) => i.verification === v)
    return (
      <main className="night">
        <header className="night-head">
          <p className="night-eyebrow">
            {track.road} · Night {night.index}
          </p>
          <h1>Night {night.index} is yours.</h1>
        </header>
        <section className="night-close">
          <p>
            You spent {spentMinutes} {spentMinutes === 1 ? 'minute' : 'minutes'} on it, honestly
            counted against the {plannedMinutes} planned.
          </p>
          {litGlyphs.length > 0 ? (
            <div className="lit">
              <p>Stars lit or steadied this sitting, each by a graded production:</p>
              <p className="lit-row" lang="bn">
                {litGlyphs.map((e) => (
                  <span key={e.id} className="lit-star" title={e.roman}>
                    {e.text}
                  </span>
                ))}
              </p>
            </div>
          ) : (
            <p>No stars lit this sitting. Light comes from graded production, and it will come.</p>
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
          <p>
            <Link to="/">Back to the inn.</Link>
          </p>
        </section>
      </main>
    )
  }

  const block = blocks[current]
  return (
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

      <section className="block" aria-label={`${block.beat}: ${block.title}`}>
        <p className="block-beat">{block.beat}</p>
        <h2>{block.title}</h2>
        {block.prose && <p className="block-prose">{block.prose}</p>}
        {block.mechanic ? (
          renderMechanic(block)
        ) : (
          <button type="button" className="btn" onClick={advance}>
            Carry on
          </button>
        )}
      </section>
    </main>
  )
}
