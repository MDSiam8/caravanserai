/**
 * Night 3, "The everyday letters". Six workhorse consonants, each with its
 * own specimen, and the first real reading wall: ten new words on top of
 * the four the syllabus always promised. This module carries exactly the
 * ledger rows taught tonight; the track is assembled in ./index.ts.
 *
 * bn.sho-by-ear is first referenced tonight (the মাশ distractor in the
 * checkpoint) but its registry entry still lives in ./meta.ts; index.ts
 * restores canonical order either way.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending } from './glyphs'

/* Night 3: six everyday consonants, and the floodgate of words they open */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.pa', text: 'প', roman: 'po', gloss: 'the p of pani', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.ba', text: 'ব', roman: 'bo', gloss: 'the b of baba and bari', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.la', text: 'ল', roman: 'lo', gloss: 'the l of lal', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.sa', text: 'স', roman: 'sho', gloss: 'usually sh in speech, as in shob; a true s in clusters', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.da', text: 'দ', roman: 'do', gloss: 'the soft d of dada, tongue on the teeth', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.ga', text: 'গ', roman: 'go', gloss: 'the g of gan', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.baba', text: 'বাবা', roman: 'baba', gloss: 'father', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.dada', text: 'দাদা', roman: 'dada', gloss: 'grandfather, your father’s father', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.kolom', text: 'কলম', roman: 'kolom', gloss: 'pen', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.gan', text: 'গান', roman: 'gan', gloss: 'song', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.na', text: 'না', roman: 'na', gloss: 'no', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.shob', text: 'সব', roman: 'shob', gloss: 'all, everything', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.lal', text: 'লাল', roman: 'lal', gloss: 'red', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.pani', text: 'পানি', roman: 'pani', gloss: 'water', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.din', text: 'দিন', roman: 'din', gloss: 'day', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.shokal', text: 'সকাল', roman: 'shokal', gloss: 'morning', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.gorom', text: 'গরম', roman: 'gorom', gloss: 'hot', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.dam', text: 'দাম', roman: 'dam', gloss: 'price', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.mash', text: 'মাস', roman: 'mash', gloss: 'month', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.bas', text: 'বাস', roman: 'bas', gloss: 'bus', kind: 'word', anchor: { type: 'loan', source: 'English bus' }, taughtNight: 3, audio: pending },
]

