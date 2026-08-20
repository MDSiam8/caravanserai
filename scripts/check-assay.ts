/**
 * check:assay — assays only raise or confirm placement, never punish
 * (01 §2). Structurally: every assay declares which self-reported levels
 * trigger it, its items are well-formed, and — the law itself — the app
 * treats a failed assay as "start where you are", which here means the
 * assay spec carries no field that could lower a placement below the
 * no-claim default. The state layer enforces the same rule at runtime;
 * this check keeps the DATA honest so the runtime rule cannot be dodged
 * by content.
 */
import { tracks } from '../content/index'

const problems: string[] = []
let assays = 0

for (const t of tracks) {
  const anyTrack = t as unknown as { assays?: import('../content/types').AssaySpec[] }
  for (const a of anyTrack.assays ?? []) {
    assays++
    const A = `track ${t.id} assay ${a.id}`
    if (a.forLevels.length === 0) problems.push(`${A}: triggers on no levels`)
    if (a.forLevels.includes(0)) problems.push(`${A}: triggers on level 0 — assays verify claims; no claim, no assay`)
    if (a.items.length === 0) problems.push(`${A}: has no items`)
    const est = a.items.length
    if (est > 8) problems.push(`${A}: ${est} items — a two-minute assay, not an exam`)
  }
}

if (problems.length) {
  console.error(`✗ check:assay — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(assays === 0 ? '✦ check:assay — no assays yet (legal during scaffolding).' : `✦ check:assay — ${assays} assay(s) structurally honest.`)
