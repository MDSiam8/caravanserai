/**
 * Night 6, "The heavy letters" — rebuilt to the hour. The retroflex row,
 * the dotted flap letters, and the whole jo family taught together: জ and ঝ
 * live here beside য, the letter that sounds exactly like জ, so the
 * same-sound family is met whole. This module carries exactly the ledger
 * rows taught tonight; the track is assembled in ./index.ts.
 *
 * The night's shape follows the approved anatomy: Yesterday's Ink first,
 * then review, ten portraits with bridges (the Arabic-script hooks on the
 * retroflex row are the owner's compass-aware bridges: a learner who reads
 * Quranic script already holds a light/heavy consonant split), the deepest
 * gauntlet of the road so far on the dental/retroflex trap, a double error
 * hunt with planted misspellings drawn from the misconception registry
 * (bn.vowel-length-real, bn.jo-by-ear), two bench blocks, the wall, a
 * six-question checkpoint, the long copy (coverage rising: one untaught
 * shape tonight against three last night), the ladder, and the reply.
 *
 * The checkpoint references bn.jo-by-ear and bn.vowel-length-real, which
 * live in ./meta.ts and ./n02.ts respectively (owned elsewhere); the
 * assembled registry resolves both ids.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending, RRA, RRHA, YYA, BARI } from './glyphs'

/* Night 6: the heavy row, the dotted flaps, and the jo family */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.tta', text: 'ট', roman: 'To', gloss: 'the heavy t of Taka, tongue curled back', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ttha', text: 'ঠ', roman: 'Tho', gloss: 'heavy To with breath, as in Thik', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.tta' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.dda', text: 'ড', roman: 'Do', gloss: 'the heavy d of Dim, tongue curled back', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ddha', text: 'ঢ', roman: 'Dho', gloss: 'heavy Do with breath, as in Dhaka', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.dda' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.rra', text: RRA, roman: 'Ro', gloss: 'the flap in the middle of bari, a dotted Do', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.dda' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.rrha', text: RRHA, roman: 'Rho', gloss: 'the breathy flap, a dotted Dho, as in ashaRh', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ddha' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ja', text: 'জ', roman: 'jo', gloss: 'the j of jama and kaj, the borgio jo', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.jha', text: 'ঝ', roman: 'jho', gloss: 'jo with breath, as in jhal', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ja' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ya', text: 'য', roman: 'jo', gloss: 'the ontostho jo, sounds like জ today; spelling is history', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ja' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.yya', text: YYA, roman: 'yo', gloss: 'the glide y between vowels, a dotted য, as in bhoy', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ya' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.taka', text: 'টাকা', roman: 'Taka', gloss: 'money', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.bari', text: BARI, roman: 'baRi', gloss: 'home, house', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.math', text: 'মাঠ', roman: 'maTh', gloss: 'field', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.thik', text: 'ঠিক', roman: 'Thik', gloss: 'right, okay', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.dim', text: 'ডিম', roman: 'Dim', gloss: 'egg', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.dal', text: 'ডাল', roman: 'Dal', gloss: 'dal, lentils', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.dhaka', text: 'ঢাকা', roman: 'Dhaka', gloss: 'Dhaka, the capital', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.tupi', text: 'টুপি', roman: 'Tupi', gloss: 'cap, prayer cap', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.gari', text: `গা${RRA}ি`, roman: 'gaRi', gloss: 'car', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.pora', text: `প${RRA}া`, roman: 'poRa', gloss: 'reading, study', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.jama', text: 'জামা', roman: 'jama', gloss: 'shirt, clothes', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.kaj', text: 'কাজ', roman: 'kaj', gloss: 'work', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.aj', text: 'আজ', roman: 'aj', gloss: 'today', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.jhal', text: 'ঝাল', roman: 'jhal', gloss: 'spicy hot', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.jhor', text: `ঝ${RRA}`, roman: 'jhoR', gloss: 'storm', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.ja', text: 'যা', roman: 'ja', gloss: 'go, the command', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.bhoy', text: `ভ${YYA}`, roman: 'bhoy', gloss: 'fear', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
]

