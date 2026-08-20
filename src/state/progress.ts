/**
 * The lang-progress store — everything a learner earns, in one versioned
 * localStorage key (07-ARCHITECTURE §6.1, the siam-progress pattern).
 *
 * Laws encoded here:
 * - Light is earned: a star lights only through a graded production, and the
 *   lighting always carries its verification class (law 6 — machine, listener
 *   and self are distinct and never averaged).
 * - Wavering is honest SRS decay, never punishment: it is DERIVED from review
 *   timestamps, never stored, and nothing here ever unlights a star or lowers
 *   one on a missed or failed review.
 * - Assays only raise or confirm placement (01 §2); `confirmAxis` clamps so a
 *   confirmation can never land below what the learner already claimed.
 * - State is keyed per track (08 §F4): every per-track map keys by track id
 *   first, so leaving one track never touches another.
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Compass, SkillAxis, SkillLevel, Verification } from '@content/types'

/* ── Shapes ──────────────────────────────────────────────────────────── */

export interface CompassState {
  /** What the learner claimed at placement. */
  selfReport: Compass
  /** Levels an assay confirmed or raised, per axis. */
  confirmed: Partial<Record<SkillAxis, SkillLevel>>
  /** Which axes were actually verified by an assay, as distinct from claimed. */
  verified: SkillAxis[]
}

export interface SignedContract {
  /** The contract template this was generated from (binding id). */
  templateId: string
  /** Local calendar date, YYYY-MM-DD. A contract is dated or it is not one. */
  signedOn: string
  /** The promise lines exactly as shown at signing — the learner's copy. */
  promises: string[]
}

/**
 * A lit star. Unlit is simply absence — there is no "unlit" record to decay
 * into. Wavering is derived from lastReview + intervalDays by `starStatus`,
 * never stored, so it can never be punitive: a wavering star is still lit.
 */
export interface StarState {
  litAt: string
  /** The class of the grading that lit it. Required — no class, no light. */
  verification: Verification
  lastReview: string
  intervalDays: number
}

export type StarStatus = 'unlit' | 'lit' | 'wavering'

export interface NightCompletion {
  /** When the night was first completed. Re-sittings keep the original date. */
  completedAt: string
  /** Honest minutes actually spent, accumulated across sittings. */
  minutes: number
}

export interface ScoresheetItem {
  pass: boolean
  verification: Verification
}

export interface Scoresheet {
  kind: 'gate' | 'proof'
  recordedAt: string
  /** Per proof/gate item: pass or fail, and under which verification class. */
  items: Record<string, ScoresheetItem>
}

export interface LangSettings {
  reducedAudio: boolean
  listenerModeEnabled: boolean
}

/** The persisted data half of the store — what migrate receives and returns. */
export interface LangProgressData {
  /** trackId → compass. */
  compass: Record<string, CompassState>
  /** trackId → the dated contract. */
  contracts: Record<string, SignedContract>
  /** trackId → ledgerId → lit star. Absence means unlit. */
  stars: Record<string, Record<string, StarState>>
  /** trackId → nightId → completion. */
  nights: Record<string, Record<string, NightCompletion>>
  /** trackId → sheetId → gate/proof scoresheet. */
  sheets: Record<string, Record<string, Scoresheet>>
  settings: LangSettings
}

interface LangProgressState extends LangProgressData {
  setCompass: (trackId: string, selfReport: Compass) => void
  /** Assay outcome. Never lowers: the stored level is max(claimed, assayed). */
  confirmAxis: (trackId: string, axis: SkillAxis, level: SkillLevel) => void
  signContract: (trackId: string, templateId: string, promises: string[]) => void
  /** Light a star. Throws unless a real verification class is given. */
  lightStar: (trackId: string, ledgerId: string, verification: Verification) => void
  /**
   * An SRS review of a lit star. Pass grows the interval; fail resets it to
   * one day. Either way the star STAYS lit — wavering is a nudge, not a fine.
   */
  reviewStar: (trackId: string, ledgerId: string, pass: boolean) => void
  /** Record a finished night. Touches nights only — never any star. */
  completeNight: (trackId: string, nightId: string, minutes: number) => void
  recordScore: (
    trackId: string,
    sheetId: string,
    kind: 'gate' | 'proof',
    itemId: string,
    pass: boolean,
    verification: Verification
  ) => void
  setSettings: (patch: Partial<LangSettings>) => void
}

/* ── Verification guard (law 6) ──────────────────────────────────────── */

const VERIFICATIONS: readonly Verification[] = ['machine', 'listener', 'self']

function assertVerification(v: Verification): void {
  if (!VERIFICATIONS.includes(v)) {
    throw new Error(
      `A star lights only under a verification class (machine, listener, self); got "${String(v)}".`
    )
  }
}

/* ── SRS ladder ──────────────────────────────────────────────────────── */

/** Review intervals in days. Deliberately gentle; the cap is the last rung. */
const LADDER: readonly number[] = [1, 3, 7, 16, 35, 75]

function nextInterval(current: number): number {
  for (const step of LADDER) if (step > current) return step
  return LADDER[LADDER.length - 1]
}

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Derive a star's status. Unlit is absence; a star past its review due date
 * is wavering — still lit, still earned, just asking for a visit.
 */
export function starStatus(star: StarState | undefined, now: number = Date.now()): StarStatus {
  if (!star) return 'unlit'
  const due = Date.parse(star.lastReview) + star.intervalDays * DAY_MS
  return now >= due ? 'wavering' : 'lit'
}

