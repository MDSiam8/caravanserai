/**
 * The Caravanserai content schema — the contract every guard enforces.
 *
 * Content is data under contract (Principle 4): tracks, nights, ledgers,
 * mechanics and misconceptions are all data conforming to these types, and
 * the guard suite certifies the covenant at build time. Ids are binding;
 * renaming one breaks contracts downstream.
 *
 * Phase 1 scope (07-ARCHITECTURE §9): the Bangla track, no ASR. Types for
 * later phases exist only where they cost nothing; no recognizer fields.
 */

/* ── Verification classes (law 6): honest and never averaged ─────────── */
export type Verification = 'machine' | 'listener' | 'self'

/* ── The Skill Compass ───────────────────────────────────────────────── */
export type SkillAxis = 'listen' | 'speak' | 'read' | 'write' | 'understand'
/** 0 none … 4 native-comfortable. */
export type SkillLevel = 0 | 1 | 2 | 3 | 4
export type Compass = Record<SkillAxis, SkillLevel>

/**
 * A two-minute verification of one claimed skill. Assays only ever raise or
 * confirm placement, never punish (01 §2); `check:assay` enforces that no
 * assay outcome maps to a placement below the no-claim default.
 */
export interface AssaySpec {
  id: string
  axis: SkillAxis
  /** Which self-reported levels trigger this assay. */
  forLevels: SkillLevel[]
  intro: string
  items: AssayItem[]
}
export interface AssayItem {
  id: string
  kind: 'ear' | 'scribe' | 'decoder' | 'meaning'
  prompt: string
  /** Item payload, mechanic-shaped; see the mechanic types below. */
  payload: EarPayload | ScribePayload | DecoderPayload | MeaningPayload
}

/* ── The Frequency Ledger ────────────────────────────────────────────── */
/**
 * The exact list of what a track promises. `check:ledger` proves every entry
 * is taught in some night, reviewed after teaching, and examinable by the
 * Proof bank. No promised item may silently vanish.
 */
export interface LedgerEntry {
  id: string
  /** The item in its script, NFC-normalized. */
  text: string
  /** Romanization for UI affordances; never a teaching crutch without a fade. */
  roman: string
  gloss: string
  kind: 'letter' | 'sign' | 'conjunct' | 'numeral' | 'word' | 'phrase'
  /**
   * The Anchor Law (09 §8): every entry names what it is tethered to.
   * 'spoken' = the learner's own fluent speech (heritage profile);
   * 'prior' = an earlier ledger id; 'cognate'/'loan' carry the source;
   * 'image' is the weakest and flagged by the ledger lint statistics.
   */
  anchor:
    | { type: 'spoken' }
    | { type: 'prior'; id: string }
    | { type: 'cognate' | 'loan'; source: string; note?: string }
    | { type: 'image'; asset: string }
  /** Nights are 1-based. Set by the syllabus; verified by check:ledger. */
  taughtNight: number
  /** Audio asset id, or declared-pending (check:audio-ledger inventory mode). */
  audio: string | { pending: true }
}

/* ── Misconceptions (law 4) ──────────────────────────────────────────── */
export interface Misconception {
  /** e.g. 'bn.inherent-vowel', 'bn.sh-family' — track-prefixed, binding. */
  id: string
  name: string
  /** The teaching reply: names the confusion, gives the correct model. */
  reply: string
}

/* ── Mechanic payloads (Phase 1 set: Ear, Scribe, Decoder, Bridge) ───── */

/** The Ear, literacy profile: hear a known word, choose which spelling. */
export interface EarPayload {
  kind: 'ear'
  audio: string | { pending: true }
  options: { text: string; correct?: true; misconceptionId?: string; feedback: string }[]
}

/**
 * The Scribe: trace → copy → dictation, scaffold fading across a night's
 * practices. Grading is script-aware (NFC normalization, conjunct-aware);
 * `check:scribe-keys` proves every reference passes its own grader and no
 * starter passes untouched.
 */
export interface ScribePayload {
  kind: 'scribe'
  mode: 'trace' | 'copy' | 'dictation'
  /** The reference answer in script, NFC. */
  target: string
  /** For dictation: the audio prompt. For trace/copy: the model shown. */
  prompt: string | { audio: string | { pending: true } }
  hints: [string, string, string]
}

/** The Decoder: timed read-aloud against the learner's own baseline. */
export interface DecoderPayload {
  kind: 'decoder'
  /** Text to read, composed only of taught ledger ids (Street-Test lint). */
  text: string
  ledgerIds: string[]
  /** Speaking is compare-and-confirm in Phase 1; verification is 'self' or 'listener'. */
  verify: Exclude<Verification, 'machine'>[]
}

/** The Bridge / meaning check: known anchor → new sense. */
export interface MeaningPayload {
  kind: 'meaning'
  prompt: string
  options: { text: string; correct?: true; misconceptionId?: string; feedback: string }[]
}

export type MechanicPayload = EarPayload | ScribePayload | DecoderPayload | MeaningPayload

/* ── Nights and beats ────────────────────────────────────────────────── */
export type BeatName = 'spark' | 'learn' | 'checkpoint' | 'practice' | 'challenge' | 'apply' | 'echo'

export interface NightBlock {
  id: string
  beat: BeatName
  /** Production or recognition, for the Production Ratio lint (09 §1). */
  mode: 'production' | 'recognition' | 'exposition'
  /** Estimated honest minutes; the night's card publishes the sum. */
  minutes: number
  title: string
  prose?: string
  mechanic?: MechanicPayload
}

export interface Night {
  /** e.g. 'bn-n01' … 'bn-n30'. Binding. */
  id: string
  index: number
  title: string
  /** One-line syllabus promise, straight from 02-TRACK-BANGLA's table. */
  promise: string
  isGate: boolean
  /** Ledger ids introduced this night (check:ledger cross-references). */
  introduces: string[]
  /** Declared production-ratio exception (visible in lint output, never silent). */
  ratioException?: { reason: string }
  audioPending?: boolean
  blocks: NightBlock[]
}

/* ── Tracks and contracts ────────────────────────────────────────────── */
export interface Track {
  /** 'bn' | 'ar' | 'he' | 'tr' — binding. */
  id: string
  title: string
  /** e.g. "The Letter Home" */
  road: string
  script: 'bengali' | 'arabic' | 'hebrew' | 'latin'
  dir: 'ltr' | 'rtl'
  ledger: LedgerEntry[]
  misconceptions: Misconception[]
  nights: Night[]
  /**
   * Contract templates per compass profile band. `check:contract` proves
   * every promised line maps to Proof items that can examine it.
   */
  contracts: ContractTemplate[]
  proofBank: ProofItem[]
  /** Placement assays for this track's compass claims (check:assay). */
  assays?: AssaySpec[]
}

export interface ContractTemplate {
  id: string
  /** Which compass profiles this contract fits (matched by predicate data). */
  fits: { axis: SkillAxis; min?: SkillLevel; max?: SkillLevel }[]
  /** Plain-language promises; each names the Proof items that verify it. */
  promises: { text: string; provedBy: string[] }[]
  /** What this contract explicitly does NOT promise (honesty, 01 §1.3). */
  limits: string[]
}

export interface ProofItem {
  id: string
  kind: 'ear' | 'scribe' | 'decoder' | 'meaning'
  /** Ledger ids this item samples. */
  samples: string[]
  payload: MechanicPayload
  /** Verification classes this item can be graded under, Phase-1-honest. */
  verify: Verification[]
}
