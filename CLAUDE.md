# The Caravanserai — repo brain

languages.siamacademy.org. Four scripts, thirty nights, thirty honest minutes.
This repo is the sibling of SiamAcademy and inherits its discipline wholesale.
Read this before touching anything.

## What this is

A free, local-first language learning app. Four tracks: Bangla ("The Letter
Home"), Arabic ("The Meaning Bridge"), Hebrew ("The Twenty-Two"), Turkish
("The Harmony Road"). No backend, no accounts, no personal-data tracking.
React 19 + Vite + TypeScript, static to GitHub Pages at
languages.siamacademy.org.

**The specs are law.** They live in the parent repo at
`SiamAcademy/docs/proposals/languages/` (00-PRINCIPLES is the constitution,
01-PRODUCT-SPEC the heart, 02–05 the tracks, 07-ARCHITECTURE the binding
technical decisions, 09-THE-LONG-ROAD the effectiveness ideas and the Roads).
When this file and a spec disagree, the spec wins; when specs disagree,
00 then 01 win.

## The laws (inherited, then extended)

1. **A claim is worth what its check is worth.** Every promise has a named
   check. The guard suite ships BEFORE content — that ordering is the lesson
   of the parent repo's fifty broken answer keys.
2. **Honest promises only.** Never "80% fluency in 30 days" as a flat claim;
   the promise is measured coverage of a published Frequency Ledger, verified
   by the Day-30 Proof against a dated personal contract. Never "free
   forever" — free today.
3. **Light is earned.** Stars light only for graded production. Wavering is
   honest SRS decay, never punishment. No streaks-guilt, no gems, no leagues.
4. **Wrong answers teach.** Every distractor is a registry misconception with
   a reply that names it and gives the correct model. "Correct!"/"Wrong." is
   a failure.
5. **The scripts are the core competency.** Bengali conjuncts, Arabic
   harakat, Hebrew niqqud must render shaped and correct (`check:shaping`);
   RTL layout holds at 360px (`check:rtl-layout`). A language app that
   mangles its own script is dead on arrival.
6. **Verification classes are honest.** machine-verified, human-verified
   (the Listener), and self-attested are distinct in the ledger and reported
   separately on every scoresheet. Recognizer doubt never fails a learner.
7. **Voice**: plain, warm, short sentences. No em-dashes in learner-facing
   copy. No emoji. Whimsical without kitsch.
8. **Design**: the Midnight Atelier tokens are vendored verbatim in
   `src/styles/tokens.css` and guarded by `check:tokens` in two layers: the
   committed lock (`src/styles/tokens.lock`, sha256) everywhere, and a
   byte-diff against the parent's canonical copy wherever it is reachable —
   the sibling checkout on dev machines, or CI if a `TOKENS_SOURCE_TOKEN`
   secret is ever added (the parent repo is private, so anonymous CI cannot
   fetch it). Re-vendoring means updating file and lock in the same commit.
   Additions live in `tokens-lang.css` and never redefine an
   inherited token. The design language is The Scribe's Road
   (`SiamAcademy/experiments/caravanserai/c-scribe.html`): desert night,
   letterform constellations, the illuminated page as the content surface.
   The chrome ban applies: no uniform rounded-rect single-colour 1px borders.

## Phase discipline

We are in **Phase 1** (07-ARCHITECTURE §9): the Bangla track only, no ASR.
The Scribe, the Ear, the Bridge and own-voice dictation carry it; speaking
beats are compare-and-confirm and the contract says so. Do not add recognizer
code paths in Phase 1; do not author content against an unmeasured recognizer.

**The Deeper Night phase (current).** Three decided product changes, all
under guard:

- **A night is ONE HONEST HOUR** (walkable as two sittings; resume exists).
  `check:nights` holds teaching (non-gate) nights to 55–65 claimed minutes
  and every claim to [0.65x, 1.5x] of the floor model; `validate:content`
  holds all nights to a 50–75 sanity band. The 30-minute nights 1–7 fail
  these bands BY DESIGN until the rewrite wave lands.
- **The Deeper Night mechanics**: bench, gauntlet, ladder, errorhunt,
  recall, reply (`content/types.ts`, pinned shapes). Two composition laws:
  nights 2+ open old ink before new (a recall block before any specimen,
  "Yesterday's Ink"), and nights 2+ close with exactly one reply block as
  the final production beat. Both enforced by `check:nights`.
- **Bridges** are cross-script memory HOOKS on letters, never history
  claims, and are compass-aware: `requires` gates rendering on the
  learner's declared `carries` flags (progress store v3: `carries`,
  `replyLines`, `ladderBaselines`; gate selector `bridgesVisible`; both
  carry flags default false and are only ever set by the learner's own
  answer). `validate:content` lints bridge structure and voice; a
  'contrast' bridge must name both glyphs in its note.

## Run it

```
npm install
npm run dev
npm run typecheck && npm test && npm run validate:content   # fast loop
```

Guard suite (CI runs all; the site does not deploy unless green):
typecheck · test · validate:content · check:tokens · check:ledger ·
check:nights · check:anchors · check:contract · check:assay ·
check:audio-ledger · check:scribe-keys · check:shaping · build ·
check:rtl-layout · check:surfaces

The three newest: `check:nights` (every night substantial, specimened,
honestly timed against the hour model, recall-before-specimen and the
closing reply on nights 2+, gates cover what they guard), `check:anchors`
(every hash href is a real route under the HashRouter; every `lang="bn"`
element also carries `translate="no"`), `check:surfaces` (built app in
headless Chrome at 1440/360: WCAG 4.5:1 label contrast against the true
background, one page background across routes, 40px tap targets on the
compass, distinct titles). `validate:content` also certifies the Deeper
Night payloads structurally (bench sorts compose their target, gauntlet
rounds teach, ladder and errorhunt resolve to the ledger, reply frames
exist) and lints bridges (legal `requires`, voice-law notes, contrast
bridges name both glyphs).

`check:audio-ledger` runs in inventory mode until human audio is recorded:
nights may declare `audioPending: true`, which the check reports loudly and
allows; a lemma with no audio and no declaration fails. Recording real Bangla
audio is a human task (the founder and family) and is tracked as such.

## How to contribute

Same turnstile as the parent: `master` is protected, branches are open,
PR + green CI auto-squash-merges and deploys. CI is the reviewer.
