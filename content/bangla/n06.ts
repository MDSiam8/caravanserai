/**
 * Night 6, "The heavy letters". The retroflex row, the dotted flap letters,
 * and the whole jo family taught together: জ and ঝ arrive here from the old
 * night 5 so that য, the letter that sounds exactly like জ, is met beside
 * its sound-twin the same night. This module carries exactly the ledger rows
 * taught tonight; the track is assembled in ./index.ts.
 *
 * The checkpoint references bn.jo-by-ear, which still lives in
 * ./meta.ts (misconceptionsAhead): that file is owned elsewhere, so the
 * entry was not moved here. Reconciliation may move it; the assembled
 * registry resolves the id either way.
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

/* No misconception is first DEFINED in this module: the checkpoint
   references bn.jo-by-ear (in ./meta.ts, owned elsewhere) and
   bn.vowel-length-real (defined in ./n02.ts). */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n06',
  index: 6,
  title: 'The heavy letters',
  promise: 'The retroflex row your tongue already curls for, the dotted flap letters, and the whole jo family met in one place, with fifteen words at the door.',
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
      minutes: 1,
      title: 'Two tongues, one t',
      prose: 'Say Taka. Now say tumi. In English letters both start with t, but your mouth knows better: the tongue curls back to the roof for Taka and touches the teeth for tumi. Bangla gives each tongue position its own letter row, and tonight you learn the curled one, plus the dotted flaps and the two letters that share a single j sound.',
    },
    {
      id: 'bn-n06-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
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
      minutes: 1,
      title: 'Three small families',
      prose: `Tonight has three small families. First the heavy row: ট, ঠ, ড, ঢ. The same four mouth moves as ত, থ, দ, ধ, but with the tongue curled back to the roof of the mouth, the way you say Taka and Dim. Second, the flap letters: put a dot under ড or ঢ and you get ${RRA} or ${RRHA}, the tap in the middle of baRi. Third, the jo family: জ is the j of jama, ঝ its breathy twin, য a second letter that sounds exactly like জ in modern speech, and ${YYA} the dotted glide of bhoy. Three families, ten portraits, and every sound already lives in your mouth.`,
    },
    {
      id: 'bn-n06-tta',
      beat: 'learn',
      mode: 'production',
      minutes: 1,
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
      minutes: 1,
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
      minutes: 1,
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
      minutes: 1,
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
      id: 'bn-n06-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Fifteen words at the door',
      prose: 'The wall again, taller tonight. Fifteen real words from the letters you now hold. Read them out loud, slowly, and let each one snap into the voice that has always said it. When one sticks, say its beats one at a time and go again.',
      mechanic: {
        kind: 'decoder',
        text: `ঠিক আজ কাজ জামা ঝাল ঝ${RRA} ডিম ডাল ঢাকা টুপি গা${RRA}ি প${RRA}া যা ভ${YYA} টাকা`,
        ledgerIds: [
          'bn.w.thik', 'bn.w.aj', 'bn.w.kaj', 'bn.w.jama', 'bn.w.jhal', 'bn.w.jhor', 'bn.w.dim',
          'bn.w.dal', 'bn.w.dhaka', 'bn.w.tupi', 'bn.w.gari', 'bn.w.pora', 'bn.w.ja', 'bn.w.bhoy', 'bn.w.taka',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n06-dict',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Write the car and the egg',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: `গা${RRA}ি ডিম`,
        prompt: { audio: pending },
        hints: [
          'Two words. The first has the flap in its middle, the second opens with the heavy D.',
          'The flap is one key of its own. Its dot is part of the letter, never a mark you add after.',
          'Type in sound order: গ, the aa stroke, the flap, then the i sign. The screen draws ি before the flap, but your keys go after it.',
        ],
      },
    },
    {
      id: 'bn-n06-read',
      beat: 'challenge',
      mode: 'production',
      minutes: 2,
      title: 'Six nights in one line',
      mechanic: {
        kind: 'decoder',
        text: `টাকা ${BARI} মাঠ ঢাকা কাজ দুই ভাত`,
        ledgerIds: ['bn.w.taka', 'bn.w.bari', 'bn.w.math', 'bn.w.dhaka', 'bn.w.kaj', 'bn.w.dui', 'bn.w.bhat'],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n06-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'The word home, in your voice',
      prose: 'Your letter from night one plays here again, in your own voice. Most letters home circle back to home itself. Listen through once, then take dictation of the word for home. If the road cannot find your saved letter on this device, the page will say so, and the sound in your head will do the work instead.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: BARI,
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'Three shapes and a sign: ba, the flap, and the i.',
          'The middle key is the dotted flap, not র. The plain roll is a different letter.',
          'Type the i sign last. It will appear to the left of the flap on screen, and that is correct.',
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
