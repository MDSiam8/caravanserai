/**
 * check:nights — per-night substance and honesty. A night is ONE HONEST
 * HOUR (walkable as two sittings; resume exists), and this guard makes
 * "honest" checkable:
 *   (a) the checkpoint beat carries at least 4 question mechanics;
 *   (b) the night has at least 8 blocks that carry a mechanic;
 *   (c) every introduced letter or sign has a specimen block (words and
 *       phrases are exempt — they are made of already-specimened parts);
 *   (d) the hour model: a teaching (non-gate) night claims 55–65 minutes,
 *       and every night's claim sits within [0.65x, 1.5x] of a floor model
 *       (prose words / 180 wpm + per-mechanic floors);
 *   (e) a gate night's mechanic payloads cover >=90% of every letter, sign
 *       and conjunct taught so far — a gate that skips what it guards is
 *       theater;
 *   (f) prose never promises a mechanic the night does not have: no
 *       imperative "record" without a record mechanic, no "timed"/"clock"
 *       without a timed payload;
 *   (g) Yesterday's Ink is law: every night after the first carries a recall
 *       block, and it comes BEFORE any new specimen — old ink steadies the
 *       hand before new ink touches the page;
 *   (h) every night after the first closes with exactly one reply block as
 *       its final production beat — the night ends with the learner writing
 *       a line of their own. Night 1 may open the thread differently.
 */
import { pathToFileURL } from 'node:url'
import type { Track, NightBlock } from '../content/types'
import { appearanceNeedle, collectStrings } from './check-ledger'

/* Kinds land with the mechanics wave; read them structurally so this guard
 * bites before and after the union grows. */
function mechanicKind(b: NightBlock): string | undefined {
  const m = b.mechanic as { kind?: string } | undefined
  return m?.kind
}
function hasOptions(b: NightBlock): boolean {
  const m = b.mechanic as { options?: unknown } | undefined
  return Array.isArray(m?.options)
}
function isTimed(b: NightBlock): boolean {
  const m = b.mechanic as { timed?: { seconds: number } } | undefined
  return typeof m?.timed?.seconds === 'number'
}

/** Floor minutes for one mechanic — the least time an honest learner spends. */
function mechanicFloor(b: NightBlock): number {
  const kind = mechanicKind(b)
  if (!kind) return 0
  switch (kind) {
    case 'scribe':
      return 1.5
    case 'decoder':
      return 2
    case 'record':
      return 2
    case 'review': {
      const m = b.mechanic as unknown as { count?: number }
      return (m.count ?? 1) * 0.5
    }
    case 'bench':
      return 2
    case 'gauntlet': {
      /* The honest floor of a gauntlet is its own clock: rounds x window.
       * A malformed payload (validate:content's finding) falls back to 3. */
      const m = b.mechanic as unknown as { windowSeconds?: number; rounds?: unknown[] }
      if (typeof m.windowSeconds === 'number' && m.windowSeconds > 0 && Array.isArray(m.rounds) && m.rounds.length > 0)
        return (m.rounds.length * m.windowSeconds) / 60
      return 3
    }
    case 'ladder':
      return 4
    case 'errorhunt':
      return 1.5
    case 'recall':
      return 2
    case 'reply':
      return 3
    default:
      /* mcq-shaped mechanics: ear, meaning, and any option-bearing kind */
      return 0.5
  }
}

const proseWords = (s: string | undefined) => (s ? s.trim().split(/\s+/).filter(Boolean).length : 0)

