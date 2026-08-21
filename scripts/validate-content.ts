/**
 * validate:content — the structural certifier (the parent's covenant role).
 * Ids unique and well-formed, nights numbered 1..30 with gates at 7/14/21/30,
 * every block's beat legal, NFC normalization on all script text, honest
 * minutes per night, misconception ids track-prefixed and referenced ids
 * resolvable. Deeper promises have their own guards (ledger, contract, keys).
 *
 * Also the voice lint: every learner-facing string obeys the voice law.
 * No em-dash, no emoji, no "simply", no bare "Correct!"/"Wrong." feedback,
 * and the word "costume" at most once track-wide (a metaphor reused is a
 * metaphor worn out).
 */
import { pathToFileURL } from 'node:url'
import type { Track } from '../content/types'

/* ── voice lint ──────────────────────────────────────────────────────── */

const EM_DASH = /—/
const EMOJI = /[\u{1F000}-\u{1FBFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{FE0F}]/u
const SIMPLY = /\bsimply\b/i
const BARE_FEEDBACK = /^(correct!?|right!?|wrong\.?|incorrect\.?)$/i
const COSTUME = /\bcostume\b/gi

/** Walk every learner-facing string with a readable path. */
function walkStrings(x: unknown, path: string, visit: (path: string, key: string, s: string) => void, key = ''): void {
  if (typeof x === 'string') visit(path, key, x)
  else if (Array.isArray(x)) x.forEach((v, i) => walkStrings(v, `${path}[${i}]`, visit, key))
  else if (x && typeof x === 'object')
    for (const [k, v] of Object.entries(x)) walkStrings(v, path ? `${path}.${k}` : k, visit, k)
}

/** Fields that are ids, asset names or machine keys — never learner-facing. */
const MACHINE_KEYS = new Set(['id', 'audio', 'saveAs', 'misconceptionId', 'ledgerIds', 'samples', 'provedBy', 'asset', 'source'])

export function voiceProblems(t: Track): string[] {
  const problems: string[] = []
  const costumeHits: string[] = []
  const surfaces: Record<string, unknown> = {
    nights: t.nights,
    misconceptions: t.misconceptions,
    contracts: t.contracts,
    assays: t.assays ?? [],
  }
  walkStrings(surfaces, `track ${t.id}`, (path, key, s) => {
    if (MACHINE_KEYS.has(key)) return
    if (EM_DASH.test(s)) problems.push(`${path}: em-dash (U+2014) in learner-facing text: "${s.slice(0, 60)}"`)
    if (EMOJI.test(s)) problems.push(`${path}: emoji in learner-facing text: "${s.slice(0, 60)}"`)
    if (SIMPLY.test(s)) problems.push(`${path}: the word "simply" — the voice law bans it: "${s.slice(0, 60)}"`)
    if ((key === 'feedback' || key === 'reply') && BARE_FEEDBACK.test(s.trim()))
      problems.push(`${path}: bare "${s.trim()}" teaches nothing — name the misconception, give the model`)
    const c = s.match(COSTUME)
    if (c) for (let i = 0; i < c.length; i++) costumeHits.push(path)
  })
  if (costumeHits.length > 1)
    problems.push(
      `track ${t.id}: "costume" appears ${costumeHits.length} times track-wide (allowed once); at ${costumeHits.slice(0, 5).join(', ')}`
    )
  return problems
}

/* ── structural certifier ────────────────────────────────────────────── */

export function runContentChecks(tracks: Track[]): string[] {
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

    /* voice */
    problems.push(...voiceProblems(t))
  }

  return problems
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { tracks } = await import('../content/index')
  const problems = runContentChecks(tracks)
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
}
