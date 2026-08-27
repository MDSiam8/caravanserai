/**
 * Night 3, "The everyday letters", rebuilt to the hour. Yesterday's Ink
 * opens the night, a review sitting steadies the old shapes, six workhorse
 * consonants land with specimens and bridges, the look-alike gauntlet
 * drills the প ব র family, the punch bench builds words (one assemble, two
 * forge), a seventeen word wall, a six question checkpoint, the letter's
 * third sentence copied long, the first cumulative ladder, and one line of
 * the learner's own reply home.
 *
 * This module carries exactly the ledger rows taught tonight; the track is
 * assembled in ./index.ts. bn.sho-by-ear, bn.vowel-length-real and
 * bn.inherent-vowel-everywhere are referenced tonight by id; their entries
 * live in ./meta.ts and ./n02.ts, and index.ts restores canonical order.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending } from './glyphs'

/* The third sentence of THE_LETTER (the canon letter home lives in ./n01).
   Quoted verbatim: the long-copy block walks the letter one sentence per
   night, and this is night three's sentence. */
const LETTER_SENTENCE_3 = 'আজ সকালে উঠানে বসে তোর কথা ভাবছিলাম।'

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
  { id: 'bn.w.kal', text: 'কাল', roman: 'kal', gloss: 'yesterday and tomorrow, one word for both, sorted by the sentence around it', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
]

