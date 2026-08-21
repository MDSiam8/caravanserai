/**
 * Night 4, "Vowels that stand alone". Six independent vowels, four more
 * kars, the twin names hrosso and dirgho, and fifteen new words, pronouns
 * first. Every introduced glyph gets its specimen and at least one word or
 * drill. This module carries exactly the ledger rows taught tonight and the
 * misconceptions first referenced tonight; the track is assembled in
 * ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, DC } from './glyphs'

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
  promise: 'Six stand-alone vowels, four riding signs, the twin names hrosso and dirgho, and fifteen more words.',
  isGate: false,
  introduces: [
    'bn.l.e', 'bn.l.i', 'bn.l.ii', 'bn.l.u', 'bn.l.uu', 'bn.l.o',
    'bn.s.u-kar', 'bn.s.uu-kar', 'bn.s.e-kar', 'bn.s.oi-kar',
    'bn.w.dui', 'bn.w.she', 'bn.w.nodi',
    'bn.w.ek', 'bn.w.ei', 'bn.w.tumi', 'bn.w.ke', 'bn.w.uni',
    'bn.w.ora', 'bn.w.doi', 'bn.w.tel', 'bn.w.dur', 'bn.w.eid', 'bn.w.dupur', 'bn.w.toiri',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n04-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 1,
      title: 'Every vowel has two forms',
      prose:
        'You have already met this rule without being told its name. আ stands tall at the front of আম, and the same vowel shrinks to a tall stroke inside নাম. Tonight the rule opens all the way: six vowels that stand alone at the front of a word, four new signs that ride a consonant, and the names that tell twin from twin. By the end of the night your wall holds fifty-two words, and among them are you, who, and they.',
    },
    {
      id: 'bn-n04-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Steady what wavers',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'A few minutes with the letters that wobble, then the vowels step forward.',
      },
    },
    {
      id: 'bn-n04-rule',
      beat: 'learn',
      mode: 'exposition',
      minutes: 1,
      title: 'Stand-alone at the front, sign after a consonant',
      prose:
        'Here is the whole rule. When a vowel begins a word, it stands as a full letter: আম begins with আ. When a vowel follows a consonant, it shrinks to a sign riding that letter: the aa inside নাম is the tall stroke. Every Bangla vowel owns both forms, and which form you write depends only on position. One more piece you already hold from night two: some signs stand to the left of their consonant and are spoken after it. Two of tonight’s signs make that same trade.',
    },
    {
      id: 'bn-n04-e',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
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
      },
      prose:
        'এ opens এক, one, and এই, this. At the front of a word the full letter does the work. And here is the warning night one promised you: এ hangs from no roof at all. It stands free of the matra, and the head line of a word passes it by, starting again at the next letter. Its riding sign comes next, and you will see the two forms are different shapes for one sound.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'এ এক',
        prompt: 'এ এক',
        hints: [
          'Bow out left, cut back at the corner, slide down to the right.',
          'ক follows in এক: the loop and crossing stroke you have traced since night one.',
          'Say ek as you finish. One number, two shapes, no vowel mark needed after এ.',
        ],
      },
    },
    {
      id: 'bn-n04-ekar',
      beat: 'practice',
      mode: 'recognition',
      minutes: 1,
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
      },
      prose:
        'সে is shey, he or she. কে is who. তেল is oil. In each one the reed stands to the left of its consonant and is read after it. Your fingers will learn the same lesson your eyes did: type the consonant first, then the sign, and the page arranges them.',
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
      beat: 'practice',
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
      },
      prose:
        'উ opens উনি, the respectful he or she your family keeps for elders. Like এ, it hangs from no roof: the curl is the whole letter, and the matra leaves it alone. At the front of a word উ stands alone as this full letter. After a consonant the same sound tucks underneath as a sign, and that sign is next.',
    },
    {
      id: 'bn-n04-ukar',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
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
      },
      prose:
        'দুই is two: দ with the curl tucked beneath, then full ই to close, because the final i has no consonant left to carry it. তুমি is you. দুপুর is noon. Underneath is this sign’s whole world.',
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
      beat: 'practice',
      mode: 'production',
      minutes: 1,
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
      },
      prose:
        'ই is the full-letter i, the one that closes দুই and দই and এই. Why a full letter and not the curl ি? Because a sign must ride a consonant, and these i sounds stand at the end with nothing left to ride. দই is doi, the yogurt: দ keeps its hidden o, then ই stands alone.',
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
      beat: 'practice',
      mode: 'recognition',
      minutes: 1,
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
      },
      prose:
        'ঈদ, the festival, opens with ঈ. And now the names you will use for the rest of the road: ই is hrosso i, the plain twin, and ঈ is dirgho i, the hooked one. The old books meant short and long, but in your mouth they are one sound today. The names matter because they are how any speller can tell you which twin a word takes: nodi with dirgho ী, Eid with dirgho ঈ. Hear the name, write the right twin.',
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
      beat: 'practice',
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
      },
      prose:
        'উ also has a dirgho twin. ঊ carries the same u sound, and only a handful of words wear it; ঊনিশ, nineteen, is the one you will meet most. Learn its face and its name tonight, and let the words come to you slowly over the road.',
    },
    {
      id: 'bn-n04-uukar',
      beat: 'practice',
      mode: 'recognition',
      minutes: 1,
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
      },
      prose:
        'দূর, far, wears the dirgho sign, and no ear could have told you so, because the two u signs sound identical today. The spelling is convention, learned with the word, the same bargain as ি and ী.',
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
      beat: 'practice',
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
      },
      prose:
        'ও is the o of ওরা, they. Where অ writes the hidden vowel that lives inside consonants, ও stands at the front of a word and says its o out loud. Say mon, then ora, and feel your lips close a shade tighter on ora. That tighter o is this letter.',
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
      beat: 'practice',
      mode: 'production',
      minutes: 1,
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
      },
      prose:
        'তৈরি is toiri, ready: rice done, tea poured. The glide from o into i gets its own sign. Say toiri slowly and feel two vowels share one beat; that shared glide is ৈ. On the page the flags stand before ত, and your mouth still says ত first.',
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
      id: 'bn-n04-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The wall, second course',
      prose:
        'Fifteen new words tonight, pronouns first, led by the আমি you learned on night two: once you can read I, you, who, he and she, sentences stop being far away. Read the wall out loud, and give the pronouns an extra beat each: they will open every sentence you ever write.',
      mechanic: {
        kind: 'decoder',
        text: 'আমি তুমি সে উনি ওরা কে এক দুই এই দই তেল দূর নদী ঈদ দুপুর তৈরি',
        ledgerIds: [
          'bn.w.ami', 'bn.w.tumi', 'bn.w.she', 'bn.w.uni', 'bn.w.ora', 'bn.w.ke',
          'bn.w.ek', 'bn.w.dui', 'bn.w.ei', 'bn.w.doi', 'bn.w.tel', 'bn.w.dur',
          'bn.w.nodi', 'bn.w.eid', 'bn.w.dupur', 'bn.w.toiri',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n04-read',
      beat: 'challenge',
      mode: 'production',
      minutes: 2,
      title: 'Four nights on one line',
      prose: 'Every night so far is on this line. Read it aloud once slowly, then once at the speed you speak.',
      mechanic: {
        kind: 'decoder',
        text: 'মন নাম আম মা বাবা দিন দুপুর রাত নদী দূর',
        ledgerIds: [
          'bn.w.mon', 'bn.w.nam', 'bn.w.am', 'bn.w.ma', 'bn.w.baba',
          'bn.w.din', 'bn.w.dupur', 'bn.w.rat', 'bn.w.nodi', 'bn.w.dur',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n04-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'The word you say most',
      prose:
        'Play your recording from night one. Nearly every letter home says ami early, and yours holds it in your own voice. Find it there, or say it fresh, then take it down in script.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'আমি',
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'Three key presses: আ, then ম, then the i sign.',
          'The curl lands to the left of ম on screen even though you type it after. Trust the order of your fingers, not the order on the page.',
          'Full letter at the front, riding sign on the last beat: the whole rule of the night in one small word.',
        ],
      },
    },
    {
      id: 'bn-n04-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Two forms, one rule',
      prose:
        'Teach it to the quiet room. When does a vowel stand as a full letter, and when does it ride as a sign? One sentence each. Then the names: what does hrosso look like on the page, what does dirgho add, and why can your ear never choose between the twins? If the answers come easily, tonight is folded and kept. The breathy letters wait on night five.',
    },
  ],
}
