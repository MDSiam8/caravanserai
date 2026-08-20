import { describe, it, expect } from 'vitest'
import { gradeScribe, clusters } from './scribe'

/**
 * The Scribe grader is the one place script answers are judged, so its
 * contract is pinned here: encoding-tolerant, artifact-tolerant,
 * content-strict.
 */
describe('gradeScribe', () => {
  it('passes the identical answer', () => {
    expect(gradeScribe('চিঠি', 'চিঠি').pass).toBe(true)
  })

  it('is encoding-tolerant: NFD spelling of the same text passes', () => {
    const composed = 'কো' // KA + O-KAR (composed form)
    const decomposed = composed.normalize('NFD')
    expect(decomposed).not.toBe(composed)
    expect(gradeScribe(composed, decomposed).pass).toBe(true)
  })

  it('tolerates ZWJ/ZWNJ typing artifacts and stray whitespace', () => {
    expect(gradeScribe('ক্ষ', 'ক‍্ষ').pass).toBe(true)
    expect(gradeScribe('আমি ভাত খাই', '  আমি   ভাত খাই ').pass).toBe(true)
  })

  it('is content-strict: a missing vowel sign fails', () => {
    const v = gradeScribe('চিঠি', 'চঠি')
    expect(v.pass).toBe(false)
    expect(v.firstDiff).toBe(0)
  })

  it('is content-strict: hasanta versus conjunct is a real difference', () => {
    // ক্ষ (conjunct) vs ক ষ (two letters, no joining)
    expect(gradeScribe('ক্ষ', 'কষ').pass).toBe(false)
  })

  it('names the first differing cluster so feedback can teach', () => {
    const v = gradeScribe('বাংলা', 'বাঙলা')
    expect(v.pass).toBe(false)
    expect(v.expectedAt).toBeTruthy()
    expect(v.receivedAt).toBeTruthy()
    expect(v.expectedAt).not.toBe(v.receivedAt)
  })

  it('a truncated answer fails (the vacuous-key trap)', () => {
    expect(gradeScribe('বাংলা', 'বাংল').pass).toBe(false)
  })
})

describe('clusters', () => {
  it('counts what a reader sees, not codepoints', () => {
    // চিঠি = 4 codepoints beyond ASCII but 2 visual clusters (চি ঠি)
    expect(clusters('চিঠি').length).toBe(2)
    expect(clusters('ক্ষ').length).toBe(1) // one conjunct cluster
  })
})
