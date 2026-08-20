/**
 * The Skill Compass (01 §2): self-report first, then a short assay per
 * claimed skill, then the contract, generated from the matching template,
 * shown in full with its limits, dated, and signed by a deliberate act.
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
 */
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { AssayItem, AssaySpec, Compass as CompassShape, ContractTemplate, SkillAxis, SkillLevel, Track } from '@content/types'
import { trackById } from '@content/index'
import { useLangProgress } from '@/state/progress'
import { requestPersistence } from '@/state/audio'
import { MsFrame } from '@/scene/frame'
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

const LEVELS: { value: SkillLevel; label: string }[] = [
  { value: 0, label: '0 · not yet' },
  { value: 1, label: '1 · a little' },
  { value: 2, label: '2 · some' },
  { value: 3, label: '3 · well' },
  { value: 4, label: '4 · like home' },
]

const ZERO: CompassShape = { listen: 0, speak: 0, read: 0, write: 0, understand: 0 }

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

type Stage = { kind: 'report' } | { kind: 'assay'; queue: AssaySpec[]; qi: number } | { kind: 'contract' }

export function CompassPage() {
  const track = trackById('bn')
  if (!track) return null
  return <CompassFlow track={track} />
}

function CompassFlow({ track }: { track: Track }) {
  const stored = useLangProgress((s) => s.compass[track.id])
  const signed = useLangProgress((s) => s.contracts[track.id])
  const setCompass = useLangProgress((s) => s.setCompass)

  const [draft, setDraft] = useState<CompassShape>(stored?.selfReport ?? ZERO)
  const [stage, setStage] = useState<Stage>({ kind: 'report' })

  if (signed) return <SignedContractView track={track} />

  function beginAssays(report: CompassShape) {
    setCompass(track.id, report)
    const queue = (track.assays ?? []).filter((a) => a.forLevels.includes(report[a.axis]))
    if (queue.length === 0) setStage({ kind: 'contract' })
    else setStage({ kind: 'assay', queue, qi: 0 })
  }

  return (
    <div className="sroad">
      <div className="pagecol">
        <nav className="crumbs">
          <Link to="/">The Caravanserai</Link>
          <span aria-hidden="true" style={{ color: 'var(--sr-cream-dim)' }}>
            /
          </span>
          <Link to="/compass">The Skill Compass</Link>
        </nav>
        <div className="pagehead">
          <h1>The Skill Compass</h1>
          <p className="lede">
            Five skills, placed separately, because most learners are not at zero. They are asymmetric, and a single test cannot see it.
          </p>
        </div>

        {stage.kind === 'report' && (
          <div className="panel">
            <MsFrame />
            <p className="rubric">step one · say where you stand</p>
            <h2>Bangla, in your own words</h2>
            <p className="prose">
              Answer plainly; there is no wrong answer here. Understand sits apart from Read on purpose: decoding without comprehension is a
              real and common state, and so is its mirror.
            </p>
            {AXES.map(({ axis, name, question }) => (
              <div className="axisq" key={axis}>
                <p className="q">
                  <span className="axis-name">{name}.</span> {question}
                </p>
                <div className="levelrow" role="group" aria-label={`${name}: choose a level from 0 to 4`}>
                  {LEVELS.map((l) => (
                    <button
                      key={l.value}
                      type="button"
                      className={draft[axis] === l.value ? 'levelbtn chosen' : 'levelbtn'}
                      aria-pressed={draft[axis] === l.value}
                      onClick={() => setDraft({ ...draft, [axis]: l.value })}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="stepnav">
              <button type="button" className="goldbtn" onClick={() => beginAssays(draft)}>
                Chart the compass
              </button>
              <button type="button" className="inkbtn" onClick={() => beginAssays(ZERO)}>
                Skip this. Start me from zero
              </button>
            </div>
            <p className="stepnote">
              Claims above zero get a two-minute check next, because your claims deserve the same respect as ours. An assay can only confirm
              your claim or place you higher, never lower.
            </p>
          </div>
        )}

        {stage.kind === 'assay' && (
          <AssayRunner
            key={stage.queue[stage.qi].id}
            track={track}
            assay={stage.queue[stage.qi]}
            claimed={draft[stage.queue[stage.qi].axis]}
            onDone={() => {
              if (stage.qi + 1 < stage.queue.length) setStage({ ...stage, qi: stage.qi + 1 })
              else setStage({ kind: 'contract' })
            }}
          />
        )}

        {stage.kind === 'contract' && <ContractView track={track} />}
      </div>
    </div>
  )
}

/* ── The assay runner: real items, real mechanics ────────────────────── */

function AssayRunner({
  track,
  assay,
  claimed,
  onDone,
}: {
  track: Track
  assay: AssaySpec
  claimed: SkillLevel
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
      <div className="panel">
        <MsFrame />
        <p className="rubric">the assay · {axisName.toLowerCase()}</p>
        <h2>{summary === 'confirmed' ? 'Confirmed' : 'Your claim stands'}</h2>
        <p className="prose" style={{ textAlign: 'center' }}>
          {summary === 'confirmed' &&
            `Your ${axisName} claim held under the check, so it is recorded as verified. Verified and claimed are kept distinct in your record, honestly.`}
          {summary === 'stands' &&
            `Some items did not land cleanly, and that is fine. Your claim stays exactly as you stated it, marked as claimed rather than verified, and the nights will meet you kindly where you are. An assay never lowers a placement.`}
          {summary === 'unverified' &&
            `Every item in this check needs recorded audio that real speakers are still making. Your claim stands as stated, marked as claimed rather than verified, and nothing here pretends otherwise.`}
        </p>
        <div className="stepnav">
          <button type="button" className="goldbtn" onClick={onDone}>
            Walk on
          </button>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="panel">
        <MsFrame />
        <p className="rubric">the assay · {axisName.toLowerCase()}</p>
        <h2>Two minutes, kindly</h2>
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
            <button type="button" className="goldbtn" onClick={() => setStarted(true)}>
              Begin the check
            </button>
          ) : (
            <button type="button" className="goldbtn" onClick={next}>
              Walk on
            </button>
          )}
        </div>
      </div>
    )
  }

  const item = runnable[idx]
  const correctText = item.payload.kind === 'ear' ? (item.payload.options.find((o) => o.correct)?.text ?? '') : ''
  return (
    <div className="panel">
      <MsFrame />
      <p className="rubric">
        the assay · {axisName.toLowerCase()} · {idx + 1} of {runnable.length}
      </p>
      <h2>{assay.axis === 'speak' ? 'Say it out loud first' : 'Show what you claimed'}</h2>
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
          <button type="button" className="inkbtn" onClick={next}>
            Walk on
          </button>
        </div>
      )}
    </div>
  )
}

/* ── The contract: promises and limits in full, dated, deliberate ────── */

function ContractView({ track }: { track: Track }) {
  const navigate = useNavigate()
  const stored = useLangProgress((s) => s.compass[track.id])
  const signContract = useLangProgress((s) => s.signContract)
  const [armed, setArmed] = useState(false)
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
      <div className="panel">
        <MsFrame />
        <p className="rubric">the contract</p>
        <h2>No contract fits yet</h2>
        <p className="prose">
          Your compass matched no contract template. That is a fault in our data, not in you. Nothing was signed and nothing is lost.
        </p>
      </div>
    )
  }

  async function sign() {
    if (!armed) {
      setArmed(true)
      return
    }
    if (!template) return
    signContract(
      track.id,
      template.id,
      template.promises.map((p) => p.text)
    )
    setJustSigned(true)
    const granted = await requestPersistence()
    setPersisted(granted)
  }

  if (justSigned) {
    return (
      <div className="panel">
        <MsFrame />
        <p className="rubric">the contract · signed</p>
        <h2>
          Dated <span className="gild">{today}</span>
        </h2>
        <p className="signed-seal">Your contract is signed and kept on your own machine.</p>
        <p className="prose" style={{ textAlign: 'center' }}>
          {persisted === true &&
            'Your browser agreed to protect this storage from automatic cleanup. That is a request honored at its discretion, not a vault, so export a backup when your work starts to matter to you.'}
          {persisted !== true &&
            'Your browser did not promise to protect this storage from automatic cleanup, so your progress lives at its discretion. Export a backup when your work starts to matter to you.'}
        </p>
        <div className="stepnav">
          <button type="button" className="goldbtn" onClick={() => navigate('/sky')}>
            Step out under the sky
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="panel">
      <MsFrame />
      <p className="rubric">step three · the contract</p>
      <h2>
        {CONTRACT_NAMES[template.id] ?? template.id}
      </h2>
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
      <div className="signrow">
        <button type="button" className={armed ? 'goldbtn armed' : 'goldbtn'} onClick={sign}>
          {armed ? `Press once more to sign, dated ${today}` : 'Sign this contract'}
        </button>
        {armed && <p className="stepnote">Signing is deliberate here. One more press sets your name to exactly these lines, no more.</p>}
      </div>
    </div>
  )
}

/* ── An already-signed contract, shown whole ─────────────────────────── */

function SignedContractView({ track }: { track: Track }) {
  const signed = useLangProgress((s) => s.contracts[track.id])
  if (!signed) return null
  const template = track.contracts.find((c) => c.id === signed.templateId)
  return (
    <div className="sroad">
      <div className="pagecol">
        <nav className="crumbs">
          <Link to="/">The Caravanserai</Link>
          <span aria-hidden="true" style={{ color: 'var(--sr-cream-dim)' }}>
            /
          </span>
          <Link to="/compass">Your contract</Link>
        </nav>
        <div className="panel">
          <MsFrame />
          <p className="rubric">your contract · signed {signed.signedOn}</p>
          <h2>{CONTRACT_NAMES[signed.templateId] ?? signed.templateId}</h2>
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
          <div className="stepnav">
            <Link className="goldbtn" to="/sky">
              Step out under the sky
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
