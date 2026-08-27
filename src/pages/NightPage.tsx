/**
 * A night, played through the seven beats — inside the Lamplit Observatory.
 *
 * The room (per the r2-fusion design source): the astronomer's lamp rides
 * its graduated rail down the left edge and walks with the learner; the
 * station being worked sits in its pool, everything finished rests in
 * readable half-shadow. Finished blocks stay on the page as engraved
 * plaques, so the night is a table you walk down, not a card that swaps.
 * The seven beats are degrees on a graduated arc; earned degrees gild.
 * Every claimed number sits on an engraved scale: the promised minutes in
 * the header, the measured minutes at close.
 *
 * Verdicts breathe here. A graded answer renders its teaching verdict and
 * the night waits, exactly as the Compass assay does; the next block comes
 * only on the learner's own Walk on. Advancing is never the platform's act.
 * The last Walk on is the closing lever: pulling it opens the roof, and
 * tonight's earned letters hang as a constellation while the lamp bows.
 *
 * A sitting survives a reload: the current block index and the honest start
 * clock persist in sessionStorage on every advance, and a returning learner
 * chooses between picking up and starting the night over. Completion clears
 * the marker.
 *
 * Light is earned here and only here: stars go to the store only on graded
 * production, each with its honest verification class. Bridges on specimens
 * are compass-aware: a cross-script hook renders only for a learner whose
 * declared carries allow it.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { trackById } from '@content/index'
import type { Night, NightBlock, Track, Verification } from '@content/types'
import { bridgesVisible, useLangProgress, type Carries, type Scoresheet } from '@/state/progress'
import { useTitle } from '@/lib/title'
import { Ear } from '@/components/Ear'
import { Meaning } from '@/components/Meaning'
import { Scribe } from '@/components/Scribe'
import { Decoder } from '@/components/Decoder'
import Recorder from '@/components/Recorder'
import ReviewBlock from '@/components/ReviewBlock'
import Bench from '@/components/Bench'
import Gauntlet from '@/components/Gauntlet'
import Ladder from '@/components/Ladder'
import ErrorHunt from '@/components/ErrorHunt'
import Recall from '@/components/Recall'
import Reply from '@/components/Reply'
import { RoadLine, EngravedScale } from '@/components/chrome/RoadLine'
import { NightGround } from '@/components/chrome/ground'
import { LampRail } from '@/components/chrome/lamp'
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

/* ── The graduated beat arc ──────────────────────────────────────────────
   The seven beats engraved as degrees on a quadrant arc, ported from the
   fusion design source. Finished beats fill with gold (earned), and the
   index rides to whichever degree the learner is working. */

const BEATS = ['spark', 'learn', 'checkpoint', 'practice', 'challenge', 'apply', 'echo'] as const

const RAD = Math.PI / 180
const ARC = { CX: 360, CY: 742, R: 606, A0: -25, A1: 25 }

function arcPt(aDeg: number, r: number): [number, number] {
  return [ARC.CX + r * Math.sin(aDeg * RAD), ARC.CY - r * Math.cos(aDeg * RAD)]
}

function beatAngle(i: number): number {
  return ARC.A0 + (i * (ARC.A1 - ARC.A0)) / 6
}

