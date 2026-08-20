/**
 * The Scribe's grader — script-aware writing judgment.
 *
 * The one place script answers are compared. check:scribe-keys imports THIS
 * function (the answer-key law: the check must run the real grader, or the
 * check proves nothing).
 *
 * Bengali notes that shaped this code:
 * - NFC normalization first, always: many Bengali sequences have multiple
 *   codepoint spellings (e.g. composed vs decomposed vowel signs), and two
 *   visually identical answers must never be judged unequal for encoding
 *   reasons.
 * - ZWJ/ZWNJ are typing artifacts on some keyboards; they are stripped
 *   before comparison rather than counted as errors.
 * - Whitespace is collapsed; leading and trailing space is not a mistake.
 * - Everything else IS the answer: hasanta, vowel signs, and conjunct
 *   composition are exactly what the learner is being asked to produce, so
 *   the grader never "fuzzes" them away. Kindness lives in the diff, which
 *   names the first differing cluster so feedback can teach, not in silently
 *   accepting wrong script.
 */

export interface ScribeVerdict {
  pass: boolean
  /** Grapheme-cluster count of the expected answer. */
  expectedClusters: number
  /** Index of the first differing cluster, or -1 when equal/pass. */
  firstDiff: number
  /** The expected and received clusters at the first difference, for teaching. */
  expectedAt?: string
  receivedAt?: string
}

const strip = (s: string) =>
  s
    .normalize('NFC')
    .replace(/[‌‍]/g, '') // ZWNJ, ZWJ typing artifacts
    .replace(/\s+/g, ' ')
    .trim()

/** Split into grapheme clusters so feedback points at what a reader sees. */
export function clusters(s: string, locale = 'bn'): string[] {
  const seg = new Intl.Segmenter(locale, { granularity: 'grapheme' })
  return Array.from(seg.segment(s), (x) => x.segment)
}

export function gradeScribe(expected: string, received: string, locale = 'bn'): ScribeVerdict {
  const e = strip(expected)
  const r = strip(received)
  const ec = clusters(e, locale)
  if (e === r) return { pass: true, expectedClusters: ec.length, firstDiff: -1 }
  const rc = clusters(r, locale)
  let i = 0
  while (i < ec.length && i < rc.length && ec[i] === rc[i]) i++
  return {
    pass: false,
    expectedClusters: ec.length,
    firstDiff: i,
    expectedAt: ec[i] ?? '(end)',
    receivedAt: rc[i] ?? '(end)',
  }
}
