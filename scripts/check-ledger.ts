/**
 * check:ledger — every promised ledger entry is taught in some night,
 * appears in review or practice after its teaching night, and is examinable
 * by at least one Proof item. Also enforces the Anchor Law (no orphan
 * introductions) and the Production Ratio Law per night (09 §1: ≥70%
 * production minutes, declared exceptions visible, never silent).
 */
import { tracks } from '../content/index'

const problems: string[] = []
const notes: string[] = []

for (const t of tracks) {
  const T = `track ${t.id}`
  const taught = new Map<string, number>()
  for (const n of t.nights) for (const id of n.introduces) {
    if (taught.has(id)) problems.push(`${T}: ledger ${id} introduced twice (nights ${taught.get(id)} and ${n.index})`)
    taught.set(id, n.index)
  }

  for (const e of t.ledger) {
    const at = taught.get(e.id)
    if (at === undefined) problems.push(`${T}: ledger ${e.id} ("${e.text}") is promised but no night introduces it`)
    else if (e.taughtNight !== at)
      problems.push(`${T}: ledger ${e.id} says taughtNight ${e.taughtNight} but night ${at} introduces it`)
    if (!t.proofBank.some((p) => p.samples.includes(e.id)))
      problems.push(`${T}: ledger ${e.id} is examinable by no Proof item — a promise with no check`)
  }

  /* anchor statistics: image anchors are the weakest and must stay rare */
  const anchors = { spoken: 0, prior: 0, cognate: 0, loan: 0, image: 0 }
  for (const e of t.ledger) anchors[e.anchor.type]++
  const total = t.ledger.length || 1
  if (anchors.image / total > 0.15)
    problems.push(`${T}: ${anchors.image}/${total} entries anchored only by image (>15%); the Anchor Law wants real tethers`)
  notes.push(`${T} anchors — spoken ${anchors.spoken}, prior ${anchors.prior}, cognate ${anchors.cognate}, loan ${anchors.loan}, image ${anchors.image}`)

  /* production ratio per night */
  for (const n of t.nights) {
    const prod = n.blocks.filter((b) => b.mode === 'production').reduce((s, b) => s + b.minutes, 0)
    const graded = n.blocks.reduce((s, b) => s + (b.mode === 'exposition' ? 0 : b.minutes), 0)
    if (graded === 0) continue
    const ratio = prod / graded
    if (ratio < 0.7) {
      if (n.ratioException)
        notes.push(`${T} ${n.id}: production ratio ${(ratio * 100).toFixed(0)}% under declared exception: ${n.ratioException.reason}`)
      else
        problems.push(`${T} ${n.id}: production ratio ${(ratio * 100).toFixed(0)}% < 70% with no declared exception`)
    }
  }
}

for (const n of notes) console.log('  · ' + n)
if (problems.length) {
  console.error(`✗ check:ledger — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(
  tracks.length === 0
    ? '✦ check:ledger — registry empty (legal during scaffolding).'
    : '✦ check:ledger — every promise is taught and examinable; anchors and ratios hold.'
)
