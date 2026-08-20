/**
 * check:audio-ledger — inventory mode (Phase 1, pre-recording). Every ledger
 * entry and dictation prompt either has a real audio asset id or is
 * DECLARED pending. Undeclared silence fails; declared pending is reported
 * loudly so the human recording task stays visible, never forgotten.
 */
import { tracks } from '../content/index'

const problems: string[] = []
let pending = 0
let recorded = 0

for (const t of tracks) {
  for (const e of t.ledger) {
    if (typeof e.audio === 'string') recorded++
    else if (e.audio && e.audio.pending) pending++
    else problems.push(`track ${t.id}: ledger ${e.id} has no audio and no pending declaration`)
  }
  for (const n of t.nights) {
    if (n.audioPending) continue
    for (const b of n.blocks) {
      const m = b.mechanic
      if (m && m.kind === 'scribe' && m.mode === 'dictation' && typeof m.prompt === 'object') {
        const a = m.prompt.audio
        if (typeof a !== 'string' && !(a && a.pending))
          problems.push(`track ${t.id} ${n.id}/${b.id}: dictation audio neither present nor declared pending`)
      }
    }
  }
}

if (problems.length) {
  console.error(`✗ check:audio-ledger — ${problems.length} undeclared gap(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
if (pending > 0)
  console.log(`⚠ check:audio-ledger — ${pending} item(s) DECLARED pending human recording (${recorded} recorded). This debt is visible on purpose.`)
console.log('✦ check:audio-ledger — no undeclared silence.')
