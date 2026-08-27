/**
 * The Skill Compass (01 §2), now standing in the Lamplit Observatory's
 * calibration room: self-report on needle-and-detent gauges first, then the
 * outfitting question (declared carries, for Bridges), then a short assay
 * per claimed skill, then the contract, generated from the matching
 * template, shown in full with its limits, dated, and signed by a
 * deliberate act.
 *
 * Laws carried here:
 * - Assays only ever raise or confirm placement, never punish. A missed
 *   assay leaves the claim standing as stated; nothing is lowered.
 * - Phase 1 has no machine scoring of speech: speaking items are
 *   compare-and-confirm, and the copy says so plainly.
 * - Items whose audio has not been recorded yet wait and say so. They are
 *   never silently graded.
 * - requestPersistence() is called at signing, the moment the learner
 *   first has something to lose.
 * - The just-signed ceremony (dated seal, storage honesty, Proof date) must
 *   actually render: the signed-view early return is gated on a session
 *   flag so the store update at signing cannot unmount it.
 * - Signing is the one earn moment on this page: the signature line gilds
 *   on the learner's own second press. No control wears gold by default.
 *   Levels and carries are claims, so they set in brass and cream, the
 *   instrument's metal, never in gold.
 * - Carries are self-declared hooks, not placement claims: no assay guards
 *   them, and the copy says a wrong claim costs nothing but a useless hint.
 * - A re-walk signs a NEW dated contract; the old one is archived in the
 *   store (progress.ts keeps it under contracts[track].archived), never
 *   silently discarded.
 * - Every measured number renders on an engraved scale (the assay's
 *   progress rule); the gauges' needles park off scale until the learner
 *   sets them, because an unset instrument must not pretend a reading.
 */
import { useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { AssayItem, AssaySpec, Compass as CompassShape, ContractTemplate, SkillAxis, SkillLevel, Track } from '@content/types'
import { trackById } from '@content/index'
import { useLangProgress, type NightCompletion, type SignedContract } from '@/state/progress'
import { requestPersistence } from '@/state/audio'
import { NightGround } from '@/components/chrome/ground'
import { RoadLine, EngravedScale } from '@/components/chrome/RoadLine'
import { LampRail } from '@/components/chrome/lamp'
import { useTitle } from '@/lib/title'
import { Ear } from '@/components/Ear'
import { Meaning } from '@/components/Meaning'
import { Scribe } from '@/components/Scribe'
import { Decoder } from '@/components/Decoder'

const AXES: { axis: SkillAxis; name: string; question: string }[] = [
  { axis: 'listen', name: 'Listen', question: 'When Bangla is spoken around you, how much do you follow?' },
  { axis: 'speak', name: 'Speak', question: 'How much can you say in Bangla when you need to?' },
  { axis: 'read', name: 'Read', question: 'How much written Bangla can you read?' },
  { axis: 'write', name: 'Write', question: 'How much can you write in Bangla script?' },
  { axis: 'understand', name: 'Understand', question: 'When Bangla words reach you, how much meaning arrives?' },
]

const LEVELS: { value: SkillLevel; numeral: string; label: string }[] = [
  { value: 0, numeral: '0', label: 'not yet' },
  { value: 1, numeral: 'I', label: 'a little' },
  { value: 2, numeral: 'II', label: 'some' },
  { value: 3, numeral: 'III', label: 'well' },
  { value: 4, numeral: 'IV', label: 'like home' },
]

const ZERO: CompassShape = { listen: 0, speak: 0, read: 0, write: 0, understand: 0 }

/* ── The Proof date ──────────────────────────────────────────────────── */

/** The full road is thirty nights, even while fewer are built and open. */
const ROAD_NIGHTS = 30

/** Parse a local YYYY-MM-DD string into a local Date. */
function parseLocalDate(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const localYmd = (d: Date) => d.toLocaleDateString('en-CA')

/**
 * The Proof date: the signing date plus one day for each of the thirty
 * nights still unwalked at signing. Recomputed from the record, never
 * stored, so it always agrees with the completions it is derived from.
 */
export function proofDateFor(signedOn: string, completions: Record<string, NightCompletion> | undefined): Date {
  const walkedBySigning = Object.values(completions ?? {}).filter(
    (c) => localYmd(new Date(c.completedAt)) <= signedOn
  ).length
  const remaining = Math.max(0, ROAD_NIGHTS - walkedBySigning)
  const date = parseLocalDate(signedOn)
  date.setDate(date.getDate() + remaining)
  return date
}

const longDate = (d: Date) =>
  d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

function ProofDateLine({ trackId, signedOn }: { trackId: string; signedOn: string }) {
  const completions = useLangProgress((s) => s.nights[trackId])
  return (
    <p className="cq-proofdate">
      Your Proof falls on <b>{longDate(proofDateFor(signedOn, completions))}</b>. Put it in your calendar.
    </p>
  )
}

/* ── Assay helpers ───────────────────────────────────────────────────── */

/** Roman reading of a script line, word by word, from the ledger. */
function romanFor(track: Track, text: string): string | undefined {
  const romans = text
    .trim()
    .split(/\s+/)
    .map((w) => track.ledger.find((e) => e.text.normalize('NFC') === w.normalize('NFC'))?.roman)
  return romans.every((r) => r !== undefined) ? romans.join(' ') : undefined
}

/**
 * An assay item is runnable now iff it does not depend on unrecorded audio.
 * A spelling-choice Ear item survives pending audio through its honest
 * roman fallback (the word spoken in the learner's own head); an Ear item
 * whose options are meanings cannot, because only the recording can carry
 * the word.
 */
function isRunnable(track: Track, item: AssayItem): boolean {
  if (item.payload.kind === 'ear') {
    if (typeof item.payload.audio === 'string') return true
    const correct = item.payload.options.find((o) => o.correct)?.text ?? ''
    return romanFor(track, correct) !== undefined
  }
  return true
}

/** First template whose every fit clause the compass satisfies. */
export function matchContract(track: Track, compass: CompassShape): ContractTemplate | undefined {
  return track.contracts.find((c) =>
    c.fits.every((f) => {
      const level = compass[f.axis]
      if (f.min !== undefined && level < f.min) return false
      if (f.max !== undefined && level > f.max) return false
      return true
    })
  )
}

const CONTRACT_NAMES: Record<string, string> = {
  'bn-contract-letter-home': 'The Letter Home',
  'bn-contract-first-steps': 'First Steps on the Road',
}

/* ── Page-scoped styles ──────────────────────────────────────────────────
   This page's design lives here because Compass.tsx is this surface's one
   owned file. The calibration room, per the r2-fusion design source:
   engraved brass numeral chips on each level, a needle-and-detent gauge
   per axis that only swings when the learner sets it, brass (never gold)
   on chosen claims. The single gold moment is the signature line gilding
   at the deliberate second press. */
const COMPASS_CSS = `
.sroad.cq-road { background: transparent; }
.cq-chart { margin-top: var(--s4); }
.cq-chart .prose { margin-top: var(--s4); color: var(--sr-cream); max-width: 62ch; }
.cq-chart .axisq .q { color: var(--sr-cream); font-size: 17px; }
.cq-chart .axisq .axis-name { color: var(--sr-brass-hi); font-weight: 600; }
.cq-axisgrid { display: grid; grid-template-columns: minmax(230px, 1fr) 210px; gap: clamp(12px, 3vw, 36px); align-items: center; margin-top: var(--s3); }
@media (max-width: 680px) { .cq-axisgrid { grid-template-columns: 1fr; } }
.cq-levels { display: flex; flex-direction: column; gap: 7px; align-items: flex-start; }
.cq-lvl {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 380px;
  min-height: 44px;
  padding: 5px 10px 5px 6px;
  border-radius: 4px;
  text-align: left;
  background: transparent;
  transition: background 0.25s ease;
}
.cq-lvl:hover { background: rgba(150, 170, 255, 0.06); }
.cq-rn {
  font-family: var(--font-observatory);
  font-weight: 600;
  font-size: 15.5px;
  /* lamplit brass, one turn brighter than --sr-brass: the engraved numeral
     still clears 4.5:1 inside the half-shadow (compass-walk sweep) */
  color: #e2bf74;
  width: 38px;
  flex: 0 0 auto;
  text-align: center;
  padding: 3px 0;
  border-radius: 3px;
  background: linear-gradient(180deg, rgba(201, 162, 81, 0.16), rgba(201, 162, 81, 0.04));
  box-shadow: inset 0 0 0 1px rgba(201, 162, 81, 0.35), inset 0 1px 0 rgba(255, 236, 180, 0.2);
  transition: background 0.2s ease, color 0.2s ease;
}
.cq-lt { font-size: 16.5px; color: var(--sr-cream-dim); transition: color 0.25s ease; }
.cq-lvl:hover .cq-lt { color: var(--sr-cream); }
.cq-lvl.set .cq-lt { color: var(--sr-cream-hi); font-weight: 600; }
.cq-lvl.set .cq-rn {
  color: var(--sr-engrave);
  /* the bplate's lighter brass turn: engraved ink stays >= 4.5:1 on it even
     inside the lamp's half-shadow (measured in the compass-walk sweep) */
  background: linear-gradient(180deg, #ddb464, #cca04b 55%, #bd9340);
  box-shadow: inset 0 1px 0 rgba(255, 236, 180, 0.6);
}
.cq-sector svg { display: block; width: 100%; max-width: 210px; margin: 0 auto; height: auto; }
.cq-needle { transition: transform 0.8s cubic-bezier(0.3, 1.25, 0.4, 1); }
.cq-carrylist { margin-top: var(--s5); display: grid; gap: var(--s3); max-width: 540px; }
.cq-carry {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.25s ease;
}
.cq-carry:hover { background: rgba(150, 170, 255, 0.06); }
.cq-carry input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.cq-box {
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  margin-top: 1px;
  border-radius: 3px;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: transparent;
  background: linear-gradient(180deg, rgba(201, 162, 81, 0.14), rgba(201, 162, 81, 0.03));
  box-shadow: inset 0 0 0 1px rgba(201, 162, 81, 0.5), inset 0 1px 0 rgba(255, 236, 180, 0.2), 0 2px 4px rgba(0, 0, 0, 0.35);
  transition: background 0.2s ease, color 0.2s ease;
}
.cq-carry input:checked + .cq-box {
  color: var(--sr-engrave);
  background: linear-gradient(180deg, #c39a48, #8a6a2c);
  box-shadow: inset 0 1px 0 rgba(255, 236, 180, 0.6), 0 2px 4px rgba(0, 0, 0, 0.35);
}
.cq-carry input:focus-visible + .cq-box { outline: 2px solid var(--sr-focus); outline-offset: 2px; }
.cq-carrytext { color: var(--sr-cream); font-size: 16.5px; }
.cq-carrysub { display: block; font-style: italic; font-size: 15px; color: var(--sr-skydim); }
.cq-scale { max-width: 300px; margin-top: var(--s3); }
.cq-quiet {
  font-family: var(--font-observatory);
  font-style: italic;
  font-size: 15.5px;
  color: var(--sr-cream-dim);
  min-height: 44px;
  padding: 8px 6px;
  text-decoration: underline;
  text-decoration-color: rgba(194, 180, 148, 0.5);
  text-underline-offset: 4px;
  transition: color var(--t-fast) ease;
}
.cq-quiet:hover { color: var(--sr-cream); }
.cq-proofdate {
  margin-top: var(--s5);
  text-align: center;
  font-family: var(--font-observatory);
  font-size: var(--fs-4);
  color: var(--sr-cream);
}
.cq-proofdate b { color: var(--sr-cream-hi); font-weight: 600; }
.cq-assaydef {
  margin-top: var(--s3);
  font-family: var(--font-observatory);
  font-style: italic;
  font-size: var(--fs-3);
  color: var(--sr-skydim);
  max-width: 60ch;
}
.cq-signblock { margin-top: var(--s6); text-align: center; }
.cq-sigline {
  margin: 0 auto;
  max-width: 430px;
  min-height: 58px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: linear-gradient(90deg, transparent, rgba(236, 223, 196, 0.4) 14% 86%, transparent) no-repeat bottom / 100% 1px;
  transition: background var(--t-med) ease;
}
.cq-sigline.armed {
  background: linear-gradient(90deg, transparent, rgba(244, 227, 174, 0.75) 10% 90%, transparent) no-repeat bottom / 100% 1px;
}
.cq-sigline.gilded {
  background: linear-gradient(90deg, transparent, var(--sr-gold-dim) 12%, var(--sr-gold) 50%, var(--sr-gold-dim) 88%, transparent) no-repeat bottom / 100% 2px;
}
.cq-signame {
  font-family: var(--font-observatory);
  font-style: italic;
  font-size: var(--fs-5);
  padding-bottom: 8px;
  min-height: 1.4em;
  color: var(--sr-cream-dim);
}
.cq-sigline.gilded .cq-signame {
  background-image: linear-gradient(100deg, var(--sr-gold-dim), var(--sr-gold) 35%, var(--sr-gold-hi) 50%, var(--sr-gold) 65%, var(--sr-gold-dim));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: cq-gild-in 0.9s var(--ease-out) forwards;
}
@keyframes cq-gild-in {
  from { opacity: 0; clip-path: inset(0 100% 0 0); }
  to { opacity: 1; clip-path: inset(0 -5% 0 0); }
}
.cq-sigcaption {
  margin-top: var(--s2);
  font-size: var(--fs-3);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--sr-cream-dim);
}
.cq-signblock .bplate { margin-top: var(--s4); }
.cq-archlist { margin-top: var(--s3); list-style: none; display: grid; gap: var(--s2); }
.cq-archlist li {
  font-family: var(--font-observatory);
  font-style: italic;
  font-size: var(--fs-3);
  color: var(--sr-cream-dim);
}
@media (prefers-reduced-motion: reduce) {
  .cq-needle { transition: none; }
}
`

/* ── The needle-and-detent gauge, one per axis ───────────────────────────
   A brass sector cut with five detent stops. The needle parks off scale
   until the learner sets it this walk (or set it on an earlier walk): an
   unset instrument must not pretend a reading. Decorative only; the level
   buttons carry the semantics, so the whole gauge is aria-hidden. */

const G = { cx: 110, cy: 126, r: 96 }
const STOP_ANGLES = [-42, -21, 0, 21, 42]
const PARKED = -58

function gaugePt(aDeg: number, r: number): [number, number] {
  const rad = (aDeg * Math.PI) / 180
  return [G.cx + r * Math.sin(rad), G.cy - r * Math.cos(rad)]
}

function Gauge({ level, touched }: { level: SkillLevel; touched: boolean }) {
  const [a0x, a0y] = gaugePt(-52, G.r)
  const [a1x, a1y] = gaugePt(52, G.r)
  const minors: ReactNode[] = []
  for (let a = -52; a <= 52.01; a += 3.25) {
    if (STOP_ANGLES.some((s) => Math.abs(s - a) < 1.4)) continue
    const [x1, y1] = gaugePt(a, G.r)
    const [x2, y2] = gaugePt(a, G.r - 8)
    minors.push(<line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--sr-grad-dim)" strokeWidth="1" />)
  }
  const angle = touched ? STOP_ANGLES[level] : PARKED
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <path d={`M ${a0x} ${a0y} A ${G.r} ${G.r} 0 0 1 ${a1x} ${a1y}`} fill="none" stroke="var(--sr-brass-dark)" strokeWidth="3" />
      <path
        d={`M ${gaugePt(-52, G.r + 1.5)[0]} ${gaugePt(-52, G.r + 1.5)[1]} A ${G.r + 1.5} ${G.r + 1.5} 0 0 1 ${gaugePt(52, G.r + 1.5)[0]} ${gaugePt(52, G.r + 1.5)[1]}`}
        fill="none"
        stroke="var(--sr-brass)"
        strokeWidth="1"
        opacity="0.85"
      />
      {minors}
      {STOP_ANGLES.map((s, i) => {
        const [x1, y1] = gaugePt(s, G.r)
        const [x2, y2] = gaugePt(s, G.r - 15)
        const [lx, ly] = gaugePt(s, G.r + 15)
        return (
          <g key={s}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--sr-brass)" strokeWidth="2.4" strokeLinecap="round" />
            <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13.5" fontWeight="600" fill="var(--sr-brass)" fontFamily="var(--font-observatory)">
              {LEVELS[i].numeral}
            </text>
          </g>
        )
      })}
      <g className="cq-needle" style={{ transformOrigin: `${G.cx}px ${G.cy}px`, transform: `rotate(${angle}deg)` }}>
        <path
          d={`M ${G.cx} ${G.cy - G.r + 20} L ${G.cx - 4.5} ${G.cy - 12} L ${G.cx + 4.5} ${G.cy - 12} Z`}
          fill="#e5c46f"
          stroke="#57431a"
          strokeWidth="1"
        />
      </g>
      <circle cx={G.cx} cy={G.cy - 4} r="11" fill="#96742f" stroke="#3a2b0c" strokeWidth="1.4" />
      <circle cx={G.cx} cy={G.cy - 4} r="4" fill="#241a06" />
    </svg>
  )
}

