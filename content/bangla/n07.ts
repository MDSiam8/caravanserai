/**
 * Night 7, "Gate one". No new letters: the first six nights proven for
 * real. The ear run, the dictations and the long read together put every
 * letter and sign from nights 1 to 6 into the gate's own payload text;
 * check:nights counts that coverage, so a glyph missing here is a guard
 * failure, not an oversight. This module carries exactly the ledger rows
 * taught tonight (none) and the misconceptions first referenced tonight
 * (none); the track is assembled in ./index.ts.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, BARI, RRA, RRHA, YYA, DC } from './glyphs'

/* A gate introduces nothing; it asks what stuck. */
export const ledger: LedgerEntry[] = []

/* No misconception is first referenced by id on night 7: the ear run's
   twin distractors reuse bn.vowel-length-real (night 2) and the glide
   item reuses bn.jo-by-ear from the registry. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n07',
  index: 7,
  title: 'Gate one',
  promise:
    'No new letters. Prove the first six nights: a timed ear run over every letter, dictation from every night, and a long read aloud.',
  isGate: true,
  introduces: [],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n07-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'What a gate is',
      prose:
        'Tonight adds nothing new. It asks what stuck. Your first answer on each block is the one the scoresheet keeps: retry as much as you like afterwards, and the retries still teach, but the sheet stays honest about how the first attempt went. A miss costs you nothing but a return visit. Any letter that wavers tonight keeps its light, and the review minutes that open the nights ahead pull the most wavering letters back first, so the soft ones come back to you by name. The clock on the listening and the reading is a countdown you can see. Running out never fails you; it only marks the answer as over time.',
    },
    {
      id: 'bn-n07-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Steady before the sheet',
      mechanic: {
        kind: 'review',
        count: 6,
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
        'Eleven letters that hide in fewer words than the rest. Each is spoken alone, with a pause after it.',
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
        'Ten words, every teaching night represented. Read the line aloud at your natural pace while the countdown runs, then confirm it word by word yourself, or read it to someone who knows the script.',
      mechanic: {
        kind: 'decoder',
        text: `মামা বাবা ভাত মাছ নানি নদী গান ${BARI} টাকা দুই`,
        ledgerIds: [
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
      id: 'bn-n07-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 2,
      title: 'The gate verdict',
      prose:
        'The sheet you walk out with keeps your first answers, sorted by how each was checked: the machine for what you typed, your own word or a listener for what you read aloud. Look at it and say out loud which letters still feel soft. Naming them is enough. Every letter you name is still lit, and the review minutes that open the nights ahead pull the most wavering letters back first, so the soft ones return on their own schedule until they hold.',
    },
  ],
}
