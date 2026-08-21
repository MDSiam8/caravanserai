# Bangla nights 1 to 7: the rewrite map

This is the shared ground truth for the four rewrite authors. Every list
below was extracted programmatically from the live content (a token-inventory
script over `content/bangla/index.ts`, cross-checked against the guard
output), not recalled from reading. The restructured content is proven
byte-identical to the pre-split track (JSON.stringify diff: 75,658 chars,
identical), so what this file describes is exactly what shipped.

## Where the content now lives

`content/bangla.ts` is dissolved. Each night is its own module:

| file | exports |
| --- | --- |
| `content/bangla/n01.ts` .. `n07.ts` | `{ night, ledger, misconceptions }` per night. `ledger` holds only the rows that night teaches; `misconceptions` only the entries first referenced by id that night. |
| `content/bangla/glyphs.ts` | `RRA`, `RRHA`, `YYA` (NFC nukta letters), `DC` (dotted circle), `BARI`, `pending`. All script constants; never inline a nukta codepoint. |
| `content/bangla/meta.ts` | `contracts`, `assays`, `proofBank`, plus `misconceptionsAhead`: the 12 registry entries no night references yet. |
| `content/bangla/index.ts` | assembles the Track. Ledger and nights concatenate in night order. Misconceptions are restored to the registry's canonical order there, because first-use order does not match registry order (`bn.inherent-vowel-is-a` is second in the registry but first referenced on night 4, after night 2's two entries). If your rewrite wires a road-ahead misconception into a night, move it from `meta.ts` into that night's module; `index.ts` keeps the order right either way. |

Misconception ownership today: night 2 has `bn.vowel-length-real` and
`bn.kar-order-visual`; night 4 has `bn.inherent-vowel-is-a`; every other
night has none; the other 12 sit in `meta.ts`.

## Two guards are already red on this content

The guard agent's strengthened checks fail on the shipped content itself
(verified identical failures against the pre-split HEAD content, so the
restructure changed nothing). The rewrite must clear both:

1. `check:ledger`, the Appearance Law: night 4 introduces `bn.l.o` (ও) but
   ও appears in no block of that night. Introduced means shown.
2. `validate:content`, the voice lint: four "simply" hits (night 7 spark
   prose; the replies of `bn.inherent-vowel-everywhere`,
   `bn.khanda-ta-letter`, `bn.chandrabindu-optional`) and "costume" five
   times track-wide where once is allowed (night 2 trace hint 3, night 4
   checkpoint feedback for the াম distractor, night 4 echo prose, and the
   replies of `bn.ro-one-shape` and `bn.khanda-ta-letter`).

## The class-wide indictments

These hold for every teaching night (1 to 6) unless a night's section says
otherwise. Per-night sections add the specifics.

- **Learn beat is one paragraph.** Every learn block is a single prose
  string. Ten letters or thirteen ledger entries get the same one paragraph
  that two words get. No per-letter treatment exists anywhere.
- **Letterforms are never taught.** No anatomy, no stroke narration, no
  "this letter is a loop that closes at the matra" walkthrough. The
  `specimen` block field the mechanics agent is adding has zero uses. Shape
  talk exists only as one-line trace hints.
- **No look-alike drills.** Visually confusable letters are never drilled
  as the point of a block. They surface only as one-off ear distractors
  (ব/প on night 3, ভ/ব on night 5, ড়/র on night 6). Nothing ever drills
  ক/ব/ত shape families, ি/ী, or ু/ূ as discrimination work.
- **Checkpoint has one question.** Every checkpoint beat is a single ear
  item with 2 or 3 options. Night 7's "timed run" is also one sample item,
  and no timing exists (`EarPayload.timed` is arriving with the mechanics
  work, unused so far).
- **Word famine.** 20 words total serve 44 letters and signs. Nights
  introduce 2 to 4 words each; night 4 teaches 13 script items and 3 words.
