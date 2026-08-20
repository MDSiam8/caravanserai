/**
 * check:tokens — the vendored Midnight Atelier must not drift (07 §2).
 *
 * The parent repo is PRIVATE, so anonymous CI cannot fetch the canonical
 * file. The check therefore has two honest layers instead of one flaky one:
 *
 *  1. EVERYWHERE: the vendored file's SHA-256 must equal the committed lock
 *     (src/styles/tokens.lock). Editing the vendored file without updating
 *     the lock fails; updating the lock is a deliberate, reviewable act.
 *  2. WHERE A CANONICAL SOURCE IS REACHABLE (a dev machine with the sibling
 *     checkout, or CI with an optional TOKENS_SOURCE_TOKEN): byte-diff the
 *     vendored file against the real canonical and fail on any drift. This
 *     is the layer that catches the parent moving; it runs on every dev
 *     machine where the parent exists.
 *
 * What this never does: silently pass with no comparison at all.
 */
import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'

const norm = (s: string) => s.replace(/\r\n/g, '\n')
const vendored = norm(readFileSync('src/styles/tokens.css', 'utf8'))
const hash = createHash('sha256').update(vendored, 'utf8').digest('hex')

/* Layer 1: the lock. */
if (!existsSync('src/styles/tokens.lock')) {
  console.error('✗ check:tokens — src/styles/tokens.lock is missing. Create it from the verified canonical copy.')
  process.exit(1)
}
const lock = readFileSync('src/styles/tokens.lock', 'utf8').trim()
if (hash !== lock) {
  console.error('✗ check:tokens — vendored tokens.css does not match the committed lock.')
  console.error(`  vendored sha256: ${hash}`)
  console.error(`  lock           : ${lock}`)
  console.error('  If the parent tokens legitimately changed: re-vendor, verify against the sibling checkout, update the lock in the same commit.')
  process.exit(1)
}

/* Layer 2: a canonical source, when reachable. */
const SIBLING = '../SiamAcademy/src/styles/tokens.css'
let canon: string | null = null
let source = ''
if (existsSync(SIBLING)) {
  canon = norm(readFileSync(SIBLING, 'utf8'))
  source = 'sibling checkout'
} else {
  const token = process.env.TOKENS_SOURCE_TOKEN
  if (token) {
    const res = await fetch(
      'https://api.github.com/repos/MDSiam8/SiamAcademy/contents/src/styles/tokens.css?ref=master',
      { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github.raw+json' } }
    )
    if (res.ok) {
      canon = norm(await res.text())
      source = 'GitHub API'
    } else {
      console.error(`✗ check:tokens — TOKENS_SOURCE_TOKEN provided but the fetch failed (${res.status}). Refusing to pass on a broken source.`)
      process.exit(1)
    }
  }
}

if (canon !== null) {
  if (canon !== vendored) {
    console.error(`✗ check:tokens — vendored tokens.css has drifted from the canonical (${source}).`)
    const a = vendored.split('\n')
    const b = canon.split('\n')
    let shown = 0
    for (let i = 0; i < Math.max(a.length, b.length) && shown < 10; i++) {
      if (a[i] !== b[i]) {
        console.error(`  line ${i + 1}:\n    canonical: ${b[i] ?? '(missing)'}\n    vendored : ${a[i] ?? '(missing)'}`)
        shown++
      }
    }
    process.exit(1)
  }
  console.log(`✦ check:tokens — vendored tokens match the canonical (${source}) and the lock.`)
} else {
  console.log('✦ check:tokens — lock verified (sha256 match). Canonical source unreachable here (private parent, no token); the sibling-checkout layer guards drift on dev machines.')
}