export function runNightChecks(tracks: Track[]): { problems: string[]; notes: string[] } {
  const problems: string[] = []
  const notes: string[] = []

  for (const t of tracks) {
    const byId = new Map(t.ledger.map((e) => [e.id, e]))

    for (const n of t.nights) {
      const N = `track ${t.id} ${n.id}`

      /* (a) checkpoint substance */
      const checkpointQuestions = n.blocks.filter((b) => b.beat === 'checkpoint' && hasOptions(b)).length
      if (checkpointQuestions < 4)
        problems.push(`${N}: checkpoint beat carries ${checkpointQuestions} question mechanic(s); a checkpoint needs at least 4`)

      /* (b) mechanic density */
      const mechanicBlocks = n.blocks.filter((b) => b.mechanic).length
      if (mechanicBlocks < 8)
        problems.push(`${N}: only ${mechanicBlocks} block(s) carry a mechanic; a night needs at least 8`)

      /* (c) specimens for every introduced letter and sign */
      const specimens: string[] = []
      for (const b of n.blocks) {
        const sp = (b as { specimen?: { glyph?: string } }).specimen
        if (sp?.glyph) specimens.push(sp.glyph.normalize('NFC'))
      }
      for (const id of n.introduces) {
        const e = byId.get(id)
        if (!e) continue /* validate:content's finding */
        if (e.kind !== 'letter' && e.kind !== 'sign') continue
        const needle = appearanceNeedle(e.text)
        if (!specimens.some((g) => g.includes(needle)))
          problems.push(`${N}: introduces ${e.kind} ${id} ("${e.text}") with no specimen block showing its glyph`)
      }

      /* (d) the hour model: teaching nights claim 55-65; every claim sits
       * within [0.65x, 1.5x] of the floor model */
      let modeled = 0
      for (const b of n.blocks) modeled += proseWords(b.prose) / 180 + mechanicFloor(b)
      const claimed = n.blocks.reduce((s, b) => s + b.minutes, 0)
      if (!n.isGate && (claimed < 55 || claimed > 65))
        problems.push(
          `${N}: a teaching night is one honest hour; claims ${claimed.toFixed(1)} min, the law is 55-65`
        )
      if (modeled > 0 && (claimed < 0.65 * modeled || claimed > 1.5 * modeled))
        problems.push(
          `${N}: claims ${claimed.toFixed(1)} min but the floor model gives ${modeled.toFixed(1)} min; honest is within [${(0.65 * modeled).toFixed(1)}, ${(1.5 * modeled).toFixed(1)}]`
        )
      notes.push(`${N}: claimed ${claimed.toFixed(1)} min vs modeled ${modeled.toFixed(1)} min`)

      /* (e) gate coverage of everything taught so far */
      if (n.isGate) {
        const payloadText: string[] = []
        for (const b of n.blocks) if (b.mechanic) collectStrings(b.mechanic, payloadText)
        const hay = payloadText.map((s) => s.normalize('NFC'))
        const due = t.ledger.filter(
          (e) => e.taughtNight <= n.index && (e.kind === 'letter' || e.kind === 'sign' || e.kind === 'conjunct')
        )
        const missing = due.filter((e) => {
          const needle = appearanceNeedle(e.text)
          return needle.length > 0 && !hay.some((s) => s.includes(needle))
        })
        if (due.length > 0 && (due.length - missing.length) / due.length < 0.9)
          problems.push(
            `${N}: gate covers ${due.length - missing.length}/${due.length} of the letters, signs and conjuncts taught so far (<90%); missing e.g. ${missing
              .slice(0, 6)
              .map((e) => `${e.id} ("${e.text}")`)
              .join(', ')}`
          )
      }

      /* (g) Yesterday's Ink: nights 2+ recall before any new specimen */
      if (n.index >= 2) {
        const firstRecall = n.blocks.findIndex((b) => mechanicKind(b) === 'recall')
        const firstSpecimen = n.blocks.findIndex(
          (b) => !!(b as { specimen?: { glyph?: string } }).specimen?.glyph
        )
        if (firstRecall === -1)
          problems.push(
            `${N}: no recall block; Yesterday's Ink is law — every night after the first recalls old ink before new`
          )
        else if (firstSpecimen !== -1 && firstSpecimen < firstRecall)
          problems.push(
            `${N}: specimen block "${n.blocks[firstSpecimen].id}" comes before the first recall block "${n.blocks[firstRecall].id}"; Yesterday's Ink comes before new ink`
          )
      }

      /* (h) nights 2+ close with exactly one reply block, the final production beat */
      if (n.index >= 2) {
        const replyIdxs = n.blocks
          .map((b, i) => (mechanicKind(b) === 'reply' ? i : -1))
          .filter((i) => i !== -1)
        if (replyIdxs.length !== 1)
          problems.push(
            `${N}: carries ${replyIdxs.length} reply block(s); every night after the first closes with exactly one`
          )
        else {
          const ri = replyIdxs[0]
          if (n.blocks[ri].mode !== 'production')
            problems.push(
              `${N}: reply block "${n.blocks[ri].id}" is mode '${n.blocks[ri].mode}'; a reply is the learner writing, mode 'production'`
            )
          const laterProduction = n.blocks.findIndex((b, i) => i > ri && b.mode === 'production')
          if (laterProduction !== -1)
            problems.push(
              `${N}: production block "${n.blocks[laterProduction].id}" comes after the reply; the reply is the night's FINAL production beat`
            )
        }
      }

      /* (f) prose never promises an absent mechanic */
      const hasRecord = n.blocks.some((b) => mechanicKind(b) === 'record')
      const hasTimed = n.blocks.some(isTimed)
      for (const b of n.blocks) {
        if (!b.prose) continue
        if (!hasRecord && /\brecord\b/i.test(b.prose))
          problems.push(`${N}/${b.id}: prose says "record" but the night has no record mechanic — a promise with no beat`)
        if (!hasTimed && /\b(timed|clock)\b/i.test(b.prose))
          problems.push(`${N}/${b.id}: prose says "timed"/"clock" but no payload in the night sets timed — a promise with no clock`)
      }
    }
  }

  return { problems, notes }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { tracks } = await import('../content/index')
  const { problems, notes } = runNightChecks(tracks)
  for (const m of notes) console.log('  · ' + m)
  if (problems.length) {
    console.error(`✗ check:nights — ${problems.length} problem(s):`)
    for (const m of problems) console.error('  - ' + m)
    process.exit(1)
  }
  console.log(
    tracks.length === 0
      ? '✦ check:nights — registry empty (legal during scaffolding).'
      : '✦ check:nights — every night is substantial, specimened, honestly timed, and its gates cover what they guard.'
  )
}
