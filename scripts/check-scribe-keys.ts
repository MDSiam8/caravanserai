/**
 * check:scribe-keys — the answer-key law for writing. Every Scribe reference
 * answer must pass the REAL grader (imported from the engine, not
 * reimplemented here), and a plausibly-wrong variant must FAIL it (a grader
 * that passes everything proves nothing). Also: no empty targets, and
 * dictation prompts must exist.
 */
import { tracks } from '../content/index'
import { gradeScribe, clusters } from '../src/engine/scribe'

const problems: string[] = []
let checked = 0

for (const t of tracks) {
  const locale = t.id === 'bn' ? 'bn' : t.id
  for (const n of t.nights) {
    for (const b of n.blocks) {
      if (b.mechanic?.kind !== 'scribe') continue
      const m = b.mechanic
      const where = `${t.id} ${n.id}/${b.id}`
      checked++
      if (!m.target.trim()) { problems.push(`${where}: empty scribe target`); continue }

      /* the reference must pass its own grader */
      const self = gradeScribe(m.target, m.target, locale)
      if (!self.pass) problems.push(`${where}: reference answer fails its own grader`)

      /* the grader must discriminate: dropping the final cluster must fail */
      const cs = clusters(m.target.normalize('NFC'), locale)
      if (cs.length > 1) {
        const mutated = cs.slice(0, -1).join('')
        if (gradeScribe(m.target, mutated, locale).pass)
          problems.push(`${where}: grader passed a truncated answer — vacuous key`)
      }

      /* encoding tolerance: an NFD spelling of the same text must PASS */
      const nfd = m.target.normalize('NFD')
      if (nfd !== m.target && !gradeScribe(m.target, nfd, locale).pass)
        problems.push(`${where}: grader failed the NFD spelling of the correct answer — encoding-brittle`)

      if (m.mode === 'dictation' && typeof m.prompt !== 'object')
        problems.push(`${where}: dictation without an audio prompt object`)
    }
  }
}

if (problems.length) {
  console.error(`✗ check:scribe-keys — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(
  checked === 0
    ? '✦ check:scribe-keys — no scribe items yet (legal during scaffolding).'
    : `✦ check:scribe-keys — ${checked} reference answers pass their own grader, and the grader discriminates.`
)