/* bn.sho-by-ear and bn.inherent-vowel-everywhere are referenced tonight by
   id; their entries stay in ./meta.ts. bn.vowel-length-real lives in
   ./n02.ts. Nothing is duplicated. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n03',
  index: 3,
  title: 'The everyday letters',
  promise: 'Six workhorse consonants, the word bench, and fifteen new words, from water to morning to the price of things.',
  isGate: false,
  introduces: [
    'bn.l.pa', 'bn.l.ba', 'bn.l.la', 'bn.l.sa', 'bn.l.da', 'bn.l.ga',
    'bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan',
    'bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.pani', 'bn.w.din',
    'bn.w.shokal', 'bn.w.gorom', 'bn.w.dam', 'bn.w.mash', 'bn.w.bas', 'bn.w.kal',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n03-ink',
      beat: 'spark',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose:
        'Two nights in, you can read twenty-three words. By the end of tonight it is thirty-eight, because the six letters waiting below are the workhorses of everyday Bangla. Water, morning, father, the price of things and the word for everything all arrive in this one sitting. But old ink comes first, every night, always. Writing a word from memory, with no model on the page, is what turns last night from something you saw into something you own. So before any new shape, four words from night two, written from their sounds alone. If one will not come, that is useful news, not a failure: it tells the road what to hand you again.',
      mechanic: {
        kind: 'recall',
        targets: ['মা', 'নাম', 'রাত', 'আমি'],
        prompt:
          'Write these four from memory, sound to shape, before any new letter touches the page: ma, nam, rat, ami. Say each word out loud first, then let the fingers remember.',
      },
    },
    {
      id: 'bn-n03-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 4,
      title: 'Steady what wavers',
      prose:
        'Now the shapes that wobbled. The road keeps an honest note of which letters and words hesitated under your hand, and it hands the most wavering ones back to you here, before the new letters ask for room.',
      mechanic: {
        kind: 'review',
        count: 8,
        intro: 'Eight of your most wavering shapes and words, met again until they hold still. Old ink is the floor the new letters stand on.',
      },
    },
    {
      id: 'bn-n03-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Two of tonight’s letters are twins of two you know',
      prose:
        'Bangla arranges many consonants in pairs: a quiet letter and its voiced twin. Put your fingers flat on your throat and say po, then bo. Your lips do the same work both times. The buzz you feel under your fingers on bo is the only difference, and it is the whole difference. Tonight’s ব is the buzzing twin of প, and tonight’s গ is the buzzing twin of ক from night one. Keep your fingers on your throat for one more pair: ko, go. Same trade. The other three letters of the night, দ, স and ল, come without twins but work everywhere: they sit inside day, morning, red, pen and month. Six shapes for six sounds you have said your whole life. Your mouth finished this lesson years ago; tonight the hand and the eye catch up.',
    },
    {
      id: 'bn-n03-ba',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
      title: 'ব, the buzzing b',
      specimen: {
        glyph: 'ব',
        roman: 'bo',
        name: 'bo',
        anatomy:
          'ব hangs from the matra as a closed triangle: a straight left side, a sloping right side, and the top sealed shut. Nothing pokes above or below, and nothing cuts through it.',
        strokes: [
          'Pull a straight line down from the top left.',
          'From the bottom point, climb the slope up and to the right, back to the top.',
          'Seal it with the matra, drawn left to right across the roof.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ব and র share a closed triangle. র cuts a short slash through its lower corner and ব never does. No slash, no ro: a clean triangle is the buzzing bo.',
          },
        ],
      },
      prose:
        'ব opens বাবা, father, and বাস, the bus you already call by its English name. Fingers on your throat: baba buzzes from the very first beat, and that buzz is ব. One warning before you trace it. You already own a triangle, র from night one, and the two will sit side by side in words all week. র signs its name with a short slash through its lower corner; ব keeps its triangle clean. Check for the slash every time, the way you check for ক’s cross-stick, and the pair will never trade places on you. Trace the letter alone first, then inside the word.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ব বাবা',
        prompt: 'ব বাবা',
        hints: [
          'Down the left side, up the slope, then the matra across the top. Seal it fully shut.',
          'In বাবা, each ব takes its own tall aa stroke after it. Two beats, two strokes.',
          'Say ba out loud at each beat. The sound is the anchor; the triangle is only its house.',
        ],
      },
    },
    {
      id: 'bn-n03-pa',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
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
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ব seals its roof shut; প leaves a gap at the top left. Sealed roof, buzzing ব; open roof, quiet প. Check the roof before you trust the sound.',
          },
        ],
      },
      prose:
        'প is ba with the voice switched off: the quiet p of পানি, water. On the page the whole difference between the twins is the top. ব is sealed; প keeps a gap, as if the letter never quite closed its door. Your throat tells the sounds apart and your eye tells the shapes apart, and both checks take under a second. One buzz to feel for, one gap to look for.',
      mechanic: {
        kind: 'meaning',
        prompt: 'Three shapes, one letter. Which of these is প, the p of pani?',
        options: [
          {
            text: 'প',
            correct: true,
            feedback: 'Yes. The open top and the round bowl give it away. Say po as you look, and let the quiet sound settle on the open gap.',
          },
          {
            text: 'ব',
            feedback: 'This one is sealed into a full triangle, top and all. That seal means the buzzing bo. The quiet p of pani leaves its top open on the left.',
          },
          {
            text: 'র',
            feedback: 'র is a closed shape too, with one extra mark: a small slash cutting its lower corner. The slash is র’s signature. No slash, no ro, and no open top either.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-da',
      beat: 'learn',
      mode: 'production',
      minutes: 3,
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
        bridges: [
          {
            requires: 'arabic-script',
            kind: 'looks-like',
            note: 'A way to hold দ if you read Arabic: it bows like the dal د, one soft crescent for one soft d. দ turns its opening to the right and adds a small kick at the foot.',
          },
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Say dada and feel where your tongue lands: flat against the teeth. That soft touch, gentler than any English d, is the whole sound of দ.',
          },
        ],
      },
      prose:
        'দ is the d of দাদা, said with the tongue touching the teeth, softer than any English d. It opens দিন, day, and দাম, price, two words you will have used before noon tomorrow. The shape is one generous curve, a crescent leaning left with a small kick at the foot. Keep the belly round when you trace it; a flattened দ starts drifting toward other letters, and a round one never does.',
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
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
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
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'গ and প both leave the roof open. প swings round in one bowl; গ stands on a straight right leg. Bowl for the quiet po, leg for the buzzing go.',
          },
        ],
      },
      prose:
        'গ opens গান, song, and গরম, hot. It is ক with the voice switched on, the same trade ব and প make, and your throat proves it: fingers back on, ko, go, and the buzz arrives on the second. Two open-topped letters now live side by side in your set, so give the pair one deliberate look. প swings round in a bowl. গ stands on a straight leg, like a jug waiting to be filled. Bowl or leg is a half-second check, and it settles the pair forever.',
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
      beat: 'learn',
      mode: 'production',
      minutes: 3,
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
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'স and ম both work a knot at the bottom left. ম pulls its knot solid and shut; স leaves the loop open with a thread pulled through. See the thread, say sho; solid knot, say mo.',
          },
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'Your mouth already says shob and mash with sh, and it is right. Whenever you see স, trust that sh from your own speech; the roman s on signboards is the odd one out, not you.',
          },
        ],
      },
      prose:
        'Roman letters write স as s, but in your mouth it is usually sh, and your mouth is the one to trust. সব, everything, is shob. মাস, month, is mash. Only inside tight clusters, like the skul of school, does it keep a true s sound, and those clusters wait further down the road. You have said all of this correctly your whole life; nothing needs fixing, one shape needs learning. Watch it next to ম as you trace: the knot at ম’s foot is solid, while স leaves its loop open with the thread showing. The visible thread is the difference.',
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
      beat: 'learn',
      mode: 'production',
      minutes: 3,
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
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ন bends once at the bottom and stops. ল makes the same bend, then climbs back up inside itself. The climb is the entire difference between ন and ল, so make it on purpose.',
          },
        ],
      },
      prose:
        'ল is the l of লাল, red, and it sits in the middle of কলম, pen, and সকাল, morning. It is also the letter most often mistaken for ন in the first week, because the two begin identically: a stem that drops from the roof and bends at the bottom. ন stops there. ল refuses to stop, curling back and climbing up inside its own bend. Make that climb deliberately every time you write it, and say lo as the climb finishes. A climbed bend is ল; a bare bend is ন.',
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
      id: 'bn-n03-gauntlet',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'The look-alike gauntlet',
      prose:
        'Eight quick rounds on the night’s look-alikes: the sealed triangle against the open bowl, the slash against the clean corner, the bowl against the leg, the thread against the knot, the climb against the bare bend. Each round gives you a short window, and the window is honest: running out never fails you, it only marks the round as over time. Trust the tells you just learned and answer at the speed of your eye.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 12,
        rounds: [
          {
            prompt: 'Which shape is ব, the buzzing bo of baba?',
            options: [
              { text: 'ব', correct: true, feedback: 'Sealed shut, top and all, into one clean triangle with no slash anywhere. That seal is the buzzing bo.' },
              { text: 'প', feedback: 'This one leaves a gap at the top left, and the gap means the quiet po of pani. The buzzing twin seals its roof shut.' },
              { text: 'র', feedback: 'The short slash through the lower corner signs this as র, the rolled ro. ব keeps its triangle clean, no slash anywhere.' },
            ],
          },
          {
            prompt: 'Which shape is প, the quiet po of pani?',
            options: [
              { text: 'প', correct: true, feedback: 'Open at the top, one round bowl below. The gap in the roof is the quiet po, the twin with its voice switched off.' },
              { text: 'ব', feedback: 'Sealed into a full triangle, so it buzzes: bo, not po. The quiet twin leaves its roof open on the left side.' },
              { text: 'গ', feedback: 'Open-topped too, but standing on a straight right leg, and that leg says go. The bowl that swings round in one curve is প.' },
            ],
          },
          {
            prompt: 'Which shape is গ, the buzzing go of gan?',
            options: [
              { text: 'গ', correct: true, feedback: 'Open roof, straight right leg, like a jug waiting to be filled. That leg is the one thing প never grows.' },
              { text: 'ক', feedback: 'The hook with the slanted cross-stick is ক, the quiet ko of night one. Switch its voice on and you get গ, a different shape entirely.' },
              { text: 'প', feedback: 'প swings round in one bowl and stays quiet: po. The buzzing g stands on a straight right leg instead. Bowl for po, leg for go.' },
            ],
          },
          {
            prompt: 'Which shape is র, the rolled ro of rat?',
            options: [
              { text: 'র', correct: true, feedback: 'Triangle plus the short slash through the lower left corner. The slash is র signing its name, every single time.' },
              { text: 'ব', feedback: 'Clean triangle, no slash, and that means the buzzing bo. র always cuts its small slash through the lower corner.' },
              { text: 'ল', feedback: 'This is ল, the bend that curls back and climbs inside itself. The rolled r is a closed triangle wearing a short slash.' },
            ],
          },
          {
            prompt: 'Which shape is স, the sho of shob?',
            options: [
              { text: 'স', correct: true, feedback: 'The open loop at the bottom left with a thread pulled through it, then the straight wall. See the thread, say sho.' },
              { text: 'ম', feedback: 'ম ties its knot solid at the foot, no thread showing, and hums mo. স leaves the loop open with the thread pulled through it.' },
              { text: 'ল', feedback: 'ল is the bend that climbs back up inside itself, the l of lal. The sh letter ties an open, threaded loop at the bottom left.' },
            ],
          },
          {
            prompt: 'Which shape is ল, the l of lal?',
            options: [
              { text: 'ল', correct: true, feedback: 'The bend of ন, then the climb back up inside it. The climb is the signature, and you drew it on purpose minutes ago.' },
              { text: 'ন', feedback: 'ন bends once at the bottom and stops, the everyday n. ল makes the same bend and then climbs back up inside itself. No climb, no lo.' },
              { text: 'র', feedback: 'The slashed triangle is র, the rolled ro. The l you want begins like ন and then curls up inside its own bend.' },
            ],
          },
          {
            prompt: 'Which spelling is baba, father?',
            options: [
              { text: 'বাবা', correct: true, feedback: 'Two buzzing ব, each wearing its own tall aa stroke. Fingers on your throat: baba buzzes from the very first beat.' },
              { text: 'পাপা', feedback: 'প is the quiet twin, so this reads papa, all puff and no buzz. Baba buzzes from its very first beat, and the buzz is ব.' },
            ],
          },
          {
            prompt: 'Which spelling is gan, the song?',
            options: [
              { text: 'গান', correct: true, feedback: 'গ buzzes where ক stays quiet, the tall stroke carries the aa, and ন closes the word: gan, the song.' },
              { text: 'কান', feedback: 'কান reads kan, the ear, quiet at the front. The song opens with the buzzing গ, the open-topped letter on its straight leg.' },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n03-bench1',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: build the morning',
      prose:
        'Reading a word and building one are different muscles, and the bench trains the second. The trays below hold loose pieces, letters and signs sorted like type in a printer’s case. Your job is to set them in speaking order until the word stands whole. First build: সকাল, the morning, with its model standing above the bench so you can check every piece against it.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'সকাল',
        sorts: ['স', 'ক', 'া', 'ল'],
        prompt: 'সকাল, shokal, the morning. The model stands above the bench. Set the pieces in speaking order and watch the word assemble.',
        hints: [
          'Speaking order is building order: স, then ক, then the tall stroke, then ল.',
          'The tall stroke is a piece of its own. It rides after ক, never after স, because the aa you hear sits on the ka beat.',
          'Say the word as you set each piece: sho, ka, l. The final ল keeps its vowel silent, exactly as your mouth says it.',
        ],
      },
    },
    {
      id: 'bn-n03-bench2',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge from sound alone',
      prose:
        'Now the model comes away. A forge build starts from the spoken word and nothing else: you say it, count its beats, and pick each shape from the trays by ear. This is the closest thing to real writing the bench can offer, and it is exactly how you will write your letter home. Build গরম, hot.',
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: 'গরম',
        sorts: ['গ', 'র', 'ম', 'ক', 'া'],
        prompt: 'Build gorom, the word for hot. No model this time: say the word, hear its two beats, go and rom, and pick each shape from its tray.',
        hints: [
          'Say gorom slowly: go, then rom. Two beats, three shapes, and not one vowel mark anywhere.',
          'Both o sounds are the hidden vowel of night one, spent by গ and র for free. Two trays hold pieces the word never asked for.',
          'The final ম keeps its vowel quiet: gorom, never goromo. Trust the way you have always said it.',
        ],
      },
    },
    {
      id: 'bn-n03-bench3',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge the water',
      prose:
        'One more forge, and this one carries a sign. পানি, water, needs four pieces, and one of them is the i curl that stands to the left of its consonant while your mouth says it second. One tray also holds the curl’s twin, ী, which sounds identical and belongs to other words. The bench will not stop you from reaching into the wrong tray; the word will, when you read it back.',
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: 'পানি',
        sorts: ['প', 'ন', 'া', 'ি', 'ী'],
        prompt: 'Build pani, water, from its sound: pa, ni. Four pieces, in speaking order, and the curl walks to the left of ন on its own.',
        hints: [
          'Four pieces in speaking order: প, the tall stroke, ন, then the i curl.',
          'The curl ি will stand to the left of ন on the page even though you place it after. You met this trade on night two, and it never changes.',
          'One tray holds ী, the other twin. Pani takes hrosso ি by convention, and the word itself is the only teacher.',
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
        'Seventeen words, fifteen of them new tonight, every one built from letters you own and every one a word you already say. Read the wall out loud, top to bottom, finger keeping the place, at whatever pace is honestly yours. It starts with মা, mother, from night two: the word this road walks toward leads the wall. And greet কাল properly when you reach it: one word that covers both yesterday and tomorrow, sorted out by the sentence around it, the kind of word that makes cousins raised on English shake their heads.',
      mechanic: {
        kind: 'decoder',
        text: 'মা না সব লাল পানি দিন রাত সকাল গরম দাম মাস বাস কাল কলম গান বাবা দাদা',
        ledgerIds: [
          'bn.w.ma', 'bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.pani', 'bn.w.din',
          'bn.w.rat', 'bn.w.shokal', 'bn.w.gorom', 'bn.w.dam', 'bn.w.mash', 'bn.w.bas',
          'bn.w.kal', 'bn.w.kolom', 'bn.w.gan', 'bn.w.baba', 'bn.w.dada',
        ],
        verify: ['self', 'listener'],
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
            feedback: 'Yes. ব buzzes in the throat from the very first beat, and each of the two beats carries its own tall aa stroke.',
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
            feedback: 'কাল is a real word from tonight’s wall, yesterday and tomorrow in one. It opens with ক, the hook with the cross-stick. For the colour, the shapes at both ends must match.',
          },
          {
            text: 'গাল',
            feedback: 'গাল reads gal, the cheek, and it opens with the buzzing গ. The colour opens with the same ল it closes with.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Where shokal keeps its vowels',
      mechanic: {
        kind: 'meaning',
        prompt: 'সকাল writes three consonants and one tall stroke, yet your mouth says shokal. Where does the o of the first beat come from?',
        options: [
          {
            text: 'From inside স: the hidden vowel of night one, still doing its free work.',
            correct: true,
            feedback: 'Yes. স spends its free hidden o, the tall stroke gives ক its aa, and the final ল lets its own vowel fall silent. Three consonants, one written vowel, and your mouth supplies the rest, the way it always has.',
          },
          {
            text: 'Nowhere: the word should really say shokalo, every consonant sounding its vowel.',
            misconceptionId: 'bn.inherent-vowel-everywhere',
            feedback: 'The hidden vowel does not always speak. At the end of most words it goes quiet, so সকাল is shokal and never shokalo. Your mouth has made that choice correctly for years; the page writes less than you say.',
          },
          {
            text: 'From the tall stroke, which serves every letter in the word at once.',
            feedback: 'The tall stroke belongs to ক alone, the letter it leans on. One sign serves one consonant, never the whole word. The o of the first beat comes from inside স itself, the free hidden vowel every bare consonant carries.',
          },
        ],
      },
    },
    {
      id: 'bn-n03-hunt',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'One word is wrong',
      prose:
        'A row of tonight’s words, with one spelled wrong. Read the row aloud, find the word your eye trips on, and name what is wrong with it. Hunting a mistake is a different skill from avoiding one, and it is the skill that will let you check your own letter home before you send it.',
      mechanic: {
        kind: 'errorhunt',
        words: ['সকাল', 'পানী', 'গরম', 'লাল'],
        wrongIndex: 1,
        correctForm: 'পানি',
        misconceptionId: 'bn.vowel-length-real',
        feedback:
          'পানি ends in hrosso ি, and only convention says so: ি and ী are one sound in modern speech, so your ear had no vote here. You met the word spelled true on tonight’s wall. When a twin choice feels hearable, it never is; the word itself is the teacher.',
      },
    },
    {
      id: 'bn-n03-copy',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The letter, third sentence',
      prose:
        'Now the letter itself. On night one a mother’s letter home stood closed in front of you, and this bench opens it one sentence per night, in your own hand. Tonight, the third sentence: aj shokale uThane boshe tor kotha bhabchhilam. This morning I sat in the courtyard and thought of you. Eleven of its shapes are already yours, including every piece of সকাল, which you built on the bench minutes ago. Eight shapes you copy on trust, the way scribes have always copied before owning: উ and the reed ে arrive tomorrow night; থ, ভ and ছ come on night five; জ and ঠ on night six; ো waits a little further along the road. And the standing bar at the end is the danda, the Bangla full stop, yours from this moment. Copy slowly. Borrowed or owned, every stroke is a line of the letter home in your own hand.',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: LETTER_SENTENCE_3,
        prompt: LETTER_SENTENCE_3,
        hints: [
          'Copy shape by shape, left to right, and say each word as you close it: aj, shokale, uThane, boshe, tor, kotha, bhabchhilam.',
          'The borrowed shapes do not need to be beautiful, they need to be looked at. You are meeting eight of them a few nights early.',
          'End with the danda, the standing bar. It closes your first courtyard sentence of the letter.',
        ],
      },
    },
    {
      id: 'bn-n03-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 4,
      title: 'The ladder',
      prose:
        'Eighteen words from all three nights, shuffled the way real reading shuffles them. Read the whole line aloud, finger under each word, and let the road note your pace. If an earlier climb set your mark, tonight you climb against it; if this is your first climb, tonight sets the mark. Either way the only reader you ever race on this road is yesterday’s you, and yesterday’s you is the one reader you can always beat.',
      mechanic: {
        kind: 'ladder',
        text: 'মন কর কত মত নরম মা নাম আম রাত কান তারা আমি বাবা দাদা সব পানি সকাল গরম',
        ledgerIds: [
          'bn.w.mon', 'bn.w.kor', 'bn.w.koto', 'bn.w.mot', 'bn.w.norom', 'bn.w.ma',
          'bn.w.nam', 'bn.w.am', 'bn.w.rat', 'bn.w.kan', 'bn.w.tara', 'bn.w.ami',
          'bn.w.baba', 'bn.w.dada', 'bn.w.shob', 'bn.w.pani', 'bn.w.shokal', 'bn.w.gorom',
        ],
      },
    },
    {
      id: 'bn-n03-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'Your line home',
      prose:
        'The night’s last ink is yours. The letter home this road is named for is not only the one you will read; it is the one you are writing, a line a night, in your own words.',
      mechanic: {
        kind: 'reply',
        intro:
          'Your letter home grows by one line. Take a frame and make it yours, or write your own line from any words you can spell. Whatever you write is kept, and on night 30 it will stand beside the letter you read.',
        frames: [
          { text: 'মা, কত দিন', gloss: 'Ma, how many days it has been.' },
          { text: 'মা, তিন মাস', gloss: 'Ma, three months now.' },
          { text: 'দিন গরম, রাত নরম', gloss: 'The days are hot, the nights are soft.' },
        ],
      },
    },
    {
      id: 'bn-n03-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Teach the twins to the kitchen',
      prose:
        'Close the night out loud, to an empty kitchen if that is who is listening. Fingers on your throat: say po, then bo, and name what changed. Then the harder one: which letter do roman spellings write as s even though your mouth rightly says sh? Prove it with shob and mash. And if a hook helped you tonight, the thread through স, the slash on র, the climb inside ল, say the hook out loud too. A hook spoken once is a hook kept. Tomorrow the vowels step forward, all six of them, with their riding signs.',
    },
  ],
}
