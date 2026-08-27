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
import type { Bridge, Compass, SkillAxis, SkillLevel, Verification } from '@content/types'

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
  /**
   * Earlier signings for this track, oldest first. A learner who walks the
   * compass again signs a NEW dated contract; the one it replaces is kept
   * here as a record, never silently discarded. Appended optional field —
   * absent on every contract signed before re-walking existed.
   */
  archived?: { templateId: string; signedOn: string; promises: string[] }[]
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
  /**
   * Blocks the learner deferred in the MOST RECENT sitting (no microphone,
   * no privacy, no voice). A deferred night is honest about being partial;
   * a later sitting that defers nothing clears this.
   */
  deferredBlockIds?: string[]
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

/**
 * What the learner declared they already carry: script knowledge from another
 * life. Both are ASKED at the compass — latinCursive too, never assumed from
 * locale or anything else. Bridges gate on these flags via `bridgesVisible`.
 */
export interface Carries {
  arabicScript: boolean
  latinCursive: boolean
}

/** One line the learner composed in a reply beat — their own letter home. */
export interface ReplyLine {
  nightId: string
  text: string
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
  /** Declared cross-script knowledge. Global, not per track: a learner who
   * reads Arabic script reads it on every road. Both default false. */
  carries: Carries
  /** trackId → the learner's composed reply lines, oldest first. */
  replyLines: Record<string, ReplyLine[]>
  /** `trackId:blockId` → the learner's first measured ladder seconds. The
   * only rival on a ladder is yesterday's you; the baseline is that you. */
  ladderBaselines: Record<string, number>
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
  /**
   * Record a finished night. Touches nights only — never any star. The
   * optional deferredBlockIds names the blocks this sitting set aside;
   * omitted or empty means the sitting deferred nothing, which clears any
   * deferral from an earlier sitting.
   */
  completeNight: (trackId: string, nightId: string, minutes: number, deferredBlockIds?: string[]) => void
  recordScore: (
    trackId: string,
    sheetId: string,
    kind: 'gate' | 'proof',
    itemId: string,
    pass: boolean,
    verification: Verification
  ) => void
  /** Declare (or amend) carried script knowledge. Merges; never assumes. */
  setCarries: (carries: Partial<Carries>) => void
  /** Keep a line the learner composed in a reply beat, appended in order. */
  addReplyLine: (trackId: string, nightId: string, text: string) => void
  /**
   * Record a ladder timing under `trackId:blockId`. The FIRST timing is the
   * baseline and keeps: later sittings race it, they never replace it.
   */
  setLadderBaseline: (trackId: string, blockId: string, seconds: number) => void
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

/**
 * Strength order for re-lighting (law 6): machine grading outranks a
 * listener, a listener outranks self-attestation. A star keeps the
 * STRONGEST class it has ever earned — a machine-graded star reviewed later
 * by self-attestation stays machine-graded; the schedule still updates.
 */
const CLASS_RANK: Record<Verification, number> = { machine: 3, listener: 2, self: 1 }

export function strongerVerification(a: Verification, b: Verification): Verification {
  return CLASS_RANK[b] > CLASS_RANK[a] ? b : a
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

/* ── Bridges gate ────────────────────────────────────────────────────── */

/**
 * Whether a bridge may render for this learner. 'none' renders for everyone;
 * the script-specific bridges render only for a learner who DECLARED that
 * script at the compass. A bridge for a script you cannot read is not a hook,
 * it is noise — so absence of the flag hides it, always.
 */
export function bridgesVisible(bridge: Pick<Bridge, 'requires'>, carries: Carries): boolean {
  if (bridge.requires === 'none') return true
  if (bridge.requires === 'arabic-script') return carries.arabicScript
  return carries.latinCursive
}

/* ── Migration ───────────────────────────────────────────────────────── */

export function emptyCarries(): Carries {
  return { arabicScript: false, latinCursive: false }
}

export function emptyData(): LangProgressData {
  return {
    compass: {},
    contracts: {},
    stars: {},
    nights: {},
    sheets: {},
    carries: emptyCarries(),
    replyLines: {},
    ladderBaselines: {},
  }
}

/**
 * Versioned migration, the siam-progress pattern. Anything missing or
 * malformed comes back as a complete, empty-but-valid state.
 *
 * v1 → v2: the settings block (reducedAudio, listenerModeEnabled) is
 * dropped. No component ever read those keys; dead schema invites drift.
 * Rebuilding from known keys drops settings for every past version, so the
 * version number only documents the history.
 *
 * v2 → v3: three keys appear — `carries` (declared cross-script knowledge,
 * both flags default FALSE: never assumed, only ever set by the learner's
 * own answer at the compass), `replyLines`, and `ladderBaselines`. All v2
 * earned state survives byte for byte. A malformed carries object comes
 * back as the honest default, never as a guessed true.
 */
export function migrateLangProgress(persisted: unknown, _version: number): LangProgressData {
  const base = emptyData()
  if (!persisted || typeof persisted !== 'object') return base
  const s = persisted as Partial<LangProgressData>
  const rawCarries = s.carries as Partial<Carries> | undefined
  return {
    compass: s.compass && typeof s.compass === 'object' ? s.compass : base.compass,
    contracts: s.contracts && typeof s.contracts === 'object' ? s.contracts : base.contracts,
    stars: s.stars && typeof s.stars === 'object' ? s.stars : base.stars,
    nights: s.nights && typeof s.nights === 'object' ? s.nights : base.nights,
    sheets: s.sheets && typeof s.sheets === 'object' ? s.sheets : base.sheets,
    carries: {
      arabicScript: rawCarries?.arabicScript === true,
      latinCursive: rawCarries?.latinCursive === true,
    },
    replyLines: s.replyLines && typeof s.replyLines === 'object' ? s.replyLines : base.replyLines,
    ladderBaselines:
      s.ladderBaselines && typeof s.ladderBaselines === 'object'
        ? s.ladderBaselines
        : base.ladderBaselines,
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
        set((s) => {
          const next: SignedContract = { templateId, signedOn: todayLocal(), promises: [...promises] }
          // Re-signing archives the standing contract (oldest first) instead
          // of overwriting it: a contract is a dated record, and records keep.
          const prev = s.contracts[trackId]
          if (prev) {
            const { archived, ...core } = prev
            next.archived = [...(archived ?? []), core]
          }
          return { contracts: { ...s.contracts, [trackId]: next } }
        }),

      lightStar: (trackId, ledgerId, verification) => {
        assertVerification(verification)
        set((s) => {
          const track = s.stars[trackId] ?? {}
          const now = new Date().toISOString()
          const prev = track[ledgerId]
          const star: StarState = prev
            ? // Re-lighting is a successful review: keep the original litAt,
              // keep the strongest class ever earned, grow the interval.
              {
                ...prev,
                verification: strongerVerification(prev.verification, verification),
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

      completeNight: (trackId, nightId, minutes, deferredBlockIds) =>
        set((s) => {
          const track = s.nights[trackId] ?? {}
          const prev = track[nightId]
          const completion: NightCompletion = prev
            ? { completedAt: prev.completedAt, minutes: prev.minutes + minutes }
            : { completedAt: new Date().toISOString(), minutes }
          // This sitting's deferrals replace the record's: a re-sitting that
          // deferred nothing leaves an honest, fully complete night behind.
          if (deferredBlockIds && deferredBlockIds.length > 0)
            completion.deferredBlockIds = [...deferredBlockIds]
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

      setCarries: (carries) =>
        set((s) => ({
          carries: {
            arabicScript: carries.arabicScript ?? s.carries.arabicScript,
            latinCursive: carries.latinCursive ?? s.carries.latinCursive,
          },
        })),

      addReplyLine: (trackId, nightId, text) =>
        set((s) => ({
          replyLines: {
            ...s.replyLines,
            [trackId]: [...(s.replyLines[trackId] ?? []), { nightId, text }],
          },
        })),

      setLadderBaseline: (trackId, blockId, seconds) =>
        set((s) => {
          const key = `${trackId}:${blockId}`
          // The first timing is the baseline and keeps. Racing yesterday's
          // you only means something if yesterday's you stays on record.
          if (key in s.ladderBaselines) return s
          return { ladderBaselines: { ...s.ladderBaselines, [key]: seconds } }
        }),
    }),
    {
      name: 'lang-progress',
      version: 3,
      migrate: (persisted, version) => migrateLangProgress(persisted, version) as LangProgressState,
    }
  )
)
