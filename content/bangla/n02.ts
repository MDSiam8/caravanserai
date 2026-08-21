/**
 * Night 2, "The vowel that walks ahead". আ and its kar, the two i signs
 * each with their own specimen, the position trap drilled and checked, a
 * review sitting before new ink, a fifteen word wall, and the first
 * dictation taken from the learner's own night 1 recording
 * ({ seed: 'bn-seed-letter' }).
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
  { id: 'bn.w.ma', text: 'মা', roman: 'ma', gloss: 'mother, the word this road is walking toward', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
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

/* First referenced tonight, in the position drill and the checkpoint. */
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
  promise: 'আ and its kar, the two i signs, the position trap, and fifteen words including মা.',
  isGate: false,
  introduces: [
    'bn.l.aa', 'bn.s.aa-kar', 'bn.s.i-kar', 'bn.s.ii-kar',
    'bn.w.nam', 'bn.w.mama', 'bn.w.am', 'bn.w.nani',
    'bn.w.ma', 'bn.w.ami', 'bn.w.ar', 'bn.w.ki', 'bn.w.kii', 'bn.w.tin', 'bn.w.rat', 'bn.w.kan', 'bn.w.kaka', 'bn.w.nana', 'bn.w.tara',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n02-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'Fifteen words are waiting',
      prose: 'Last night gave you six shapes and eight words. Tonight adds one letter and three small signs, and the word count leaps: fifteen more real words, among them মা, the one this whole road is named for. Your own voice from last night is waiting too. Near the end of tonight you will take your first dictation from it.',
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
        intro: 'Before new ink, a few minutes to steady the old: the shapes and words from last night that wavered most, met again until they hold still.',
      },
    },
    {
      id: 'bn-n02-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Two forms for every vowel',
      prose: 'Here is the rule tonight hangs on. Every Bangla vowel owns two written forms, and position chooses between them. When a vowel starts a word, it stands as a full letter, the way অ opens অত. When the same vowel follows a consonant, it shrinks into a sign that attaches to that consonant, because the consonant gives up its hidden o to make room for the new vowel. So the aa of আম is the full letter আ standing first, while the aa of মা is a sign, the tall stroke leaning on ম. Same sound, two forms, chosen by where the vowel stands. Tonight you learn the aa pair and the two i signs, and with them the words come flooding in.',
    },
    {
      id: 'bn-n02-aa',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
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
      minutes: 2,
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
      },
      prose: 'When aa follows a consonant, it stops being আ and becomes this sign, the a-kar: one tall stroke standing after the letter. মা is ম plus the stroke, ma, mother. The same stroke builds কা in কাকা, uncle, and রা in রাত, night. The consonant surrenders its hidden o and takes aa instead, and the stroke is the receipt. On the keyboard you type it in speaking order: consonant first, then the sign.',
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
      minutes: 1,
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
      minutes: 1,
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
      id: 'bn-n02-copy',
      beat: 'practice',
      mode: 'production',
      minutes: 1,
      title: 'Type the word for name',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: 'নাম',
        prompt: 'নাম',
        hints: [
          'Three shapes in speaking order: ন, then the a-kar, then ম.',
          'Type the sign া, not the letter আ. Mid-word aa is always the leaning stroke.',
          'The screen joins the three roofs into one line. On the keyboard, your whole job is the right order.',
        ],
      },
    },
    {
      id: 'bn-n02-dict',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Write what you hear',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'মামা',
        prompt: { audio: pending },
        hints: [
          'Two beats: ma, ma. Each beat is one ম wearing one tall stroke.',
          'Type the four in strict speaking order: ম, then া, then ম, then া.',
          'This is the mama you have called across a room a thousand times. Trust the sound and let the keys follow it.',
        ],
      },
    },
    {
      id: 'bn-n02-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'The word wall, doubled',
      prose: 'One letter and three signs, and look what they unlock: fifteen words, and your voice has carried every one of them for years. Read the wall aloud, beat by beat, at your own pace. তারা earns a smile on this road: it means star, and also they. And here stands মা itself, two shapes, the word the letter home is signed with.',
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
      id: 'bn-n02-mix',
      beat: 'challenge',
      mode: 'production',
      minutes: 2,
      title: 'Mix the two nights',
      prose: 'Now the two nights shuffle together, old shapes against new signs, because real reading never sorts its words by lesson.',
      mechanic: {
        kind: 'decoder',
        text: 'মন আর মা কত রাত নরম তারা কর',
        ledgerIds: ['bn.w.mon', 'bn.w.ar', 'bn.w.ma', 'bn.w.koto', 'bn.w.rat', 'bn.w.norom', 'bn.w.tara', 'bn.w.kor'],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n02-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'Your own voice, your first word',
      prose: 'Last night you read your two first words into the recording, and মন was one of them. Play your own reading back now and listen for it. When you hear yourself say mon, write the word. This is the letter-home loop closing for the first time: your voice on one side, your writing on the other. If the recording is missing, this block will say so honestly, and you can write the word from memory instead.',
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
      id: 'bn-n02-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Teach the trap back',
      prose: 'Say it to the empty room, in Bangla if you like. Where does the curl ি stand, and when is it read? Why does আম begin with a full letter while মা ends with a sign? And what, honestly, is the difference in sound between ি and ী? If your three answers are, to the left but read after, position picks the form, and no difference at all, then tonight is yours, and fifteen new words walked in to prove it.',
    },
  ],
}
