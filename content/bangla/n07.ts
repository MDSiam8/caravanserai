/**
 * Night 7, "Gate one". No new letters, no new bridges: the first six nights
 * proven for real, at the full hour. The night opens the way every night
 * now opens (Yesterday's Ink, then review), then the sheet itself: the
 * timed ear run, the twin gauntlet on the week's confusable pairs, dictation
 * from every night, the long read, the week's cumulative ladder against the
 * learner's own baseline, the learner's own night-one voice taken down, and
 * the letter home growing by two lines. The ear run, the gauntlet, the
 * dictations, the read and the ladder together put every letter and sign
 * from nights 1 to 6 into the gate's own payload text; check:nights counts
 * that coverage, so a glyph missing here is a guard failure, not an
 * oversight. This module carries exactly the ledger rows taught tonight
 * (none) and the misconceptions first referenced tonight (none); the track
 * is assembled in ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, BARI, RRA, RRHA, YYA, DC } from './glyphs'

/* A gate introduces nothing; it asks what stuck. */
export const ledger: LedgerEntry[] = []

/* No misconception is first referenced by id on night 7: the ear run and
   the gauntlet reuse bn.vowel-length-real (night 2), bn.kar-order-visual
   and bn.jo-by-ear from the registry. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n07',
  index: 7,
  title: 'Gate one',
  promise:
    'No new letters. Prove the first six nights: a timed ear run, the twin gauntlet, dictation from every night, the week in one long read, and your letter home grows by two lines.',
  isGate: true,
  introduces: [],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n07-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 3,
      title: 'What a gate is',
      prose:
        'Tonight adds nothing new. It asks what stuck. Your first answer on each block is the one the scoresheet keeps: retry as much as you like afterwards, and the retries still teach, but the sheet stays honest about how the first attempt went. A miss costs you nothing but a return visit. Any letter that wavers tonight keeps its light, and the review minutes that open the nights ahead pull the most wavering letters back first, so the soft ones come back to you by name. The clock on the listening, the gauntlet and the reading is a countdown you can see. Running out never fails you; it only marks the answer as over time. The gate is a full hour like any other night, and like any other night it splits into two sittings whenever you need it to: a natural break sits after the dictations, and the night keeps your place. At the end, two things that are yours alone: the whole week read in one passage against your own earlier pace, and two new lines added to your letter home.',
    },
    {
      id: 'bn-n07-ink',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose:
        'Before any sheet opens, last night’s ink comes back from memory alone. Six words from night six, no model on screen, nothing to listen to, only their sounds named below in roman letters. Say each word out loud first and let your hand answer. If one will not come, skip it and circle back. A wobble here is useful news, not a fault: whatever wobbles now is exactly what the sheet ahead will catch, and catching it is what a gate is for.',
      mechanic: {
        kind: 'recall',
        targets: ['টাকা', BARI, 'মাঠ', 'ডিম', 'কাজ', 'ঠিক'],
        prompt:
          'From memory: Taka, baRi, maTh, Dim, kaj, Thik. Write each word in script. Say it out loud before you write it, and take them in any order you like.',
      },
    },
    {
      id: 'bn-n07-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 5,
      title: 'Steady before the sheet',
      prose:
        'Now a longer sit with whatever wavers most across the whole week, up to ten of your softest stars. This part is practice, not the exam: bring back what slipped, take your time with each one, then walk in steady.',
      mechanic: {
        kind: 'review',
        count: 10,
        intro:
          'Before the scoresheet, a warm sit with whatever wavers most. This part is practice, not the exam: bring back what slipped, then walk in.',
      },
    },
    {
      id: 'bn-n07-ear1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'First listening: a word from night four',
      prose:
        'Six listenings, each on a visible countdown. Choose the spelling of what you hear. Running out marks the answer over time and nothing worse.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: 'দুই',
            correct: true,
            feedback:
              'Yes. দ with the u sign tucked under it, then the final i standing tall as full ই because no consonant comes before it.',
          },
          {
            text: 'দই',
            feedback:
              'Listen for the u in the middle. Without the ু under দ this spelling reads doi, the yogurt, a different word on a different shelf.',
          },
          {
            text: 'দূই',
            misconceptionId: 'bn.vowel-length-real',
            feedback:
              'ু and ূ are one sound in modern speech, so the ear cannot split them. Convention writes dui with ু. When sound cannot decide, convention does.',
          },
        ],
      },
    },
    {
      id: 'bn-n07-ear2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Second listening: a letter by its name',
      prose: 'Now a letter called by its traditional name. The name tells you which twin to write.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: 'ঊ',
            correct: true,
            feedback:
              'Dirgho u, the long-named twin. Sound stopped telling the u twins apart centuries ago, so the script keeps them apart by name, and the name is what you heard.',
          },
          {
            text: 'উ',
            misconceptionId: 'bn.vowel-length-real',
            feedback:
              'That is hrosso u, the short-named twin. The two letters share one sound today, so listening harder will never split them. The name in the audio is the tell, and dirgho names the other one.',
          },
          {
            text: 'ও',
            feedback:
              'ও writes o, a rounder sound than u. Say u and o out loud and feel your lips close tighter for u. The name you heard belongs to the u family, not to o.',
          },
        ],
      },
    },
    {
      id: 'bn-n07-ear3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Third listening: another name',
      prose: 'Same rule as before: the name picks the twin.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: 'ঈ',
            correct: true,
            feedback:
              'Dirgho i, the long-named twin. One sound, two letters, and only the traditional name says which shape to choose. You heard the long name, so the answer is ঈ.',
          },
          {
            text: 'ই',
            misconceptionId: 'bn.vowel-length-real',
            feedback:
              'That is hrosso i, the short name. Both i letters sound identical in modern speech; the split lives in names and spelling convention, not in your ear. Dirgho names the other twin.',
          },
          {
            text: 'এ',
            feedback:
              'এ writes e, the sound that opens ek. The name you heard was an i name. e and i are sounds you can truly tell apart; the two i twins are not.',
          },
        ],
      },
    },
    {
      id: 'bn-n07-ear4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Fourth listening: one beat, two vowels',
      prose: 'One single beat this time, not a whole word. Choose what writes its vowel.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: `${DC}ৈ`,
            correct: true,
            feedback:
              'Yes. The o and the i glide inside a single beat, and that one-beat glide is the sign ৈ, riding whichever consonant carries it, the way it rides ত in তৈরি.',
          },
          {
            text: `${DC}ে`,
            feedback:
              'ে writes a plain e with no glide in it. The sound you heard bends from o toward i before the beat ends, and that bend has its own sign, ৈ.',
          },
          {
            text: 'ই',
            feedback:
              'Full ই writes an i that owns a whole beat of its own, the way দুই runs du then i. The sound you heard fits o and i inside one beat, and that one-beat glide is the sign ৈ.',
          },
        ],
      },
    },
    {
      id: 'bn-n07-ear5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Fifth listening: look under the letter',
      prose: 'A whole word now. Look hard at the middle letter of each choice.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: BARI,
            correct: true,
            feedback: `Bari, home. The middle sound is the flap of the dotted ${RRA}, the tongue striking once on its way down, and the final i is the sign ি.`,
          },
          {
            text: 'বারি',
            feedback: `The middle of bari flaps once off the roof of the mouth: that is the dotted ${RRA}, not the rolled র. On the page the difference is the letter body and the dot beneath it, so check under the belly before you choose.`,
          },
          {
            text: `বা${RRHA}ি`,
            feedback: `${RRHA} is the breathy twin of ${RRA}, a dotted rarity kept for a few words like গা${RRHA}, deep. The flap in bari carries no breath at all, so the plain dotted ${RRA} writes it.`,
          },
        ],
      },
    },
    {
      id: 'bn-n07-ear6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Sixth listening: the glide',
      prose:
        'Last listening. You will hear a word you have said all your life. Choose the letter that writes its middle sound.',
      mechanic: {
        kind: 'ear',
        audio: pending,
        timed: { seconds: 20 },
        options: [
          {
            text: YYA,
            correct: true,
            feedback: `The dotted ${YYA} glides like the y of yes. Between two vowels, as in the middle of meye, that glide is exactly its job, and the dot underneath is what marks it.`,
          },
          {
            text: 'য',
            misconceptionId: 'bn.jo-by-ear',
            feedback: `Undotted য opens a word with the j sound, the same j as জ, and history alone decides which of those two a word takes. The soft middle of meye has no j in it: that glide is the dotted twin, ${YYA}.`,
          },
          {
            text: 'জ',
            feedback: `জ is the full j that opens jol, water. The sound in the middle of the word you heard is softer, a glide with no stop in it, and the glide letter is the dotted ${YYA}.`,
          },
        ],
      },
    },
    {
      id: 'bn-n07-gauntlet',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 8,
      title: 'The twin gauntlet',
      prose:
        'Sixteen quick rounds on the pairs this week kept trying to swap: the tongue on the teeth against the tongue curled back, plain against breathy, the rolled r against the dotted flap, and the twins that share one sound. Each round is one choice on a thirty second window. Say the word out loud before you stare at the shapes; your mouth has known these answers for years, and tonight it tells your eye.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 30,
        rounds: [
          {
            prompt: 'The t of tin, three. Say it and feel where your tongue lands.',
            options: [
              {
                text: 'ত',
                correct: true,
                feedback: 'Yes. For ত the tongue tip rests on the teeth, the soft dental t that opens tin and closes rat.',
              },
              {
                text: 'ট',
                feedback: 'ট is the heavy T, tongue curled back to the roof of the mouth, the T of Taka. Tin sits on the teeth, so it takes ত.',
              },
            ],
          },
          {
            prompt: 'The T of Taka, money. Say it; where does the tongue strike?',
            options: [
              {
                text: 'ট',
                correct: true,
                feedback: 'Yes. The tongue curls back and strikes the roof of the mouth for ট, the heavy T that opens টাকা.',
              },
              {
                text: 'ত',
                feedback: 'ত is the soft t on the teeth, as in তিন. Taka strikes off the roof of the mouth, and that curled strike is ট.',
              },
            ],
          },
          {
            prompt: 'The d of din, day. Soft or heavy? Your mouth already knows.',
            options: [
              {
                text: 'দ',
                correct: true,
                feedback: 'Yes. দ is the soft d on the teeth, the one that opens din and dam and দুই.',
              },
              {
                text: 'ড',
                feedback: 'ড is the heavy D with the tongue curled back, the D of ডিম. Din rests softly on the teeth, so it takes দ.',
              },
            ],
          },
          {
            prompt: 'The D of Dim, egg. Say the word before you choose.',
            options: [
              {
                text: 'ড',
                correct: true,
                feedback: 'Yes. ডিম opens on the heavy ড, the tongue striking curled back, nothing like the dental দ.',
              },
              {
                text: 'দ',
                feedback: 'দ is the soft dental d of din. The D in Dim curls back off the roof of the mouth, and that heavier strike is ড.',
              },
            ],
          },
          {
            prompt: 'The th in the middle of kotha, talk. Both choices are breathy; only one is soft.',
            options: [
              {
                text: 'থ',
                correct: true,
                feedback: 'Yes. থ is the breathy twin of soft ত, teeth plus a puff of air, the th of কথা and মাথা.',
              },
              {
                text: 'ঠ',
                feedback: 'ঠ is breathy too, but the tongue curls back for it, as at the end of মাঠ. The middle of kotha stays soft on the teeth: থ.',
              },
            ],
          },
          {
            prompt: 'The Th that closes maTh, field. Say it and feel the curl.',
            options: [
              {
                text: 'ঠ',
                correct: true,
                feedback: 'Yes. মাঠ closes on ঠ, the breathy twin of heavy ট, tongue curled back with a puff of air.',
              },
              {
                text: 'থ',
                feedback: 'থ is the breathy soft t of কথা, resting on the teeth. The end of maTh curls back before the puff, and that curled breathy strike is ঠ.',
              },
            ],
          },
          {
            prompt: 'The r that opens rat, night. A roll or a single strike?',
            options: [
              {
                text: 'র',
                correct: true,
                feedback: 'Yes. র is the rolled r, and it is the r that opens words like রাত. The dotted flap keeps to the middle and the end.',
              },
              {
                text: RRA,
                feedback: `The dotted ${RRA} is a flap, one strike of the tongue on its way down, and it does not open words. Rat opens on the rolled র.`,
              },
            ],
          },
          {
            prompt: 'The sound in the middle of bari, home. Listen for one strike.',
            options: [
              {
                text: RRA,
                correct: true,
                feedback: `Yes. The middle of ${BARI} is the dotted ${RRA}, the tongue striking once on its way down, never rolling.`,
              },
              {
                text: 'র',
                feedback: `র rolls, and the middle of bari does not roll. That single downward strike is the dotted ${RRA}, and the dot under the belly is what marks it on the page.`,
              },
            ],
          },
          {
            prompt: 'The j that closes kaj, work. Convention already chose for you.',
            options: [
              {
                text: 'জ',
                correct: true,
                feedback: 'Yes. কাজ and আজ both close on জ. Where the two j letters split, spelling history decides, and these everyday words took জ.',
              },
              {
                text: 'য',
                misconceptionId: 'bn.jo-by-ear',
                feedback: 'য says the same j sound, so your ear cannot pick between them. Spelling history does the picking, and the words you have met, কাজ and আজ, wear জ.',
              },
            ],
          },
          {
            prompt: 'The glide that closes bhoy, fear. Softer than any j.',
            options: [
              {
                text: YYA,
                correct: true,
                feedback: `Yes. The dotted ${YYA} is the glide of yes, and ভ${YYA} closes on it. The dot underneath is what separates it from য on the page.`,
              },
              {
                text: 'য',
                feedback: `Undotted য opens words with a full j sound. The end of bhoy has no j in it, only a soft glide, and the glide letter is the dotted ${YYA}.`,
              },
            ],
          },
          {
            prompt: 'The letter named dirgho u. The name is the only tell.',
            options: [
              {
                text: 'ঊ',
                correct: true,
                feedback: 'Yes. Dirgho names the long-written twin, ঊ. The two u letters share one sound today, so the name has to do the pointing.',
              },
              {
                text: 'উ',
                misconceptionId: 'bn.vowel-length-real',
                feedback: 'উ is hrosso u, the short-named twin. Listening harder will never split this pair, because in modern speech they are one sound. Dirgho points at the other one.',
              },
            ],
          },
          {
            prompt: 'The letter named hrosso i. Names, not sounds, split this pair.',
            options: [
              {
                text: 'ই',
                correct: true,
                feedback: 'Yes. Hrosso names the short-written i, the full ই that ends দুই. Both i letters sound identical now, so the traditional name is the only honest tell.',
              },
              {
                text: 'ঈ',
                misconceptionId: 'bn.vowel-length-real',
                feedback: 'ঈ is dirgho i, the long-named twin. The pair sounds identical in modern speech; only the names and spelling convention keep them apart, and the name you were given was hrosso.',
              },
            ],
          },
          {
            prompt: 'The i at the end of nani, inside the word, riding its consonant.',
            options: [
              {
                text: `${DC}ি`,
                correct: true,
                feedback: 'Yes. After a consonant the i is the sign ি, standing to the left of its consonant on the page and typed after it.',
              },
              {
                text: 'ই',
                misconceptionId: 'bn.kar-order-visual',
                feedback: 'Full ই is for an i with no consonant in front of it, the way দুই ends. Inside nani the i rides its ন as the sign ি.',
              },
            ],
          },
          {
            prompt: 'The bh of bhat, the rice on the table. Palm in front of your mouth.',
            options: [
              {
                text: 'ভ',
                correct: true,
                feedback: 'Yes. ভাত bursts open with breath, and that puff of air is what makes ভ the breathy twin of ব.',
              },
              {
                text: 'ব',
                feedback: 'ব is the plain b, no puff at all. Say bhat with your palm up and feel the air hit it; that burst of breath is ভ.',
              },
            ],
          },
          {
            prompt: 'The ph of phol, fruit. The puff decides.',
            options: [
              {
                text: 'ফ',
                correct: true,
                feedback: 'Yes. ফল opens on ফ, the breathy twin of প. The puff on your palm is the whole difference between them.',
              },
              {
                text: 'প',
                feedback: 'প is plain, with no breath behind it, as in পানি. Phol opens with a real puff of air, and the letter that carries the puff is ফ.',
              },
            ],
          },
          {
            prompt: 'The chh that closes mach, fish. Plain or breathy?',
            options: [
              {
                text: 'ছ',
                correct: true,
                feedback: 'Yes. মাছ closes on ছ, the breathy twin of চ. The extra air at the end is the letter’s whole job.',
              },
              {
                text: 'চ',
                feedback: 'চ is the plain ch that opens চা. The end of mach carries extra breath, and the breathy twin ছ is what writes it.',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n07-dict1',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Dictation: nights one and two',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'কম কত নাম আম',
        prompt: { audio: pending },
        hints: [
          'Four words, all from your first two nights.',
          'Type the consonant first, then its vowel sign. The া in নাম goes in after the ন.',
          'Two of the words take no vowel sign at all, and one opens with a bare vowel, which means the full letter আ, never a sign.',
        ],
      },
    },
    {
      id: 'bn-n07-dict2',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Dictation: nights three and four',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'দাদা কলম সে দুই',
        prompt: { audio: pending },
        hints: [
          'Four words spanning nights three and four.',
          'ে shows to the left of স but is typed after it. Consonant first, sign second, every time.',
          'In the last word the u rides under দ as the sign ু, and the final i stands as full ই because no consonant comes before it.',
        ],
      },
    },
    {
      id: 'bn-n07-dict3',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Dictation: nights five and six',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'চা ফল টাকা মাঠ',
        prompt: { audio: pending },
        hints: [
          'Four words from the last two teaching nights.',
          'Listen for breath: one word opens on the breathy ফ, one closes on the breathy ঠ.',
          'The heavy T of টাকা is ট, not the soft ত. Say the word aloud and let the tongue curling back name the key.',
        ],
      },
    },
    {
      id: 'bn-n07-dict4',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Dictation: letters on their own',
      prose:
        'Eleven letters that hide in fewer words than the rest. Each is spoken alone, with a pause after it. This block closes the first sitting if you are walking the gate in two: rest once it is done, and the night keeps your place for the read, the ladder and your letter.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'অ এ ও প খ ঘ থ ধ জ ঝ ঢ',
        prompt: { audio: pending },
        hints: [
          'Eleven letters, one at a time, with space between each.',
          'Three are vowels standing at full size. The rest are consonants, most of them the breathy twins.',
          'If a letter will not come, say its sound aloud and think of its plain partner. The breathy twin is its own key, not a mark added to the plain one.',
        ],
      },
    },
    {
      id: 'bn-n07-read',
      beat: 'challenge',
      mode: 'production',
      minutes: 4,
      title: 'The long read',
      prose:
        'Twelve words, two from every teaching night. Read the line aloud at your natural pace while the countdown runs, then confirm it word by word yourself, or read it to someone who knows the script.',
      mechanic: {
        kind: 'decoder',
        text: `মন কত মামা বাবা ভাত মাছ নানি নদী গান ${BARI} টাকা দুই`,
        ledgerIds: [
          'bn.w.mon',
          'bn.w.koto',
          'bn.w.mama',
          'bn.w.baba',
          'bn.w.bhat',
          'bn.w.mach',
          'bn.w.nani',
          'bn.w.nodi',
          'bn.w.gan',
          'bn.w.bari',
          'bn.w.taka',
          'bn.w.dui',
        ],
        verify: ['self', 'listener'],
        timed: { seconds: 90 },
      },
    },
    {
      id: 'bn-n07-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 6,
      title: 'The week in one passage',
      prose:
        'Now the whole week in one place. Every word below is one you have met on this road, and together they read like the letter you are learning to write: all is well, the morning is hot, the tea is hot and the rice is soft, so much work and the money is short, home is far. Read the passage aloud from top to bottom at your natural pace. The only rival on this ladder is you: your own earlier pace on this passage is the mark to walk past. If tonight is your first time through it, tonight sets the mark, and gate two will ask you to beat yesterday’s you, nobody else.',
      mechanic: {
        kind: 'ladder',
        text: `মা সব ঠিক আজ সকাল গরম চা গরম ভাত নরম মাছ ঝাল ডিম আর ডাল কত কাজ টাকা কম ${BARI} দূর নদী দূর না মামা আর কাকা ভাই আর নানি মন কর`,
        ledgerIds: [
          'bn.w.ma',
          'bn.w.shob',
          'bn.w.thik',
          'bn.w.aj',
          'bn.w.shokal',
          'bn.w.gorom',
          'bn.w.cha',
          'bn.w.bhat',
          'bn.w.norom',
          'bn.w.mach',
          'bn.w.jhal',
          'bn.w.dim',
          'bn.w.ar',
          'bn.w.dal',
          'bn.w.koto',
          'bn.w.kaj',
          'bn.w.taka',
          'bn.w.kom',
          'bn.w.bari',
          'bn.w.dur',
          'bn.w.nodi',
          'bn.w.na',
          'bn.w.mama',
          'bn.w.kaka',
          'bn.w.bhai',
          'bn.w.nani',
          'bn.w.mon',
          'bn.w.kor',
        ],
      },
    },
    {
      id: 'bn-n07-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 3,
      title: 'Your own voice, taken down',
      prose:
        'On night one you spoke a letter home and closed it with two words, mon and kor. Play your own voice back now and write both words as you hear them. If the recording is not on this device, the app says so plainly, and you can write the pair from memory instead.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'মন কর',
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'Your own voice is the prompt. Play it as many times as you need.',
          'Neither word takes a vowel sign. The hidden vowel inside each consonant does the work.',
          'Each word is one beat and two shapes. Say it back, then type its two consonants.',
        ],
      },
    },
    {
      id: 'bn-n07-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 6,
      title: 'Two lines home',
      mechanic: {
        kind: 'reply',
        intro:
          'On night one your letter home was two spoken words. Tonight it grows in ink: add two lines in script, in your own hand. Take two of the frames below as they stand, bend them to fit your week, or write your own lines from any words this road has given you. Every line you keep is saved to your letter, and the letter is yours, growing night by night until it is ready to send.',
        frames: [
          { text: 'মা সব ঠিক', gloss: 'Ma, all is well.' },
          { text: 'আজ সকাল গরম', gloss: 'This morning is hot.' },
          { text: 'চা গরম ভাত নরম', gloss: 'The tea is hot and the rice is soft.' },
          { text: 'কত কাজ টাকা কম', gloss: 'So much work, and money is short.' },
          { text: `${BARI} দূর`, gloss: 'Home is far.' },
          { text: 'আজ ভাত আর মাছ', gloss: 'Today, rice and fish.' },
        ],
      },
    },
    {
      id: 'bn-n07-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 3,
      title: 'The gate verdict',
      prose:
        'The sheet you walk out with keeps your first answers, sorted by how each was checked: the machine for what you typed, your own word or a listener for what you read aloud. Look at it and say out loud which letters still feel soft. Naming them is enough. Every letter you name is still lit, and the review minutes that open the nights ahead pull the most wavering letters back first, so the soft ones return on their own schedule until they hold. Then look at the two lines you added to your letter tonight, and read them once more before you close. A week ago none of these shapes would hold still for you. Tonight you took dictation from your own voice, read the whole week in one passage, and wrote home in ink. That is what passed through gate one: not a score, you.',
    },
  ],
}
