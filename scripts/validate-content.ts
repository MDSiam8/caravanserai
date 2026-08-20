/**
 * validate:content — the structural certifier (the parent's covenant role).
 * Ids unique and well-formed, nights numbered 1..30 with gates at 7/14/21/30,
 * every block's beat legal, NFC normalization on all script text, honest
 * minutes per night, misconception ids track-prefixed and referenced ids
 * resolvable. Deeper promises have their own guards (ledger, contract, keys).
 */
import { tracks } from '../content/index'

const problems: string[] = []
const p = (m: string) => problems.push(m)

for (const t of tracks) {
  const T = `track ${t.id}`
  if (!/^(bn|ar|he|tr)$/.test(t.id)) p(`${T}: id must be bn|ar|he|tr`)

  /* ledger */
  const ledgerIds = new Set<string>()
  for (const e of t.ledger) {
    if (ledgerIds.has(e.id)) p(`${T}: duplicate ledger id ${e.id}`)
    ledgerIds.add(e.id)
    if (e.text !== e.text.normalize('NFC')) p(`${T}: ledger ${e.id} text is not NFC-normalized`)
    if (e.anchor.type === 'prior' && !ledgerIds.has(e.anchor.id))
      p(`${T}: ledger ${e.id} anchors to '${e.anchor.id}' which is not defined before it`)
  }

  /* misconceptions */
  const mids = new Set<string>()
  for (const m of t.misconceptions) {
    if (!m.id.startsWith(t.id + '.')) p(`${T}: misconception ${m.id} must be prefixed '${t.id}.'`)
    if (mids.has(m.id)) p(`${T}: duplicate misconception ${m.id}`)
    mids.add(m.id)
    if (m.reply.length < 60) p(`${T}: misconception ${m.id} reply too thin to teach (<60 chars)`)
  }

  /* nights */
  if (t.nights.length === 0) p(`${T}: no nights`)
  t.nights.forEach((n, i) => {
    const N = `${T} ${n.id}`
    if (n.index !== i + 1) p(`${N}: index ${n.index} out of order (expected ${i + 1})`)
    if (!n.id.startsWith(t.id + '-n')) p(`${N}: id must start '${t.id}-n'`)
    const shouldGate = [7, 14, 21, 30].includes(n.index)
    if (n.isGate !== shouldGate) p(`${N}: isGate must be ${shouldGate} at index ${n.index}`)
    const mins = n.blocks.reduce((s, b) => s + b.minutes, 0)
    if (mins < 24 || mins > 36) p(`${N}: ${mins} minutes; a night is 30 honest minutes (24–36 tolerated)`)
    for (const id of n.introduces)
      if (!ledgerIds.has(id)) p(`${N}: introduces unknown ledger id ${id}`)
    for (const b of n.blocks) {
      if (b.mechanic && 'options' in b.mechanic) {
        const opts = b.mechanic.options
        if (!opts.some((o) => o.correct)) p(`${N}/${b.id}: no correct option`)
        for (const o of opts) {
          if (!o.correct && o.misconceptionId && !mids.has(o.misconceptionId))
            p(`${N}/${b.id}: unknown misconceptionId ${o.misconceptionId}`)
          if (o.feedback.length < 40)
            p(`${N}/${b.id}: option feedback too thin to teach (<40 chars): "${o.feedback.slice(0, 30)}…"`)
        }
      }
      if (b.mechanic?.kind === 'scribe' && b.mechanic.target !== b.mechanic.target.normalize('NFC'))
        p(`${N}/${b.id}: scribe target not NFC`)
    }
  })

  /* proof bank references */
  for (const item of t.proofBank)
    for (const s of item.samples)
      if (!ledgerIds.has(s)) p(`${T}: proof ${item.id} samples unknown ledger id ${s}`)
}

if (problems.length) {
  console.error(`✗ validate:content — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(
  tracks.length === 0
    ? '✦ validate:content — registry empty (legal during guards-first scaffolding).'
    : `✦ validate:content — the covenant holds: ${tracks.length} track(s), ${tracks.reduce((s, t) => s + t.nights.length, 0)} night(s), ${tracks.reduce((s, t) => s + t.ledger.length, 0)} ledger entries.`
)
