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

/* ── Audio references ────────────────────────────────────────────────── */
/**
 * Every place mechanic or ledger audio is named uses this union:
 * - a string: a shipped asset id (played from `audio/<id>.mp3`);
 * - `{ pending: true }`: declared-pending human recording, reported loudly
 *   by check:audio-ledger and shown honestly in the UI;
 * - `{ seed: id }`: the learner's OWN recording, stored in IndexedDB under
 *   that id by a Recorder block. If it is absent (never recorded, or the
 *   store was evicted) the UI shows the same honest pending-style note.
 *
 * The `?: undefined` markers keep the two object arms a plain discriminated
 * union for existing `a.pending` narrowing (scripts and components already
 * written against the two-arm union keep typechecking unchanged). The set
 * of legal VALUES is exactly string | { pending: true } | { seed: string }.
 */
export type AudioRef =
  | string
  | { pending: true; seed?: undefined }
  | { seed: string; pending?: undefined }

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

/* ── Bridges (cross-script memory hooks) ─────────────────────────────── */
/**
 * A bridge is a memory HOOK, never a history claim: "tilt a cursive m and
 * you have ম's belly" helps the hand remember; it says nothing about where
 * the letter came from. Bridges are compass-aware: `requires` names the
 * script knowledge a learner must have declared (the `carries` flags in the
 * progress store) before this bridge renders. 'none' renders for everyone.
 * A 'contrast' bridge separates look-alikes and must name both glyphs it
 * contrasts in its note (validate:content enforces this).
 */
export interface Bridge {
  requires: 'none' | 'latin-cursive' | 'arabic-script'
  kind: 'looks-like' | 'sounds-like' | 'contrast'
  note: string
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
  /** Audio asset id, declared-pending, or a learner-seeded recording. */
  audio: AudioRef
  /** Cross-script memory hooks; rendered only when the compass allows. */
  bridges?: Bridge[]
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
  audio: AudioRef
  options: { text: string; correct?: true; misconceptionId?: string; feedback: string }[]
  /**
   * Optional honest clock. The countdown is visible; running out never
   * fails the learner, it only marks the result overtime.
   */
  timed?: { seconds: number }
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
  prompt: string | { audio: AudioRef }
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
  /** Optional honest clock; see EarPayload.timed. */
  timed?: { seconds: number }
}

/** The Bridge / meaning check: known anchor → new sense. */
export interface MeaningPayload {
  kind: 'meaning'
  prompt: string
  options: { text: string; correct?: true; misconceptionId?: string; feedback: string }[]
}

/**
 * The Recorder: capture the learner's own voice into IndexedDB under
 * `saveAs`, where a later `{ seed: saveAs }` audio reference replays it.
 * A missing or refused microphone shows `skipNote` and moves on with
 * saved: false. Hardware never fails a learner.
 */
export interface RecordPayload {
  kind: 'record'
  prompt: string
  saveAs: string
  skipNote: string
}

/** A review sitting: up to `count` of the most wavering stars, revisited. */
export interface ReviewPayload {
  kind: 'review'
  count: number
  intro: string
}

/* ── Deeper Night mechanics (the Observatory set) ────────────────────── */

/**
 * The brass punch bench: build the target from sorted pieces. 'assemble'
 * shows the model; 'forge' works from prompt alone. `sorts` are the trays of
 * pieces on the bench; validate:content proves they can actually compose
 * every grapheme cluster of the target.
 */
export interface BenchPayload {
  kind: 'bench'
  mode: 'assemble' | 'forge'
  target: string
  sorts: string[]
  prompt: string | AudioRef
  hints: [string, string, string]
}

/**
 * The gauntlet: a run of quick rounds under one honest, visible window per
 * round. Running out never fails the learner; it marks the round overtime.
 * Every option carries teaching feedback, like every MCQ in the house.
 */
export interface GauntletPayload {
  kind: 'gauntlet'
  windowSeconds: number
  rounds: {
    prompt: string
    options: { text: string; correct?: true; misconceptionId?: string; feedback: string }[]
  }[]
}

/**
 * The ladder: re-read a known text against your own earlier time. The
 * baseline lives in the progress store (ladderBaselines); the only rival is
 * yesterday's you.
 */
export interface LadderPayload {
  kind: 'ladder'
  text: string
  ledgerIds: string[]
}

/** The error hunt: one word in the line is wrong; find it, name why. */
export interface ErrorHuntPayload {
  kind: 'errorhunt'
  words: string[]
  wrongIndex: number
  correctForm: string
  misconceptionId: string
  feedback: string
}

/** Yesterday's Ink: free recall of earlier targets before any new ink. */
export interface RecallPayload {
  kind: 'recall'
  targets: string[]
  prompt: string
}

/**
 * The reply: the night's closing production beat. The learner composes a
 * real line from frames; what they write is kept in the progress store
 * (replyLines) as their own growing letter home.
 */
export interface ReplyPayload {
  kind: 'reply'
  frames: { text: string; gloss: string }[]
  intro: string
}

export type MechanicPayload =
  | EarPayload
  | ScribePayload
  | DecoderPayload
  | MeaningPayload
  | RecordPayload
  | ReviewPayload
  | BenchPayload
  | GauntletPayload
  | LadderPayload
  | ErrorHuntPayload
  | RecallPayload
  | ReplyPayload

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
  /**
   * An illuminated letter specimen: one glyph shown large with its name,
   * anatomy notes and stroke narration. Presentation only; nothing grades
   * against it.
   */
  specimen?: { glyph: string; roman: string; name: string; anatomy: string; strokes: string[]; bridges?: Bridge[] }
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
