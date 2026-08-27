/**
 * Night 1, "The hidden vowel". One honest hour: the matra, the standalone
 * vowel অ and when it hides, six letters each with their own specimen and
 * bridges, the first gauntlet on the ক ত ন look-alikes, the bench debut
 * (মা is the first word ever set on it), a nine word reading wall, a six
 * question checkpoint, the first line of the letter home traced by hand,
 * the first ladder, the seed recording the whole road is built on
 * (saveAs 'bn-seed-letter'), and the opening of the learner's own reply.
 *
 * THE_LETTER is the real letter home shown closed in the spark; night 30
 * imports it to open it. Its text is a night-30 payoff artifact and is not
 * limited to taught letters.
 *
 * This module carries exactly the ledger rows taught tonight and the
 * misconceptions first referenced tonight; the track is assembled in
 * ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending } from './glyphs'

/**
 * The real letter home, written from a mother to the learner. Shown closed
 * on night 1; read aloud in full on night 30. NFC, everyday spoken register.
 */
export const THE_LETTER =
  'আমার সোনা, কেমন আছিস? আমি ভালো আছি। আজ সকালে উঠানে বসে তোর কথা ভাবছিলাম। সকালে চা বানাতে গেলেই তোর কথা মনে পড়ে। তুই ছোটবেলায় আমার আঁচল ধরে হাঁটতি, আর এখন কত দূরে থাকিস। বাড়ির আমগাছে এবার অনেক আম ধরেছে। তুই এলে তোর জন্য রেখে দেব। রাতে খাওয়ার সময় সবাই তোর গল্প করে। তোর নানি বলে, আমাদের মানিক একদিন ঠিক ফিরে আসবে। শরীরের যত্ন নিস, ঠিকমতো খাস। মন খারাপ করিস না। যেখানেই থাকিস, মনে রাখিস, এই বাড়ি তোর, এই মন তোর। তাড়াতাড়ি ফিরে আয়। আমি পথ চেয়ে আছি। ইতি, তোর মা'

/* Night 1: the hidden vowel, the standalone অ, the first six consonants,
   and মা, the road's first bench word, taken whole and on trust. */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.a', text: 'অ', roman: 'o', gloss: 'the first vowel, the sound hiding inside every bare consonant', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ka', text: 'ক', roman: 'ko', gloss: 'the k you already say in kotha and kaka', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ta', text: 'ত', roman: 'to', gloss: 'the soft t of tumi, tongue on the teeth', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.na', text: 'ন', roman: 'no', gloss: 'the n of na and nam', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ma', text: 'ম', roman: 'mo', gloss: 'the m of ma, the first sound most of us ever made', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ra', text: 'র', roman: 'ro', gloss: 'the rolled r of rat and rasta', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.mon', text: 'মন', roman: 'mon', gloss: 'mind, heart', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.kor', text: 'কর', roman: 'kor', gloss: 'do', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.kom', text: 'কম', roman: 'kom', gloss: 'less, fewer', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.koto', text: 'কত', roman: 'koto', gloss: 'how much, how many', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.mot', text: 'মত', roman: 'mot', gloss: 'opinion; also moto, like or similar to', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.oto', text: 'অত', roman: 'oto', gloss: 'that much, so much', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.toto', text: 'তত', roman: 'toto', gloss: 'that much, the answering half of koto in comparisons', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.norom', text: 'নরম', roman: 'norom', gloss: 'soft', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  /* মা is taught whole tonight, on the bench and in the reply: ম you know,
     and the tall aa stroke rides along on trust until night 2 names it. */
  { id: 'bn.w.ma', text: 'মা', roman: 'ma', gloss: 'mother, the word this road is walking toward', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
]

