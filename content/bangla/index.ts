/**
 * The Bangla track, "The Letter Home". Nights 1 through 7 of thirty,
 * assembled from one module per night (n01 to n07), the shared script
 * constants (./glyphs), and the track-level meta (./meta).
 *
 * Source of truth: SiamAcademy/docs/proposals/languages/02-TRACK-BANGLA.md
 * (the night table in section 3, the registry in section 5) under
 * 01-PRODUCT-SPEC and 00-PRINCIPLES. This is data under contract: ids are
 * binding, every ledger entry is examinable, every distractor teaches.
 *
 * Phase 1, no ASR: speaking and reading aloud are compare-and-confirm,
 * verified 'self' or 'listener', never 'machine'. All audio is declared
 * pending: recording real Bangla audio is a human task (the founder and
 * family) and check:audio-ledger keeps that debt loudly visible.
 *
 * Each night module owns exactly the ledger rows it teaches and the
 * misconceptions it references first; this file concatenates them in night
 * order and restores the registry's canonical order.
 */
import type { Track, Misconception } from '../types'
import * as n01 from './n01'
import * as n02 from './n02'
import * as n03 from './n03'
import * as n04 from './n04'
import * as n05 from './n05'
import * as n06 from './n06'
import * as n07 from './n07'
import { contracts, assays, proofBank, misconceptionsAhead } from './meta'

const nightModules = [n01, n02, n03, n04, n05, n06, n07]

/* ── The misconception registry (02-TRACK-BANGLA section 5, binding) ────
   The registry's order is canonical and does not match first-use order
   across the nights (bn.inherent-vowel-is-a sits second in the registry
   but is first referenced on night 4, after night 2's two entries), so
   assembly restores the canonical order explicitly. An entry a night adds
   without a slot here keeps its night-order position at the tail. */

const registryOrder = [
  'bn.inherent-vowel-everywhere',
  'bn.inherent-vowel-is-a',
  'bn.sho-by-ear',
  'bn.jo-by-ear',
  'bn.vowel-length-real',
  'bn.kar-order-visual',
  'bn.jophola-is-y',
  'bn.bophola-is-w',
  'bn.no-vs-murdhonno',
  'bn.ro-one-shape',
  'bn.hasanta-visible',
  'bn.conjunct-transparent',
  'bn.khanda-ta-letter',
  'bn.anusvar-vs-ungo',
  'bn.chandrabindu-optional',
]

const misconceptionPool = [...nightModules.flatMap((m) => m.misconceptions), ...misconceptionsAhead]
const poolById = new Map(misconceptionPool.map((m) => [m.id, m]))
const misconceptions: Misconception[] = [
  ...registryOrder.flatMap((id) => {
    const found = poolById.get(id)
    return found ? [found] : []
  }),
  ...misconceptionPool.filter((m) => !registryOrder.includes(m.id)),
]

/* ── The track ───────────────────────────────────────────────────────── */

export const bangla: Track = {
  id: 'bn',
  title: 'Bangla',
  road: 'The Letter Home',
  script: 'bengali',
  dir: 'ltr',
  ledger: nightModules.flatMap((m) => m.ledger),
  misconceptions,
  nights: nightModules.map((m) => m.night),
  contracts,
  proofBank,
  assays,
}
