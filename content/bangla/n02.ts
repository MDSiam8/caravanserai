/**
 * Night 2, "The vowel that walks ahead". One honest hour: yesterday's ink
 * recalled before anything new, আ and its kar (the tall stroke borrowed on
 * night 1, named tonight), the two i signs, the position trap drilled in a
 * gauntlet and checked seven ways, the bench moving from assemble to forge,
 * a fifteen word wall, the first error hunt, the letter's hardest sentence
 * copied in full, the second ladder, dictation from the learner's own
 * night 1 recording ({ seed: 'bn-seed-letter' }), and the second line of
 * the letter home.
 *
 * This module carries exactly the ledger rows taught tonight and the
 * misconceptions first referenced tonight; the track is assembled in
 * ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, DC } from './glyphs'

/* Night 2: aa and its kar, the i signs, the position trap, the word flood */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.aa', text: 'আ', roman: 'a', gloss: 'the open aa of aam and abba, standing on its own', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.aa-kar', text: DC + 'া', roman: 'a-kar', gloss: 'the aa vowel riding on a consonant, as in মা', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.aa' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.i-kar', text: DC + 'ি', roman: 'i-kar', gloss: 'the i vowel sign, written before its consonant but read after it', kind: 'sign', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.ii-kar', text: DC + 'ী', roman: 'ii-kar', gloss: 'the other i sign, same sound today, chosen by spelling convention', kind: 'sign', anchor: { type: 'prior', id: 'bn.s.i-kar' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.nam', text: 'নাম', roman: 'nam', gloss: 'name', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.mama', text: 'মামা', roman: 'mama', gloss: 'uncle, your mother’s brother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.am', text: 'আম', roman: 'am', gloss: 'mango', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.nani', text: 'নানি', roman: 'nani', gloss: 'grandmother, your mother’s mother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.ami', text: 'আমি', roman: 'ami', gloss: 'I, the word you use most', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.ar', text: 'আর', roman: 'ar', gloss: 'and, or more of something', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.ki', text: 'কি', roman: 'ki', gloss: 'the question word that asks yes or no', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.kii', text: 'কী', roman: 'ki', gloss: 'what, the open question word, spelled with ী by convention', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.tin', text: 'তিন', roman: 'tin', gloss: 'three', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.rat', text: 'রাত', roman: 'rat', gloss: 'night', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.kan', text: 'কান', roman: 'kan', gloss: 'ear', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.kaka', text: 'কাকা', roman: 'kaka', gloss: 'uncle, your father’s younger brother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.nana', text: 'নানা', roman: 'nana', gloss: 'grandfather, your mother’s father', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.tara', text: 'তারা', roman: 'tara', gloss: 'star, and also they', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
]

/* First referenced tonight: in the checkpoint, the error hunt, and the
   i-sign portrait. */
export const misconceptions: Misconception[] = [
  {
    id: 'bn.vowel-length-real',
    name: 'Long and short vowels sound different',
    reply: 'The names dirgho and hrosso promise a length difference that modern speech no longer keeps. ই and ঈ sound identical, and so do উ and ঊ. The pairs live on in spelling only. You choose between them by convention, never by listening harder.',
  },
  {
    id: 'bn.kar-order-visual',
    name: 'A sign written first must be read first',
    reply: 'The signs ি and ে stand to the left of their consonant, but the consonant still speaks first. কি is ki, never ik. Where a letter is drawn and when it is spoken are two different orders. Later you will meet signs that wrap both sides of one letter.',
  },
]