/** The engraved brass fillet framing a chart panel. */
function Fillet() {
  return (
    <div className="fillet" aria-hidden="true">
      <i className="tl" />
      <i className="tr" />
      <i className="bl" />
      <i className="br" />
    </div>
  )
}

type Stage = { kind: 'report' } | { kind: 'outfit' } | { kind: 'assay'; queue: AssaySpec[]; qi: number } | { kind: 'contract' }

export function CompassPage() {
  useTitle('The Compass')
  const track = trackById('bn')
  if (!track) return null
  return (
    <>
      <style>{COMPASS_CSS}</style>
      <NightGround />
      <RoadLine here="compass" />
      <CompassFlow track={track} />
    </>
  )
}

function CompassFlow({ track }: { track: Track }) {
  const stored = useLangProgress((s) => s.compass[track.id])
  const signed = useLangProgress((s) => s.contracts[track.id])
  const setCompass = useLangProgress((s) => s.setCompass)

  const [draft, setDraft] = useState<CompassShape>(stored?.selfReport ?? ZERO)
  /** Axes the learner has set by hand, this walk or a recorded earlier one.
   *  A gauge's needle stays parked off scale until its axis is touched. */
  const [touched, setTouched] = useState<Record<SkillAxis, boolean>>(() => {
    const has = stored?.selfReport !== undefined
    return { listen: has, speak: has, read: has, write: has, understand: has }
  })
  const [stage, setStage] = useState<Stage>({ kind: 'report' })
  /**
   * True while this session is walking the flow: set at the moment of
   * signing (so the store update cannot unmount the dated confirmation
   * mid-ceremony) and on "walk the compass again" from the signed view.
   */
  const [walking, setWalking] = useState(false)

  if (signed && !walking) {
    return (
      <SignedContractView
        track={track}
        signed={signed}
        onRewalk={() => {
          setDraft(stored?.selfReport ?? ZERO)
          setStage({ kind: 'report' })
          setWalking(true)
        }}
      />
    )
  }

  /** The one store write for placement, at the outfitting's walk-on. */
  function beginAssays(report: CompassShape) {
    setCompass(track.id, report)
    const queue = (track.assays ?? []).filter((a) => a.forLevels.includes(report[a.axis]))
    if (queue.length === 0) setStage({ kind: 'contract' })
    else setStage({ kind: 'assay', queue, qi: 0 })
  }

  return (
    <div className="sroad cq-road">
      <LampRail />
      <div className="pagecol">
        <div className="pagehead">
          <h1>The Skill Compass</h1>
          <p className="lede">
            Five skills, placed separately, because most learners are not at zero. They are asymmetric, and a single test cannot see it.
          </p>
        </div>

        {stage.kind === 'report' && (
          <div className="chart cq-chart">
            <Fillet />
            <div data-station>
              <p className="rubric">calibration · say where you stand</p>
              <h2 className="charth">Bangla, in your own words</h2>
              <p className="prose">
                Every instrument in this room is calibrated before it measures, and you are the finest instrument in it. Answer plainly;
                there is no wrong setting, only a wrong reading. Understand sits apart from Read on purpose: decoding without comprehension
                is a real and common state, and so is its mirror.
              </p>
            </div>
            {AXES.map(({ axis, name, question }) => (
              <div className="axisq" data-station key={axis}>
                <p className="q">
                  <span className="axis-name">{name}.</span> {question}
                </p>
                <div className="cq-axisgrid">
                  <div className="cq-levels" role="group" aria-label={`${name}: choose a level from 0 to 4`}>
                    {LEVELS.map((l) => (
                      <button
                        key={l.value}
                        type="button"
                        className={draft[axis] === l.value ? 'cq-lvl set' : 'cq-lvl'}
                        aria-pressed={draft[axis] === l.value}
                        onClick={() => {
                          setDraft({ ...draft, [axis]: l.value })
                          setTouched({ ...touched, [axis]: true })
                        }}
                      >
                        <span className="cq-rn" aria-hidden="true">
                          {l.numeral}
                        </span>
                        <span className="cq-lt">{l.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="cq-sector" aria-hidden="true">
                    <Gauge level={draft[axis]} touched={touched[axis]} />
                  </div>
                </div>
              </div>
            ))}
            <div className="stepnav">
              <button type="button" className="bplate" onClick={() => setStage({ kind: 'outfit' })}>
                Chart the compass
              </button>
              <button
                type="button"
                className="cq-quiet"
                onClick={() => {
                  setDraft(ZERO)
                  setStage({ kind: 'outfit' })
                }}
              >
                Skip this. Start me from zero
              </button>
            </div>
            <p className="stepnote">
              One short outfitting question comes next, then claims above zero get a short assay. An assay is an old word for a careful test
              of quality, and this one takes about two minutes: it can only confirm your claim or place you higher, never lower.
            </p>
          </div>
        )}

        {stage.kind === 'outfit' && (
          <OutfitStep
            onBack={() => setStage({ kind: 'report' })}
            onWalkOn={() => beginAssays(draft)}
          />
        )}

        {stage.kind === 'assay' && (
          <AssayRunner
            key={stage.queue[stage.qi].id}
            track={track}
            assay={stage.queue[stage.qi]}
            claimed={draft[stage.queue[stage.qi].axis]}
            onBack={() => setStage({ kind: 'report' })}
            onDone={() => {
              if (stage.qi + 1 < stage.queue.length) setStage({ ...stage, qi: stage.qi + 1 })
              else setStage({ kind: 'contract' })
            }}
          />
        )}

        {stage.kind === 'contract' && <ContractView track={track} onSigned={() => setWalking(true)} />}
      </div>
    </div>
  )
}

/* ── The outfitting: declared carries, the hooks Bridges hang on ─────── */

function OutfitStep({ onBack, onWalkOn }: { onBack: () => void; onWalkOn: () => void }) {
  const carries = useLangProgress((s) => s.carries)
  const setCarries = useLangProgress((s) => s.setCarries)
  const [arabic, setArabic] = useState(carries.arabicScript)
  const [cursive, setCursive] = useState(carries.latinCursive)

  return (
    <div className="chart cq-chart" data-station>
      <Fillet />
      <p className="rubric">the outfitting · what you carry</p>
      <h2 className="charth">What else do you carry?</h2>
      <p className="prose">
        Some letters are easier to hold if we hang them on things you already know. Mark what is honestly yours. These are hooks, not
        placements: no test guards them, and a wrong claim costs nothing but a useless hint.
      </p>
      <div className="cq-carrylist">
        <label className="cq-carry">
          <input type="checkbox" checked={arabic} onChange={(e) => setArabic(e.target.checked)} />
          <span className="cq-box" aria-hidden="true">
            ✓
          </span>
          <span className="cq-carrytext">
            I can read Arabic script
            <span className="cq-carrysub">for example, from the Quran</span>
          </span>
        </label>
        <label className="cq-carry">
          <input type="checkbox" checked={cursive} onChange={(e) => setCursive(e.target.checked)} />
          <span className="cq-box" aria-hidden="true">
            ✓
          </span>
          <span className="cq-carrytext">
            I write English in cursive
            <span className="cq-carrysub">the joined-up handwriting</span>
          </span>
        </label>
      </div>
      <div className="stepnav">
        <button
          type="button"
          className="bplate"
          onClick={() => {
            setCarries({ arabicScript: arabic, latinCursive: cursive })
            onWalkOn()
          }}
        >
          Walk on
        </button>
        <button type="button" className="cq-quiet" onClick={onBack}>
          Go back and change my answers
        </button>
      </div>
      <p className="stepnote">Carrying neither is a fine way to travel. You can walk the compass again any time and repack.</p>
    </div>
  )
}

/* ── The assay runner: real items, real mechanics ────────────────────── */

function AssayRunner({
  track,
  assay,
  claimed,
  onBack,
  onDone,
}: {
  track: Track
  assay: AssaySpec
  claimed: SkillLevel
  onBack: () => void
  onDone: () => void
}) {
  const confirmAxis = useLangProgress((s) => s.confirmAxis)
  const runnable = useMemo(() => assay.items.filter((item) => isRunnable(track, item)), [assay, track])
  const waiting = assay.items.length - runnable.length
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [passes, setPasses] = useState(0)
  const [itemDone, setItemDone] = useState(false)
  const [summary, setSummary] = useState<null | 'confirmed' | 'stands' | 'unverified'>(null)
  const settled = useRef(false)

  const axisName = AXES.find((a) => a.axis === assay.axis)?.name ?? assay.axis

  function recordFirst(passed: boolean) {
    if (settled.current) return
    settled.current = true
    if (passed) setPasses((p) => p + 1)
  }

  function next() {
    settled.current = false
    setItemDone(false)
    if (idx + 1 < runnable.length) {
      setIdx(idx + 1)
      return
    }
    const allPassed = passes === runnable.length && runnable.length > 0
    if (allPassed) {
      confirmAxis(track.id, assay.axis, claimed)
      setSummary('confirmed')
    } else if (runnable.length === 0) {
      setSummary('unverified')
    } else {
      setSummary('stands')
    }
  }

  if (summary) {
    return (
      <div className="chart cq-chart" data-station>
        <Fillet />
        <p className="rubric">the assay · {axisName.toLowerCase()}</p>
        <h2 className="charth">{summary === 'confirmed' ? 'Confirmed' : 'Your claim stands'}</h2>
        <p className="prose">
          {summary === 'confirmed' &&
            `Your ${axisName} claim held under the check, so it is recorded as verified. Verified and claimed are kept distinct in your record, honestly.`}
          {summary === 'stands' &&
            `Some items did not land cleanly, and that is fine. Your claim stays exactly as you stated it, marked as claimed rather than verified, and the nights will meet you kindly where you are. An assay never lowers a placement.`}
          {summary === 'unverified' &&
            `Every item in this check needs recorded audio that real speakers are still making. Your claim stands as stated, marked as claimed rather than verified, and nothing here pretends otherwise.`}
        </p>
        <div className="stepnav">
          <button type="button" className="bplate" onClick={onDone}>
            Walk on
          </button>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="chart cq-chart" data-station>
        <Fillet />
        <p className="rubric">the assay · {axisName.toLowerCase()}</p>
        <h2 className="charth">Two minutes, kindly</h2>
        <p className="cq-assaydef">
          An assay is an old word for a careful test of quality. This one can only confirm your claim or place you higher.
        </p>
        <p className="prose">{assay.intro}</p>
        {waiting > 0 && (
          <p className="pendingnote">
            {waiting === assay.items.length
              ? 'All of the items in this check listen to recorded audio, and those recordings have not been made yet. This check will wait rather than pretend.'
              : `${waiting} of the items here wait for audio that real speakers are still recording. The rest run now, for real.`}
          </p>
        )}
        <div className="stepnav">
          {runnable.length > 0 ? (
            <button type="button" className="bplate" onClick={() => setStarted(true)}>
              Begin the check
            </button>
          ) : (
            <button type="button" className="bplate" onClick={next}>
              Walk on
            </button>
          )}
          <button type="button" className="cq-quiet" onClick={onBack}>
            Go back and change my answers
          </button>
        </div>
      </div>
    )
  }

  const item = runnable[idx]
  const correctText = item.payload.kind === 'ear' ? (item.payload.options.find((o) => o.correct)?.text ?? '') : ''
  return (
    <div className="chart cq-chart" data-station>
      <Fillet />
      <p className="rubric">
        the assay · {axisName.toLowerCase()} · {idx + 1} of {runnable.length}
      </p>
      <div className="cq-scale">
        <EngravedScale max={runnable.length} value={idx} unit="items answered" majorEvery={1} />
      </div>
      <h2 className="charth">{assay.axis === 'speak' ? 'Say it out loud first' : 'Show what you claimed'}</h2>
      <p className="prose">{item.prompt}</p>
      {item.payload.kind === 'ear' && (
        <Ear
          key={item.id}
          payload={item.payload}
          misconceptions={track.misconceptions}
          pendingRoman={romanFor(track, correctText)}
          streakTarget={1}
          onFirstAnswer={recordFirst}
          onComplete={() => setItemDone(true)}
        />
      )}
      {item.payload.kind === 'meaning' && (
        <Meaning
          key={item.id}
          payload={item.payload}
          misconceptions={track.misconceptions}
          onFirstAnswer={recordFirst}
          onComplete={() => setItemDone(true)}
        />
      )}
      {item.payload.kind === 'decoder' && (
        <Decoder
          key={item.id}
          payload={item.payload}
          recordingId={`assay-${item.id}`}
          reference={{ pending: true }}
          onVerdict={(pass) => {
            recordFirst(pass)
            setItemDone(true)
          }}
        />
      )}
      {item.payload.kind === 'scribe' && (
        <Scribe
          key={item.id}
          payload={item.payload}
          misconceptions={track.misconceptions}
          pendingRoman={romanFor(track, item.payload.target)}
          onFirstAttempt={recordFirst}
          onComplete={() => setItemDone(true)}
        />
      )}
      {itemDone && (
        <div className="stepnav">
          <button type="button" className="bplate" onClick={next}>
            Walk on
          </button>
        </div>
      )}
    </div>
  )
}

/* ── The contract: promises and limits in full, dated, deliberate ────── */

function ContractView({ track, onSigned }: { track: Track; onSigned: () => void }) {
  const navigate = useNavigate()
  const stored = useLangProgress((s) => s.compass[track.id])
  const signContract = useLangProgress((s) => s.signContract)
  const [armed, setArmed] = useState(false)
  const [gilding, setGilding] = useState(false)
  const [persisted, setPersisted] = useState<boolean | null>(null)
  const [justSigned, setJustSigned] = useState(false)

  const effective: CompassShape = useMemo(() => {
    const base = stored?.selfReport ?? ZERO
    const merged = { ...base }
    for (const axis of Object.keys(merged) as SkillAxis[]) {
      const confirmed = stored?.confirmed[axis]
      if (confirmed !== undefined && confirmed > merged[axis]) merged[axis] = confirmed
    }
    return merged
  }, [stored])

  const template = matchContract(track, effective)
  const today = new Date().toLocaleDateString('en-CA')

  if (!template) {
    return (
      <div className="chart cq-chart" data-station>
        <Fillet />
        <p className="rubric">the contract</p>
        <h2 className="charth">No contract fits yet</h2>
        <p className="prose">
          Your compass matched no contract template. That is a fault in our data, not in you. Nothing was signed and nothing is lost.
        </p>
      </div>
    )
  }

  async function sign() {
    if (!template) return
    if (!armed) {
      setArmed(true)
      return
    }
    if (gilding) return
    // The deliberate second press: the signature line gilds on the
    // learner's own act, then the dated confirmation takes the page.
    setGilding(true)
    onSigned()
    signContract(
      track.id,
      template.id,
      template.promises.map((p) => p.text)
    )
    window.setTimeout(() => setJustSigned(true), 1200)
    const granted = await requestPersistence()
    setPersisted(granted)
  }

  if (justSigned) {
    return (
      <div className="chart cq-chart" data-station>
        <Fillet />
        <p className="rubric">the contract · signed</p>
        <h2 className="charth">
          Dated <span className="gild">{today}</span>
        </h2>
        <p className="signed-seal">Your contract is signed and kept on your own machine.</p>
        <p className="prose">
          {persisted === true &&
            'Your browser agreed to protect this storage from automatic cleanup. That is a request honored at its discretion, not a vault, so export a backup when your work starts to matter to you.'}
          {persisted === false &&
            'Your browser did not promise to protect this storage from automatic cleanup, so your progress lives at its discretion. Export a backup when your work starts to matter to you.'}
          {persisted === null &&
            'Your browser is being asked, right now, to protect this storage from automatic cleanup. Either way, export a backup when your work starts to matter to you.'}
        </p>
        <ProofDateLine trackId={track.id} signedOn={today} />
        <div className="stepnav">
          <button type="button" className="bplate" onClick={() => navigate('/sky')}>
            Step out under the sky
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="chart cq-chart" data-station>
      <Fillet />
      <p className="rubric">the contract · read it whole</p>
      <h2 className="charth">{CONTRACT_NAMES[template.id] ?? template.id}</h2>
      <p className="contract-date">to be dated {today} at your signature</p>
      <p className="subhead">what this contract promises</p>
      <ul className="promises">
        {template.promises.map((p) => (
          <li key={p.text}>
            {p.text}
            <span className="hintline" style={{ display: 'block' }}>
              Examined by {p.provedBy.length} named Proof {p.provedBy.length === 1 ? 'item' : 'items'} on night 30.
            </span>
          </li>
        ))}
      </ul>
      <p className="subhead">what it does not promise</p>
      <ul className="limits">
        {template.limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <ProofDateLine trackId={track.id} signedOn={today} />
      <div className="cq-signblock">
        <div className={'cq-sigline' + (armed ? ' armed' : '') + (gilding ? ' gilded' : '')} aria-hidden="true">
          <span className="cq-signame">{gilding ? `Signed, ${today}` : armed ? 'ready for your hand' : ''}</span>
        </div>
        <p className="cq-sigcaption">{gilding ? `your signature, dated ${today}` : `your signature, to be dated ${today}`}</p>
        <button type="button" className="bplate" onClick={sign} disabled={gilding}>
          {gilding ? 'Signed' : armed ? 'Press once more to sign' : 'Sign this contract'}
        </button>
        {armed && !gilding && (
          <p className="stepnote">Signing is deliberate here. One more press sets your name to exactly these lines, no more.</p>
        )}
      </div>
    </div>
  )
}

/* ── An already-signed contract, shown whole ─────────────────────────── */

function SignedContractView({ track, signed, onRewalk }: { track: Track; signed: SignedContract; onRewalk: () => void }) {
  const template = track.contracts.find((c) => c.id === signed.templateId)
  return (
    <div className="sroad cq-road">
      <LampRail />
      <div className="pagecol">
        <div className="chart cq-chart" data-station>
          <Fillet />
          <p className="rubric">your contract · signed {signed.signedOn}</p>
          <h2 className="charth">{CONTRACT_NAMES[signed.templateId] ?? signed.templateId}</h2>
          <p className="subhead">the promises you hold</p>
          <ul className="promises">
            {signed.promises.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {template && (
            <>
              <p className="subhead">what it does not promise</p>
              <ul className="limits">
                {template.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </>
          )}
          <ProofDateLine trackId={track.id} signedOn={signed.signedOn} />
          {signed.archived && signed.archived.length > 0 && (
            <>
              <p className="subhead">earlier contracts, kept</p>
              <ul className="cq-archlist">
                {signed.archived.map((a, i) => (
                  <li key={`${a.signedOn}-${i}`}>
                    {CONTRACT_NAMES[a.templateId] ?? a.templateId}, signed {a.signedOn}. Kept as a record.
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="stepnav">
            <Link className="bplate" to="/sky">
              Step out under the sky
            </Link>
            <button type="button" className="cq-quiet" onClick={onRewalk}>
              Walk the compass again
            </button>
          </div>
          <p className="stepnote">
            Walking the compass again draws a new dated contract. This one stays in your record, kept and readable.
          </p>
        </div>
      </div>
    </div>
  )
}