/* No misconception is first DEFINED in this module: the night references
   bn.jo-by-ear (housed in ./meta.ts, owned elsewhere) and
   bn.vowel-length-real (defined in ./n02.ts). */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n06',
  index: 6,
  title: 'The heavy letters',
  promise: 'The retroflex row your tongue already curls for, the dotted flap letters, the whole jo family in one place, the deepest gauntlet so far, and a double error hunt.',
  isGate: false,
  introduces: [
    'bn.l.tta', 'bn.l.ttha', 'bn.l.dda', 'bn.l.ddha', 'bn.l.rra', 'bn.l.rrha',
    'bn.l.ja', 'bn.l.jha', 'bn.l.ya', 'bn.l.yya',
    'bn.w.taka', 'bn.w.bari', 'bn.w.math',
    'bn.w.thik', 'bn.w.dim', 'bn.w.dal', 'bn.w.dhaka', 'bn.w.tupi', 'bn.w.gari', 'bn.w.pora',
    'bn.w.jama', 'bn.w.kaj', 'bn.w.aj', 'bn.w.jhal', 'bn.w.jhor', 'bn.w.ja', 'bn.w.bhoy',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n06-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'Two tongues, one t',
      prose: 'Say Taka. Now say tumi. In English letters both start with t, but your mouth knows better: the tongue curls back to the roof for Taka and touches the teeth for tumi. Bangla gives each tongue position its own letter row, and tonight you learn the curled one, plus the dotted flaps and the two letters that share a single j sound. It is a full hour, and it splits into two sittings wherever you need; the road remembers your place.',
    },
    {
      id: 'bn-n06-ink',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose: 'Last night’s breath twins go down on the page before anything new. No wall, no model. Say each word first, palm up if a twin wavers, then write it from memory. Whatever comes out shaky is the exact letter tonight’s review will hold for you.',
      mechanic: {
        kind: 'recall',
        targets: ['ভাত', 'দুধ', 'ঘর', 'কথা'],
        prompt: 'Write, from memory alone: the word for cooked rice, then the word for milk, then the word for home and room, then the word for talk. Say each beat out loud before your hand moves.',
      },
    },
    {
      id: 'bn-n06-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 4,
      title: 'Firm ground for heavy letters',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'The sky keeps score honestly. Whatever wavered this week comes back now for a few minutes, while your hand is fresh, so the heavy row lands on ground that holds.',
      },
    },
    {
      id: 'bn-n06-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'Three small families',
      prose: `Tonight has three small families. First the heavy row: ট, ঠ, ড, ঢ. The same four mouth moves as ত, থ, দ, ধ, but with the tongue curled back to the roof of the mouth, the way you say Taka and Dim. Second, the flap letters: put a dot under ড or ঢ and you get ${RRA} or ${RRHA}, the tap in the middle of baRi. Third, the jo family: জ is the j of jama, ঝ its breathy twin, য a second letter that sounds exactly like জ in modern speech, and ${YYA} the dotted glide of bhoy. Three families, ten portraits, and every sound already lives in your mouth.`,
    },
    {
      id: 'bn-n06-tta',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'To, the curled tip',
      prose: 'ট is the heavy T of টাকা, money, and টুপি, a cap. Curl your tongue to the roof of your mouth and release. On the page it curls too: a tiny loop at the top left, then one wide bowl swinging down, across, and up to the right.',
      specimen: {
        glyph: 'ট',
        roman: 'To',
        name: 'To',
        anatomy: 'A tiny loop curled at the top left, then one wide open bowl swinging down and back up to the right. The loop at the tip is the landmark: the heavy d family has round bellies instead.',
        strokes: [
          'Curl the tiny loop at the top left first.',
          'Swing one wide sweep: down, across, and up to the right.',
          'Say To with the tongue curled to the roof of your mouth as the sweep ends.',
        ],
        bridges: [
          {
            requires: 'arabic-script',
            kind: 'sounds-like',
            note: 'Quranic script already trained your mouth for this row: you keep a light ت apart from a heavy ط. Hold ট the way you hold that heavy ط, tongue pulled back. A way to hold the sound, nothing more.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ট',
        prompt: 'ট',
        hints: [
          'Loop first, then the wide sweep. Two moves.',
          'Keep the bowl open; nothing closes in this letter.',
          'Every price tag in Bangla starts its Taka with this shape.',
        ],
      },
    },
    {
      id: 'bn-n06-ttha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'Tho, the circle in the bowl',
      prose: 'ঠ adds breath to the heavy T. It closes মাঠ, the field, and opens ঠিক, the word for right and okay that settles half the arguments in a Bangla household. Its shape is ট’s sweep with one addition: a small circle riding inside the bowl.',
      specimen: {
        glyph: 'ঠ',
        roman: 'Tho',
        name: 'Tho',
        anatomy: 'The same sweep as ট, with a small circle riding inside the bowl. Circle in the bowl means breath; an empty bowl is the plain To.',
        strokes: [
          'Draw ট first: the curled tip and the wide sweep.',
          'Lift the pen and place the small circle inside the bowl.',
          'Say To, then Tho. The circle is the puff.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ট sweeps an empty bowl. ঠ rides a small circle inside that same bowl. Empty bowl says To, circled bowl says Tho.',
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is Tho, the breathy heavy T that ends maTh. Which one?',
        options: [
          {
            text: 'ঠ',
            correct: true,
            feedback: 'Yes. The wide sweep of the heavy T with a small circle inside the bowl. That circle is the breath mark of this pair.',
          },
          {
            text: 'ট',
            feedback: 'This is the plain heavy T. The curled tip and the wide bowl are here, but the bowl is empty. The breathy twin carries a small circle inside it.',
          },
          {
            text: 'ড',
            feedback: 'This is Do, the heavy d: a round belly ending in a short tail, with no circle anywhere. When you hunt for Tho, look for the circle riding in the open bowl.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-dda',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'Do, the round belly',
      prose: 'ড is the heavy d of ডিম, egg, and ডাল, dal. Curl the tongue back and let it drop. The letter is one round belly hanging from the head line, closing into a short tail at the bottom right.',
      specimen: {
        glyph: 'ড',
        roman: 'Do',
        name: 'Do',
        anatomy: 'One round belly hanging from the head line, closing into a short tail that drops at the bottom right. No loop at the tip, no circle inside: those marks belong to the T side of the row.',
        strokes: [
          'Fall from the head line into the round belly.',
          'Close the belly and stop in a short tail at the bottom right.',
          'Tongue curled back: say Do, as in Dim.',
        ],
        bridges: [
          {
            requires: 'arabic-script',
            kind: 'sounds-like',
            note: 'If ض ever taught your tongue a heavy d, lend that weight to ড: curled back, landing heavier than the soft দ on the teeth. A hook for the mouth, not a story about the letters.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ড',
        prompt: 'ড',
        hints: [
          'One belly, one short tail. Keep it round.',
          'The tail stops short; it does not run on.',
          'Say Dim and Dal as you trace. Both start under your pen.',
        ],
      },
    },
    {
      id: 'bn-n06-ddha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'Dho, the tail that runs on',
      prose: 'ঢ is the breathy twin of ড, and it opens ঢাকা, the capital. One city, one letter, and you will read its name on every bus and every news screen. Where ড stops its tail short, ঢ lets the stroke keep running, hooking down past the belly before it stops.',
      specimen: {
        glyph: 'ঢ',
        roman: 'Dho',
        name: 'Dho',
        anatomy: 'Built like ড, but the closing stroke refuses to stop: it runs past the belly and hooks downward into a longer tail. Short tail, plain Do; long running tail, breathy Dho.',
        strokes: [
          'Fall into the round belly, as for ড.',
          'Let the closing stroke run on past the belly.',
          'Hook the long tail downward and stop. Say Dho, as in Dhaka.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ড stops its tail short at the bottom right. ঢ lets the same stroke run long and hook downward. Short tail Do, running tail Dho.',
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is Dho, the breathy heavy d that opens Dhaka. Which one?',
        options: [
          {
            text: 'ঢ',
            correct: true,
            feedback: 'Yes. The belly of the heavy d with a tail that runs long and hooks down. The long tail is the breath of this pair.',
          },
          {
            text: 'ড',
            feedback: 'This is the plain Do. Its tail is a short drop at the bottom right and then it stops. The breathy twin lets that same stroke keep running into a long hook.',
          },
          {
            text: 'ঠ',
            feedback: 'This is Tho, from the T side: the circle inside the open bowl gives it away. Dho has no circle at all, only a round belly and the long running tail.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-rra',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'Ro, the dotted flap',
      prose: `The dot changes everything. ${RRA} is the flap in the middle of গা${RRA}ি, car, প${RRA}া, reading, and বা${RRA}ি, home: the tongue tip taps the roof of the mouth once on its way down. On the page it is ড wearing one clear dot underneath. No dot, no flap.`,
      specimen: {
        glyph: RRA,
        roman: 'Ro',
        name: 'Ro, the dotted Do',
        anatomy: 'The full body of ড, belly and short tail, with one clear dot placed underneath. The dot is part of the letter, never a decoration. The rolled র has a different body: the sealed triangle with its slash from night one, and never a dot.',
        strokes: [
          'Draw ড first: the belly and its short tail.',
          'Lift the pen and place one clear dot below the letter.',
          'Say baRi and let the tongue tap once as the dot lands.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: `ড bare is the heavy d. ${RRA} is the same body wearing one clear dot underneath, and the dot turns it into the flap of baRi. No dot, no flap.`,
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: RRA,
        prompt: RRA,
        hints: [
          'Body first, dot last. The dot is a separate touch of the pen.',
          'Round belly plus dot. A slashed triangle with no dot is র, the rolled r, a different letter.',
          'The middle of gaRi and baRi lives under your pen right now.',
        ],
      },
    },
    {
      id: 'bn-n06-rrha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'Rho, the rarest face tonight',
      prose: `${RRHA} is the breathy flap: ঢ wearing the dot. It is the rarest letter on the page tonight. It lives in a handful of words, like আষা${RRHA}, the monsoon month, whose middle letter waits for a later night. Learn the face now, so no page can ambush you later.`,
      specimen: {
        glyph: RRHA,
        roman: 'Rho',
        name: 'Rho, the dotted Dho',
        anatomy: 'The full body of ঢ, belly and long running tail, with one clear dot underneath. Dot under the short-tailed body is the common flap; dot under the long-tailed body is this rare breathy one.',
        strokes: [
          'Draw ঢ first: belly, then the long hooking tail.',
          'Lift the pen and place the dot below.',
          'Say ashaRh once, slowly, and keep the face in mind.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: `${RRA} puts its dot under the short-tailed body; ${RRHA} puts its dot under the long-tailed one. Short tail with a dot is the everyday flap, long tail with a dot is this rare breathy one.`,
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is Rho, the rare breathy flap. Which one?',
        options: [
          {
            text: RRHA,
            correct: true,
            feedback: 'Yes. The long-tailed body of ঢ with the dot beneath. Rare in print, but now it can never surprise you.',
          },
          {
            text: 'ঢ',
            feedback: 'No dot, so this is Dho, the breathy heavy d that opens Dhaka. The flap family always wears the dot underneath. Same body, different letter.',
          },
          {
            text: RRA,
            feedback: 'Right family, wrong body. This is the common flap Ro: the dot under the SHORT-tailed ড body. The rare breathy one puts its dot under the long-tailed ঢ body.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-ja',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'jo, the letter of today and work',
      prose: 'জ is the j of জামা, shirt, কাজ, work, and আজ, today. Its full name is borgio jo, the jo that belongs to the letter rows. It stacks three moves: a hooked lip open to the left, a straight middle shelf, and a bottom sweep ending in a small flick to the right.',
      specimen: {
        glyph: 'জ',
        roman: 'jo',
        name: 'borgio jo',
        anatomy: 'Three stacked moves under the head line: a hooked upper lip opening left, a straight middle shelf, and a bottom sweep that ends in a small flick to the right. No other letter tonight stacks three shelves.',
        strokes: [
          'Hook the top lip first, open to the left.',
          'Draw the straight middle shelf.',
          'Finish the bottom sweep with a small flick to the right.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'looks-like',
            note: 'জ stacks a hook, a shelf and a sweep, three floors under one roof, like a soft capital E facing the wrong way. If a floor is missing, you are not looking at জ.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'জ',
        prompt: 'জ',
        hints: [
          'Three floors: hook, shelf, sweep. Top to bottom.',
          'The middle shelf is straight; keep it level.',
          'Say aj and kaj as you trace. Today and work both end here.',
        ],
      },
    },
    {
      id: 'bn-n06-jha',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'jho, the three against the post',
      prose: `ঝ is jo with breath: ঝাল, the chili burn, and ঝ${RRA}, the storm. Its shape leans two rounded shelves against a straight right wall, like the number three pressed against a post.`,
      specimen: {
        glyph: 'ঝ',
        roman: 'jho',
        name: 'jho',
        anatomy: 'Two rounded shelves leaning on a straight right wall that runs from the head line to the floor, like a three pressed against a post. জ stacks its floors alone; ঝ leans them on the wall.',
        strokes: [
          'Draw the two rounded shelves, top one first.',
          'Drop the straight wall on the right, head line to floor.',
          'Say jhal with a burst of breath as the wall lands.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'looks-like',
            note: 'ঝ is the digit 3 leaning against a straight post. See the 3 first, then the post, and your hand has the whole letter.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ঝ',
        prompt: 'ঝ',
        hints: [
          'Shelves first, wall last.',
          'The wall is straight and touches the head line.',
          'Plain জ has no wall. The wall and the breath arrive together.',
        ],
      },
    },
    {
      id: 'bn-n06-ya',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'The second jo',
      prose: 'য is the ontostho jo, and here is the honest truth first: it sounds exactly like জ in modern speech. You have shouted it your whole life in যা, go. Which words wear জ and which wear য is spelling history, learned word by word, the way English keeps meet and meat. Its shape: one slanted stroke falls from the top left into a rounded bowl, and the right wall rises straight to the head line.',
      specimen: {
        glyph: 'য',
        roman: 'jo',
        name: 'ontostho jo',
        anatomy: 'A slanted stroke falling from the top left into a rounded bowl, with a straight right wall up to the head line. ঘ from last night curls its left arm shut like a wave; য keeps that corner a single straight slant.',
        strokes: [
          'Drop the slanted stroke from the top left.',
          'Catch it in the rounded bowl.',
          'Rise straight up the right wall to the head line. Say jo. Yes, jo.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ঘ folds its left arm shut like a wave curling over. য drops one straight slant into its bowl instead. Curl says gho, slant says jo.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'য',
        prompt: 'য',
        hints: [
          'Slant, bowl, wall. Three moves.',
          'The left side is a straight slant, not a curl. A curl there is ঘ.',
          'Say ja, the command to go, as the wall reaches the line.',
        ],
      },
    },
    {
      id: 'bn-n06-yya',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'yo, the dotted glide',
      prose: `Put a dot under য and it stops being jo. ${YYA} is the glide in ভ${YYA}, fear: a y sound your voice slides through between vowels. Body of য, dot below, different sound. The dot rule from the flaps holds here too: it is part of the letter.`,
      specimen: {
        glyph: YYA,
        roman: 'yo',
        name: 'ontostho yo',
        anatomy: 'The full body of য with one clear dot underneath. The dot alone separates the glide yo from the jo sound. Three letters tonight wear this dot, and all three change their sound by it.',
        strokes: [
          'Draw য: slant, bowl, right wall.',
          'Lift the pen and set the dot below.',
          'Say bhoy and hear the glide the dot writes.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: `য and ${YYA} share one body. Only the dot below separates them: the bare body says jo, the dotted body glides into yo.`,
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is yo, the glide that ends bhoy. Which one?',
        options: [
          {
            text: YYA,
            correct: true,
            feedback: 'Yes. The body of য with the dot beneath. The dot turns the jo shape into the y glide your voice slides through in bhoy.',
          },
          {
            text: 'য',
            feedback: 'No dot, so this is the ontostho jo, the letter that sounds like জ. The glide always wears its dot. Check under the bowl before you decide.',
          },
          {
            text: 'ঘ',
            feedback: 'This is gho from last night. Its left arm curls shut like a folding wave. য and its dotted glide keep that corner a single straight slant, and the glide adds the dot below.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-gauntlet',
      beat: 'practice',
      mode: 'recognition',
      minutes: 3,
      title: 'The heavy gauntlet',
      prose: 'The deepest gauntlet of the road so far: ten rounds on the trap this night exists for. English writes one t and one d; your mouth has always kept two of each, and now the page asks you to choose on every word. Some rounds want the heavy letter, some want the soft one on the teeth, so no habit will save you. Only your own mouth will. Each round gives a short window, and running out never fails you; it marks the round overtime, honestly.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 10,
        rounds: [
          {
            prompt: 'Taka, the money. Which t?',
            options: [
              {
                text: 'টাকা',
                correct: true,
                feedback: 'Yes. Taka curls the tongue back to the roof, and the curled t is ট, the loop-tipped sweep.',
              },
              {
                text: 'তাকা',
                feedback: 'ত is the soft t on the teeth, the t of tumi. Say Taka and feel where your tongue lands: curled back to the roof. That position is spelled ট.',
              },
            ],
          },
          {
            prompt: 'tumi, you. Which t?',
            options: [
              {
                text: 'তুমি',
                correct: true,
                feedback: 'Yes, the soft side. tumi touches the tongue to the teeth, and the tooth t is ত. Not every word wants the heavy row.',
              },
              {
                text: 'টুমি',
                feedback: 'ট would curl your tongue back to the roof, and tumi never does that. Say it slowly: tongue on the teeth. The teeth belong to ত.',
              },
            ],
          },
          {
            prompt: 'Thik, right and okay. Which spelling?',
            options: [
              {
                text: 'ঠিক',
                correct: true,
                feedback: 'Yes. Thik opens curled and breathy at once, and that double signal is ঠ, the sweep with the circle riding in its bowl.',
              },
              {
                text: 'টিক',
                feedback: 'ট is curled but plain. Say Thik with your palm up: a puff lands with the opening t. Curl plus puff is ঠ, the bowl with the circle inside.',
              },
            ],
          },
          {
            prompt: 'Dim, the egg. Which d?',
            options: [
              {
                text: 'ডিম',
                correct: true,
                feedback: 'Yes. Dim drops from a curled tongue, and the curled d is ড, the round belly with the short tail.',
              },
              {
                text: 'দিম',
                feedback: 'দ is the soft d on the teeth, the d of din. The egg word sits heavier in the mouth than that: tongue curled to the roof, which is spelled ড.',
              },
            ],
          },
          {
            prompt: 'dudh, the milk. Which d opens it?',
            options: [
              {
                text: 'দুধ',
                correct: true,
                feedback: 'Yes, the soft side again. dudh starts with the tongue on the teeth, plain দ, and closes on its breathy twin ধ. No heavy letter anywhere in it.',
              },
              {
                text: 'ডুধ',
                feedback: 'ড would curl the tongue back, and dudh never curls. Say dudh, then Dim, and feel the difference in where the tongue lands. The milk word belongs to the teeth: দ.',
              },
            ],
          },
          {
            prompt: 'maTh, the field. How does it close?',
            options: [
              {
                text: 'মাঠ',
                correct: true,
                feedback: 'Yes. The field ends curled and breathy, and that ending is ঠ, the circle in the bowl.',
              },
              {
                text: 'মাথ',
                feedback: 'থ is the soft breathy t, the middle of kotha. The field word ends with the tongue curled to the roof, not on the teeth, so its last letter is ঠ from the heavy row.',
              },
            ],
          },
          {
            prompt: 'baRi, home. What lives in the middle?',
            options: [
              {
                text: BARI,
                correct: true,
                feedback: `Yes. The middle sound is the flap ${RRA}, the dotted heavy d: the tongue tip taps the roof once on its way down.`,
              },
              {
                text: 'বারি',
                feedback: `র is the rolled r of rasta, and this spelling reads bari with that roll. The home word carries one heavier tap of the curled tongue, and that tap is the dotted ${RRA}.`,
              },
            ],
          },
          {
            prompt: 'gaRi, the car. Which middle letter?',
            options: [
              {
                text: `গা${RRA}ি`,
                correct: true,
                feedback: `Yes. The car taps its middle with the dotted flap ${RRA}. Body of ড, one dot below, one tap of the tongue.`,
              },
              {
                text: 'গারি',
                feedback: `The rolled র trills; the flap taps once. Say gaRi and count: one single tap on the roof of the mouth. One tap is the dotted ${RRA}, never the rolling র.`,
              },
            ],
          },
          {
            prompt: 'kaj, work. Which jo does it wear?',
            options: [
              {
                text: 'কাজ',
                correct: true,
                feedback: 'Yes, and be proud of how you chose: not by ear, because জ and য sound the same, but by knowing the word. kaj wears the borgio জ.',
              },
              {
                text: 'কায',
                misconceptionId: 'bn.jo-by-ear',
                feedback: 'Your ear is not wrong, it is unanswerable: জ and য are one sound in modern speech. The choice is spelling history, and kaj wears জ. You learn it with the word, like meet and meat.',
              },
            ],
          },
          {
            prompt: 'jhal, the chili burn. Which j?',
            options: [
              {
                text: 'ঝাল',
                correct: true,
                feedback: 'Yes. jhal bursts open with breath, and the breathy j is ঝ, the three against the post.',
              },
              {
                text: 'জাল',
                feedback: 'জাল is a real word too: a net, or something fake. But it starts plain. Palm up, say jhal: the puff that hits your hand is ঝ, and it is the only difference between the two words.',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n06-hunt1',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'The error hunt: home',
      prose: 'The error hunt again, and tonight it runs twice. One word in this line is spelled wrong. Read the line out loud, find the word that does not match your mouth or the modern page, and name it.',
      mechanic: {
        kind: 'errorhunt',
        words: ['আমার', `বা${RRA}ী`, 'ঢাকা'],
        wrongIndex: 1,
        correctForm: BARI,
        misconceptionId: 'bn.vowel-length-real',
        feedback: `The flap is right, but the tall ী is the trap: ি and ী are one sound in modern speech, so your ear cannot pick between them. Convention picks, and the modern spelling of baRi ends with ি. The old-style বা${RRA}ী still haunts signboards, which is exactly why the hunt planted it.`,
      },
    },
    {
      id: 'bn-n06-hunt2',
      beat: 'challenge',
      mode: 'recognition',
      minutes: 2,
      title: 'The error hunt: work',
      prose: 'Once more, and this one cannot be solved by ear at all. Read the line, then hunt for the word wearing the wrong letter. Your knowledge of the word itself, not your hearing, is the tool.',
      mechanic: {
        kind: 'errorhunt',
        words: ['আমার', 'কায', 'ঠিক', 'আছে'],
        wrongIndex: 1,
        correctForm: 'কাজ',
        misconceptionId: 'bn.jo-by-ear',
        feedback: 'কায reads exactly like কাজ out loud, because জ and য are one sound in modern speech. No amount of listening settles it. The word for work wears the borgio জ by spelling history, and you keep that with the word itself, the way English keeps meet and meat apart.',
      },
    },
    {
      id: 'bn-n06-bench1',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: build the capital',
      prose: 'To the bench. The capital’s name sits above it as a model, and the trays hold both heavy d shapes, so the tail length is the whole decision. Build ঢাকা piece by piece.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'ঢাকা',
        sorts: ['ঢ', 'ড', 'া', 'ক', 'খ'],
        prompt: 'Dhaka, the capital. Match the model above the bench, one piece at a time.',
        hints: [
          'Four pieces: the breathy heavy d, the tall stroke, the plain k, the tall stroke again.',
          'Two heavy d shapes sit in the trays. The capital opens with the one whose tail runs long and hooks.',
          'Say Dha, place two pieces. Say ka, place two more.',
        ],
      },
    },
    {
      id: 'bn-n06-bench2',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge the car',
      prose: `No model this time. Say gaRi, hear its two beats, and punch it cold. One warning your eyes will thank you for: the screen draws the ি sign to the left of the flap, but the pieces go down in speaking order, flap first, sign after.`,
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: `গা${RRA}ি`,
        sorts: ['গ', 'ঘ', RRA, 'ড', 'া', 'ি'],
        prompt: 'gaRi, the car. No model. Two beats, ga-Ri: build what you hear.',
        hints: [
          'Four pieces: the plain g, the tall stroke, the dotted flap, the i sign.',
          'The trays hold ড with and without the dot. The car taps its middle, and the tap wears the dot.',
          'Place the flap, then the i sign. It will appear to the left of the flap on screen, and that is correct.',
        ],
      },
    },
    {
      id: 'bn-n06-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Fifteen words at the door',
      prose: 'The wall again, taller tonight. Fifteen real words from the letters you now hold. Read them out loud, slowly, and let each one snap into the voice that has always said it. When one sticks, say its beats one at a time and go again.',
      mechanic: {
        kind: 'decoder',
        text: `ঠিক আজ কাজ জামা ঝাল ঝ${RRA} ডিম ডাল ঢাকা টুপি গা${RRA}ি প${RRA}া যা ভ${YYA} মাঠ`,
        ledgerIds: [
          'bn.w.thik', 'bn.w.aj', 'bn.w.kaj', 'bn.w.jama', 'bn.w.jhal', 'bn.w.jhor', 'bn.w.dim',
          'bn.w.dal', 'bn.w.dhaka', 'bn.w.tupi', 'bn.w.gari', 'bn.w.pora', 'bn.w.ja', 'bn.w.bhoy', 'bn.w.math',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n06-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Which tongue did you hear: money',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'টাকা',
            correct: true,
            feedback: 'Yes. Taka starts with the tongue curled back to the roof of the mouth, and that curled t is ট, the loop-tipped sweep.',
          },
          {
            text: 'তাকা',
            feedback: 'ত is the soft t on the teeth, the t of tumi. Say Taka and feel where your tongue lands: curled back to the roof. That position has its own letter, ট.',
          },
          {
            text: 'ঠাকা',
            feedback: 'ঠ is the right tongue but the wrong breath: it would puff air out at the start, and Taka starts clean. Curled tongue, no puff: plain ট.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Flap, roll, or convention: home',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: BARI,
            correct: true,
            feedback: `Yes. The middle sound is the flap ${RRA}, the dotted heavy d: the tongue tip taps the roof of the mouth once on its way down.`,
          },
          {
            text: 'বারি',
            feedback: `র is the rolled r of rasta, and this spelling reads bari with that roll. The home word carries the heavier single tap of the curled tongue, and that tap is the dotted ${RRA}.`,
          },
          {
            text: `বা${RRA}ী`,
            misconceptionId: 'bn.vowel-length-real',
            feedback: 'The flap is right, but ি and ী are one sound in modern speech, so your ear cannot pick between them. Convention picks, and the modern spelling of baRi ends with ি.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Two letters, one sound: work',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'কাজ',
            correct: true,
            feedback: 'Yes, and be proud of how you got here: not by ear, because জ and য sound the same, but by knowing which letter this word wears. kaj takes the borgio জ.',
          },
          {
            text: 'কায',
            misconceptionId: 'bn.jo-by-ear',
            feedback: 'Your ear is not wrong, it is unanswerable: জ and য are one sound in modern speech. The choice is spelling history, and kaj wears জ. You learn it with the word, like meet and meat in English.',
          },
          {
            text: 'কাঝ',
            feedback: 'ঝ would end the word with a burst of breath, jh, and kaj ends on a plain j. The breath question your palm can answer; the জ or য question only the word itself can.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The chili and the net',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'ঝাল',
            correct: true,
            feedback: 'Yes. jhal, the burn of chili, opens with a burst of breath, and that breathy j is ঝ, the three against the post.',
          },
          {
            text: 'জাল',
            feedback: 'জাল is a real word too: a net, or something fake. But it starts plain. Hold your palm up and say jhal: the puff that hits your hand is ঝ, and it is the only difference between the two words.',
          },
          {
            text: 'যাল',
            feedback: 'য sounds like জ, so this would still read jal, the plain way, and no everyday word spells jal with য. The word you heard bursts with breath at the front: ঝ.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Which tongue did you hear: egg',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'ডিম',
            correct: true,
            feedback: 'Yes. Dim opens from the curled tongue, and the curled d is ড, the round belly with its short tail.',
          },
          {
            text: 'দিম',
            feedback: 'দ is the soft d on the teeth, the opening of din and dudh. The egg word lands heavier: the tongue curls back to the roof, and the curled d is ড.',
          },
          {
            text: 'ঢিম',
            feedback: 'ঢ is the right tongue with breath added, and Dim starts clean. Palm up: no puff lands on the opening d. Curled and plain is ড.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Which tongue did you hear: field',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'মাঠ',
            correct: true,
            feedback: 'Yes. The field closes curled and breathy at once, and that closing is ঠ, the circle riding in the bowl.',
          },
          {
            text: 'মাথ',
            feedback: 'থ is the soft breathy t of kotha and matha, made on the teeth. The field word ends with the tongue curled back to the roof, so its ending belongs to the heavy row: ঠ.',
          },
          {
            text: 'মাত',
            feedback: 'ত is soft and plain, no curl and no puff. Say maTh with your palm up: the ending curls the tongue and lands a puff. Both signals point to ঠ.',
          },
        ],
      },
    },
    {
      id: 'bn-n06-copybook',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The long copy: a line of the letter',
      prose: `The letter from night one again, one sentence further in. Tonight’s line: সকালে চা বানাতে গেলেই তোর কথা মনে প${RRA}ে। Making the morning tea, she thinks of you. Last night three shapes were beyond you; tonight only one is. ো is a vowel dress for a later night, so copy it as a picture. Everything else in this line, including the flap in প${RRA}ে, is now your own handwriting.`,
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: `সকালে চা বানাতে গেলেই তোর কথা মনে প${RRA}ে।`,
        prompt: `সকালে চা বানাতে গেলেই তোর কথা মনে প${RRA}ে।`,
        hints: [
          'Go beat by beat: sho-ka-le, cha, ba-na-te, ge-le-i, tor, ko-tha, mo-ne, po-Re.',
          `প${RRA}ে ends the line with tonight’s flap: প, then the dotted ${RRA}, then the e sign standing before it on screen.`,
          'End with the standing line। It closes the sentence the way a full stop does.',
        ],
      },
    },
    {
      id: 'bn-n06-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 5,
      title: 'The ladder',
      prose: 'The long line again, and it has grown: six nights of words in one breath. Read it aloud at your natural pace. The rail keeps yesterday’s mark, your own and no one else’s, and the only race is against the you who read last night’s line.',
      mechanic: {
        kind: 'ladder',
        text: `টাকা মাঠ ঢাকা ডিম ডাল কাজ আজ জামা ঝাল ${BARI} ভাত দুধ খাবার পানি নাম সকাল`,
        ledgerIds: [
          'bn.w.taka', 'bn.w.math', 'bn.w.dhaka', 'bn.w.dim', 'bn.w.dal', 'bn.w.kaj', 'bn.w.aj',
          'bn.w.jama', 'bn.w.jhal', 'bn.w.bari', 'bn.w.bhat', 'bn.w.dudh', 'bn.w.khabar',
          'bn.w.pani', 'bn.w.nam', 'bn.w.shokal',
        ],
      },
    },
    {
      id: 'bn-n06-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 5,
      title: 'One line home',
      mechanic: {
        kind: 'reply',
        intro: 'Your letter home grows by one line a night. Tonight you hold the words for work, for home, for the city. Take a frame and make it yours, or write your own line from the letters you now own.',
        frames: [
          { text: 'আজ অনেক কাজ ছিল', gloss: 'There was a lot of work today. The line every letter home has carried at least once.' },
          { text: `বা${RRA}ির কথা মনে প${RRA}ে`, gloss: 'I think of home. The same words the letter from night one says about you.' },
          { text: 'ঢাকা অনেক দূরে', gloss: 'Dhaka is far away. Swap in your own far city when you say it aloud.' },
          { text: 'আমার কাজ ঠিক আছে', gloss: 'My work is going fine. The word Thik doing what it does best: settling worry.' },
        ],
      },
    },
    {
      id: 'bn-n06-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Two rules to carry out',
      prose: 'Two things to teach back, out loud. First: where does the tongue go for ট, ঠ, ড, ঢ? Curled up, to the roof of the mouth. Second: why can your ear never split জ from য? Because they are one sound now, and the spelling keeps the history. Teaching a rule out loud is how you keep it.',
    },
  ],
}