/* No misconception is first referenced by id on night 1. The registry
   entries this night teaches against (bn.inherent-vowel-everywhere,
   bn.inherent-vowel-is-a) are first wired to blocks on later nights; the
   checkpoint and gauntlet feedback here teach the models in plain words. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n01',
  index: 1,
  title: 'The hidden vowel',
  promise: 'The vowel that hides, six shapes with their own portraits, the first bench word, and nine real words read aloud.',
  isGate: false,
  introduces: [
    'bn.l.a', 'bn.l.ka', 'bn.l.ta', 'bn.l.na', 'bn.l.ma', 'bn.l.ra',
    'bn.w.mon', 'bn.w.kor', 'bn.w.kom', 'bn.w.koto', 'bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.norom', 'bn.w.ma',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n01-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 3,
      title: 'A letter you cannot read yet',
      prose: `Here is a real letter home, the kind this whole road is named for. ${THE_LETTER} That is a mother writing to the child she misses, in ordinary spoken Bangla, the kind you have heard across kitchen tables your whole life. Tonight it is closed to you, and saying so plainly is where we start. Keep walking, one night at a time, and on night 30 you will read this letter aloud, in full, at your own pace. Tonight is a full hour, and it is built to be walked in one sitting or two; the road remembers where you stopped. Before the hour ends you will trace the letter's last line with your own hand, and you will set down the first word of your own letter back. A letter deserves an answer, and yours starts tonight.`,
    },
    {
      id: 'bn-n01-matra',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'The line the letters hang from',
      prose: 'Look back at the letter above and you will see a straight line running along the top of nearly every word, like clothes hung out on a washing line. That line is the matra, and it is the first secret of Bangla: letters do not sit on a floor, they hang from a roof. When letters join into a word, their roofs join into one continuous line, which is why মন reads as one word and not as two strangers standing side by side. Every shape you meet tonight hangs from a full roof. A few letters further down the road break the rule, and you will be warned each time one arrives: the vowel এ, waiting on night 4, hangs from no line at all, and a handful of letters wear only half a roof. For tonight the rule is plain. Start at the roof, and let every shape hang from it.',
    },
    {
      id: 'bn-n01-a',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'অ, the vowel that hides',
      specimen: {
        glyph: 'অ',
        roman: 'o',
        name: 'shore o, the first vowel',
        anatomy: 'A rounded belly opens toward the left and closes into a straight spine on the right, the whole shape hanging from the roof, like a ladle hung up by its handle.',
        strokes: [
          'Draw the roof stroke first, left to right.',
          'From under the roof, curl the belly: down, around, and back up, leaving it open toward the left.',
          'Finish with the spine: one straight drop from the roof, down the right side.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'sounds-like',
            note: 'You have said this sound your whole life: the rounded o that opens oto and onek. When the shape wobbles, say অত out loud and let the sound you trust hold the letter steady.',
          },
        ],
      },
      prose: 'This is অ, and you have been saying it your whole life: the rounded o that opens oto and onek. It leads a double life, and tonight you learn both halves. When a word begins with the o sound, অ stands at the front as a full letter, as in অত, that much. Everywhere else it hides: every bare consonant in Bangla carries this same o inside it for free, with nothing written down. You will hear the hidden vowel working all night. The letter itself only steps out when o starts the word.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'অ অ অ',
        prompt: 'অ অ অ',
        hints: [
          'Start each অ at the roof. Belly first, then the spine.',
          'Say o out loud each time your pen closes the belly.',
          'Three times, slower than feels natural. Speed belongs to night 30.',
        ],
      },
    },
    {
      id: 'bn-n01-ka',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'ক, the hook with a cross-stick',
      specimen: {
        glyph: 'ক',
        roman: 'ko',
        name: 'ko, first of the consonants',
        anatomy: 'A hook curls down from the roof and a slanted stroke cuts across it, kicking out low to the right, like a kite with its cross-stick showing.',
        strokes: [
          'Draw the roof first, left to right.',
          'Drop the hook: a curve that falls from the roof and bends back toward the left.',
          'Cross it with the slanted stroke, ending low on the right.',
        ],
      },
      prose: 'Meet ক, the k of kotha and kaka. With its free o inside, the bare letter says ko. It opens কর, do, কম, less, and কত, how much, three words you say every single day. The slanted cross-stroke is what makes ক unmistakable once you know to look for it, so give it a deliberate second glance now. Before tonight ends, all three of those words will be yours to read.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ক ক ক',
        prompt: 'ক ক ক',
        hints: [
          'Roof, hook, cross-stroke, in that order, every time.',
          'Say ko as the cross-stroke lands.',
          'Let the cross-stroke lean. A flat one turns the kite into a tangle.',
        ],
      },
    },
    {
      id: 'bn-n01-ta',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ত, the closed loop',
      specimen: {
        glyph: 'ত',
        roman: 'to',
        name: 'to, the soft t',
        anatomy: 'One smooth loop closes at the bottom left, then the line runs out to the right along the roof, like a knot tied at the end of a clothesline.',
        strokes: [
          'Draw the roof, left to right.',
          'From the roof, swing down and around into a loop that closes on itself.',
          'Run the tail out to the right, back up along the roof.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ক wears a slanted cross-stick through its hook. ত ties one clean closed loop and never crosses itself. When you hesitate, look for the stick: stick means ক, no stick means ত.',
          },
        ],
      },
      prose: 'This is ত, the soft t of tumi, said with the tongue touching the teeth. Bare, it reads to. You will find it in মত, opinion, in কত, how much, and doubled in তত, that much. ত has a look-alike problem: its clean closed loop lives one shape away from the hooked curve of ক, and new readers mix the two up for about a week. So look closely now, while the difference is fresh, and settle it early. Later tonight a whole gauntlet of quick looks will drill exactly this.',
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these three shapes is ত. Which one?',
        options: [
          {
            text: 'ত',
            correct: true,
            feedback: 'Yes. One smooth closed loop and no cross-stroke anywhere. If a shape shows a slanted stick cutting through it, you are looking at ক instead.',
          },
          {
            text: 'ক',
            feedback: 'This is ক. The giveaway is the slanted cross-stroke cutting through the hook. ত ties one clean loop and never crosses itself. Check for the cross-stick before you decide.',
          },
          {
            text: 'ন',
            feedback: 'This is ন, a stem that dives from the roof and hooks back at the bottom without closing. ত closes its loop completely. Open hook means ন, closed loop means ত.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-na',
      beat: 'learn',
      mode: 'recognition',
      minutes: 2,
      title: 'ন, the diving hook',
      specimen: {
        glyph: 'ন',
        roman: 'no',
        name: 'no, the everyday n',
        anatomy: 'A single stem dives from the roof and hooks back up at the bottom, open like the hull of a small boat.',
        strokes: [
          'Draw the roof, left to right.',
          'Drop the stem straight down from the roof.',
          'At the bottom, hook back up toward the left, and leave the hook open.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ত closes its loop all the way round. ন dives from the roof and leaves its hook open at the bottom, like a boat waiting to be filled. Closed loop means ত, open hook means ন.',
          },
        ],
      },
      prose: 'Here is ন, the n of na and nam. Bare, it reads no. Tonight it closes মন, mind, and opens নরম, soft. Listen to what happens at the end of মন: the hidden vowel inside the final letter usually falls silent, which is why the word is mon and never mono. Your mouth has been making that choice correctly since you were two years old. The page is only writing down what you already do.',
      mechanic: {
        kind: 'meaning',
        prompt: 'Which of these words ends with ন?',
        options: [
          {
            text: 'মন',
            correct: true,
            feedback: 'Right. The diving hook stands last, so the word ends on an n sound: mon, mind. Its final hidden vowel stays silent, exactly the way you have always said it.',
          },
          {
            text: 'কর',
            feedback: 'কর ends with র, the slashed triangle, so its final sound is a rolled r: kor, do. The diving hook ন is not in this word at all. Match the last shape to the last sound.',
          },
          {
            text: 'কত',
            feedback: 'কত ends with ত, the closed loop, and reads koto, how much. The shape you want, the open diving hook of ন, stands at the end of মন instead.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-ma',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'ম, the knot at the foot',
      specimen: {
        glyph: 'ম',
        roman: 'mo',
        name: 'mo, the m of ma',
        anatomy: 'A stem drops from the roof and ties a small closed knot at its foot, like a rope with a stone knotted into the end.',
        strokes: [
          'Draw the roof, left to right.',
          'Drop the stem from the roof.',
          'At the foot, tie the knot: a small closed triangle leaning left.',
        ],
        bridges: [
          {
            requires: 'latin-cursive',
            kind: 'looks-like',
            note: 'Tilt a lowercase cursive m and you have the belly of ম. Borrow the hand you already have. It is a way to hold the shape, not a story about where it came from.',
          },
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ম ties its foot into a closed knot. ন leaves its foot open, a hook and nothing more. Closed knot means ম, open hook means ন. Check the foot before you trust the stem.',
          },
        ],
      },
      prose: 'This is ম, the m of ma, most likely the first sound you ever made on purpose. Bare, it reads mo. It opens মন, mind, and মত, opinion, and it closes কম, less, and নরম, soft. Four everyday words, one small knotted letter. Feel how the hidden vowel carries it: মন needs no vowel mark anywhere, and your mouth still knows to say mon.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ম ম ম',
        prompt: 'ম ম ম',
        hints: [
          'Roof, stem, then the knot at the foot. Close the knot fully.',
          'Say mo each time the knot closes.',
          'An open knot drifts toward ন. Closed foot, every time.',
        ],
      },
    },
    {
      id: 'bn-n01-ra',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'র, the triangle with a slash',
      specimen: {
        glyph: 'র',
        roman: 'ro',
        name: 'ro, the rolled r',
        anatomy: 'A closed triangle hangs from the roof with a short slash cutting its lower left corner. The slash is the signature: it is what separates র from the letters that share its triangle.',
        strokes: [
          'Draw the roof, left to right.',
          'Drop the stem and close the triangle at the foot.',
          'Cut the short slash through the lower left of the triangle.',
        ],
      },
      prose: 'Last portrait of the night: র, the rolled r of rasta and rat. Bare, it reads ro. It closes কর, do, and holds the middle of নরম, soft. Later on the road you will meet a triangle without any slash, and another with a loop instead; the small slash on the lower left is how র signs its name. Trace it until the slash feels automatic.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'র র র',
        prompt: 'র র র',
        hints: [
          'Roof, stem, triangle, slash. Four small moves.',
          'Say ro as the slash lands.',
          'Keep the slash short. It cuts the corner, not the whole letter.',
        ],
      },
    },
    {
      id: 'bn-n01-row',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'The six together',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'অ ক ত ন ম র',
        prompt: 'অ ক ত ন ম র',
        hints: [
          'One roof each for now. The joining comes when letters make words.',
          'Name each shape aloud as you finish it: shore o, ko, to, no, mo, ro.',
          'ক and ত are the pair to watch. Cross-stroke on ক, one closed loop on ত.',
        ],
      },
    },
    {
      id: 'bn-n01-gauntlet',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 3,
      title: 'The gauntlet: ক, ত, ন, ম',
      prose: 'Now the look-alikes get drilled on purpose. Eight quick looks, one after another. Each look gives you fifteen seconds, counted where you can see them, and running out never fails you: it only marks that look as over the window, and the count freezes whenever feedback is open, so reading the teaching costs you nothing. What this builds is the glance that fluent readers use: stick, loop, open hook, knotted foot, seen before you have time to think.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 15,
        rounds: [
          {
            prompt: 'Find ত, the closed loop.',
            options: [
              { text: 'ত', correct: true, feedback: 'Yes. One clean loop, closed on itself, with no stick cutting through it. That closed loop is the whole signature of ত.' },
              { text: 'ক', feedback: 'This is ক. The slanted cross-stick through the hook gives it away. ত never crosses itself; it ties one closed loop and runs out along the roof.' },
              { text: 'ন', feedback: 'This is ন, the diving hook that stays open at the bottom. ত closes its loop all the way round. Open means ন, closed means ত.' },
            ],
          },
          {
            prompt: 'Find ক, the hook with the cross-stick.',
            options: [
              { text: 'ক', correct: true, feedback: 'Right. The slanted stick cutting through the hook is the one thing no look-alike of ক carries. Find the stick and you have found the letter.' },
              { text: 'ত', feedback: 'This is ত, the closed loop. It has no cross-stroke anywhere. The letter you want wears a slanted stick straight through its curve.' },
              { text: 'র', feedback: 'This is র, the triangle with the short slash at its corner. The slash sits low on the left, a small cut. ক wears its stick straight through the middle of the hook.' },
            ],
          },
          {
            prompt: 'Find ন, the open diving hook.',
            options: [
              { text: 'ন', correct: true, feedback: 'Yes. The stem dives from the roof and the hook stays open at the bottom, like a boat. Nothing closes, nothing crosses. That openness is ন.' },
              { text: 'ম', feedback: 'This is ম. Look at the foot: it ties into a small closed knot. ন leaves its foot open. Closed knot means ম, open hook means ন.' },
              { text: 'ত', feedback: 'This is ত, whose loop closes completely before the tail runs out along the roof. The letter you want never closes: its hook stays open at the bottom.' },
            ],
          },
          {
            prompt: 'Which shape ties a knot at its foot?',
            options: [
              { text: 'ম', correct: true, feedback: 'Right. ম drops a stem and ties a small closed knot at the bottom, the knot that says mo. No other shape tonight closes its foot like that.' },
              { text: 'ন', feedback: 'ন hooks back at the bottom but never closes: the foot stays open. The knotted foot you want belongs to ম. Check whether the foot is sealed shut.' },
              { text: 'র', feedback: 'র closes a triangle, but its signature is the short slash cutting the lower left corner, not a knot on a stem. The knotted foot belongs to ম.' },
            ],
          },
          {
            prompt: 'Which word ends in the closed loop?',
            options: [
              { text: 'কত', correct: true, feedback: 'Yes. কত ends with ত, the closed loop, and reads koto, how much. Ending shapes are worth the glance: they carry the last sound of the word.' },
              { text: 'কম', feedback: 'কম ends with ম, the knotted foot, and reads kom, less. The closed loop of ত stands at the end of কত instead. Match the last shape to the last sound.' },
              { text: 'কর', feedback: 'কর ends with র, the slashed triangle, and reads kor, do. The closed loop you were sent to find is ত, waiting at the end of কত.' },
            ],
          },
          {
            prompt: 'Which word ends in the open hook?',
            options: [
              { text: 'মন', correct: true, feedback: 'Right. মন ends with ন, the open diving hook, and reads mon, mind. The final hidden vowel stays silent, exactly as your mouth says it.' },
              { text: 'মত', feedback: 'মত ends with ত, the closed loop, and reads mot, opinion. The open hook of ন stands at the end of মন. Open against closed, every time.' },
              { text: 'কম', feedback: 'কম ends with ম, the foot tied into a knot, and reads kom, less. The open hook you want is ন, and tonight it closes the word মন.' },
            ],
          },
          {
            prompt: 'Find র, the triangle with the slash.',
            options: [
              { text: 'র', correct: true, feedback: 'Yes. The closed triangle with the short slash cutting its lower left corner. The slash is the signature; letters without it are different people.' },
              { text: 'ম', feedback: 'This is ম, the stem with the knotted foot. Its knot leans left but nothing slashes through it. The slashed triangle you want is র.' },
              { text: 'ক', feedback: 'This is ক. Its stick cuts through the middle of a hook, long and slanted. র wears only a short slash at the corner of a closed triangle.' },
            ],
          },
          {
            prompt: 'Which word opens with ত?',
            options: [
              { text: 'তত', correct: true, feedback: 'Right. তত opens and closes with the closed loop, toto, that much: the answering half of কত in comparisons. Two loops, one word.' },
              { text: 'কত', feedback: 'কত opens with ক, the hook wearing its cross-stick, and reads koto. The word that OPENS with the closed loop is তত. First shape, first sound.' },
              { text: 'নরম', feedback: 'নরম opens with ন, the open diving hook, and reads norom, soft. The closed loop of ত leads the word তত instead. Check the first shape again.' },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n01-bench-ma',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: your first word is মা',
      prose: 'Now the bench. Think of a compositor at a printing press: trays of movable type, and a composing stick where pieces are seated one by one until a word stands. The first word ever set on this bench is মা. Ma. Mother. The word the letter home is signed with. You know its first piece already: ম, the knotted foot. The second piece is new, and we borrow it openly: one tall stroke, া, the aa sign. It belongs to tomorrow night, where it gets its full portrait and its rules. Tonight, take it whole and on trust: ম plus the tall stroke says ma. Seat the pieces in speaking order, ম first, then the stroke, and strike.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'মা',
        sorts: ['ম', 'া', 'ন', 'র'],
        prompt: 'Ma, mother. One beat: ma. The knotted ম, then the tall aa stroke leaning beside it.',
        hints: [
          'Two pieces only. The other sorts in the drawer are bystanders.',
          'ম goes first. The tall stroke follows it, the way the aa follows the m in your mouth.',
          'The model above the stick shows the finished word. Match it piece for piece.',
        ],
      },
    },
    {
      id: 'bn-n01-bench-norom',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'The bench: build নরম',
      prose: 'One more word on the bench, this time built entirely from tonight: নরম, soft. Three consonants, no signs, and the hidden vowel does all the singing: no, ro, then a final m that keeps its vowel quiet. Norom.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'নরম',
        sorts: ['ন', 'র', 'ম', 'ক'],
        prompt: 'Norom, soft. Two beats: no, rom. Three pieces in speaking order.',
        hints: [
          'First sound first: the open diving hook of ন.',
          'The middle is র, the slashed triangle. Say the word slowly and hear the r roll.',
          'The final ম keeps its hidden vowel silent, so the word ends on a bare m hum.',
        ],
      },
    },
    {
      id: 'bn-n01-copy',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Type your first word',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: 'মন',
        prompt: 'মন',
        hints: [
          'Two shapes make mon: ম, then ন. Find them on the board below.',
          'Type ম first. Its hidden o does the singing, so there is no vowel key to press.',
          'On the keyboard a word is letter after letter in speaking order. The screen joins the roofs for you.',
        ],
      },
    },
    {
      id: 'bn-n01-dict',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Write what you hear',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'কর',
        prompt: { audio: pending },
        hints: [
          'One syllable: kor. Two shapes carry all of it.',
          'The o after the k is the hidden vowel. No key exists for it, because the page never writes it.',
          'K is ক and the rolled r is র. Two keys, pressed in the order you hear the sounds.',
        ],
      },
    },
    {
      id: 'bn-n01-wall',
      beat: 'challenge',
      mode: 'production',
      minutes: 3,
      title: 'The word wall',
      prose: 'Six shapes in, and the floodgate opens a crack: nine real words, every one already living in your mouth. Read each aloud at your own pace and let the sounds snap into meaning. A note on counting, used from tonight on: on this road a word walks in beats, and a beat is one syllable, one push of the voice. মন is one beat, কত is two, নরম is two. And one more honest thing your mouth already knows: at the end of many words the hidden o goes quiet, so মন is mon and কর is kor, while কত keeps its final o and reads koto. মা stands on the wall too, your bench word, wearing tomorrow’s tall stroke. Say each word the way you have always said it, and trust your mouth over the page.',
      mechanic: {
        kind: 'decoder',
        text: 'মা মন কর কম কত মত অত তত নরম',
        ledgerIds: ['bn.w.ma', 'bn.w.mon', 'bn.w.kor', 'bn.w.kom', 'bn.w.koto', 'bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.norom'],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n01-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: your first word',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'মন',
            correct: true,
            feedback: 'Yes. ম first for the m you heard first, then ন, and the hidden o inside ম does the singing. Mon, mind, with no vowel mark in sight.',
          },
          {
            text: 'নম',
            feedback: 'Read the order again. You heard m before n, so ম must stand before ন. This spelling reads nom, the reverse of the word that was said. Left to right on the page follows first to last in the ear.',
          },
          {
            text: 'মত',
            feedback: 'The word you heard ended in an n sound, and ত writes the soft t of tumi instead. This spelling reads mot, opinion, a real word from the wall tonight, but not the one you heard.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: how much',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'কত',
            correct: true,
            feedback: 'Right. Ko then to, and both o sounds are the hidden vowel doing its free work. Koto, how much, the word every market visit begins with.',
          },
          {
            text: 'কম',
            feedback: 'কম shares the opening ক, but it ends with the knotted ম and reads kom, less. The word you heard ended on a t sound, which needs the closed loop of ত.',
          },
          {
            text: 'তত',
            feedback: 'তত reads toto, that much. It opens with a t sound, and the word you heard opened with k, which is ক, the hook with the cross-stroke. First sounds first.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Find the standalone vowel',
      mechanic: {
        kind: 'meaning',
        prompt: 'Only one of these words begins with the vowel অ standing as a full letter. Which one?',
        options: [
          {
            text: 'অত',
            correct: true,
            feedback: 'Yes. Oto begins with the o sound itself, no consonant in front of it, so অ must stand at the front as a full letter. That is the only kind of place you will ever see it written.',
          },
          {
            text: 'মত',
            feedback: 'মত begins with the consonant ম, and the o you hear after the m is the hidden vowel, written nowhere. The standalone অ only appears when the o sound itself starts the word.',
          },
          {
            text: 'তত',
            feedback: 'তত opens with the consonant ত, and its o rides along hidden inside the letter. No standalone vowel here: the letter অ only turns up at the front of words like অত.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Where the o sounds live',
      mechanic: {
        kind: 'meaning',
        prompt: 'নরম spells only three shapes, n r m, yet your mouth says norom. Where do the two o sounds come from?',
        options: [
          {
            text: 'From inside ন and র: every bare consonant carries the hidden o for free.',
            correct: true,
            feedback: 'Exactly. The page writes three consonants and your mouth supplies the vowels, because every bare consonant in Bangla comes with o built in. That is the whole secret of tonight, said back correctly.',
          },
          {
            text: 'The spelling is incomplete, and the missing vowels should have been written.',
            feedback: 'Nothing is missing. Bangla leaves the o unwritten on purpose, because every bare consonant already owns one. Writing the vowel out would be saying it twice.',
          },
          {
            text: 'The final ম adds them.',
            feedback: 'The final ম is the one letter here whose vowel stays quiet: norom ends on m, not mo. The two o sounds come from ন and র, each spending its free hidden vowel.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Ear check: less',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'কম',
            correct: true,
            feedback: 'Right. Ko, then a bare final m: kom, less. The last letter keeps its hidden vowel silent, exactly as your mouth has always said it.',
          },
          {
            text: 'কত',
            feedback: 'কত ends with the closed loop ত and reads koto, how much. The word you heard closed on an m hum, and the m is ম, the letter with the knot at its foot.',
          },
          {
            text: 'মন',
            feedback: 'মন reads mon, mind. The word you heard began with a k, and k is ক. Match the opening sound of the word to the first shape before anything else.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The pieces of মা',
      mechanic: {
        kind: 'meaning',
        prompt: 'মা is one beat, ma. Which pieces build it, in order?',
        options: [
          {
            text: 'ম first, then the tall aa stroke.',
            correct: true,
            feedback: 'Yes. The knotted ম leads, and the tall stroke follows in speaking order, giving the m its open aa. That order, sound first on the page, holds for every word you will ever set.',
          },
          {
            text: 'The tall stroke first, then ম.',
            feedback: 'The stroke writes the aa that comes AFTER the m in your mouth, so it stands after ম on the page too. Say the word slowly, ma, and seat the pieces in the order the sounds arrive.',
          },
          {
            text: 'ম alone: its hidden vowel says ma.',
            feedback: 'Close, but the hidden vowel inside a bare consonant is the rounded o, never aa. ম alone says mo. To reach the wide open ma, the tall aa stroke must stand beside it.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-longcopy',
      beat: 'apply',
      mode: 'production',
      minutes: 3,
      title: 'The last line of the letter',
      prose: 'Go back to the letter one more time and look at how it ends: ইতি, তোর মা. Iti, tor ma. The letter ends here, from your Ma. That is how a Bangla letter signs itself, and tonight your hand traces it. Three of its shapes are honestly ahead of you, and we name them now so you copy them knowingly: ই is the full letter i, waiting on night 4. The small curl on the first ত is the i sign, arriving tomorrow. The second ত is held from both sides, a curl in front and a tall stroke behind: that is the o sign, which waits a little further down the road. Everything else is already yours: ত, র, and মা, the word you set on the bench tonight. Trace the whole line slowly. From tonight on, every night copies one more piece of this letter, and the shapes you own in it grow night by night.',
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ইতি তোর মা',
        prompt: 'ইতি তোর মা',
        hints: [
          'Slow is right. This is the first line of the letter your hand has ever touched.',
          'The shapes you know, trace with their names: to, ro, ma. The new ones, follow like a path in the dark.',
          'Say the line aloud as you finish: iti, tor ma. The letter ends here, from your Ma.',
        ],
      },
    },
    {
      id: 'bn-n01-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 4,
      title: 'The ladder: set your mark',
      prose: 'Last reading work of the night, and it introduces the only rival this road will ever give you: yesterday’s you. The nine words of the wall come back in a new order. You will read the line aloud three times. The first read sets your mark, measured in seconds by the machine, kept honestly, and never shown to anyone else. The second and third reads race that mark. Tonight there is no yesterday yet, so tonight you are laying the first rung. Tomorrow night, and every night after, the ladder will hand you your own earlier self to climb past. Whether each read was clean is your own word, and the scoresheet says so plainly.',
      mechanic: {
        kind: 'ladder',
        text: 'নরম মন অত কর মা কম তত কত মত',
        ledgerIds: ['bn.w.norom', 'bn.w.mon', 'bn.w.oto', 'bn.w.kor', 'bn.w.ma', 'bn.w.kom', 'bn.w.toto', 'bn.w.koto', 'bn.w.mot'],
      },
    },
    {
      id: 'bn-n01-record',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'Leave your voice at the door',
      prose: 'Now the recording this whole road is built on. Speak a short letter home in your own words, half a minute or more, to someone you love. Then read tonight aloud: the six shapes with their names, shore o, ko, to, no, mo, ro, and then your first words, মা, মন and কর. This recording stays on this device and goes nowhere else. On later nights you will take dictation from your own voice, and on night 30 the letter you spoke tonight meets the one you will write.',
      mechanic: {
        kind: 'record',
        prompt: 'Speak your letter home in your own words. Then read aloud, naming each shape: shore o, ko, to, no, mo, ro, and finish with the words ma, mon and kor.',
        saveAs: 'bn-seed-letter',
        skipNote: 'No microphone tonight is no failure. Walk on; later nights will offer course audio where they can, and this door stays open for your voice any night you come back.',
      },
    },
    {
      id: 'bn-n01-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The first word of your letter back',
      prose: 'The mother’s letter ends with মা. Yours begins tonight. Every night from now on closes the same way: you write one more line of your own letter home, and the app keeps every line you write, in order, until night 30 hands you back a letter that is entirely yours. Tonight the letter needs only its first word. Choose a frame below and write it in script, or switch to your own words and write your name, or the name of the person your letter is for, as best you can. A first word written shakily is still a first word written.',
      mechanic: {
        kind: 'reply',
        intro: 'Set down the first word of your letter home. A frame if you want company, your own word if you want your name on it.',
        frames: [
          {
            text: 'মা',
            gloss: 'Ma. Mother. The word this road is named for, and the person most letters home begin with. Two pieces you set on the bench tonight.',
          },
          {
            text: 'মন',
            gloss: 'Mon. Mind, heart. Some letters open with what they carry, and yours can open with the heart itself. Your first typed word, standing first.',
          },
        ],
      },
    },
    {
      id: 'bn-n01-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 2,
      title: 'Say the rule back',
      prose: 'Teach it to the empty room, in Bangla if you like. Where does the o of মন come from, when no vowel is written anywhere? Why does অ appear at the front of অত but nowhere in মন? And why does মা need its tall stroke when মন needs nothing at all? If your answers name the hidden vowel inside every bare consonant, the full letter that only stands when o itself starts the word, and the borrowed aa stroke that tomorrow explains in full, tonight is truly yours. If one wobbles, walk back to the portraits and look again. The road counts honesty, not speed.',
    },
  ],
}
