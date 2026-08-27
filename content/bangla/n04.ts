/**
 * Night 4, "Vowels that stand alone", rebuilt to the hour. Yesterday's Ink
 * opens the night, a review sitting steadies the everyday letters, six
 * independent vowels and four riding signs land with specimens and
 * sounds-like bridges from words the learner already owns, the twin names
 * hrosso and dirgho are drilled in a speller's gauntlet, the bench builds
 * noon and forges the river, a seventeen word wall, a seven question
 * checkpoint, the letter's fourth sentence copied long (coverage rising:
 * eight borrowed shapes last night, four tonight), the cumulative ladder,
 * and one line of the learner's own reply home.
 *
 * This module carries exactly the ledger rows taught tonight and the
 * misconceptions first referenced tonight; the track is assembled in
 * ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, DC, RRA } from './glyphs'

/* The fourth sentence of THE_LETTER (the canon letter home lives in ./n01).
   Built with the RRA constant so the nukta stays NFC; the long-copy block
   walks the letter one sentence per night, and this is night four's. */
const LETTER_SENTENCE_4 = `সকালে চা বানাতে গেলেই তোর কথা মনে প${RRA}ে।`

/* Night 4: vowels that stand alone, four more kars, the twin names */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.e', text: 'এ', roman: 'e', gloss: 'the e of ek, standing alone at the start of a word', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.i', text: 'ই', roman: 'i', gloss: 'hrosso i, the full-letter i that closes dui and doi', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.ii', text: 'ঈ', roman: 'ii', gloss: 'dirgho i, the hooked twin of ই; same sound, chosen by spelling', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.i' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.u', text: 'উ', roman: 'u', gloss: 'the u of uth, standing alone', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.uu', text: 'ঊ', roman: 'uu', gloss: 'dirgho u, the rare twin of উ; same sound, worn by a few words', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.u' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.o', text: 'ও', roman: 'o', gloss: 'the o of ora, standing alone', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.u-kar', text: DC + 'ু', roman: 'u-kar', gloss: 'the u vowel sign, tucked under its consonant', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.u' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.uu-kar', text: DC + 'ূ', roman: 'uu-kar', gloss: 'the dirgho u sign, the return curl; same sound, chosen by spelling', kind: 'sign', anchor: { type: 'prior', id: 'bn.s.u-kar' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.e-kar', text: DC + 'ে', roman: 'e-kar', gloss: 'the e sign, written before its consonant like i-kar', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.e' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.oi-kar', text: DC + 'ৈ', roman: 'oi-kar', gloss: 'the oi sign, as in toiri, also written before its consonant', kind: 'sign', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.dui', text: 'দুই', roman: 'dui', gloss: 'two', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.she', text: 'সে', roman: 'shey', gloss: 'he or she', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.nodi', text: 'নদী', roman: 'nodi', gloss: 'river', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.ek', text: 'এক', roman: 'ek', gloss: 'one', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.ei', text: 'এই', roman: 'ei', gloss: 'this', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.tumi', text: 'তুমি', roman: 'tumi', gloss: 'you', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.ke', text: 'কে', roman: 'ke', gloss: 'who', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.keno', text: 'কেন', roman: 'keno', gloss: 'why, the question that opens half of every letter home', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.uni', text: 'উনি', roman: 'uni', gloss: 'he or she, said with respect', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.ora', text: 'ওরা', roman: 'ora', gloss: 'they', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.doi', text: 'দই', roman: 'doi', gloss: 'yogurt', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.tel', text: 'তেল', roman: 'tel', gloss: 'oil', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.dur', text: 'দূর', roman: 'dur', gloss: 'far', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.eid', text: 'ঈদ', roman: 'eid', gloss: 'Eid, the festival', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.dupur', text: 'দুপুর', roman: 'dupur', gloss: 'noon, midday', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.toiri', text: 'তৈরি', roman: 'toiri', gloss: 'ready, made', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
]

/* First referenced tonight, in bn-n04-check1's third distractor. */
export const misconceptions: Misconception[] = [
  {
    id: 'bn.inherent-vowel-is-a',
    name: 'The inherent vowel sounds like ah',
    reply: 'Romanized a misleads here. The vowel inside a bare consonant is the rounded o of mon, never the open aa. When you hear a true aa, as in aam, the page shows আ or its sign. If you hear o, no sign is needed at all.',
  },
]