- **Epigram voice.** Sparks and echoes close on aphorisms ("That distance
  ... is the whole road", "the script starts paying rent", "The road just
  bends to fit you"). Charm without instruction; the spark rarely sets up a
  concrete task.
- **Keyboard-vs-penmanship hint mismatch.** Scribe trace is a real canvas,
  but copy and dictation are typed on a keyboard (`src/components/
  Scribe.tsx`: "Write it here, on the keyboard below or your own"). Copy
  and dictation hints still narrate pen strokes; a typist cannot "keep the
  matra unbroken."
- **Anchor-law misses.** The current anchors: 43 spoken, 21 prior, 0
  cognate/loan/image. The two named misses are in nights 1 and 4 below.
  Related: ঢ়, য and য় never appear inside any word in any night, only in
  the night 6 trace row.

---

## Night 1 · bn-n01 · The hidden vowel (30 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.a` | অ | | `bn.l.ma` | ম |
| `bn.l.ka` | ক | | `bn.l.ra` | র |
| `bn.l.ta` | ত | | `bn.w.mon` | মন |
| `bn.l.na` | ন | | `bn.w.kor` | কর |

### (b) Words used in blocks

- Ledger words: **মন** (check, copy, read, echo prose), **কর** (dict, read).
- Distractors: নম (non-word, reversal), মত (real word, glossed "opinion" in
  its feedback but never promised in the ledger).
- Letters appearing bare: অ ক ত ন ম র (trace); learn prose shows only
  ক ত ন ম র.

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n01-spark | spark | exposition | 3 | A real Bangla letter you cannot read yet, kept for night 30. |
| bn-n01-learn | learn | exposition | 6 | The inherent vowel; the five letters named in one paragraph. |
| bn-n01-check | checkpoint | recognition | 4 | One ear item: hear mon, pick মন over নম / মত. |
| bn-n01-trace | practice | production | 3 | Trace অ ক ত ন ম র. |
| bn-n01-copy | practice | production | 3 | Copy মন. |
| bn-n01-dict | practice | production | 3 | Dictation: কর. |
| bn-n01-read | challenge | production | 3 | Decoder: মন কর. |
| bn-n01-record | apply | production | 3 | Record the letter home. Prose only; **no mechanic wired**. |
| bn-n01-echo | echo | exposition | 2 | Say the inherent-vowel rule back. |

### (d) Indictments

- **Anchor-law miss, named in the audit:** অ (`bn.l.a`) is introduced
  tonight and never named in any prose. The learn paragraph teaches "the
  hidden vowel" and lists ক, ত, ন, ম, র; the only place অ exists is the
  trace target. The night's title vowel has no line of teaching.
- The apply beat promises the founding recording of the whole track and
  carries no mechanic. It must be wired to the Recorder
  (`RecordPayload`) when that lands.
- Word famine at its worst: two words for six letters. মত appears, is
  glossed, and is never taught.
- One-paragraph learn; one-question checkpoint; no look-alike work
  (ক/ত "share a curve" is one hint, not a drill); epigram spark ("That
  distance, from this page to that reading, is the whole road").
- Trace hints do narrate the pen honestly (trace is a canvas), but nothing
  teaches where a stroke starts beyond "start at the matra."

---

## Night 2 · bn-n02 · The vowel that walks ahead (31 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.aa` | আ | | `bn.w.nam` | নাম |
| `bn.s.aa-kar` | ◌া | | `bn.w.mama` | মামা |
| `bn.s.i-kar` | ◌ি | | `bn.w.am` | আম |
| `bn.s.ii-kar` | ◌ী | | `bn.w.nani` | নানি |

Misconceptions first referenced tonight: `bn.vowel-length-real`,
`bn.kar-order-visual` (both in the checkpoint).

### (b) Words used in blocks

- Ledger words: **নাম** (spark prose, copy, read), **মামা** (dict, read),
  **আম** (learn prose, read, apply), **নানি** (check, read).
- Non-ledger teaching forms: মা (learn prose and trace; the word ma is
  never a ledger entry), মি, মী (trace syllables).
- Distractors: নানী (dated spelling), নানই (illegal full-letter form).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n02-spark | spark | exposition | 2 | নাম is three shapes away. |
| bn-n02-learn | learn | exposition | 6 | Kars ride consonants; ি is written before, read after; ী is convention. |
| bn-n02-check | checkpoint | recognition | 4 | One ear item: নানি vs নানী vs নানই. |
| bn-n02-trace | practice | production | 3 | Trace মা মি মী. |
| bn-n02-copy | practice | production | 3 | Copy নাম. |
| bn-n02-dict | practice | production | 4 | Dictation: মামা. |
| bn-n02-read | challenge | production | 4 | Decoder: নাম মামা আম নানি. |
| bn-n02-apply | apply | production | 3 | Find a word in your night 1 recording; dictation আম. |
| bn-n02-echo | echo | exposition | 2 | Teach the position trap back. |

### (d) Indictments

- One paragraph carries four new script items and the night's central trap.
- One-question checkpoint for the trap the whole night is named after.
- No ি/ী look-alike drill; the pair exists only as one distractor.
- Keyboard-vs-penmanship: copy hints for নাম are stroke narration on a
  typed surface ("The aa stroke leans on ন. They share the top line").
- Word famine: four words; মা is used to teach the a-kar and never enters
  the ledger.
- Voice lint: trace hint 3 spends one of the track's "costume" budget
  ("Same sound as ি, different costume").
- The apply beat's "listen through your recording" flow has no mechanism:
  it is a plain dictation of আম with prose on top ({ seed } audio arrives
  with the mechanics work).

---

## Night 3 · bn-n03 · The everyday letters (31 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.pa` | প | | `bn.w.baba` | বাবা |
| `bn.l.ba` | ব | | `bn.w.dada` | দাদা |
| `bn.l.la` | ল | | `bn.w.kolom` | কলম |
| `bn.l.sa` | স | | `bn.w.gan` | গান |
| `bn.l.da` | দ | | | |
| `bn.l.ga` | গ | | | |

### (b) Words used in blocks

- Ledger words: **বাবা** (check, read, apply), **দাদা** (dict, read),
  **কলম** (copy, read), **গান** (read only), **মামা** (review, in a dict
  hint).
- Distractors: পাপা (voicing trap), বাব (truncation, non-word).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n03-spark | spark | exposition | 2 | "The floodgate night": the script starts paying rent. |
| bn-n03-learn | learn | exposition | 6 | Six letters in six sentences; স is sh except in clusters. |
| bn-n03-check | checkpoint | recognition | 4 | One ear item: বাবা vs পাপা vs বাব. |
| bn-n03-trace | practice | production | 3 | Trace প ব ল স দ গ. |
| bn-n03-copy | practice | production | 3 | Copy কলম. |
| bn-n03-dict | practice | production | 4 | Dictation: দাদা. |
| bn-n03-read | challenge | production | 4 | Decoder: বাবা দাদা কলম গান. |
| bn-n03-apply | apply | production | 3 | Dictation বাবা from your recording. |
| bn-n03-echo | echo | exposition | 2 | Teach back the স rule. |

### (d) Indictments

- The spark promises "dozens of daily words" and the night delivers four.
  The floodgate never opens: no bonus decodable-word list, nothing beyond
  the same four-word decoder line.
- One-paragraph learn for six letters; each letter gets one clause.
- One-question checkpoint; গান is introduced and only ever read, never
  produced.
- No look-alike drill where the taught set begs for one; the trace hints
  themselves name the contrasts ("প and গ open at the top. ব closes into a
  triangle") and then nothing drills them.
- Keyboard-vs-penmanship: the apply dictation hints describe drawing ("The
  voiced b: ব, closed like a triangle") on a typed surface.
- `bn.sho-by-ear` is the night's natural misconception (the স gloss and the
  echo are both about it) and is still unwired in `meta.ts`.

---

## Night 4 · bn-n04 · Vowels that stand alone (31 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.e` | এ | | `bn.s.u-kar` | ◌ু |
| `bn.l.i` | ই | | `bn.s.uu-kar` | ◌ূ |
| `bn.l.ii` | ঈ | | `bn.s.e-kar` | ◌ে |
| `bn.l.u` | উ | | `bn.s.oi-kar` | ◌ৈ |
| `bn.l.uu` | ঊ | | `bn.w.dui` | দুই |
| `bn.l.o` | ও | | `bn.w.she` | সে |
| | | | `bn.w.nodi` | নদী |

Misconception first referenced tonight: `bn.inherent-vowel-is-a` (in the
checkpoint's অম distractor).

### (b) Words used in blocks

- Ledger words: **আম** (review: learn prose, check, read), **নদী** (copy,
  read), **সে** (dict, read), **দুই** (read, apply).
- Trace syllables: মু মূ মে মৈ.
- Distractors: াম (illegal bare-sign form), অম (inherent-vowel trap).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n04-spark | spark | exposition | 2 | Every vowel owns two costumes. |
| bn-n04-learn | learn | exposition | 6 | The full kar rule, all pairs, in one paragraph. |
| bn-n04-check | checkpoint | recognition | 4 | One ear item: আম vs াম vs অম. |
| bn-n04-trace | practice | production | 3 | Trace মু মূ মে মৈ. |
| bn-n04-copy | practice | production | 3 | Copy নদী. |
| bn-n04-dict | practice | production | 4 | Dictation: সে. |
| bn-n04-read | challenge | production | 4 | Decoder: দুই সে নদী আম. |
| bn-n04-apply | apply | production | 3 | Dictation দুই from your recording. |
| bn-n04-echo | echo | exposition | 2 | Teach the two-costume rule back. |

### (d) Indictments

- **Anchor-law miss, named in the audit and now a red guard:** ও
  (`bn.l.o`) is introduced tonight and appears in zero blocks. Not in the
  learn prose (which names এ, ই, ঈ, উ, ঊ but not ও), not traced, not in
  any word. Its only appearance in the whole track is meta's
  `bn-proof-scribe-vowels` row. `check:ledger` fails on exactly this.
- Thirteen ledger entries, three words: the worst letters-to-words ratio of
  any night.
- One paragraph carries six independent vowels plus four kars plus the
  convention-pairs rule.
- One-question checkpoint; no ু/ূ or ে/ৈ discrimination drill (the ু/ূ
  distractor pair lives only in meta's proof bank, so a learner first meets
  it at the Proof).
- Voice lint: the "costume" metaphor is spent twice more here (the াম
  distractor feedback and the echo prose).
- Keyboard-vs-penmanship at its clearest: copy hint for নদী says "Keep the
  matra unbroken across all three shapes," which a keyboard cannot do or
  fail to do.

---

## Night 5 · bn-n05 · One breath, ten letters (31 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.kha` | খ | | `bn.l.cha` | ছ |
| `bn.l.gha` | ঘ | | `bn.l.ja` | জ |
| `bn.l.tha` | থ | | `bn.l.jha` | ঝ |
| `bn.l.dha` | ধ | | `bn.w.bhat` | ভাত |
| `bn.l.pha` | ফ | | `bn.w.cha` | চা |
| `bn.l.bha` | ভ | | `bn.w.mach` | মাছ |
| `bn.l.ca` | চ | | `bn.w.phol` | ফল |

### (b) Words used in blocks

- Ledger words: **ভাত** (check, read, apply), **মাছ** (copy, read),
  **চা** (dict, read), **ফল** (dict, read).
- Distractors: বাত (unglossed real word used as a plain-b trap), ভাথ
  (non-word).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n05-spark | spark | exposition | 2 | Palm to your mouth: feel aspiration before naming it. |
| bn-n05-learn | learn | exposition | 6 | Every plain consonant has a breathy twin; ten letters, one paragraph. |
| bn-n05-check | checkpoint | recognition | 4 | One ear item: ভাত vs বাত vs ভাথ. |
| bn-n05-trace | practice | production | 3 | Trace খ ঘ থ ধ ফ ভ চ ছ জ ঝ. |
| bn-n05-copy | practice | production | 3 | Copy মাছ. |
| bn-n05-dict | practice | production | 4 | Dictation: চা ফল. |
| bn-n05-read | challenge | production | 4 | Decoder: ভাত মাছ ফল চা. |
| bn-n05-apply | apply | production | 3 | Dictation ভাত from your recording. |
| bn-n05-echo | echo | exposition | 2 | Teach the breath rule with your palm. |

### (d) Indictments

- Ten letters, one paragraph, one checkpoint question. Six of the ten new
  letters (খ ঘ থ ধ জ ঝ) appear in no taught word this night (থ shows up
  only inside the non-word distractor ভাথ); only ভ, ছ, চ and ফ earn word
  duty.
- Four words for ten letters. The eating-table frame (bhat, mach, phol,
  cha) is good and goes nowhere: no sentence, no phrase.
- No breath-pair discrimination drill beyond the single ear item; the
  trace hint "say the pair aloud each time" is the only pair work.
- The spark is the best in the track (a concrete physical action), which
  makes the drop back to a one-paragraph learn sharper.
- Ten new shapes land at once and no block ever puts two of them side by
  side to compare; the only shape guidance is two trace hints ("ফ is প
  with a loop. ভ is ব with an open belly").

---

## Night 6 · bn-n06 · The heavy letters (31 min)

### (a) Ledger introduced

| id | glyph | | id | glyph |
| --- | --- | --- | --- | --- |
| `bn.l.tta` | ট | | `bn.l.rrha` | ঢ় |
| `bn.l.ttha` | ঠ | | `bn.l.ya` | য |
| `bn.l.dda` | ড | | `bn.l.yya` | য় |
| `bn.l.ddha` | ঢ | | `bn.w.taka` | টাকা |
| `bn.l.rra` | ড় | | `bn.w.bari` | বাড়ি |
| | | | `bn.w.math` | মাঠ |

### (b) Words used in blocks

- Ledger words: **বাড়ি** (check, read, apply), **টাকা** (copy, read),
  **মাঠ** (dict, read).
- Distractors: বারি (র for ড় trap), বাড়ী (dated ী spelling).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n06-spark | spark | exposition | 2 | Taka vs tumi: feel the tongue curl. |
| bn-n06-learn | learn | exposition | 6 | Retroflex row, dotted flaps, and the জ/য same-sound family. |
| bn-n06-check | checkpoint | recognition | 4 | One ear item: বাড়ি vs বারি vs বাড়ী. |
| bn-n06-trace | practice | production | 3 | Trace ট ঠ ড ঢ ড় ঢ় য য়. |
| bn-n06-copy | practice | production | 3 | Copy টাকা. |
| bn-n06-dict | practice | production | 4 | Dictation: মাঠ. |
| bn-n06-read | challenge | production | 4 | Decoder: টাকা বাড়ি মাঠ. |
| bn-n06-apply | apply | production | 3 | Dictation বাড়ি from your recording. |
| bn-n06-echo | echo | exposition | 2 | Teach back the tongue curl and the জ/য family. |

### (d) Indictments

- Eight letters, three words. ঢ়, য and য় appear in no word anywhere in the
  track's nights; ঠ appears in মাঠ only, ড in no word. The Appearance Law
  is satisfied by the trace row alone, which is its weakest legal reading.
- The ড়/র contrast, the night's stated point, gets one distractor and one
  trace hint; no dedicated flap-vs-roll drill, no minimal pair beyond bari.
- One-paragraph learn covering three distinct systems (retroflexion, nukta
  flaps, the jo family).
- `bn.jo-by-ear` is the night's own misconception (the echo literally asks
  the learner to teach it) and is still unwired in `meta.ts`.
- One-question checkpoint; epigram spark close ("tonight you claim the
  heavy row").

---

## Night 7 · bn-n07 · Gate one (28 min)

### (a) Ledger introduced

None. `introduces: []`, `isGate: true`.

### (b) Words used in blocks

- Review words (10 of the 20 taught): **দুই** (ear), **মন**, **নাম**
  (dict1), **বাবা**, **ভাত** (dict2), **নদী**, **বাড়ি** (dict3), **মামা**,
  **মাছ**, **টাকা** (read; read also repeats ভাত নদী বাড়ি).
- Never examined by the gate (10): কর, আম, নানি, দাদা, কলম, গান, সে, চা,
  ফল, মাঠ.
- Distractors: দই (real word, yogurt, glossed in feedback), দূই (non-word
  ূ trap).

### (c) Blocks

| id | beat | mode | min | gist |
| --- | --- | --- | --- | --- |
| bn-n07-spark | spark | exposition | 2 | What a gate is: never a punishment. |
| bn-n07-ear | checkpoint | recognition | 6 | "The timed Ear": one sample item, দুই vs দই vs দূই. |
| bn-n07-dict1 | practice | production | 4 | Dictation: মন নাম. |
| bn-n07-dict2 | practice | production | 4 | Dictation: বাবা ভাত. |
| bn-n07-dict3 | practice | production | 4 | Dictation: নদী বাড়ি. |
| bn-n07-read | challenge | production | 6 | Timed decoder: মামা ভাত মাছ নদী টাকা বাড়ি. |
| bn-n07-echo | echo | exposition | 2 | The gate verdict: name what still feels soft. |

### (d) Indictments

- The block prose promises "a timed run of sound-to-spelling over
  everything so far" and delivers exactly one untimed ear item. No timing
  exists yet anywhere (`EarPayload.timed` and `DecoderPayload.timed` arrive
  with the mechanics work and must be wired here).
- The gate examines half the ledger's words: 10 of 20. No letter-level
  dictation at all (nights 1 to 6 taught 44 letters and signs; the gate
  dictates 6 words). The proof bank's letter rows exist but the gate does
  not use them.
- Voice lint red, named in the guard output: the spark prose contains
  "simply" ("whatever wavers tonight simply reshapes the nights ahead").
- The echo asks the learner to name soft letters and promises the road
  will bend, but no review mechanism exists yet (`ReviewPayload` is
  arriving; the "five review minutes" the echo cites appear nowhere in any
  night's block budget).
- No learn beat is right for a gate; but the gate also has no apply beat,
  so nothing connects gate one back to the learner's own recording.

---

## Track-wide numbers

- 64 ledger entries: 44 letters and signs, 20 words, 0 conjuncts, 0
  numerals, 0 phrases. Anchors: 43 spoken, 21 prior, 0 cognate/loan/image.
- 15 misconceptions in the registry; 3 wired into nights. Meta's proof
  bank and assays reuse two of those three (`bn.vowel-length-real`,
  `bn.kar-order-visual`) and reference nothing else, so 12 entries are
  referenced nowhere and wait in `meta.ts`.
- Every teaching night is the same nine-beat skeleton at 30 or 31 minutes:
  spark, learn, checkpoint, trace, copy, dictation, decoder, apply, echo.
  The rewrite can keep the skeleton or break it, but tonight it is a
  template, and it reads like one.
- Audio: all 64 entries and every mechanic declare `pending`. Recording is
  the founder's human task; nothing in the rewrite should fake it.