function BeatArc({ blocks, current }: { blocks: NightBlock[]; current: number }) {
  const liveBlock = blocks[Math.min(current, blocks.length - 1)]
  const liveBeat = Math.max(0, BEATS.indexOf(liveBlock.beat))
  const beatDone = (b: string) => {
    const idxs = blocks.map((bl, i) => (bl.beat === b ? i : -1)).filter((i) => i >= 0)
    return idxs.length > 0 && idxs.every((i) => i < current)
  }
  const minors = useMemo(() => {
    const out: [number, number, number, number][] = []
    for (let a = ARC.A0; a <= ARC.A1 + 0.01; a += 1.25) {
      let isBeat = false
      for (let b = 0; b < 7; b++) if (Math.abs(a - beatAngle(b)) < 0.4) isBeat = true
      if (isBeat) continue
      const q0 = arcPt(a, ARC.R)
      const q1 = arcPt(a, ARC.R - 9)
      out.push([q0[0], q0[1], q1[0], q1[1]])
    }
    return out
  }, [])
  const p0 = arcPt(ARC.A0, ARC.R)
  const p1 = arcPt(ARC.A1, ARC.R)
  const p0b = arcPt(ARC.A0, ARC.R + 1.6)
  const p1b = arcPt(ARC.A1, ARC.R + 1.6)
  const tipTop = arcPt(0, ARC.R - 7)
  const tipBot = arcPt(0, ARC.R - 30)
  const doneCount = BEATS.filter(beatDone).length
  return (
    <div className="beatarc">
      <svg
        viewBox="0 0 720 196"
        role="img"
        aria-label={`The graduated arc of the night. Seven beats engraved as degrees; ${doneCount} filled with gold. The index stands on ${liveBlock.beat}.`}
      >
        <path
          d={`M ${p0[0]} ${p0[1]} A ${ARC.R} ${ARC.R} 0 0 1 ${p1[0]} ${p1[1]}`}
          fill="none"
          stroke="var(--sr-brass-dark)"
          strokeWidth="3.4"
        />
        <path
          d={`M ${p0b[0]} ${p0b[1]} A ${ARC.R + 1.6} ${ARC.R + 1.6} 0 0 1 ${p1b[0]} ${p1b[1]}`}
          fill="none"
          stroke="var(--sr-brass)"
          strokeWidth="1.1"
          opacity="0.85"
        />
        {minors.map((m, i) => (
          <line key={i} x1={m[0]} y1={m[1]} x2={m[2]} y2={m[3]} stroke="var(--sr-grad-dim)" strokeWidth="1" />
        ))}
        {BEATS.map((b, i) => {
          const a = beatAngle(i)
          const q2 = arcPt(a, ARC.R)
          const q3 = arcPt(a, ARC.R - 16)
          const qd = arcPt(a, ARC.R + 12)
          const ql = arcPt(a, ARC.R + 30)
          const done = beatDone(b)
          return (
            <g key={b} className={done ? 'bt bt-done' : 'bt'}>
              <line x1={q2[0]} y1={q2[1]} x2={q3[0]} y2={q3[1]} strokeWidth="2.6" strokeLinecap="round" />
              <circle className="bdot" cx={qd[0]} cy={qd[1]} r="3.4" />
              <text className="blabel" x={ql[0]} y={ql[1]} textAnchor="middle">
                {b}
              </text>
            </g>
          )
        })}
        <g
          className="arc-index"
          style={{ transform: `rotate(${beatAngle(liveBeat)}deg)`, transformOrigin: `${ARC.CX}px ${ARC.CY}px` }}
        >
          <path
            d={`M ${tipTop[0]} ${tipTop[1]} L ${tipBot[0] - 7} ${tipBot[1]} L ${tipBot[0] + 7} ${tipBot[1]} Z`}
            fill="var(--sr-gold-hi)"
            stroke="var(--sr-brass-mid)"
            strokeWidth="1"
          />
        </g>
      </svg>
      <p className="arcline" aria-live="polite">
        Beat <b>{liveBeat + 1}</b> of 7 · <i>{liveBlock.beat}</i> · station <b>{Math.min(current + 1, blocks.length)}</b>{' '}
        of {blocks.length}
      </p>
    </div>
  )
}

/* ── The letter specimen: the vellum plate under the lamp ────────────── */