export const night: Night = {
  id: 'bn-n04',
  index: 4,
  title: 'Vowels that stand alone',
  promise: 'Six stand-alone vowels, four riding signs, the twin names hrosso and dirgho, and sixteen more words.',
  isGate: false,
  introduces: [
    'bn.l.e', 'bn.l.i', 'bn.l.ii', 'bn.l.u', 'bn.l.uu', 'bn.l.o',
    'bn.s.u-kar', 'bn.s.uu-kar', 'bn.s.e-kar', 'bn.s.oi-kar',
    'bn.w.dui', 'bn.w.she', 'bn.w.nodi',
    'bn.w.ek', 'bn.w.ei', 'bn.w.tumi', 'bn.w.ke', 'bn.w.keno', 'bn.w.uni',
    'bn.w.ora', 'bn.w.doi', 'bn.w.tel', 'bn.w.dur', 'bn.w.eid', 'bn.w.dupur', 'bn.w.toiri',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n04-ink',
      beat: 'spark',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose:
        'Thirty-eight words can already stand under your hand, and by the end of tonight it is fifty-four, among them you, who, why and they. Once the pronouns land, sentences stop being far away. But the road opens the same way every night: with yesterday, written from memory. Last night gave you the everyday letters; prove four of their words now, sound to shape, with no model on the page. What comes back easily is yours. What hesitates is not lost, it is only asking to be met again, and the review that follows will hand it to you.',
      mechanic: {
        kind: 'recall',
        targets: ['সব', 'লাল', 'পানি', 'দিন'],
        prompt:
          'Yesterday’s ink first. Four words from the everyday letters: shob, lal, pani, din. Say each out loud, then write it from its sound alone. Only then does tonight’s new ink begin.',
      },
    },
    {
      id: 'bn-n04-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 4,
      title: 'Steady what wavers',
      prose:
        'A few minutes with the shapes that wobbled most, tonight of all nights. The vowels ahead will ride on the consonants you already own, so the steadier those are, the lighter the new signs will feel.',
      mechanic: {
        kind: 'review',
        count: 8,
        intro: 'Eight wavering shapes and words, met again before the vowels step forward.',
      },
    },
    {
      id: 'bn-n04-rule',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Stand-alone at the front, sign after a consonant',
      prose:
        'Here is the whole rule of the night, and you have already met it without being told its name. When a vowel begins a word, it stands as a full letter: আম begins with আ standing tall. When the same vowel follows a consonant, it shrinks to a sign riding that letter: the aa inside নাম is the tall stroke leaning on ন, because the consonant gives up its hidden o to make room. Every Bangla vowel owns both forms, and position alone chooses between them. One more piece you hold from night two: some signs stand to the left of their consonant on the page and are still spoken after it. Two of tonight’s signs make that same trade, and by now your eye knows the drill: drawn first, said second. Six vowels, four new signs, and the words come flooding: you, who, why, they, one, two, this.',
    },
    {
      id: 'bn-n04-e',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
      title: 'এ, the e of ek',
      specimen: {
        glyph: 'এ',
        roman: 'e',
        name: 'e',
        anatomy:
          'এ is one stroke that changes its mind: it bows out to the left like a half moon, cuts back in a sharp little corner, then slides down to rest at the bottom right.',
        strokes: [
          'Start at the top and bow out to the left.',
          'At the middle, cut back sharply toward the inside.',
          'Slide down and let the stroke rest at the bottom right.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say ek, then tel. The same open e starts the first word and sits inside the second. Whenever that e begins a word, এ stands alone to write it.',
          },
        ],
      },
      prose:
        'এ opens এক, one, and এই, this. At the front of a word the full letter does the work, and here is the warning night one promised you: এ hangs from no roof at all. It stands free of the matra, and the head line of a word passes it by, starting again at the next letter. Do not reach up to give it one; a roofed এ stops being এ. Its riding sign comes next, and you will see the two forms are different shapes for one sound.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'এ এক',
        prompt: 'এ এক',
        hints: [
          'Bow out left, cut back at the corner, slide down to the right.',
          'ক follows in এক: the hook and cross-stick you have traced since night one.',
          'Say ek as you finish. One number, two shapes, no vowel mark needed after এ.',
        ],
      },
    },
    {
      id: 'bn-n04-ekar',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ে, the reed that stands in front',
      specimen: {
        glyph: DC + 'ে',
        roman: 'e-kar',
        name: 'e-kar',
        anatomy:
          'The e sign is a single flourish standing to the left of its consonant, like a reed leaning in the wind. It is drawn first on the page and spoken after the consonant, the same trade ি taught you.',
        strokes: [
          'One stroke, top to bottom, with a slight lean.',
          'It stands to the left of the consonant it belongs to.',
          'On the keyboard, press the consonant first, then the sign: the reed walks to the left on its own.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'Both ি and ে stand to the left of their letter. ি throws a curl up over the roof; ে leans as one bare reed with nothing overhead. Curl above says i, bare reed says e.',
          },
        ],
      },
      prose:
        'সে is shey, he or she. কে is who. তেল is oil. In each one the reed stands to the left of its consonant and is read after it. Your eye already knows this trade from ি, but watch the difference between the two left-standing signs: ি arcs a curl up over the roof, while the reed stays bare from top to bottom. Your fingers will learn the same lesson your eyes did on night two: type the consonant first, then the sign, and the page arranges them.',
      mechanic: {
        kind: 'meaning',
        prompt: 'কে says ke, who. On the page the reed ে stands first. Which order does your mouth follow?',
        options: [
          {
            text: 'Consonant first: ke',
            correct: true,
            feedback: 'Yes. The reed is written before ক and spoken after it. Drawn first, said second, exactly the trade ি made on night two.',
          },
          {
            text: 'Reed first: ek',
            misconceptionId: 'bn.kar-order-visual',
            feedback: 'That is the trap the eye sets. A sign standing left of its consonant still waits its turn: the consonant speaks first, so কে reads ke, never ek.',
          },
          {
            text: 'Both at once, as one blended sound',
            feedback: 'Fast speech can feel that way, but the script keeps a strict order: consonant, then vowel. কে is k plus e, one beat with the k in front.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-u',
      beat: 'learn',
      mode: 'exposition',
      minutes: 1,
      title: 'উ, the u that stands alone',
      specimen: {
        glyph: 'উ',
        roman: 'u',
        name: 'u',
        anatomy:
          'উ curls in on itself like a large comma, with a lifted tip at the top right. It is the u of uth, standing on its own at the front of a word.',
        strokes: [
          'Start at the top and curl down and around, wrapping toward your own line.',
          'Finish with the lifted tip at the top right.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Round your lips for the u of tumi and dupur. When that rounded sound opens a word, as in uni, উ stands alone to write it.',
          },
        ],
      },
      prose:
        'উ opens উনি, the respectful he or she your family keeps for elders. Like এ, it hangs from no roof: the curl is the whole letter, and the matra leaves it alone. At the front of a word উ stands alone as this full letter. After a consonant the same sound tucks underneath as a sign, and that sign is next.',
    },
    {
      id: 'bn-n04-ukar',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
      title: 'ু, tucked underneath',
      specimen: {
        glyph: DC + 'ু',
        roman: 'u-kar',
        name: 'u-kar',
        anatomy:
          'The u sign is a small curl tucked under its consonant, like a comma pinned beneath the letter. It hangs from the letter and never floats beside it.',
        strokes: [
          'One small curl, drawn snug under the letter it belongs to.',
          'On the keyboard it is one key, pressed after the consonant.',
        ],
        bridges: [
          {
            requires: 'arabic-script',
            kind: 'looks-like',
            note: 'You already read vowels as small marks riding a letter, fatha above, kasra below. Hold ু the same way: a small mark tucked under its consonant that says u. A way to hold it, nothing more.',
          },
        ],
      },
      prose:
        'Until now every sign has stood beside its consonant or walked ahead of it. This one lives underneath. দুই is two: দ with the curl tucked beneath, then full ই to close, because the final i has no consonant left to carry it. তুমি is you. দুপুর is noon. Say the three out loud and feel your lips round on every u; that rounding is what the little curl writes. Underneath is this sign’s whole world, so when a word sounds like it holds a u and you cannot see one, look below the line.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'দুই তুমি',
        prompt: 'দুই তুমি',
        hints: [
          'দ first, then the small curl snug under its belly, then full ই standing on its own.',
          'In তুমি the curl hangs under ত, and the i curl stands before ম while your mouth says mi.',
          'Keep the under-curls small. They are passengers, not letters.',
        ],
      },
    },
    {
      id: 'bn-n04-i',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'ই and the end of a word',
      specimen: {
        glyph: 'ই',
        roman: 'i',
        name: 'hrosso i',
        anatomy:
          'ই curls like a small snail and raises a hooked flag above the roof line. Part of this letter lives above the matra, which makes it easy to spot in a crowd.',
        strokes: [
          'Curl the round body in on itself, like a snail shell.',
          'Lift the tail up past the roof line and hook the flag.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say dui and doi out loud. The last sound of each is exactly ই: an i with a beat of its own and no consonant left to lean on.',
          },
        ],
      },
      prose:
        'ই is the full-letter i, the one that closes দুই and দই and এই. Why a full letter and not the curl ি? Because a sign must ride a consonant, and these i sounds stand at the end with nothing left to ride. দই is doi, the yogurt: দ keeps its hidden o, then ই stands alone. Give the flag above the roof line a deliberate look; it is how you will spot this letter in any crowd of shapes for the rest of the road.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'দই এই',
        prompt: 'দই এই',
        hints: [
          'দ, then full ই beside it. No sign anywhere: the o in doi is the hidden vowel from night one.',
          'এই is two full letters in a row, this: এ then ই, each standing alone.',
          'Give ই its flag above the roof line both times. The flag is how you will spot it forever.',
        ],
      },
    },
    {
      id: 'bn-n04-ii',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ঈ, the hooked twin',
      specimen: {
        glyph: 'ঈ',
        roman: 'ii',
        name: 'dirgho i',
        anatomy:
          'ঈ is ই with one addition: a tail that drops from the right side and hooks back. Everything else matches. See the hooked tail, read dirgho i.',
        strokes: [
          'Write ই as you learned it a moment ago.',
          'From the right side, drop the extra tail and hook it back.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ই and ঈ are twins on the page and one sound in the mouth. ঈ hangs a hooked tail from its right side; ই stays plain. Tail means dirgho, plain means hrosso.',
          },
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say nani, then tin, then Eid. One i sound runs through all three, and your ear is right: the twins share it completely. Only spelling splits them.',
          },
        ],
      },
      prose:
        'ঈদ, the festival, opens with ঈ. And now the names you will use for the rest of the road: ই is hrosso i, the plain twin, and ঈ is dirgho i, the hooked one. The old books meant short and long, but in your mouth they are one sound today, and no amount of careful listening will ever separate them. The names matter for a different reason: they are how any speller can tell you which twin a word takes. Nodi with dirgho ী, they will say, or Eid with dirgho ঈ. Hear the name, write the right twin. Tonight’s gauntlet drills exactly that.',
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is dirgho ঈ, the hooked twin. Which?',
        options: [
          {
            text: 'ঈ',
            correct: true,
            feedback: 'Yes. The tail dropping from the right and hooking back is the entire difference. Tail means dirgho.',
          },
          {
            text: 'ই',
            feedback: 'This is hrosso i, the plain twin. The two sound identical in speech; the page tells them apart by the hooked tail, and this one has none.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-uu',
      beat: 'learn',
      mode: 'exposition',
      minutes: 1,
      title: 'ঊ, the rare twin',
      specimen: {
        glyph: 'ঊ',
        roman: 'uu',
        name: 'dirgho u',
        anatomy:
          'ঊ is উ wearing one more stroke: a tail hung from its right side. Same sound today. The extra stroke is a spelling signal, not a new vowel.',
        strokes: [
          'Write উ first.',
          'Hang the extra tail from the right side and let it curl.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'উ and ঊ share one curl and one u sound. ঊ hangs an extra tail from its right side; উ carries none. The tail is a spelling signal, never a new sound.',
          },
        ],
      },
      prose:
        'উ also has a dirgho twin. ঊ carries the same u sound, and only a handful of words wear it; ঊনিশ, nineteen, is the one you will meet most. Learn its face and its name tonight, and let its few words come to you slowly over the road.',
    },
    {
      id: 'bn-n04-uukar',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ূ, the return curl',
      specimen: {
        glyph: DC + 'ূ',
        roman: 'uu-kar',
        name: 'dirgho u-kar',
        anatomy:
          'The dirgho u sign also hangs below its consonant, but it bends twice: down, then a return curl back up. One bend below is hrosso ু; a bend with a return curl is dirgho ূ.',
        strokes: [
          'Drop below the letter and bend, as if drawing ু.',
          'Instead of stopping, curl the tail back up toward the letter.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ু bends once under its letter and stops; ূ bends and curls back up toward it. One bend is hrosso ু, the return curl is dirgho ূ. The sound never changes.',
          },
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say dupur, then dur. One u sound sits in both words; ু and ূ split on paper only. Your ear was never supposed to hear a difference, because there is none.',
          },
        ],
      },
      prose:
        'দূর, far, wears the dirgho sign, and no ear could have told you so, because the two u signs sound identical today. The spelling is convention, learned with the word, the same bargain ি and ী struck on night two. When a speller hands you a word with dirgho u, this return curl is what they mean.',
      mechanic: {
        kind: 'meaning',
        prompt: 'দূর, far, takes dirgho u. Which sign is it?',
        options: [
          {
            text: DC + 'ূ',
            correct: true,
            feedback: 'Yes. The return curl is the dirgho signature. One bend is hrosso; bend plus return curl is dirgho.',
          },
          {
            text: DC + 'ু',
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'This is hrosso ু, and it sounds exactly the same, which is the trap: no amount of listening picks the sign. দূর takes dirgho ূ by convention, and the word itself is the teacher.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-o',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'ও, the o that stands alone',
      specimen: {
        glyph: 'ও',
        roman: 'o',
        name: 'o',
        anatomy:
          'ও sits like ত with a small loop riding on top of the roof line. Body below, curl above: the curl is what says o.',
        strokes: [
          'Draw the round body under the roof line.',
          'Add the small loop riding on top.',
          'Pull the matra through.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ত and ও nearly share a body. ও rides a small loop on top of the roof line; ত keeps its roof bare. Loop above means the o of ora, bare roof means to.',
          },
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say mon, then ora. Your lips round a shade tighter on ora. That tighter o, standing at the front of a word, is ও.',
          },
        ],
      },
      prose:
        'ও is the o of ওরা, they. Where অ writes the hidden vowel that lives inside consonants, ও stands at the front of a word and says its o out loud. Say mon, then ora, and feel your lips close a shade tighter on ora. That tighter o is this letter. And watch its body: it is nearly ত wearing a small loop on the roof. The loop is the whole signal, so look for it above the line before you decide what you are reading.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ও ওরা',
        prompt: 'ও ওরা',
        hints: [
          'Body first, then the small loop on top, then the matra.',
          'র follows in ওরা: the triangle with the slash, wearing the tall aa stroke.',
          'Say o, ra as you trace. Two beats carry the whole word.',
        ],
      },
    },
    {
      id: 'bn-n04-oikar',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'ৈ, two flags for oi',
      specimen: {
        glyph: DC + 'ৈ',
        roman: 'oi-kar',
        name: 'oi-kar',
        anatomy:
          'The oi sign is the reed ে with a second, shorter stroke set above it. Both marks stand to the left of the consonant, and the pair is read after it: taught once for ি, true forever.',
        strokes: [
          'Draw the leaning reed of ে to the left of the consonant.',
          'Set the second, shorter stroke above it.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ে stands as one reed before its letter; ৈ sets a second, shorter flag above the reed. One flag reads e, two flags glide oi, as in তৈরি.',
          },
        ],
      },
      prose:
        'তৈরি is toiri, ready: rice done, tea poured, bags packed. The glide from o into i gets its own sign. Say toiri slowly and feel two vowels share one beat; that shared glide is ৈ. On the page the flags stand before ত, and your mouth still says ত first. Count the flags before you read: one flag is the plain e of সে, two flags are the glide of তৈরি.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'তৈরি',
        prompt: 'তৈরি',
        hints: [
          'ত takes the two flags on its left: draw the letter, then the flags.',
          'The i curl stands before র while your mouth says ri. Letter, then curl.',
          'Read it back: toi, ri. The page and the mouth keep different orders, and both are yours now.',
        ],
      },
    },
    {
      id: 'bn-n04-gauntlet',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'The speller’s gauntlet',
      prose:
        'Eight quick rounds, one skill: hear a twin’s name, point at its shape. This is how spelling is handed over in Bangla, across a shop counter or down a phone line: nodi with dirgho ii, dui with hrosso u. The names are the tools, and tonight they start living in your ear. The window on each round is honest; running out marks the round as over time and costs you nothing else.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 10,
        rounds: [
          {
            prompt: 'A speller calls: hrosso i, the full letter. Which is it?',
            options: [
              { text: 'ই', correct: true, feedback: 'Plain snail and flag, no tail hanging from the right. Plain is hrosso, and this name is how spellers will hand you the letter forever.' },
              { text: 'ঈ', feedback: 'The hooked tail hanging from the right side is the dirgho signature. The speller said hrosso, the plain twin, so the tail rules this one out.' },
            ],
          },
          {
            prompt: 'The speller calls: dirgho i, the full letter.',
            options: [
              { text: 'ঈ', correct: true, feedback: 'Tail dropping from the right and hooking back: dirgho, the hooked twin, the one that opens ঈদ.' },
              {
                text: 'ই',
                misconceptionId: 'bn.vowel-length-real',
                feedback: 'No tail, so this is hrosso ই. If you were listening for a longer i to pick the twin, stop: the names promise a length the mouth no longer keeps. Only the tail tells them apart.',
              },
            ],
          },
          {
            prompt: 'The speller calls: hrosso i-kar, the sign.',
            options: [
              { text: DC + 'ি', correct: true, feedback: 'The curl that walks ahead of its letter and arcs over the roof: hrosso i-kar, the sign of তিন and পানি.' },
              { text: DC + 'ী', feedback: 'This sign follows its consonant and curls its head back over the roof: dirgho ী. The speller called hrosso, the curl that walks ahead of its letter.' },
            ],
          },
          {
            prompt: 'The speller calls: dirgho i-kar, as in nodi.',
            options: [
              { text: DC + 'ী', correct: true, feedback: 'The tall stroke that follows its letter with its head curled back: dirgho ী, the sign the river নদী wears by convention.' },
              { text: DC + 'ি', feedback: 'This is hrosso ি, walking ahead of its letter. The speller said dirgho, the sign that follows its consonant with a curled head.' },
            ],
          },
          {
            prompt: 'The speller calls: hrosso u-kar, tucked below.',
            options: [
              { text: DC + 'ু', correct: true, feedback: 'One small bend tucked under the letter, then it stops. That single bend is hrosso ু, the sign of তুমি and দুপুর.' },
              { text: DC + 'ূ', feedback: 'The return curl climbing back toward the letter is dirgho ূ. Hrosso ু makes one bend under the letter and stops there.' },
            ],
          },
          {
            prompt: 'The speller calls: dirgho u-kar, as in dur.',
            options: [
              { text: DC + 'ূ', correct: true, feedback: 'Bend, then the return curl climbing back up: dirgho ূ, the sign দূর wears. The word itself taught you the spelling.' },
              { text: DC + 'ু', feedback: 'One bend and a stop is hrosso ু. The speller asked for dirgho, the sign that bends and then curls back up toward its letter.' },
            ],
          },
          {
            prompt: 'The speller calls: dirgho u, the full letter.',
            options: [
              { text: 'ঊ', correct: true, feedback: 'The big curl wearing an extra tail on its right: dirgho ঊ, the rare twin that opens ঊনিশ, nineteen.' },
              { text: 'উ', feedback: 'No extra tail, so this is hrosso উ, the everyday u that opens উনি. Dirgho hangs one more stroke from the right side.' },
            ],
          },
          {
            prompt: 'The speller says the word glides: oi, as in toiri. Which sign?',
            options: [
              { text: DC + 'ৈ', correct: true, feedback: 'Two flags standing before the letter: the reed with a second, shorter stroke above it. Two flags glide from o into i.' },
              { text: DC + 'ে', feedback: 'One bare reed writes the plain e of সে. The glide oi wears a second, shorter flag above the reed: ৈ, the sign of তৈরি.' },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n04-bench1',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: build the noon',
      prose:
        'Back to the bench, and tonight the trays hold signs as well as letters. দুপুর, noon, takes five pieces, and two of them are the same little curl tucking under different letters. The model stands above the bench; match it piece by piece.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'দুপুর',
        sorts: ['দ', 'প', 'ু', 'র'],
        prompt: 'দুপুর, dupur, noon. The model stands above the bench. Set the pieces in typing order and watch each curl tuck under its letter.',
        hints: [
          'Typing order: দ, then ু, then প, then ু again, then র.',
          'Two beats carry a curl each: du and pu. Say the word slowly and give each beat its under-curl.',
          'The final র stands bare: dupur ends on the rolled r with its vowel silent, exactly as you say it at midday.',
        ],
      },
    },
    {
      id: 'bn-n04-bench2',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge the river',
      prose:
        'Now a forge, from sound alone, and the speller’s names come with you. The word is নদী, the river. A speller would hand it over like this: no, then do with dirgho ii. Two trays hold the twin i signs, and only the name just spoken tells you which tray to reach into. This is the gauntlet’s skill doing real work one minute later.',
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: 'নদী',
        sorts: ['ন', 'দ', 'ী', 'ি'],
        prompt: 'Build nodi, the river, from the speller’s call: no, then do with dirgho ii. The twin trays are both open; the name picks the tray.',
        hints: [
          'Say it in beats: no, then di. The first beat needs no sign at all; the hidden vowel of night one carries it.',
          'The speller called dirgho, so reach for ী, the sign that follows its letter with its head curled back. The ি tray is the trap.',
          'Set the three pieces, then read the word back aloud. নদী will flow through your letter home: rivers, distance, the way home along the water.',
        ],
      },
    },
    {
      id: 'bn-n04-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 4,
      title: 'The wall, second course',
      prose:
        'Sixteen new words tonight, pronouns first, led by the আমি you learned on night two: once you can read I, you, who, why, he and she, sentences stop being far away, and next week they arrive. Read the wall out loud, finger under each word, and give the pronouns an extra beat each; they will open every sentence you ever write home. Then enjoy the everyday ones: yogurt, oil, noon, the river, the festival, and the word for ready that ends every wait.',
      mechanic: {
        kind: 'decoder',
        text: 'আমি তুমি সে উনি ওরা কে কেন এক দুই এই দই তেল দূর নদী ঈদ দুপুর তৈরি',
        ledgerIds: [
          'bn.w.ami', 'bn.w.tumi', 'bn.w.she', 'bn.w.uni', 'bn.w.ora', 'bn.w.ke', 'bn.w.keno',
          'bn.w.ek', 'bn.w.dui', 'bn.w.ei', 'bn.w.doi', 'bn.w.tel', 'bn.w.dur',
          'bn.w.nodi', 'bn.w.eid', 'bn.w.dupur', 'bn.w.toiri',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n04-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The front of the word',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'আম',
            correct: true,
            feedback: 'Yes. A vowel that begins a word stands as a full letter, so আ opens the word and ম closes it with its own vowel silent.',
          },
          {
            text: 'াম',
            feedback: 'A sign cannot begin a word, because a sign must ride a consonant, and here there is nothing for it to ride. At the front, the vowel stands as the full letter আ.',
          },
          {
            text: 'অম',
            misconceptionId: 'bn.inherent-vowel-is-a',
            feedback: 'অ says the rounded o of mon, not the open aa you heard. Roman letters write both as a, which is the whole trap. The open aa at the front of aam is আ.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Two, or yogurt',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'দুই',
            correct: true,
            feedback: 'Yes. Du first, with ু tucked under দ, then full ই to close, because the last i has no consonant left to carry it.',
          },
          {
            text: 'দই',
            feedback: 'দই is real, the yogurt on the table, but it reads doi: দ keeps its hidden o and ই closes. The word you heard starts du, and that u is the sign ু under দ.',
          },
          {
            text: 'দূই',
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'The dirgho sign sounds no different, which is why the ear cannot rule here. Convention spells dui with hrosso ু, and convention is learned with the word.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'You, spelled three ways',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'তুমি',
            correct: true,
            feedback: 'Yes. Tu with the curl under ত, then mi with the i curl standing before ম. Written before, read after, twice in one word.',
          },
          {
            text: 'তুমী',
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'Your ear had no chance: ি and ী are one sound today. Convention spells tumi with hrosso ি, and the word itself is the only teacher.',
          },
          {
            text: 'তমি',
            feedback: 'Without the curl under ত the first beat reads to, not tu. The u you heard needs its sign tucked under the consonant.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Spot the hooked twin',
      mechanic: {
        kind: 'meaning',
        prompt: 'Which of these words wears the full letter dirgho ঈ?',
        options: [
          {
            text: 'ঈদ',
            correct: true,
            feedback: 'Yes. ঈদ opens with dirgho ঈ, hooked tail and all. The festival’s name is one of the few everyday words that begins with it.',
          },
          {
            text: 'এই',
            feedback: 'Both vowels in এই are full letters, but the closing one is hrosso ই, the plain twin. No hooked tail anywhere in this word.',
          },
          {
            text: 'দিন',
            feedback: 'The i in দিন is the riding sign ি, standing before দ, not a full letter at all. Full letters stand alone; signs ride consonants.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'He or she, on paper',
      mechanic: {
        kind: 'meaning',
        prompt: 'সে says shey, he or she. Which spelling is right?',
        options: [
          {
            text: 'সে',
            correct: true,
            feedback: 'Yes. The reed stands before স on the page and speaks after it: shey. You will write this word in half the sentences of your letter home, so let the fingers learn it now: স first, then the sign.',
          },
          {
            text: 'শে',
            misconceptionId: 'bn.sho-by-ear',
            feedback: 'Your ear cannot fault this one: শ is a second sh letter waiting on a later night, and here it would sound identical. Convention gives the pronoun স, and only the word itself could teach you that.',
          },
          {
            text: 'সি',
            feedback: 'The curl ি writes i, so this reads shi. The ey of shey needs the reed ে, the bare leaning stroke that stands ahead of its consonant.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The question that asks why',
      mechanic: {
        kind: 'meaning',
        prompt: 'You want to ask why. Which word asks it?',
        options: [
          {
            text: 'কেন',
            correct: true,
            feedback: 'Yes. কে is who; add the diving hook ন and কেন asks why. Three question words now live on your wall: কি for yes-or-no, কে for who, কেন for why.',
          },
          {
            text: 'কে',
            feedback: 'কে asks who, one beat, no ন at the end. The word for why adds the diving hook: কেন. Who, then why, one letter apart.',
          },
          {
            text: 'কি',
            feedback: 'কি asks a question answered yes or no, the curl walking ahead of ক. Why is কেন, wearing the reed and closing on ন.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-check7',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'They, at the front',
      mechanic: {
        kind: 'meaning',
        prompt: 'Which spelling writes ora, they?',
        options: [
          {
            text: 'ওরা',
            correct: true,
            feedback: 'Yes. The o of ora is the tighter o, lips a shade closer than the o of mon, and at the front of a word it is the full letter ও, the one with the loop riding its roof. The tall stroke then gives র its aa.',
          },
          {
            text: 'অরা',
            feedback: 'অ writes the opener, rounder o of oto and mon. Say oto, then ora, and feel your lips tighten on the second word. That tighter opening o is ও, the letter with the loop on its roof.',
          },
        ],
      },
    },
    {
      id: 'bn-n04-hunt',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'One word is wrong',
      prose:
        'A short line, and one word in it is misspelled. Read it aloud, find the word that trips your eye, and name what went wrong. The speller’s names from the gauntlet are the tool for this one.',
      mechanic: {
        kind: 'errorhunt',
        words: ['এই', 'নদি', 'দূর'],
        wrongIndex: 1,
        correctForm: 'নদী',
        misconceptionId: 'bn.vowel-length-real',
        feedback:
          'Your ear had no vote here: ি and ী are one sound in modern speech. Convention writes the river with dirgho ী at the end, নদী, and the word itself is the only teacher. When a speller says dirgho, this tall curled-head sign is exactly what they mean.',
      },
    },
    {
      id: 'bn-n04-copy',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The letter, fourth sentence',
      prose:
        'The letter home again, one sentence further in. Tonight, the fourth: shokale cha banate gelei tor kotha mone pore. The moment I go to make tea in the morning, I think of you. Last night’s sentence made you borrow eight shapes; tonight only four, because the road is catching up with the letter. চ and থ arrive on night five, the dotted flap comes on night six, and the round-riding ো waits a little further along. Everything else is yours, and the reed ে you met an hour ago appears six times in this one sentence. Copy slowly, say each word as it closes, and end on the danda.',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: LETTER_SENTENCE_4,
        prompt: LETTER_SENTENCE_4,
        hints: [
          'Copy shape by shape and say each word as it closes: shokale, cha, banate, gelei, tor, kotha, mone, pore.',
          'The reed ে turns up six times in this sentence. Count them as you place them; by the sixth, the sign is fully yours.',
          'Four shapes are borrowed on trust tonight. Look at each one as you draw it; three of the four arrive within two nights.',
        ],
      },
    },
    {
      id: 'bn-n04-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 4,
      title: 'The ladder',
      prose:
        'Eighteen words, four nights deep, shuffled the way real reading shuffles them. Read the line aloud, finger under each word, and let the road note your pace against your own earlier mark. Nobody else’s pace exists on this road. The only reader you race is yesterday’s you, and every night that reader gets a little easier to beat.',
      mechanic: {
        kind: 'ladder',
        text: 'মন মা নাম রাত দিন সকাল দুপুর পানি লাল আমি তুমি সে কে এক দুই নদী দূর তৈরি',
        ledgerIds: [
          'bn.w.mon', 'bn.w.ma', 'bn.w.nam', 'bn.w.rat', 'bn.w.din', 'bn.w.shokal',
          'bn.w.dupur', 'bn.w.pani', 'bn.w.lal', 'bn.w.ami', 'bn.w.tumi', 'bn.w.she',
          'bn.w.ke', 'bn.w.ek', 'bn.w.dui', 'bn.w.nodi', 'bn.w.dur', 'bn.w.toiri',
        ],
      },
    },
    {
      id: 'bn-n04-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'Your line home',
      prose:
        'The last ink of the night is yours, and tonight you own pronouns. I, you, we-shaped sentences are suddenly possible, and a letter home is mostly made of them.',
      mechanic: {
        kind: 'reply',
        intro:
          'Another line for your letter home. Take a frame and make it yours, or write your own from any words you can spell. Every line is kept, and on night 30 your letter stands beside the one you will read.',
        frames: [
          { text: 'মা, আমি দূরে', gloss: 'Ma, I am far away. The reed ে you met tonight, already doing real work.' },
          { text: 'তুমি আর আমি, এক মন', gloss: 'You and I, one mind.' },
          { text: 'এক দিন আমি আর তুমি', gloss: 'One day, you and I, together again.' },
        ],
      },
    },
    {
      id: 'bn-n04-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Two forms, two names',
      prose:
        'Stand at the window and say the night back. First the rule, one sentence: when does a vowel stand as a full letter, and when does it ride as a sign? Then the names, as if you were the speller now: what does hrosso look like on the page, what does dirgho add, and why can no ear alive choose between the twins? If the answers come without reaching, tonight is folded and kept, and you can spell your own name’s vowels to anyone who asks. The breathy letters wait on night five.',
    },
  ],
}