/* ── Migration ───────────────────────────────────────────────────────── */

export function defaultSettings(): LangSettings {
  return { reducedAudio: false, listenerModeEnabled: false }
}

export function emptyData(): LangProgressData {
  return {
    compass: {},
    contracts: {},
    stars: {},
    nights: {},
    sheets: {},
    settings: defaultSettings(),
  }
}

/**
 * Versioned migration, the siam-progress pattern. Version 1 is the first
 * shape, so today this only has to be safe: anything missing or malformed
 * comes back as a complete, empty-but-valid state, and every future version
 * adds its step here.
 */
export function migrateLangProgress(persisted: unknown, _version: number): LangProgressData {
  const base = emptyData()
  if (!persisted || typeof persisted !== 'object') return base
  const s = persisted as Partial<LangProgressData>
  return {
    compass: s.compass && typeof s.compass === 'object' ? s.compass : base.compass,
    contracts: s.contracts && typeof s.contracts === 'object' ? s.contracts : base.contracts,
    stars: s.stars && typeof s.stars === 'object' ? s.stars : base.stars,
    nights: s.nights && typeof s.nights === 'object' ? s.nights : base.nights,
    sheets: s.sheets && typeof s.sheets === 'object' ? s.sheets : base.sheets,
    settings: { ...base.settings, ...(s.settings && typeof s.settings === 'object' ? s.settings : {}) },
  }
}

/* ── The store ───────────────────────────────────────────────────────── */

// Local calendar date (YYYY-MM-DD via en-CA), not UTC — a contract signed at
// 11pm should carry the date the learner saw on the wall.
const todayLocal = () => new Date().toLocaleDateString('en-CA')

export const useLangProgress = create<LangProgressState>()(
  persist(
    (set) => ({
      ...emptyData(),

      setCompass: (trackId, selfReport) =>
        set((s) => {
          const prev = s.compass[trackId]
          return {
            compass: {
              ...s.compass,
              [trackId]: {
                selfReport,
                confirmed: prev?.confirmed ?? {},
                verified: prev?.verified ?? [],
              },
            },
          }
        }),

      confirmAxis: (trackId, axis, level) =>
        set((s) => {
          const prev = s.compass[trackId]
          if (!prev) return s
          // Assays only raise or confirm placement, never lower it (01 §2).
          const floor = prev.confirmed[axis] ?? prev.selfReport[axis]
          const confirmedLevel = (level > floor ? level : floor) as SkillLevel
          return {
            compass: {
              ...s.compass,
              [trackId]: {
                ...prev,
                confirmed: { ...prev.confirmed, [axis]: confirmedLevel },
                verified: prev.verified.includes(axis) ? prev.verified : [...prev.verified, axis],
              },
            },
          }
        }),

      signContract: (trackId, templateId, promises) =>
        set((s) => ({
          contracts: {
            ...s.contracts,
            [trackId]: { templateId, signedOn: todayLocal(), promises: [...promises] },
          },
        })),

      lightStar: (trackId, ledgerId, verification) => {
        assertVerification(verification)
        set((s) => {
          const track = s.stars[trackId] ?? {}
          const now = new Date().toISOString()
          const prev = track[ledgerId]
          const star: StarState = prev
            ? // Re-lighting is a successful review: keep the original litAt,
              // record the new grading's class, grow the interval.
              {
                ...prev,
                verification,
                lastReview: now,
                intervalDays: nextInterval(prev.intervalDays),
              }
            : { litAt: now, verification, lastReview: now, intervalDays: LADDER[0] }
          return { stars: { ...s.stars, [trackId]: { ...track, [ledgerId]: star } } }
        })
      },

      reviewStar: (trackId, ledgerId, pass) =>
        set((s) => {
          const track = s.stars[trackId]
          const star = track?.[ledgerId]
          if (!star) return s
          // Never punitive: fail resets the rhythm, never the light.
          const updated: StarState = {
            ...star,
            lastReview: new Date().toISOString(),
            intervalDays: pass ? nextInterval(star.intervalDays) : LADDER[0],
          }
          return { stars: { ...s.stars, [trackId]: { ...track, [ledgerId]: updated } } }
        }),

      completeNight: (trackId, nightId, minutes) =>
        set((s) => {
          const track = s.nights[trackId] ?? {}
          const prev = track[nightId]
          const completion: NightCompletion = prev
            ? { completedAt: prev.completedAt, minutes: prev.minutes + minutes }
            : { completedAt: new Date().toISOString(), minutes }
          return { nights: { ...s.nights, [trackId]: { ...track, [nightId]: completion } } }
        }),

      recordScore: (trackId, sheetId, kind, itemId, pass, verification) => {
        assertVerification(verification)
        set((s) => {
          const track = s.sheets[trackId] ?? {}
          const sheet = track[sheetId] ?? {
            kind,
            recordedAt: new Date().toISOString(),
            items: {},
          }
          return {
            sheets: {
              ...s.sheets,
              [trackId]: {
                ...track,
                [sheetId]: { ...sheet, items: { ...sheet.items, [itemId]: { pass, verification } } },
              },
            },
          }
        })
      },

      setSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
    }),
    {
      name: 'lang-progress',
      version: 1,
      migrate: (persisted, version) => migrateLangProgress(persisted, version) as LangProgressState,
    }
  )
)
