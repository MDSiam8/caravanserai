/**
 * check:tokens — the vendored Midnight Atelier tokens must match the parent
 * repo's canonical copy byte-for-byte (07-ARCHITECTURE §2). Drift fails the
 * build with the diff printed. CI has network; the shipped site needs none.
 */
import { readFileSync } from 'node:fs'

const CANON =
  'https://raw.githubusercontent.com/MDSiam8/SiamAcademy/master/src/styles/tokens.css'

const local = readFileSync('src/styles/tokens.css', 'utf8').replace(/\r\n/g, '\n')
const res = await fetch(CANON)
if (!res.ok) {
  console.error(`✗ check:tokens — could not fetch canonical tokens (${res.status}). Refusing to pass on ignorance.`)
  process.exit(1)
}
const canon = (await res.text()).replace(/\r\n/g, '\n')

if (local === canon) {
  console.log('✦ check:tokens — vendored tokens match the canonical Midnight Atelier byte-for-byte.')
  process.exit(0)
}

const lLines = local.split('\n')
const cLines = canon.split('\n')
console.error('✗ check:tokens — vendored src/styles/tokens.css has drifted from the parent repo.')
const n = Math.max(lLines.length, cLines.length)
let shown = 0
for (let i = 0; i < n && shown < 12; i++) {
  if (lLines[i] !== cLines[i]) {
    console.error(`  line ${i + 1}:`)
    console.error(`    canonical: ${cLines[i] ?? '(missing)'}`)
    console.error(`    vendored : ${lLines[i] ?? '(missing)'}`)
    shown++
  }
}
console.error('  Fix: re-vendor the canonical file; additions belong in tokens-lang.css, never here.')
process.exit(1)