/* bn.sho-by-ear is referenced tonight by id; its entry stays in ./meta.ts
   until the track-wide reconciliation moves it. Nothing is duplicated. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n03',
  index: 3,
  title: 'The everyday letters',
  promise: 'Six workhorse consonants and fourteen new words, from water to morning to the price of things.',
  isGate: false,
  introduces: [
    'bn.l.pa', 'bn.l.ba', 'bn.l.la', 'bn.l.sa', 'bn.l.da', 'bn.l.ga',
    'bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan',
    'bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.pani', 'bn.w.din',
    'bn.w.shokal', 'bn.w.gorom', 'bn.w.dam', 'bn.w.mash', 'bn.w.bas',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n03-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 1,
      title: 'Fourteen words before breakfast',
      prose:
        'Two nights in, you can read twenty-three words. By the end of tonight it is thirty-seven. The six letters below are the workhorses of everyday Bangla, and the moment they land, water, morning, price and the word for everything all turn from ink into speech. Say every new word out loud when it appears. Your ear already owns these sounds; the page is catching up.',
    },
    {
      id: 'bn-n03-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Old ink first',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'Before new letters, steady the stars that wobble. A few minutes with what you already own keeps it yours.',
      },
    },
    {
      id: 'bn-n03-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Two of tonight’s letters are twins of two you know',
      prose:
        'Bangla arranges many consonants in pairs: a quiet letter and its voiced twin. Put your fingers on your throat and say po, then bo. The buzz you feel on bo is the only difference between them. Tonight’s ব is the buzzing twin of প, and tonight’s গ is the buzzing twin of ক from night one. The other three letters, দ, স and ল, come alone but work everywhere. Six shapes for six sounds you have said your whole life.',
    },
    {
      id: 'bn-n03-ba',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'ব, the buzzing b',
      specimen: {
        glyph: 'ব',
        roman: 'bo',
        name: 'bo',
        anatomy:
          'ব hangs from the matra as a closed triangle: a straight left side, a sloping right side, and the top sealed shut. Nothing pokes above or below.',
        strokes: [
          'Pull a straight line down from the top left.',
          'From the bottom point, climb the slope up and to the right, back to the top.',
          'Seal it with the matra, drawn left to right across the roof.',
        ],
      },
      prose:
        'ব opens বাবা, father, and বাস, the bus you already call by its English name. Fingers on your throat: baba buzzes from the very first beat. That buzz is ব. Trace the letter alone, then inside the word.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ব বাবা',
        prompt: 'ব বাবা',
        hints: [
          'Down the left side, up the slope, then the matra across the top.',
          'In বাবা, each ব takes its own tall aa stroke after it. Two beats, two strokes.',
          'Say ba out loud at each beat. The sound is the anchor; the triangle is only its house.',
        ],
      },
    },
    {
      id: 'bn-n03-pa',
      beat: 'practice',
      mode: 'recognition',
      minutes: 1,
      title: 'প, the quiet twin',
      specimen: {
        glyph: 'প',
        roman: 'po',
        name: 'po',
        anatomy:
          'প is open at the top: the left line stops short with a small curl before it reaches the matra, and the body swings round in one bowl. ব seals itself shut; প leaves that gap.',
        strokes: [
          'Start at the small curl below the matra and swing down into a round bowl.',
          'Rise up the right side until you reach the top.',
          'Draw the matra across, letting the gap on the left stay open.',
        ],
      },
      prose:
        'প is ba with the voice switched off: the p of পানি, water. On the page the difference is the top. ব is sealed; প keeps a gap. One buzz to listen for, one gap to look for.',
      mechanic: {
        kind: 'meaning',
        prompt: 'Three shapes, one letter. Which of these is প, the p of pani?',
        options: [
          {
            text: 'প',
            correct: true,
            feedback: 'Yes. The open top and the round bowl give it away. Say po as you look, and let the sound settle on the gap.',
          },
          {
            text: 'ব',
            feedback: 'This one is sealed into a full triangle, top and all. That seal means the buzzing bo. The quiet p of pani leaves its top open.',
          },
          {
            text: 'র',
            feedback: 'র is a closed shape too, with one extra mark: a small slash cutting its lower side. The slash is র’s signature. No slash, no ro, and no open top either.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-da',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'দ, the soft d',
      specimen: {
        glyph: 'দ',
        roman: 'do',
        name: 'do',
        anatomy:
          'দ is one bowed stroke, like a crescent moon leaning left, open toward the right, with a short tail that kicks out at the bottom.',
        strokes: [
          'Begin under the matra and swing down and to the left in one curve.',
          'Round the bottom and let the tail flick out to the right.',
          'Finish with the matra along the top.',
        ],
      },
      prose:
        'দ is the d of দাদা, said with the tongue touching the teeth, softer than any English d. It opens দিন, day, and দাম, price, two words you use before noon. Keep the belly round when you trace it.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'দ দিন',
        prompt: 'দ দিন',
        hints: [
          'One breath, one curve: swing down and left, round the bottom, flick the tail.',
          'In দিন, the curl ি stands to the left of দ on the page, but your mouth says di first. Draw left to right; read the way you speak.',
          'Close the word with ন, the letter that ends your own নাম.',
        ],
      },
    },
    {
      id: 'bn-n03-ga',
      beat: 'practice',
      mode: 'recognition',
      minutes: 1,
      title: 'গ, the buzzing g',
      specimen: {
        glyph: 'গ',
        roman: 'go',
        name: 'go',
        anatomy:
          'গ is open at the top like প, but where প swings round in one bowl, গ stands on a straight right leg, its left side rising to a blunt tip at the gap.',
        strokes: [
          'Start at the open tip on the left and curve down along the bottom.',
          'Rise into the straight right leg, up to the top.',
          'Draw the matra across, keeping the left gap open.',
        ],
      },
      prose:
        'গ opens গান, song, and গরম, hot. It is ক with the voice switched on, the same trade ব and প make. Two open-topped letters now live side by side, so look closely before you choose.',
      mechanic: {
        kind: 'meaning',
        prompt: 'Two letters leave their tops open. Which of these is গ, the g of gan?',
        options: [
          {
            text: 'গ',
            correct: true,
            feedback: 'Yes. Open at the top and standing on a straight right leg, like a jug waiting to be filled. That leg is what প never has.',
          },
          {
            text: 'প',
            feedback: 'Close, and that closeness is the whole point of this lineup. প keeps its top open too, but its body swings round in one bowl. গ stands on a straight right leg.',
          },
          {
            text: 'ব',
            feedback: 'ব seals itself into a triangle, top and all, and it buzzes as b, not g. The letter you want leaves a gap in its roof and stands on a straight leg.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-sa',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'স, the letter that says sh',
      specimen: {
        glyph: 'স',
        roman: 'sho',
        name: 'sho',
        anatomy:
          'স stands on a straight right wall, and at the bottom left it ties an open loop with a slanting thread pulled through it. ম is its close cousin: ম’s knot is solid, স’s loop shows the thread.',
        strokes: [
          'Tie the open loop at the bottom left and pull the slanting thread through it.',
          'Rise into the straight right wall, up to the top.',
          'Close with the matra across the roof.',
        ],
      },
      prose:
        'Roman letters write স as s, but in your mouth it is usually sh. সব, everything, is shob. মাস, month, is mash. Only inside clusters, like the skul of school, does it keep a true s sound. You have said all of this correctly your whole life. Nothing to fix; one shape to learn.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'স সব',
        prompt: 'স সব',
        hints: [
          'Loop first, thread through, then the straight wall and the matra.',
          'Do not let the loop close into ম’s solid knot. The visible thread is the difference.',
          'In সব, no vowel marks anywhere: the hidden o carries sho, and the final ব keeps its vowel silent. Shob.',
        ],
      },
    },
    {
      id: 'bn-n03-la',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'ল, the l of lal',
      specimen: {
        glyph: 'ল',
        roman: 'lo',
        name: 'lo',
        anatomy:
          'ল begins like ন, a bend hanging from the matra, then the line curls back and climbs up inside itself at the bottom, a small wave that turns on itself. ন stops after one bend; ল adds the climb.',
        strokes: [
          'Drop from the top and bend at the bottom, the way ন does.',
          'Where ন would stop, keep going: curl left and climb back up inside.',
          'Finish with the matra across the top.',
        ],
      },
      prose:
        'ল is the l of লাল, red, and it sits in the middle of কলম, pen, and সকাল, morning. Watch it next to ন: one extra curl at the bottom is the entire difference, so make that curl on purpose every time.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ল লাল',
        prompt: 'ল লাল',
        hints: [
          'Bend like ন, then curl back and climb. The climb is what makes it ল.',
          'In লাল the same letter opens and closes the word, with one tall aa stroke between.',
          'Say la, l as you trace. The final ল keeps its hidden vowel silent.',
        ],
      },
    },
    {
      id: 'bn-n03-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Two beats, one buzz',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'বাবা',
            correct: true,
            feedback: 'Yes. ব buzzes in the throat, and each of the two beats carries its own tall aa stroke.',
          },
          {
            text: 'পাপা',
            feedback: 'প is the voice-off twin, the p of pani. The word you heard buzzes from its very first beat, and that buzz belongs to ব.',
          },
          {
            text: 'বাব',
            feedback: 'This spelling stops a stroke short and reads bab, one closed beat. Baba has two beats, ba and ba, so the second ব needs its own aa stroke.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Find the letter',
      mechanic: {
        kind: 'meaning',
        prompt: 'কলম is the pen you write with: ko, lo, m. Which of its three shapes says lo?',
        options: [
          {
            text: 'ক',
            feedback: 'ক opens the word with ko. You want the middle beat: count ko, lo, m on your fingers and pick the second shape.',
          },
          {
            text: 'ল',
            correct: true,
            feedback: 'Yes. The middle shape carries lo, with the hidden vowel doing the o. There is no vowel mark anywhere in the whole word.',
          },
          {
            text: 'ম',
            feedback: 'ম closes the word, and a closing consonant usually lets its hidden vowel go silent: kolom, never kolomo. The lo lives one shape earlier.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The buzz, again',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'গান',
            correct: true,
            feedback: 'Yes. গ buzzes where ক stays quiet, and ন closes the word: gan, the song.',
          },
          {
            text: 'কান',
            feedback: 'কান, the ear, is one of your night-two words, and it starts with the quiet ক. The word you heard buzzes from the very first sound, and that buzz is গ.',
          },
          {
            text: 'গা',
            feedback: 'গা is real too, the word for the body, but it stops after one beat. The word you heard carries a second beat that ends on ন.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'A month, by convention',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'মাস',
            correct: true,
            feedback: 'Yes. The month is মাস. That closing sh sound is স by convention, and knowing the word is the only way to know its spelling. Now you know it.',
          },
          {
            text: 'মাশ',
            misconceptionId: 'bn.sho-by-ear',
            feedback: 'শ is a second sh letter waiting on a later night, and here it sounds identical to স. No amount of listening separates them. The month wears স, and only the word itself could teach you that.',
          },
          {
            text: 'মা',
            feedback: 'মা is the dearest word on tonight’s wall, but it is a single beat: ma. The word you heard adds a closing sh sound, written স.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Read for meaning',
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is লাল, the red of ripe chillies. Which one?',
        options: [
          {
            text: 'লাল',
            correct: true,
            feedback: 'Yes. The same ল opens and closes it, with one tall aa stroke in the middle. Red reads lal.',
          },
          {
            text: 'কাল',
            feedback: 'কাল swaps the first shape for ক and reads kal, the word that covers both yesterday and tomorrow. For the colour, the shapes at both ends must match.',
          },
          {
            text: 'গাল',
            feedback: 'গাল reads gal, the cheek, and it opens with the buzzing গ. The colour opens with the same ল it closes with.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-dict',
      beat: 'practice',
      mode: 'production',
      minutes: 1,
      title: 'Write what you hear',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'দাদা',
        prompt: { audio: pending },
        hints: [
          'Four key presses: দ, then the aa sign, then দ, then the aa sign again.',
          'The aa sign has its own key. Press it after each দ and it stands up as the tall stroke.',
          'Same rhythm as মামা from night two: two beats, each one a consonant wearing aa.',
        ],
      },
    },
    {
      id: 'bn-n03-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The reading wall',
      prose:
        'Twelve words, ten of them new tonight, every one built from letters you own and every one a word you already say. Read the wall out loud, top to bottom, finger keeping the place. It starts with মা, mother, from night two: the word this road walks toward leads the wall.',
      mechanic: {
        kind: 'decoder',
        text: 'মা না সব লাল পানি দিন রাত সকাল গরম দাম মাস বাস',
        ledgerIds: [
          'bn.w.ma', 'bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.pani', 'bn.w.din',
          'bn.w.rat', 'bn.w.shokal', 'bn.w.gorom', 'bn.w.dam', 'bn.w.mash', 'bn.w.bas',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n03-read',
      beat: 'challenge',
      mode: 'production',
      minutes: 2,
      title: 'Old ink and new',
      prose:
        'Every night so far meets on this one line. Read it aloud twice: once slowly, once at the speed you speak.',
      mechanic: {
        kind: 'decoder',
        text: 'মা নাম মন বাবা দাদা আম পানি কলম গান রাত',
        ledgerIds: [
          'bn.w.ma', 'bn.w.nam', 'bn.w.mon', 'bn.w.baba', 'bn.w.dada',
          'bn.w.am', 'bn.w.pani', 'bn.w.kolom', 'bn.w.gan', 'bn.w.rat',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n03-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'One word from your own voice',
      prose:
        'Play your recording from night one and listen for baba. If your letter names him, the word is waiting there in your own voice. Say it out loud either way, then take it down in script.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'বাবা',
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'Listen first, type second. The buzzing b is ব.',
          'Two beats, two aa signs: ব, aa, ব, aa.',
          'You chose this spelling in the checkpoint tonight. Trust your fingers.',
        ],
      },
    },
    {
      id: 'bn-n03-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Teach the sh letter',
      prose:
        'Close the night out loud. Which letter do roman spellings write as s even though it usually says sh? Prove it with shob and mash, then name the one place it keeps a true s sound. When you can teach a rule to an empty kitchen, the rule is yours. Tomorrow the vowels step forward.',
    },
  ],
}
