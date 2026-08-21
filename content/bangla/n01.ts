/**
 * Night 1, "The hidden vowel". The matra, the standalone vowel অ and when
 * it hides, the first five consonants each with their own specimen, a five
 * question checkpoint, an eight word reading wall, and the seed recording
 * the whole road is built on (saveAs 'bn-seed-letter').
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

/* Night 1: the hidden vowel, the standalone অ, the first five consonants */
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
]

/* No misconception is first referenced by id on night 1. The registry
   entries this night teaches against (bn.inherent-vowel-everywhere,
   bn.inherent-vowel-is-a) are first wired to blocks on later nights; the
   checkpoint feedback here teaches the models in plain words instead. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n01',
  index: 1,
  title: 'The hidden vowel',
  promise: 'The vowel that hides, six shapes with their own portraits, and eight real words read aloud.',
  isGate: false,
  introduces: [
    'bn.l.a', 'bn.l.ka', 'bn.l.ta', 'bn.l.na', 'bn.l.ma', 'bn.l.ra',
    'bn.w.mon', 'bn.w.kor', 'bn.w.kom', 'bn.w.koto', 'bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.norom',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n01-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'A letter you cannot read yet',
      prose: `Here is a real letter home, the kind this whole road is named for. ${THE_LETTER} That is a mother writing to the child she misses, in ordinary spoken Bangla, the kind you have heard across kitchen tables your whole life. Tonight it is closed to you, and saying so plainly is where we start. Keep walking, one night at a time, and on night 30 you will read this letter aloud, in full, at your own pace.`,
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
      minutes: 1,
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
      },
      prose: 'This is ত, the soft t of tumi, said with the tongue touching the teeth. Bare, it reads to. You will find it in মত, opinion, in কত, how much, and doubled in তত, that much. ত has a look-alike problem: its clean closed loop lives one shape away from the hooked curve of ক, and new readers mix the two up for about a week. So look closely now, while the difference is fresh, and settle it early.',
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
      minutes: 1,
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
            feedback: 'The word you heard ended in an n sound, and ত writes the soft t of tumi instead. This spelling reads mot, opinion, a real word waiting on the wall tonight, but not the one you heard.',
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
      id: 'bn-n01-copy',
      beat: 'practice',
      mode: 'production',
      minutes: 1,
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
      minutes: 2,
      title: 'The word wall',
      prose: 'Six shapes in, and the floodgate opens a crack: eight real words, every one already living in your mouth. Read each aloud at your own pace and let the sounds snap into meaning. A note on counting, used from tonight on: on this road a word walks in beats, and a beat is one syllable, one push of the voice. মন is one beat, কত is two, নরম is two. And one more honest thing your mouth already knows: at the end of many words the hidden o goes quiet, so মন is mon and কর is kor, while কত keeps its final o and reads koto. Say each word the way you have always said it, and trust your mouth over the page.',
      mechanic: {
        kind: 'decoder',
        text: 'মন কর কম কত মত অত তত নরম',
        ledgerIds: ['bn.w.mon', 'bn.w.kor', 'bn.w.kom', 'bn.w.koto', 'bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.norom'],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n01-record',
      beat: 'apply',
      mode: 'production',
      minutes: 3,
      title: 'Leave your voice at the door',
      prose: 'Now the recording this whole road is built on. Speak a short letter home in your own words, half a minute or more, to someone you love. Then read tonight aloud: the six shapes with their names, shore o, ko, to, no, mo, ro, and then your two first words, মন and কর. This recording stays on this device and goes nowhere else. On later nights you will take dictation from your own voice, and on night 30 the letter you spoke tonight meets the one you will write.',
      mechanic: {
        kind: 'record',
        prompt: 'Speak your letter home in your own words. Then read aloud, naming each shape: shore o, ko, to, no, mo, ro, and finish with the words mon and kor.',
        saveAs: 'bn-seed-letter',
        skipNote: 'No microphone tonight is no failure. Walk on; later nights will offer course audio where they can, and this door stays open for your voice any night you come back.',
      },
    },
    {
      id: 'bn-n01-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Say the rule back',
      prose: 'Teach it to the empty room, in Bangla if you like. Where does the o of মন come from, when no vowel is written anywhere? And why does অ appear at the front of অত but nowhere in মন? If your answer names the hidden vowel inside every bare consonant, and the full letter that only stands when o itself starts the word, tonight is truly yours. If it wobbles, walk back to the portraits and look again. The road counts honesty, not speed.',
    },
  ],
}
