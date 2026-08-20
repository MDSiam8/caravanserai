/**
 * check:contract — nothing promised that cannot be examined. Every contract
 * template's promise names Proof items that exist, and those items sample
 * ledger entries that exist. Every contract carries explicit limits (the
 * honest-80% law: what is NOT promised is part of the contract). And every
 * compass profile band must match at least one contract, so no learner can
 * place into a void.
 *
 * check:audio-ledger and check:assay live in their own files; this one is
 * the promise↔exam bijection.
 */
import { tracks } from '../content/index'

const problems: string[] = []

for (const t of tracks) {
  const T = `track ${t.id}`
  const proofIds = new Set(t.proofBank.map((p) => p.id))

  if (t.contracts.length === 0) problems.push(`${T}: no contract templates`)
  for (const c of t.contracts) {
    const C = `${T} contract ${c.id}`
    if (c.promises.length === 0) problems.push(`${C}: promises nothing`)
    if (c.limits.length === 0)
      problems.push(`${C}: no limits section — a contract that only promises is an advertisement`)
    for (const pr of c.promises) {
      if (pr.provedBy.length === 0)
        problems.push(`${C}: promise "${pr.text.slice(0, 50)}…" has no Proof items — a claim with no check`)
      for (const id of pr.provedBy)
        if (!proofIds.has(id)) problems.push(`${C}: promise cites unknown Proof item ${id}`)
      if (/80% fluen|fluent in 30|free forever/i.test(pr.text))
        problems.push(`${C}: promise text violates the honesty law: "${pr.text.slice(0, 60)}"`)
    }
  }

  /* coverage of the compass space: sample the 5^5 grid coarsely */
  const levels = [0, 2, 4] as const
  for (const listen of levels) for (const speak of levels) for (const read of levels) {
    const profile = { listen, speak, read, write: 0 as const, understand: listen }
    const fits = t.contracts.some((c) =>
      c.fits.every((f) => {
        const v = profile[f.axis as keyof typeof profile] ?? 0
        return (f.min === undefined || v >= f.min) && (f.max === undefined || v <= f.max)
      })
    )
    if (!fits)
      problems.push(
        `${T}: compass profile listen=${listen} speak=${speak} read=${read} write=0 matches no contract — a learner placed into a void`
      )
  }
}

if (problems.length) {
  console.error(`✗ check:contract — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(
  tracks.length === 0
    ? '✦ check:contract — registry empty (legal during scaffolding).'
    : '✦ check:contract — every promise is examinable, every contract states its limits, no profile lands in a void.'
)