function Specimen({
  specimen,
  lang,
  carries,
}: {
  specimen: NonNullable<NightBlock['specimen']>
  lang: string
  carries: Carries
}) {
  const bridges = (specimen.bridges ?? []).filter((b) => bridgesVisible(b, carries))
  return (
    <figure className="nb-specimen" translate="no">
      <div className="vellum spec-plate">
        <span className="clamp c-tl" aria-hidden="true" />
        <span className="clamp c-br" aria-hidden="true" />
        <p className="spec-glyph" lang={lang} translate="no">
          {specimen.glyph}
        </p>
        <p className="spec-name">
          <b>{specimen.roman}</b> · {specimen.name}
        </p>
      </div>
      <figcaption className="spec-side">
        <p className="spec-anatomy">{specimen.anatomy}</p>
        <ol className="spec-strokes">
          {specimen.strokes.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        {bridges.length > 0 && (
          <div className="bridges">
            {bridges.map((b, i) => (
              <p key={i} className="bridge">
                <span className="bridge-tag">{b.kind === 'contrast' ? 'keep apart' : 'bridge'}</span> {b.note}
              </p>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  )
}

/* ── The earned constellation, hung in the opened roof ───────────────── */

function conPoints(glyphs: { id: string }[]): { x: number; y: number }[] {
  return glyphs.map((g, i) => {
    const n = glyphs.length
    const x = n === 1 ? 50 : 10 + (i * 80) / (n - 1)
    let h = 0
    for (const c of g.id) h = (h * 31 + c.charCodeAt(0)) >>> 0
    return { x, y: 18 + (h % 34) }
  })
}

function roofStarShadows(): string {
  let a = 919
  const rnd = () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  /* vw across, px down: the frame is full-column wide and at most 520px
     tall, and overflow crops the rest. */
  const out: string[] = []
  for (let i = 0; i < 170; i++) {
    const x = (rnd() * 100).toFixed(2)
    const y = Math.round(rnd() * 520)
    const alpha = (0.2 + rnd() * 0.55).toFixed(3)
    out.push(`${x}vw ${y}px 0 ${rnd() < 0.2 ? 1 : 0}px rgba(223, 232, 255, ${alpha})`)
  }
  return out.join(',')
}

/* ── The night ───────────────────────────────────────────────────────── */

export function NightPage() {
  const { trackId, nightId } = useParams()
  const track = trackId ? trackById(trackId) : undefined
  const night: Night | undefined = track?.nights.find((n) => n.id === nightId)

  if (!track || !night) return <NightMissing />
  /* Keyed by night: a hash navigation straight from one night to another must
     mount a FRESH sitting. Without the key React reuses the runner and the
     old night's block index, clock and lit ids leak into the new night. */
  return <NightRunner key={`${track.id}:${night.id}`} track={track} night={night} />
}

function NightMissing() {
  useTitle('A night not drawn yet')
  return (
    <div className="sroad night-room">
      <NightGround />
      <RoadLine here="night" />
      <main className="pagecol night night-missing">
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
  const liveRef = useRef<HTMLElement>(null)
  const walked = useRef(false)

  useTitle(`Night ${night.index} - ${track.road}`)

  const lightStar = useLangProgress((s) => s.lightStar)
  const completeNight = useLangProgress((s) => s.completeNight)
  const recordScore = useLangProgress((s) => s.recordScore)
  const sheet = useLangProgress((s) => s.sheets[track.id]?.[night.id])
  const carries = useLangProgress((s) => s.carries)

  const textMap = useMemo(() => ledgerTextMap(track), [track])
  const plannedMinutes = night.blocks.reduce((sum, b) => sum + b.minutes, 0)
  const blocks = night.blocks

  /* The lamp glides; the page walks the learner down to the live station. */
  useEffect(() => {
    if (!walked.current) {
      walked.current = true
      if (current === 0) return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    liveRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [current])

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
      case 'bench':
        return (
          <Bench
            key={block.id}
            payload={m}
            onDone={(r) => {
              score(block.id, (r.detail as { attempts?: number } | undefined)?.attempts === 1, 'machine')
              light(ledgerIdsFor(textMap, m.target), 'machine')
              finishBlock()
            }}
          />
        )
      case 'gauntlet':
        return (
          <Gauntlet
            key={block.id}
            payload={m}
            onDone={(r) => {
              score(block.id, r.pass, 'machine')
              finishBlock()
            }}
          />
        )
      case 'ladder':
        return (
          <Ladder
            key={block.id}
            payload={m}
            trackId={track.id}
            blockId={block.id}
            onDone={() => {
              score(block.id, true, 'self')
              light(m.ledgerIds, 'self')
              finishBlock()
            }}
          />
        )
      case 'errorhunt':
        return (
          <ErrorHunt
            key={block.id}
            payload={m}
            onDone={(r) => {
              score(block.id, (r.detail as { wrongTaps?: number } | undefined)?.wrongTaps === 0, 'machine')
              finishBlock()
            }}
          />
        )
      case 'recall':
        return (
          <Recall
            key={block.id}
            payload={m}
            onDone={(r) => {
              const det = r.detail as { targets?: { attempts: number; revealed: boolean }[] } | undefined
              score(block.id, det?.targets?.every((t) => t.attempts === 1 && !t.revealed) === true, 'machine')
              light(ledgerIdsFor(textMap, m.targets.join(' ')), 'machine')
              finishBlock()
            }}
          />
        )
      case 'reply':
        return (
          <Reply
            key={block.id}
            payload={m}
            trackId={track.id}
            nightId={night.id}
            onDone={(r) => {
              const cls = (r.detail as { cls?: 'machine' | 'self' } | undefined)?.cls ?? 'self'
              score(block.id, r.pass, cls)
              finishBlock()
            }}
          />
        )
    }
  }

  /* ── The roof: completion theatre ──────────────────────────────────── */
  if (finished) {
    return (
      <Roof
        track={track}
        night={night}
        spentMinutes={spentMinutes}
        plannedMinutes={plannedMinutes}
        litIds={litIds}
        deferredCount={deferredIds.current.length}
        sheet={sheet}
      />
    )
  }

  /* ── The resume offer: an unfinished sitting found in this tab ─────── */
  if (resumeOffer && saved) {
    return (
      <div className="sroad night-room">
        <NightGround />
        <RoadLine here="night" nightIndex={night.index} />
        <LampRail />
        <main className="pagecol night">
          <header className="nighthead" data-station>
            <p className="nh-kicker">
              <b>{track.road}</b> · Night {night.index}
              {night.isGate && <span className="gate-tag"> · gate</span>}
            </p>
            <h1 className="nh-title">{night.title}</h1>
          </header>
          <section className="station chart night-resume" data-station aria-label="Pick up this night or start it over">
            <div className="fillet" aria-hidden="true">
              <i className="tl" />
              <i className="tr" />
              <i className="bl" />
              <i className="br" />
            </div>
            <p className="rubric">the lamp kept your place</p>
            <h2 className="charth">You were partway through this night.</h2>
            <p className="lede">
              This sitting paused at station {saved.blockIndex + 1} of {blocks.length}. Nothing was lost.
            </p>
            <div className="mech-actions">
              <button
                type="button"
                className="bplate"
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
  const last = current === blocks.length - 1
  return (
    <div className="sroad night-room">
      <NightGround />
      <RoadLine here="night" nightIndex={night.index} />
      <LampRail />
      <main className="pagecol night">
        <header className="nighthead" data-station>
          <div className="nh-grid">
            <div>
              <p className="nh-kicker">
                <b>{track.road}</b> · Night {night.index}
                {night.isGate && <span className="gate-tag"> · gate</span>}
              </p>
              <h1 className="nh-title">{night.title}</h1>
              <p className="nh-promise">{night.promise}</p>
            </div>
            <div className="minrule">
              <EngravedScale max={plannedMinutes} unit="minutes promised" />
              <p className="cap">
                About <b>{plannedMinutes} minutes</b> of real work. The scale is the promise.
                {night.isGate && ' Nothing new tonight. Everything proven.'}
              </p>
            </div>
          </div>
        </header>

        <BeatArc blocks={blocks} current={current} />

        {blocks.slice(0, current).map((b) => (
          <section key={b.id} className="station station-past" data-station aria-label={`${b.beat}: ${b.title}, complete`}>
            <p className="rubric">{b.beat}</p>
            <h2 className="past-title">{b.title}</h2>
            <p className="past-mark" aria-hidden="true">
              engraved
            </p>
          </section>
        ))}

        <section
          ref={liveRef}
          className="station station-live chart"
          data-station
          aria-label={`${block.beat}: ${block.title}`}
          translate="no"
        >
          <div className="fillet" aria-hidden="true">
            <i className="tl" />
            <i className="tr" />
            <i className="bl" />
            <i className="br" />
          </div>
          <p className="rubric">{block.beat}</p>
          <h2 className="charth">{block.title}</h2>
          {block.specimen && <Specimen specimen={block.specimen} lang={track.id} carries={carries} />}
          {block.prose && <p className="lede block-prose">{block.prose}</p>}
          {block.mechanic ? (
            <>
              {renderMechanic(block)}
              {blockDone && <WalkOn last={last} onClick={advance} />}
            </>
          ) : (
            <WalkOn last={last} onClick={advance} />
          )}
        </section>
      </main>
    </div>
  )
}

/** The Walk on: a brass plate between stations, the closing lever at the
 *  night's last degree. */
function WalkOn({ last, onClick }: { last: boolean; onClick: () => void }) {
  if (!last)
    return (
      <div className="mech-actions block-walk">
        <button type="button" className="bplate" onClick={onClick}>
          Walk on
        </button>
      </div>
    )
  return (
    <div className="closing">
      <div className="lever-well">
        <button type="button" className="lever" onClick={onClick}>
          <span className="handle" aria-hidden="true" />
          <span className="l-label">Pull to open the roof</span>
        </button>
      </div>
      <p className="lever-note">The shutters part, the lamp bows, and tonight's letters take their place in the sky.</p>
    </div>
  )
}

/* ── The roof: shutters part, the constellation hangs, the lamp bows ─── */

function Roof({
  track,
  night,
  spentMinutes,
  plannedMinutes,
  litIds,
  deferredCount,
  sheet,
}: {
  track: Track
  night: Night
  spentMinutes: number
  plannedMinutes: number
  litIds: string[]
  deferredCount: number
  sheet: Scoresheet | undefined
}) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    /* The theatre is watched from the top of the room. Two frames so the
       shutters transition from closed; with reduced motion the transition
       collapses and the roof stands open at once. */
    window.scrollTo(0, 0)
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setOpen(true))
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [])

  const litGlyphs = litIds.map((id) => track.ledger.find((e) => e.id === id)).filter((e) => e !== undefined)
  const pts = conPoints(litGlyphs)
  const shadows = useMemo(roofStarShadows, [])
  const items = sheet ? Object.values(sheet.items) : []
  const byClass = (v: Verification) => items.filter((i) => i.verification === v)

  return (
    <div className={`sroad night-room night-over${open ? ' roof-open' : ''}`}>
      <NightGround />
      <RoadLine here="night" nightIndex={night.index} />
      <LampRail />
      <main className="pagecol night">
        <section
          className="roofframe"
          aria-label={
            litGlyphs.length > 0
              ? `The roof stands open. Tonight's constellation: ${litGlyphs.map((g) => g.roman).join(', ')}.`
              : 'The roof stands open on the plain night sky.'
          }
        >
          <i className="roof-stars" style={{ boxShadow: shadows }} aria-hidden="true" />
          {pts.length > 1 && (
            <svg className="conlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline
                points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="rgba(244, 227, 174, 0.35)"
                strokeWidth="0.22"
              />
            </svg>
          )}
          {litGlyphs.map((g, i) => (
            <span key={g.id} className="con-star-wrap" style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}>
              <i className="con-star" aria-hidden="true" />
              {/* labels alternate above and below the line: eighteen stars
                  at 44px would otherwise collide and clip at the frame */}
              <span
                className={i % 2 === 1 ? 'con-l con-l-low' : 'con-l'}
                lang={track.id}
                translate="no"
                style={{ transitionDelay: `${0.8 + i * 0.22}s` }}
              >
                {g.text}
              </span>
            </span>
          ))}
          <div className="shutter s-top" aria-hidden="true">
            <div className="lip" />
          </div>
          <div className="shutter s-bot" aria-hidden="true">
            <div className="lip" />
          </div>
        </section>

        <section className="roofword" data-station>
          <p className="rubric">the last degree</p>
          <h1 className="roof-title">
            <span className="gild">Night {night.index} is yours.</span>
          </h1>
          <div className="minrule roof-minrule">
            <EngravedScale max={plannedMinutes} value={spentMinutes} />
            <p className="cap">
              Minutes, measured. Tonight was timed, not guessed: <b>{spentMinutes}</b> of the <b>{plannedMinutes}</b>{' '}
              promised.
            </p>
          </div>
          {litGlyphs.length > 0 ? (
            <p className="roof-lit">
              {litGlyphs.length === 1 ? 'One star hangs' : `${litGlyphs.length} stars hang`} in the slit above, each lit
              by a graded production.
            </p>
          ) : (
            <p className="roof-lit">No stars lit this sitting. Light comes from graded production, and it will come.</p>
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
              <p>Whatever wavered tonight bends the road ahead. Nothing is failed and nothing is hidden.</p>
            </div>
          )}
          <div className="night-close-actions">
            <Link className="bplate" to="/sky">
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