export const night: Night = {
  id: 'bn-n02',
  index: 2,
  title: 'The vowel that walks ahead',
  promise: 'আ and its kar, the two i signs, the position trap drilled hard, and fourteen new words beside মা.',
  isGate: false,
  introduces: [
    'bn.l.aa', 'bn.s.aa-kar', 'bn.s.i-kar', 'bn.s.ii-kar',
    'bn.w.nam', 'bn.w.mama', 'bn.w.am', 'bn.w.nani',
    'bn.w.ami', 'bn.w.ar', 'bn.w.ki', 'bn.w.kii', 'bn.w.tin', 'bn.w.rat', 'bn.w.kan', 'bn.w.kaka', 'bn.w.nana', 'bn.w.tara',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n02-recall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose: 'Every night from now on opens the same way: before any new ink touches the page, yesterday’s ink is written from memory. Not read, not traced. Written, cold, because pulling a word out of your own head is what makes it stay there. Four words from last night are asked for below, one at a time. Try each one honestly first; a reveal is there if you need it, but only after a real attempt, and the night keeps honest count of which words needed it.',
      mechanic: {
        kind: 'recall',
        targets: ['মন', 'মা', 'কর', 'কম'],
        prompt: 'Four words from last night, asked for in this order: mon, the mind. Ma, mother. Kor, do. Kom, less. Write each one from memory before the night moves on.',
      },
    },
    {
      id: 'bn-n02-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'The stroke gets its name',
      prose: 'Last night you borrowed a tall stroke on trust to build মা. Tonight the borrowing is paid back: the stroke gets its name, its family, and its rules. One new letter and three small signs join your six shapes, and the word count leaps: fourteen new words, every one already living in your mouth. Tonight also holds the script’s most famous trap, a sign that stands before its letter yet speaks after it. We will walk into it slowly, on purpose, and drill it until it cannot surprise you. And near the end, your own voice from last night returns: your first dictation taken from your own recording.',
    },
    {
      id: 'bn-n02-review',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Steady last night’s ink',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'Recall pulled four words from memory. Now the wider sweep: the shapes and words from last night that wavered most, met again until they hold still.',
      },
    },
    {
      id: 'bn-n02-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Two forms for every vowel',
      prose: 'Here is the rule tonight hangs on. Every Bangla vowel owns two written forms, and position chooses between them. When a vowel starts a word, it stands as a full letter, the way অ opens অত. When the same vowel follows a consonant, it shrinks into a sign that attaches to that consonant, because the consonant gives up its hidden o to make room for the new vowel. So the aa of আম is the full letter আ standing first, while the aa of মা is a sign, the tall stroke you seated on the bench last night. Same sound, two forms, chosen by where the vowel stands. Tonight you learn the aa pair and the two i signs, and with them the words come flooding in.',
    },
    {
      id: 'bn-n02-aa',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
      title: 'আ, the open aa',
      specimen: {
        glyph: 'আ',
        roman: 'a',
        name: 'shore a, the open aa',
        anatomy: 'The whole of অ, then one more straight stem added on the right, so the letter ends in two parallel drops from the roof.',
        strokes: [
          'Draw the roof, left to right.',
          'Make অ under it: the open belly, then its spine.',
          'Add the second stem: one more straight drop at the right edge, sharing the same roof.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'অ ends in one spine on the right. আ carries a second stem beside it, two parallel drops from one roof. Count the drops before you trust the belly: one drop is অ, two drops is আ.',
          },
        ],
      },
      prose: 'This is আ, the wide open aa of aam and abba. On the page it is exactly অ plus one extra stem, and that one stroke is the whole difference between o and aa. As a full letter it stands wherever the aa sound starts a word: আম, mango, আমি, I, আর, and. Say those three aloud and feel the jaw drop at the front. That open jaw is what this letter writes.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'আ আ আ',
        prompt: 'আ আ আ',
        hints: [
          'Make অ first, then add the second stem at the right.',
          'Say aa as the second stem lands.',
          'Two parallel drops at the end, sharing one roof. Count them each time.',
        ],
      },
    },
    {
      id: 'bn-n02-lineup-a',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'অ or আ? One stroke apart',
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is আ, the open aa. Which one?',
        options: [
          {
            text: 'আ',
            correct: true,
            feedback: 'Yes. Count the drops on the right side: two parallel stems means আ, the open aa. A single spine means অ, the rounded o. One added stroke is the entire difference, so count before you trust the shape.',
          },
          {
            text: 'অ',
            feedback: 'This is অ, the rounded o. It ends in one spine, where আ carries a second stem beside the first. One extra stroke turns o into aa, which is why counting the drops is faster than squinting at the belly.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-akar',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
      title: 'া, the stroke that rides along',
      specimen: {
        glyph: DC + 'া',
        roman: 'a-kar',
        name: 'a-kar, the aa sign',
        anatomy: 'One tall straight stroke standing to the right of its consonant, hanging from the same roof, like a walking stick leaned against the letter.',
        strokes: [
          'Write the consonant first, whole.',
          'Drop one straight stroke from the roof, close against the consonant’s right side.',
          'Let the roofs touch, so sign and letter share one line above.',
        ],
        bridges: [
          {
            requires: 'arabic-script',
            kind: 'looks-like',
            note: 'If you read Arabic script, the aa stroke stands tall like the alif: one upright stroke, one long aa. A way to hold it in the hand you already have, not a story about where it came from.',
          },
        ],
      },
      prose: 'Here is last night’s borrowed stroke, paid back with its name. When aa follows a consonant, it stops being আ and becomes this sign, the a-kar: one tall stroke standing after the letter. মা is ম plus the stroke, ma, mother, exactly as you set it on the bench. The same stroke builds কা in কাকা, uncle, and রা in রাত, night. The consonant surrenders its hidden o and takes aa instead, and the stroke is the receipt. On the keyboard you type it in speaking order: consonant first, then the sign.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'মা কা রা',
        prompt: 'মা কা রা',
        hints: [
          'Letter first, whole and closed. The stroke comes second.',
          'Say each syllable as its stroke lands: ma, ka, ra.',
          'Keep the stroke straight and let it share the roof. A drooping a-kar is the commonest first-week wobble.',
        ],
      },
    },
    {
      id: 'bn-n02-ikar',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ি, the curl that walks ahead',
      specimen: {
        glyph: DC + 'ি',
        roman: 'i-kar',
        name: 'hrosso i-kar, the i sign',
        anatomy: 'A curl that stands to the left of its consonant and arcs up over the roof toward it, like a hand reaching back over a shoulder.',
        strokes: [
          'Place the curl before the consonant: rise from the baseline, then arc rightward over the roof.',
          'Write the consonant after it, tucked under the arc.',
          'Read them in the other order: consonant first, then the i.',
        ],
      },
      prose: 'Now the famous trap, worth walking through slowly. When the i sound follows a consonant it becomes this curl, and the curl stands to the LEFT of its consonant on the page while the consonant still speaks first. কি is drawn curl-then-ক and read ki. তিন, three, shows the curl before ত yet says tin. Your eye will want to read the curl first for about a week; every fluent reader of Bangla once stood exactly where you stand, and the trap fades with use, not with worry. Typing is kinder than it looks: press the consonant key first, then ি, and the screen moves the curl in front for you.',
      mechanic: {
        kind: 'meaning',
        prompt: 'কি writes ki, the yes-or-no question word. Which part do you SAY first?',
        options: [
          {
            text: 'The k of ক, even though the curl stands first on the page.',
            correct: true,
            feedback: 'Right. Drawn order and spoken order are two different orders. The curl walks ahead on the page, and the consonant still speaks first: ki, never ik. Hold onto that sentence; it settles the whole trap.',
          },
          {
            text: 'The i of ি, because whatever is written first must be read first.',
            misconceptionId: 'bn.kar-order-visual',
            feedback: 'That is the trap itself, named out loud: where a sign is drawn and when it is spoken are separate things. ি stands before its consonant on the page and after it in the mouth, so কি is ki, never ik.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-iikar',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ী, the curl that follows',
      specimen: {
        glyph: DC + 'ী',
        roman: 'ii-kar',
        name: 'dirgho i-kar, the other i sign',
        anatomy: 'A tall stroke standing after its consonant, its head curling back over the roof, the other-handed twin of ি.',
        strokes: [
          'Write the consonant first, whole.',
          'Drop the tall stroke after it, sharing the roof.',
          'Curl the head back over the roof, toward the consonant.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ি walks ahead of its letter and arcs forward over the roof. ী follows its letter and curls its head backward. Same sound in the mouth: ahead of the letter is ি, behind it is ী.',
          },
          {
            requires: 'none',
            kind: 'contrast',
            note: 'া is a bare tall stroke, roof to foot, and says aa. ী is also a tall stroke, but it wears a curled head over the roof and says i. Check the head before you trust the height.',
          },
        ],
      },
      prose: 'There is a second i sign, and here is the honest truth about it: ি and ী sound exactly the same in modern Bangla. The old names call them short i and long i, but no ear alive today hears any length. Which sign a word takes is spelling convention, settled by history, and mostly you will meet ি. The pair still earns its keep in one everyday place. কি with ি asks a question answered yes or no. কী with ী asks what. Same sound in the mouth; on the page, the sign carries the meaning.',
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these signs is ি, the one that stands BEFORE its consonant. Which?',
        options: [
          {
            text: DC + 'ি',
            correct: true,
            feedback: 'Yes. ি stands before its consonant, arcing forward over the roof. Its twin ী stands after the letter and curls its head backward. Position and curl direction are the two tells, and sound will never help you here.',
          },
          {
            text: DC + 'ী',
            feedback: 'This is ী, the sign that FOLLOWS its consonant, head curling back over the roof. The two i signs sound identical; they differ only in position and curl. The one that walks ahead of its letter is ি.',
          },
          {
            text: DC + 'া',
            feedback: 'This is the a-kar, the plain tall stroke for aa, with no curl over the roof at all. Both i signs carry a curl above the roof line; the aa stroke stays bare from top to bottom.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-isigns',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Write the two i signs',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'মি মী কি কী',
        prompt: 'মি মী কি কী',
        hints: [
          'Curl before the letter for ি. Letter before the stroke for ী.',
          'Say each syllable as you finish it: mi, mi, ki, ki. Same sounds, different signs.',
          'Keep the over-roof curls small. They arc above the letter, never through it.',
        ],
      },
    },
    {
      id: 'bn-n02-gauntlet',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'The gauntlet: strokes and curls',
      prose: 'Eight quick looks at tonight’s look-alikes: one drop against two, bare stroke against curled head, the curl that walks ahead against the one that follows. Fifteen seconds a look, counted where you can see them, and running out never fails you; it only marks the look as over the window. The teaching stays open as long as you need it.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 15,
        rounds: [
          {
            prompt: 'Which sign walks ahead of its letter on the page?',
            options: [
              { text: DC + 'ি', correct: true, feedback: 'Yes. ি stands to the left of its consonant and arcs forward over the roof, and the consonant still speaks first. The walker ahead is always ি.' },
              { text: DC + 'ী', feedback: 'ী follows its letter and curls its head backward over the roof. The sign that stands BEFORE its consonant on the page is ি, the forward-arcing curl.' },
              { text: DC + 'া', feedback: 'The a-kar always follows its consonant, a plain tall stroke after the letter. The sign that walks ahead of its letter is ি, the curl.' },
            ],
          },
          {
            prompt: 'Which letter says aa? Count the drops.',
            options: [
              { text: 'আ', correct: true, feedback: 'Right. Two parallel stems at the right edge, sharing one roof: that second drop is the whole difference, and it turns the rounded o into the open aa.' },
              { text: 'অ', feedback: 'One spine only, so this is অ, the rounded o that opens অত. The open aa needs the second stem standing beside the first. Count the drops each time.' },
            ],
          },
          {
            prompt: 'Which word is ma, mother?',
            options: [
              { text: 'মা', correct: true, feedback: 'Yes. ম plus the tall aa stroke, the first word this bench ever set. The stroke follows its letter in writing because the aa follows the m in your mouth.' },
              { text: 'মী', feedback: 'The tall stroke here wears a curled head over the roof, so it is ী and this reads mi. The bare stroke with no curl is the aa. Check the head before the height.' },
              { text: 'ম', feedback: 'A bare ম keeps only its hidden vowel and says mo, never ma. To reach the open aa, the tall stroke must stand beside the letter. মা needs both pieces.' },
            ],
          },
          {
            prompt: 'Which word is ki, the yes-or-no question?',
            options: [
              { text: 'কি', correct: true, feedback: 'Right. The forward curl ি before ক, read after it: ki. And because the sign is ি, this is the question a yes or a no can answer.' },
              { text: 'কী', feedback: 'This is কী with the after-curl ী, the open question that asks what. Your ear cannot split the two; only the sign on the page carries the difference.' },
              { text: 'কা', feedback: 'The bare tall stroke is the a-kar, so this reads ka, the syllable that opens কাকা. The i you want is a curl, and for this word it is ি, walking ahead of the ক.' },
            ],
          },
          {
            prompt: 'Which sign is the bare aa stroke?',
            options: [
              { text: DC + 'া', correct: true, feedback: 'Yes. Bare from roof to foot, no curl anywhere, standing after its letter: the a-kar, the receipt a consonant gets for trading its hidden o away.' },
              { text: DC + 'ী', feedback: 'This stroke wears a curled head back over the roof, so it is ী, an i sign. The aa stroke stays bare from top to bottom. The head is the tell.' },
              { text: DC + 'ি', feedback: 'This is ি, the forward curl that stands ahead of its letter. The aa sign is a plain tall stroke with no curl at all, standing after its consonant.' },
            ],
          },
          {
            prompt: 'Which word is tin, three?',
            options: [
              { text: 'তিন', correct: true, feedback: 'Yes. The curl stands before ত and is read after it: ti, then the open hook closes the word. Tin, three. The trap, walked correctly.' },
              { text: 'তীন', feedback: 'Your ear cannot fault this, because ি and ী are one sound today. Convention faults it: tin is fixed with ি. When sound cannot decide, spelling history does.' },
              { text: 'তনি', feedback: 'Here the curl stands before ন, so it belongs to the n and this reads toni. The curl attaches to the consonant it touches. In tin, the i follows the t.' },
            ],
          },
          {
            prompt: 'Which word is nam, name?',
            options: [
              { text: 'নাম', correct: true, feedback: 'Right. Na from ন wearing the tall stroke, then a bare final ম with its vowel silent. Nam, the word your own name will follow soon.' },
              { text: 'নম', feedback: 'Without the tall stroke, ন keeps only its hidden o and this reads nom. The wide open aa you hear in nam needs the a-kar leaning on the ন.' },
              { text: 'মান', feedback: 'মান reads man: same three sounds, opposite order. The word you want opens on the n. Match the first shape to the first sound before anything else.' },
            ],
          },
          {
            prompt: 'Which word is rat, night?',
            options: [
              { text: 'রাত', correct: true, feedback: 'Yes. র takes the tall stroke for its aa, and ত closes the word with a bare, silent-vowel t. Rat, the hour you are walking this road in.' },
              { text: 'রত', feedback: 'Without the a-kar this reads roto: the first letter falls back on its hidden o. The open aa you heard after the r needs the tall stroke leaning on র.' },
              { text: 'তার', feedback: 'তার reads tar, his or hers. Same shapes, opposite order. The word you want begins with the rolled r, so র must stand first on the page.' },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n02-bench-nam',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'The bench: assemble নাম',
      prose: 'Back to the bench, with the model still shown. নাম, name: three pieces in speaking order. Say the word slowly as you seat them and let each sound call for its piece.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'নাম',
        sorts: ['ন', 'া', 'ম', 'ি'],
        prompt: 'Nam, name. One beat: the na carries the tall stroke, and a bare ম closes the word.',
        hints: [
          'First sound first: ন, the open diving hook.',
          'The aa stroke seats itself right after the ন it belongs to.',
          'The final ম takes no sign at all. Its vowel stays silent, so the word ends on a bare m.',
        ],
      },
    },
    {
      id: 'bn-n02-bench-mama',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge মামা',
      prose: 'Now the scaffold comes away. Forge work shows no model: only the word in your ear and the pieces in the drawer. You are building মামা, and you have everything you need, because it is মা twice, and মা has been yours since last night. Two beats, four pieces, speaking order the whole way.',
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: 'মামা',
        sorts: ['ম', 'া', 'ম', 'া', 'ন', 'ি'],
        prompt: 'Mama, your mother’s brother. Two beats, ma and ma again, and each beat is one letter wearing one tall stroke.',
        hints: [
          'Two beats: ma, ma. Build the first beat completely before you start the second.',
          'Each beat is ম plus the aa stroke, in that order. The bench word মা, twice over.',
          'Nothing here is hidden: every aa in mama is written with its own tall stroke.',
        ],
      },
    },
    {
      id: 'bn-n02-errorhunt',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 1,
      title: 'The error hunt',
      prose: 'A new kind of work: proofreading. One word in the short line below is misspelled. Read the line aloud, sound each word against its letters, and tap the one that is wrong. A wrong tap costs nothing but teaches why that word is actually right.',
      mechanic: {
        kind: 'errorhunt',
        words: ['মা', 'আর', 'নানী'],
        wrongIndex: 2,
        correctForm: 'নানি',
        misconceptionId: 'bn.vowel-length-real',
        feedback: 'নানী wears the after-curl ী where the settled modern spelling of nani takes ি. Your ear cannot catch this one, because the two signs are one sound today. Convention catches it: grandmother is written নানি, forward curl, walking ahead of the ন.',
      },
    },
    {
      id: 'bn-n02-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The word wall, doubled',
      prose: 'One letter and three signs, and look what they unlock: fifteen words on the wall, fourteen of them new tonight, and your voice has carried every one of them for years. Read the wall aloud, beat by beat, at your own pace. তারা earns a smile on this road: it means star, and also they. And there stands মা among them, the bench word, now fully explained: ম plus the a-kar, nothing borrowed any more.',
      mechanic: {
        kind: 'decoder',
        text: 'মা আমি আর কি কী তিন রাত কান কাকা নানা তারা নাম মামা আম নানি',
        ledgerIds: [
          'bn.w.ma', 'bn.w.ami', 'bn.w.ar', 'bn.w.ki', 'bn.w.kii', 'bn.w.tin', 'bn.w.rat', 'bn.w.kan',
          'bn.w.kaka', 'bn.w.nana', 'bn.w.tara', 'bn.w.nam', 'bn.w.mama', 'bn.w.am', 'bn.w.nani',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n02-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: grandmother',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'নানি',
            correct: true,
            feedback: 'Right. The curl stands to the left of the final ন and is read after it: na, then ni. Written order and spoken order are two different orders, and you have now used both correctly.',
          },
          {
            text: 'নানী',
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'ি and ী sound exactly the same in modern Bangla, so your ear cannot make this choice. Convention makes it, and the common modern spelling of nani takes ি. When sound cannot decide, spelling history does.',
          },
          {
            text: 'নানই',
            misconceptionId: 'bn.kar-order-visual',
            feedback: 'This gives the final i its full letter ই, as if a sound kept its standalone form everywhere. Inside a word, i after a consonant becomes the sign ি, drawn before the letter it follows in sound.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: night',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'রাত',
            correct: true,
            feedback: 'Yes. র takes the tall stroke for its aa, then ত closes the word with a bare t: rat, night. The final consonant keeps its vowel silent, exactly as your mouth says it.',
          },
          {
            text: 'রত',
            feedback: 'Without the tall stroke, the first letter keeps only its hidden o and this reads roto. The wide open aa you heard after the r needs the a-kar leaning on র.',
          },
          {
            text: 'তার',
            feedback: 'তার reads tar: his, hers, or a wire. Same three sounds, opposite order. Match the first sound you heard, the rolled r, to the first shape on the page.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Spell the word for I',
      mechanic: {
        kind: 'meaning',
        prompt: 'Which spelling writes ami, the word for I?',
        options: [
          {
            text: 'আমি',
            correct: true,
            feedback: 'Yes. The aa sound starts the word, so it stands as the full letter আ. The i follows the m in sound, so it shrinks into the curl ি, drawn ahead of ম. Both of tonight’s rules, working in one small word.',
          },
          {
            text: 'অমি',
            feedback: 'অ writes the rounded o, so this reads omi. The word for I opens with the wide aa, which is the two-stemmed letter আ. Count the stems at the front of the word.',
          },
          {
            text: 'আমী',
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'Your ear cannot fault this spelling, because ি and ী are one sound today. Convention faults it: ami is fixed with ি, and only spelling history could have told you so.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'কি or কী?',
      mechanic: {
        kind: 'meaning',
        prompt: 'You ask a friend, tumi asbe ki, hoping for a yes or a no. Which spelling does that ki take?',
        options: [
          {
            text: 'কি',
            correct: true,
            feedback: 'Right. The yes-or-no particle is কি with ি. Its sound-twin কী asks what instead. The mouth says one thing; the page splits it into two meanings, and you now hold both.',
          },
          {
            text: 'কী',
            feedback: 'কী is the open question, what: tumi kii khabe asks what you will eat. A question expecting yes or no takes কি with ি. Same sound, two jobs, split only on the page.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Why the stroke and not the letter',
      mechanic: {
        kind: 'meaning',
        prompt: 'নাম writes its aa with the stroke া, never the letter আ. Why?',
        options: [
          {
            text: 'Because the aa follows a consonant here, and a vowel after a consonant shrinks into its sign.',
            correct: true,
            feedback: 'Exactly. Position chooses the form. The aa in nam comes after the n, so it rides on ন as the a-kar. The full letter আ only stands where the aa sound itself opens the word, as in আম.',
          },
          {
            text: 'Because the stroke is a shorter aa and the letter আ is a longer one.',
            feedback: 'No length divides them: stroke and letter say exactly the same aa. What divides them is position. After a consonant the vowel becomes a sign; at the front of a word it stands as the full letter.',
          },
          {
            text: 'Either would do, and the writer picks whichever looks better.',
            feedback: 'The choice is never free. আ at the front of a word, া after a consonant, with no third option. Writing নআম with the full letter inside the word is a spelling error every reader would catch.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: uncle',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'কাকা',
            correct: true,
            feedback: 'Right. Two beats, ka and ka, each one a ক wearing its own tall stroke. কাকা, your father’s younger brother, built exactly like মামা: one syllable, twice over.',
          },
          {
            text: 'কক',
            feedback: 'Two bare letters keep only their hidden o and this reads koko. The wide open aa you heard in both beats needs a tall stroke on each ক. Every aa in kaka is written down.',
          },
          {
            text: 'কিকা',
            feedback: 'The first sign here is the curl ি, so the first beat reads ki, not ka. The word you heard opens on the open-jaw aa, which is the bare tall stroke, not the curl.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-check7',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Spell the mango',
      mechanic: {
        kind: 'meaning',
        prompt: 'Which spelling writes aam, the mango from the letter’s garden?',
        options: [
          {
            text: 'আম',
            correct: true,
            feedback: 'Yes. The aa sound opens the word, so it stands as the full two-stemmed letter আ, and the bare ম closes it with a silent vowel. আম, the mango the letter is saving for you.',
          },
          {
            text: 'অম',
            feedback: 'অ is the rounded o, so this reads om. The mango opens with the wide open aa, and at the front of a word that is the full letter আ, two drops from one roof. Count the stems.',
          },
          {
            text: 'াম',
            feedback: 'The tall stroke is a sign, and a sign cannot stand alone: it must lean on a consonant that comes before it. When the aa sound itself opens a word, it stands as the full letter আ.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-longcopy',
      beat: 'apply',
      mode: 'production',
      minutes: 3,
      title: 'A whole sentence of the letter',
      prose: 'Last night your hand traced the letter’s signature. Tonight you type a whole sentence of it, and it is the sentence at the letter’s heart: মন খারাপ করিস না। Mon kharap korish na. Do not be sad. Count what is already yours: মন was your first word ever, রা you traced tonight, রি is র with the forward curl walking ahead of it, and না is ন wearing the stroke. Two shapes are honestly ahead of you, and the board already carries their keys, so we name them now: খ, the breathy kho of kharap, waiting on night 5, and স, the s sound, night 3. Press their keys knowingly. One more honest note: the letter ends this sentence with the danda, the standing stroke that closes a Bangla sentence the way a full stop closes an English one. The board has no danda key yet, so tonight the sentence ends without it.',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: 'মন খারাপ করিস না',
        prompt: 'মন খারাপ করিস না',
        hints: [
          'Four words, a space between each: মন, then খারাপ, then করিস, then না.',
          'খারাপ walks in three pieces: খ with the tall stroke, then রা, then a bare প from the night 3 row.',
          'করিস is ক, then রি with its forward curl walking ahead of the র, then স. Speaking order on the keys, always.',
        ],
      },
    },
    {
      id: 'bn-n02-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 5,
      title: 'The ladder: race last night’s you',
      prose: 'The ladder again, one rung higher. Tonight’s line mixes both nights, because real reading never sorts its words by lesson: old shapes against new signs, twelve words in one breath line. Three reads aloud, as before. The first sets tonight’s mark in seconds, the second and third race it. The rival is still the only one this road allows: you, a few minutes younger. Whether each read was clean stays your own word, and the scoresheet says so plainly.',
      mechanic: {
        kind: 'ladder',
        text: 'মন আর মা কত রাত নরম তারা কর নাম আমি তিন কান',
        ledgerIds: ['bn.w.mon', 'bn.w.ar', 'bn.w.ma', 'bn.w.koto', 'bn.w.rat', 'bn.w.norom', 'bn.w.tara', 'bn.w.kor', 'bn.w.nam', 'bn.w.ami', 'bn.w.tin', 'bn.w.kan'],
      },
    },
    {
      id: 'bn-n02-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'Your own voice, your first word',
      prose: 'Last night you read your first words into the recording, and মন was one of them. Play your own reading back now and listen for it. When you hear yourself say mon, write the word. This is the letter-home loop closing for the first time: your voice on one side, your writing on the other. If the recording is missing, this block will say so honestly, and you can write the word from memory instead.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'মন',
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'One beat, two shapes, no signs anywhere. The hidden o sings inside ম.',
          'You said this word yourself. Match your own voice, sound to key: ম, then ন.',
          'Mon, mind. The first word of the road, now written from your own mouth.',
        ],
      },
    },
    {
      id: 'bn-n02-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The second line of your letter',
      prose: 'Last night your letter home got its first word. Tonight it gets a line. Fourteen new words joined you tonight, and some of them are exactly the words letters home are made of: mother, and, night, star, I. Choose a frame below and write it in script, or switch to your own words and build a line of your own from anything the road has taught you. Every line you write is kept, in order, and on night 30 they come back to you as one letter, yours.',
      mechanic: {
        kind: 'reply',
        intro: 'Write the second line of your letter home. A frame if you want company, your own line if tonight already gave you the words.',
        frames: [
          {
            text: 'মা কত রাত',
            gloss: 'Ma, koto rat. Ma, so many nights. The words a letter home has opened with for as long as people have been away.',
          },
          {
            text: 'তারা আর আমি',
            gloss: 'Tara ar ami. The stars and I. For the one who studies at night, which, tonight, is you.',
          },
        ],
      },
    },
    {
      id: 'bn-n02-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 2,
      title: 'Teach the trap back',
      prose: 'Say it to the empty room, in Bangla if you like. Where does the curl ি stand, and when is it read? Why does আম begin with a full letter while মা ends with a sign? And what, honestly, is the difference in sound between ি and ী? If your three answers are, to the left but read after, position picks the form, and no difference at all, then tonight is yours: the borrowed stroke has its name, the trap is drilled, and your letter home is two lines long.',
    },
  ],
}
