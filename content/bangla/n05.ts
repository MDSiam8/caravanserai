/**
 * Night 5, "The breath twins" — rebuilt to the hour. Aspiration as one
 * system: eight letters, each with its own portrait, its own bridges, and
 * its own drill. The জ and ঝ pair lives in night 6 with য (the other jo)
 * where the same-sound family is taught whole; this module carries exactly
 * the ledger rows taught tonight; the track is assembled in ./index.ts.
 *
 * The night's shape follows the approved anatomy: Yesterday's Ink first,
 * then review, then the eight portraits, the breath-twin gauntlet (the
 * night's confusable registry pairs, both directions), two bench blocks
 * (assemble then forge), the reading wall, a six-question checkpoint, the
 * long copy of one sentence of THE_LETTER (untaught shapes named honestly),
 * the ladder against the learner's own baseline, and one line of the reply.
 */
import type { Night, LedgerEntry, Misconception } from '../types'
import { pending } from './glyphs'

/* Night 5: the breath rule, eight letters deep */
export const ledger: LedgerEntry[] = [
  { id: 'bn.l.kha', text: 'খ', roman: 'kho', gloss: 'ko with a puff of breath, as in khabar', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ka' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.gha', text: 'ঘ', roman: 'gho', gloss: 'go with breath, as in ghor', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ga' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.tha', text: 'থ', roman: 'tho', gloss: 'soft to with breath, as in thala and kotha', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ta' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.dha', text: 'ধ', roman: 'dho', gloss: 'soft do with breath, as in dudh', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.da' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.pha', text: 'ফ', roman: 'pho', gloss: 'po with breath, as in phol; many speakers say it like f', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.pa' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.bha', text: 'ভ', roman: 'bho', gloss: 'bo with breath, as in bhat and bhai', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ba' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.ca', text: 'চ', roman: 'cho', gloss: 'the ch of cha and chacha', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.cha', text: 'ছ', roman: 'chho', gloss: 'cho with breath, as in chhobi; mach ends with it', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ca' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.bhat', text: 'ভাত', roman: 'bhat', gloss: 'cooked rice', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.cha', text: 'চা', roman: 'cha', gloss: 'tea', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.mach', text: 'মাছ', roman: 'mach', gloss: 'fish', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.phol', text: 'ফল', roman: 'phol', gloss: 'fruit', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.khabar', text: 'খাবার', roman: 'khabar', gloss: 'food, the meal itself', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.khala', text: 'খালা', roman: 'khala', gloss: 'aunt, your mother’s sister', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.khela', text: 'খেলা', roman: 'khela', gloss: 'play, a game', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.ghor', text: 'ঘর', roman: 'ghor', gloss: 'room, home', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.kotha', text: 'কথা', roman: 'kotha', gloss: 'talk, a word said', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.matha', text: 'মাথা', roman: 'matha', gloss: 'head', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.thala', text: 'থালা', roman: 'thala', gloss: 'plate', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.dudh', text: 'দুধ', roman: 'dudh', gloss: 'milk', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.phul', text: 'ফুল', roman: 'phul', gloss: 'flower', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.phuphu', text: 'ফুফু', roman: 'phuphu', gloss: 'aunt, your father’s sister', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.chacha', text: 'চাচা', roman: 'chacha', gloss: 'uncle, your father’s brother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.chul', text: 'চুল', roman: 'chul', gloss: 'hair', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.chhobi', text: 'ছবি', roman: 'chhobi', gloss: 'picture, photo', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.bhai', text: 'ভাই', roman: 'bhai', gloss: 'brother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
]

/* No misconception is first referenced by id on night 5. */
export const misconceptions: Misconception[] = []

export const night: Night = {
  id: 'bn-n05',
  index: 5,
  title: 'The breath twins',
  promise: 'The breath twins of six letters you own, the ch pair of cha and chhobi, a gauntlet that drills every pair, and a wall of fourteen words you can read tonight.',
  isGate: false,
  introduces: [
    'bn.l.kha', 'bn.l.gha', 'bn.l.tha', 'bn.l.dha', 'bn.l.pha', 'bn.l.bha', 'bn.l.ca', 'bn.l.cha',
    'bn.w.bhat', 'bn.w.cha', 'bn.w.mach', 'bn.w.phol',
    'bn.w.khabar', 'bn.w.khala', 'bn.w.khela', 'bn.w.ghor', 'bn.w.kotha', 'bn.w.matha', 'bn.w.thala',
    'bn.w.dudh', 'bn.w.phul', 'bn.w.phuphu', 'bn.w.chacha', 'bn.w.chul', 'bn.w.chhobi', 'bn.w.bhai',
  ],
  audioPending: true,
  blocks: [
    {
      id: 'bn-n05-spark',
      beat: 'spark',
      mode: 'exposition',
      minutes: 2,
      title: 'Hold your palm to your mouth',
      prose: 'Say bhat. Feel the puff of air land on your palm. Now say bat, the English word, without it. Your mouth has kept those two apart your whole life without being asked. Tonight the page catches up: one breath rule, eight letters, and by the end a wall of fourteen words you have said at home for years and will now read for the first time. It is a full hour, and you can split it into two sittings wherever you like; the road remembers where you stopped.',
    },
    {
      id: 'bn-n05-ink',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Yesterday’s ink',
      prose: 'Before any new letter touches the page, yesterday’s ink comes back. No models, no wall to peek at. Say each word out loud first, in your own voice, then write it from memory. If one has faded, that is not a failure; it is exactly the letter that needed this minute.',
      mechanic: {
        kind: 'recall',
        targets: ['দুই', 'তুমি', 'নদী', 'এক'],
        prompt: 'Write, from memory alone: the word for two, then the word for you, then the word for river, then the word for one. Say each beat out loud before your hand moves.',
      },
    },
    {
      id: 'bn-n05-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 4,
      title: 'Old ink, steadied',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'A few of your letters have gone soft since you last wrote them. The road brings them back for a minute each, so tonight’s new shapes land on firm ground.',
      },
    },
    {
      id: 'bn-n05-learn',
      beat: 'learn',
      mode: 'exposition',
      minutes: 2,
      title: 'One rule: add breath',
      prose: 'Here is tonight’s whole idea. Take a letter you know and push extra air through it, and Bangla writes a second letter for it. ক has খ, গ has ঘ, ত has থ, দ has ধ, প has ফ, ব has ভ. Six twins, one rule, and your mouth already keeps every pair apart. Two more sounds round out the night: চ, the ch you say in cha, and its own breathy twin ছ. One honest warning about shapes: twin sounds do not mean twin shapes. Only ফ and ভ are built from their plain partners. The rest have faces of their own, so each one gets its own portrait below.',
    },
    {
      id: 'bn-n05-kha',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'kho, the k that breathes',
      prose: 'খ is ক with a push of air. Read it inside খাবার, food, খালা, your mother’s sister, and খেলা, play. Its plain twin ক ties a knot in the middle of its body; খ never knots. It flows in two open waves and ends in a small tail.',
      specimen: {
        glyph: 'খ',
        roman: 'kho',
        name: 'kho',
        anatomy: 'Two open waves hanging from the head line: a small loop low on the left, a rise and fall on the right, and a short tail that flicks down at the end. Nothing crosses and nothing knots; the knotted one is ক.',
        strokes: [
          'Fall from the head line into a small loop, low on the left.',
          'Climb, then fall again, and end in the short tail below the right side.',
          'Say kho with your palm up as the tail lands.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ক ties a knot in the middle of its body. খ never knots: two open waves and a tail. Knot says ko, open waves say kho.',
          },
          {
            requires: 'arabic-script',
            kind: 'sounds-like',
            note: 'You already push rough air for خ when you read Quranic script. Hold খ with that same push from deep in the mouth. A way to hold the sound, nothing more.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'খ',
        prompt: 'খ',
        hints: [
          'Two waves, one small loop at the bottom left, one tail at the end.',
          'Keep the pen moving; খ has no corner to rest in.',
          'Say ko, then kho. The extra air is the letter you are tracing.',
        ],
      },
    },
    {
      id: 'bn-n05-gha',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'gho, the g that breathes',
      prose: 'ঘ is গ with breath. Find it in ঘর, home and room, and in ঘাম, the sweat of a hot afternoon. Its left arm curls inward like a wave folding over, the bottom rounds into a bowl, and the right side climbs straight back up to the head line.',
      specimen: {
        glyph: 'ঘ',
        roman: 'gho',
        name: 'gho',
        anatomy: 'A deep bowl open at the top: the left arm curls inward like a folding wave, the bottom rounds, and the right wall rises straight to the head line. Remember the open top; a later letter fills that corner differently.',
        strokes: [
          'Curl the left arm in first, like a wave folding over.',
          'Round the bottom of the bowl.',
          'Rise straight up to the head line on the right, and leave the top open.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'গ leaves its left side one plain open curve. ঘ folds that left arm inward like a wave before the bowl. The fold is your mark for the breath.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ঘ',
        prompt: 'ঘ',
        hints: [
          'Left curl, round bottom, straight right wall. Three moves.',
          'The top stays open. Do not seal it.',
          'Say go, then gho, and let the breath ride the last stroke.',
        ],
      },
    },
    {
      id: 'bn-n05-tha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'tho, and the shape that seals shut',
      prose: 'থ is the soft t with breath. You say it in কথা, talk, in মাথা, head, and in থালা, the plate under every meal. Its belly is a sealed circle with a stem dropping into it from the head line. The plain ত closes a loop too, but then runs its tail out to the right along the roof; থ takes the straight stem instead.',
      specimen: {
        glyph: 'থ',
        roman: 'tho',
        name: 'tho',
        anatomy: 'A sealed round belly with the head line’s stem dropping straight into it on the right. The plain twin ত closes its own small loop and then runs a tail out along the roof; only থ hangs from a straight stem.',
        strokes: [
          'Draw the round belly and close it completely.',
          'Drop a straight stem from the head line into the belly’s right side.',
          'Check the join: a tail running out along the roof is ত, a stem dropping from the roof is থ.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ত closes its small loop and runs a tail out along the roof. থ hangs a sealed belly from one straight stem. Roof tail says to, straight stem says tho.',
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is tho, the breathy t of kotha. Which one?',
        options: [
          {
            text: 'থ',
            correct: true,
            feedback: 'Yes. The belly is sealed shut and the stem from the head line drops straight into it. Sealed belly with a stem: that is tho.',
          },
          {
            text: 'ত',
            feedback: 'This is to, the plain twin. Its small loop closes and then the tail sweeps out to the right along the roof. tho has no such tail: its belly hangs from a straight stem dropped from the head line.',
          },
          {
            text: 'ভ',
            feedback: 'This is bho, the breathy b. It is built like ব, a triangle with a slit left open at the top right. Nothing about it is a sealed circle, which is tho’s signature.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-dha',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'dho, the open cup',
      prose: 'ধ is the soft d with breath, and দুধ, milk, ends with it. Say dudh slowly and feel the pushed air close the word. Its plain partner দ is one crescent falling to a point, open toward the right. ধ is the opposite: an open cup facing upward, its left lip curling inward at the rim.',
      specimen: {
        glyph: 'ধ',
        roman: 'dho',
        name: 'dho',
        anatomy: 'An open cup hanging from the head line: the right wall rises to the line, and the left lip curls inward like the rim of a jug. The plain দ is a crescent open to the right, ending in a point; ধ opens upward instead.',
        strokes: [
          'Fall on the left, round the bottom, rise on the right.',
          'Curl the left lip inward at the top, like the rim of a jug.',
          'Say dho as you lift the pen. The breath lives in the sound, not in any extra mark.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'দ is a crescent falling to a point, open toward the right. ধ is an open cup facing upward with a curled lip. Point down for do, cup up for dho.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ধ',
        prompt: 'ধ',
        hints: [
          'One open cup, one curled lip. Two moves.',
          'দ closes and points down; ধ opens up. Keep yours open.',
          'Say dudh as you finish. Your word for milk ends in this letter.',
        ],
      },
    },
    {
      id: 'bn-n05-pha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'pho, the loop on the lip',
      prose: 'ফ carries the ph of ফল, fruit, ফুল, flower, and ফুফু, your father’s sister. Many families say it close to an f, and the page accepts your family’s way. Its shape is honest kinship: ফ is প with one extra move, a stem dropped through the right lip that ties a small loop there.',
      specimen: {
        glyph: 'ফ',
        roman: 'pho',
        name: 'pho',
        anatomy: 'প’s open bowl, plus one extra move: a stem drops through the right lip and ties a small loop there. Loop on the lip means breath; a bare open bowl is the plain প.',
        strokes: [
          'Draw the open bowl of প first.',
          'Drop a stem through the right lip and tie the small loop.',
          'Say po, then pho. The loop is the puff.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'প is a bare open bowl. ফ is the same bowl with a stem tied into a small loop on its right lip. Bare bowl po, looped lip pho.',
          },
          {
            requires: 'arabic-script',
            kind: 'sounds-like',
            note: 'Many mouths say ফ close to an f. If you read ف, lend its soft lip to ফ and the sound will sit right. A hook for the mouth, nothing more.',
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is pho, the breathy p of phol. Which one?',
        options: [
          {
            text: 'ফ',
            correct: true,
            feedback: 'Yes. The open bowl of প with a stem tied into a small loop on its right lip. That loop is the mark of the breathy twin.',
          },
          {
            text: 'প',
            feedback: 'This is the plain po: an open bowl with nothing crossing it. The breathy twin takes this exact bowl and ties a loop on its right lip. Look for the loop.',
          },
          {
            text: 'ব',
            feedback: 'This is bo, sealed into its triangle at the head line. The pho you want keeps its top open like প and wears a loop on its right lip. A sealed triangle is a different family.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-bha',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'bho, the triangle that never seals',
      prose: 'ভ bursts open ভাত, rice, and ভাই, brother. It starts exactly like ব, falling and rounding the belly, but where ব seals its top right corner, ভ dives the stroke inward and stops, leaving a small open slit. The burst on your palm and the slit on the page are the same difference.',
      specimen: {
        glyph: 'ভ',
        roman: 'bho',
        name: 'bho',
        anatomy: 'Built like ব, a triangle hanging from the head line, but the top right corner never seals: the final stroke dives inward and stops, leaving a small open slit. Sealed corner: plain bo. Open slit: breathy bho.',
        strokes: [
          'Start like ব: fall on the left, round the belly.',
          'Rise toward the top right corner, then dive the stroke inward and stop.',
          'Leave the slit open. That opening is the whole letter.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'ব seals its triangle at the top right corner. ভ dives the last stroke inward and stops, leaving a slit. Sealed corner bo, open slit bho.',
          },
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'ভ',
        prompt: 'ভ',
        hints: [
          'Trace ব in your head first, then refuse to close the corner.',
          'The final stroke dives in and stops short.',
          'Say bhat as you finish: the word starts with the letter under your pen.',
        ],
      },
    },
    {
      id: 'bn-n05-ca',
      beat: 'learn',
      mode: 'production',
      minutes: 2,
      title: 'cho, the ladle',
      prose: 'চ is the ch of চা, tea, চাচা, your father’s brother, and চুল, hair. It hangs like a small ladle: a flat lip tucked under the head line on the right, and a bowl that swings down to a soft point on the left and comes back up.',
      specimen: {
        glyph: 'চ',
        roman: 'cho',
        name: 'cho',
        anatomy: 'A small ladle under the head line: a flat lip on the right, and a bowl swinging down to a soft point on the left before returning. It ends clean at the row’s floor, with nothing hanging below.',
        strokes: [
          'Draw the flat lip first, tucked under the head line on the right.',
          'Swing the bowl down and left to a soft point, then back up.',
          'Say cho, as in cha, while the bowl closes.',
        ],
      },
      mechanic: {
        kind: 'scribe',
        mode: 'trace',
        target: 'চ',
        prompt: 'চ',
        hints: [
          'Lip first, then bowl. Two strokes.',
          'End level with the other letters. চ hangs nothing below the row.',
          'Every cup of cha you have ever poured starts with this shape.',
        ],
      },
    },
    {
      id: 'bn-n05-chha',
      beat: 'learn',
      mode: 'recognition',
      minutes: 1,
      title: 'chho, the tail below the row',
      prose: 'ছ is the breathy ch. মাছ, fish, ends with it, and ছবি, picture, begins with it. Its tell is the tail: a small closed loop up top, then a curl that drops below the row of letters and swings back left. No other letter tonight hangs anything down there.',
      specimen: {
        glyph: 'ছ',
        roman: 'chho',
        name: 'chho',
        anatomy: 'A small closed loop under the head line, then a tail that drops below the row and curls back to the left. That hanging curl is the signature; the plain চ ends level with the row and hangs nothing.',
        strokes: [
          'Close the small loop under the head line first.',
          'Throw the tail down past the row’s floor.',
          'Curl the tail back to the left and stop.',
        ],
        bridges: [
          {
            requires: 'none',
            kind: 'contrast',
            note: 'চ ends level with the row and hangs nothing below. ছ closes a small loop and drops a curling tail under the row. The hanging tail is the breath.',
          },
        ],
      },
      mechanic: {
        kind: 'meaning',
        prompt: 'One of these is chho, the breathy ch that ends mach. Which one?',
        options: [
          {
            text: 'ছ',
            correct: true,
            feedback: 'Yes. The tail gives it away: a curl dropping below the row of letters. When a ch-shape dangles a tail, you are looking at the breathy twin.',
          },
          {
            text: 'চ',
            feedback: 'This is plain cho, the ladle with the flat lip. It ends clean at the row’s floor. The breathy twin takes a loop up top and throws a curling tail below the row.',
          },
          {
            text: 'ত',
            feedback: 'This is to, the soft t from night one. Its closed loop and rightward tail stay level with the row. The chho you want is the one dangling a curl underneath the line of letters.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-gauntlet',
      beat: 'practice',
      mode: 'recognition',
      minutes: 3,
      title: 'The twin gauntlet',
      prose: 'Nine quick rounds, one for every twin pair you met tonight, and a few where the plain letter is the right answer, so guessing breathy every time will not carry you. Each round gives you a short window. Running out never fails you; it only marks the round overtime, honestly.',
      mechanic: {
        kind: 'gauntlet',
        windowSeconds: 10,
        rounds: [
          {
            prompt: 'bhat, the rice on the table. Which spelling?',
            options: [
              {
                text: 'ভাত',
                correct: true,
                feedback: 'Yes. The word bursts open with breath, and that burst is ভ, the triangle with the open slit.',
              },
              {
                text: 'বাত',
                feedback: 'This reads bat, the ache in old joints, a real word. The rice word opens with a burst of air on your palm, and that burst is spelled ভ, never plain ব.',
              },
            ],
          },
          {
            prompt: 'kotha, talk. Which spelling carries the breath in the middle?',
            options: [
              {
                text: 'কথা',
                correct: true,
                feedback: 'Yes. The middle t pushes air, and the pushed t is থ, the sealed belly hanging from its stem.',
              },
              {
                text: 'কতা',
                feedback: 'ত is the plain soft t. Say kotha with your palm at your mouth: the middle lands a clear puff on your skin, and that puff is written থ.',
              },
            ],
          },
          {
            prompt: 'dudh, the milk. How does it close?',
            options: [
              {
                text: 'দুধ',
                correct: true,
                feedback: 'Yes. Plain দ opens it, breathy ধ closes it. Same mouth position twice, but only the second pushes air.',
              },
              {
                text: 'দুদ',
                feedback: 'Hold your palm up and say dudh to the end. The final d pushes a small burst of air out with it, and that pushed d is ধ, the open cup.',
              },
            ],
          },
          {
            prompt: 'khela, play. How does it open?',
            options: [
              {
                text: 'খেলা',
                correct: true,
                feedback: 'Yes. khela opens on the breathy খ, the letter of open waves. The e sign stands before it on screen and reads after it.',
              },
              {
                text: 'কেলা',
                feedback: 'ক is the plain k, and khela does not start plain. Say it with your palm up: the opening k lands a puff. That puff is খ, the twin with no knot.',
              },
            ],
          },
          {
            prompt: 'ghor, home and room. Which g?',
            options: [
              {
                text: 'ঘর',
                correct: true,
                feedback: 'Yes. ghor opens with breath, and the breathy g is ঘ, the bowl with the folded left arm.',
              },
              {
                text: 'গর',
                feedback: 'গ is the plain g of gan. The home word opens heavier than that: say ghor with your palm up and feel the push. That push is ঘ.',
              },
            ],
          },
          {
            prompt: 'phol, fruit. Which p?',
            options: [
              {
                text: 'ফল',
                correct: true,
                feedback: 'Yes. phol opens on ফ, the bowl with the loop tied on its lip. Many families say it close to f, and both ways are yours.',
              },
              {
                text: 'পল',
                feedback: 'প is the bare bowl, the plain p of pani. The fruit word opens with the breathy twin, the bowl wearing a loop on its right lip: ফ.',
              },
            ],
          },
          {
            prompt: 'mach, the fish. How does it close?',
            options: [
              {
                text: 'মাছ',
                correct: true,
                feedback: 'Yes. The fish word ends on ছ, the ch-shape that drops its curling tail below the row.',
              },
              {
                text: 'মাচ',
                feedback: 'চ is the plain ch of cha. Say mach slowly: the ending carries a soft push of breath, and the breathy ch is ছ, the one with the hanging tail.',
              },
            ],
          },
          {
            prompt: 'chul, hair. Plain or breathy?',
            options: [
              {
                text: 'চুল',
                correct: true,
                feedback: 'Yes, plain. Not every word wants the breathy twin: chul starts on the clean ladle চ, no puff at all.',
              },
              {
                text: 'ছুল',
                feedback: 'ছ would open the word with a push of air, and chul starts clean. Palm up, say it: nothing lands. When nothing lands, write the plain চ.',
              },
            ],
          },
          {
            prompt: 'cha, the tea itself. Which spelling?',
            options: [
              {
                text: 'চা',
                correct: true,
                feedback: 'Yes, plain again. cha is the ladle চ wearing the tall aa stroke, and no breath anywhere. Your palm stays dry on this one.',
              },
              {
                text: 'ছা',
                feedback: 'ছ carries a puff that cha does not have when you say it. Hold your palm up: the tea word lands nothing. Plain sound, plain letter: চ.',
              },
            ],
          },
        ],
      },
    },
    {
      id: 'bn-n05-bench1',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: build the fish',
      prose: 'Now the bench. The word sits above it as a model; the trays below hold pieces, and two of them look almost right. Build মাছ, the fish, piece by piece, and mind which ch-shape hangs a tail.',
      mechanic: {
        kind: 'bench',
        mode: 'assemble',
        target: 'মাছ',
        sorts: ['ম', 'া', 'ছ', 'চ'],
        prompt: 'mach, the fish. Match the model above the bench, one piece at a time.',
        hints: [
          'Three pieces: the m, the tall aa stroke, and the breathy ch.',
          'Two ch-shapes sit in the trays. The fish ends on the one with the tail below the row.',
          'Say ma, then ch, and place a piece for each beat.',
        ],
      },
    },
    {
      id: 'bn-n05-bench2',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The bench: forge the food',
      prose: 'Same bench, no model this time. You know the word for food better than any page does. Say it, hear its two beats, and punch it from the trays cold.',
      mechanic: {
        kind: 'bench',
        mode: 'forge',
        target: 'খাবার',
        sorts: ['খ', 'ক', 'া', 'ব', 'র', 'ল'],
        prompt: 'khabar, the food itself. No model. Two beats, kha-bar: build what you hear.',
        hints: [
          'Five pieces in all: a breathy k, the tall stroke, the b, the tall stroke again, the r.',
          'The trays hold both k-shapes. The food word opens with the one that never knots.',
          'Say kha, place two pieces. Say bar, place three.',
        ],
      },
    },
    {
      id: 'bn-n05-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'The reading wall',
      prose: 'Fourteen words, every one built from letters you now own, every one a word your family says. Read the wall out loud, slowly. Meaning should arrive half a beat after sound. When a word sticks, say its beats one at a time and try again.',
      mechanic: {
        kind: 'decoder',
        text: 'খাবার খালা খেলা ঘর কথা মাথা থালা দুধ ফুল ফুফু চাচা চুল ছবি ভাই',
        ledgerIds: [
          'bn.w.khabar', 'bn.w.khala', 'bn.w.khela', 'bn.w.ghor', 'bn.w.kotha', 'bn.w.matha', 'bn.w.thala',
          'bn.w.dudh', 'bn.w.phul', 'bn.w.phuphu', 'bn.w.chacha', 'bn.w.chul', 'bn.w.chhobi', 'bn.w.bhai',
        ],
        verify: ['self', 'listener'],
      },
    },
    {
      id: 'bn-n05-check1',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The ear picks the twin: rice',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'ভাত',
            correct: true,
            feedback: 'Yes. ভ carries the burst of breath your palm feels at the start of bhat, and the soft ত closes the word with no puff at all.',
          },
          {
            text: 'বাত',
            feedback: 'This reads bat, and it is a real word, the ache in old joints. But say the rice word with your palm up: the opening bursts with breath, and that burst is ভ, not the plain ব.',
          },
          {
            text: 'ভাথ',
            feedback: 'The first letter is right, but the ending is not. bhat closes on a clean soft t. থ would push breath out at the end, and your mouth does no such thing there. This word carries its one puff at the front.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-check2',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The ear picks the twin: talk',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'কথা',
            correct: true,
            feedback: 'Yes. kotha opens with plain ক, and the middle sound pushes breath: that pushed t is থ, the sealed belly with the stem.',
          },
          {
            text: 'কতা',
            feedback: 'ত is the plain soft t, no puff. Say kotha with your palm at your mouth: the middle of the word lands a clear burst of air on your skin, and that burst is spelled থ.',
          },
          {
            text: 'খতা',
            feedback: 'খ would put the breath on the k at the front, and kotha starts plain. The puff in this word lives in the middle, on the t. Front plain, middle breathy: কথা.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-check3',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The ear picks the twin: milk',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'দুধ',
            correct: true,
            feedback: 'Yes. dudh opens with the plain দ and closes on the breathy ধ. Same mouth position twice, but only the second one pushes air.',
          },
          {
            text: 'দুদ',
            feedback: 'Say dudh slowly and hold your palm up at the end. The final sound is not a plain d: it pushes a small burst of air out with it, and that pushed d is ধ, the open cup.',
          },
          {
            text: 'ধুদ',
            feedback: 'This puts the breath at the front and strips it from the end, the exact reverse of what your mouth does. dudh starts plain and ends breathy: দ first, ধ last.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-check4',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'The ear picks the twin: fish',
      mechanic: {
        kind: 'ear',
        audio: pending,
        options: [
          {
            text: 'মাছ',
            correct: true,
            feedback: 'Yes. The fish word closes on ছ, the breathy ch with the tail hanging below the row. Your mouth pushes that soft breath every time you say it.',
          },
          {
            text: 'মাচ',
            feedback: 'চ is the plain ch, and mach does not end plain. Say it slowly: the close carries a push of breath, and the pushed ch is ছ, the shape with the curling tail.',
          },
          {
            text: 'মাস',
            feedback: 'মাস is a real word, a month, and it ends on the s-sound of স. The fish word ends on a ch with breath in it, and that is ছ. Two real words, one letter apart: worth keeping separate.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-check5',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'One word, one meaning',
      mechanic: {
        kind: 'meaning',
        prompt: 'খাবার. You have read it on the wall tonight. What does it mean?',
        options: [
          {
            text: 'food',
            correct: true,
            feedback: 'Yes. khabar is the food itself, the answer to what is there to eat. You will read this word on restaurant signs before the month is out.',
          },
          {
            text: 'room',
            feedback: 'Room, and home too, is ঘর, ghor, with the breathy g. খাবার starts with খ, the breathy k, and it is what the kitchen sends out, not the room it is eaten in.',
          },
          {
            text: 'brother',
            feedback: 'Brother is ভাই, bhai, the breathy b with the full ই at the end. খাবার is not a person at all: it is what you would set in front of a brother when he visits.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-check6',
      beat: 'checkpoint',
      mode: 'recognition',
      minutes: 1,
      title: 'Which aunt is which',
      mechanic: {
        kind: 'meaning',
        prompt: 'ফুফু. You read it on the wall. Which person in the family is she?',
        options: [
          {
            text: 'your father’s sister',
            correct: true,
            feedback: 'Yes. phuphu is your father’s sister, and her name is two beats of the same breathy ফ wearing the u sign twice.',
          },
          {
            text: 'your mother’s sister',
            feedback: 'Your mother’s sister is খালা, khala, opening on the breathy খ. The two aunts sit on different sides of the family, and Bangla gives each side its own word.',
          },
          {
            text: 'your father’s brother',
            feedback: 'Your father’s brother is চাচা, chacha, two beats of the plain ladle চ. ফুফু is his sister, and her word breathes through ফ instead.',
          },
        ],
      },
    },
    {
      id: 'bn-n05-apply',
      beat: 'apply',
      mode: 'production',
      minutes: 2,
      title: 'Your own voice, one word',
      prose: 'Now your own voice. Night one saved your letter home, and it plays here. Listen once, all the way through. Then take one word of dictation: the word for cooked rice, the one that anchors every meal. If the road cannot find your saved letter on this device, the page will say so, and you can write the word from the sound in your head instead.',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'ভাত',
        prompt: { audio: { seed: 'bn-seed-letter' } },
        hints: [
          'One word, one beat: a breathy opening, an aa stroke, a soft closing t.',
          'Type ভ, then the aa stroke, then ত. Strokes follow their consonant on the keyboard.',
          'The opening letter is the triangle with its top right corner left open. The sealed triangle is the plain b.',
        ],
      },
    },
    {
      id: 'bn-n05-copybook',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'The long copy: a line of the letter',
      prose: 'Every night you copy one sentence of the letter from night one, and every night more of it is truly yours. Tonight’s line: আজ সকালে উঠানে বসে তোর কথা ভাবছিলাম। She sat in the courtyard this morning, thinking of you. Be honest about what you own: জ and ঠ arrive tomorrow night, and ো is a vowel dress for a later night. Copy those three as pictures for now, carefully, and write every other shape as the letter you know it to be. The standing line at the end is the full stop.',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: 'আজ সকালে উঠানে বসে তোর কথা ভাবছিলাম।',
        prompt: 'আজ সকালে উঠানে বসে তোর কথা ভাবছিলাম।',
        hints: [
          'Go beat by beat: aj, sho-ka-le, u-tha-ne, bo-she, tor, ko-tha, bhab-chhi-lam.',
          'কথা is yours since tonight, and so are ভ and ছ inside ভাবছিলাম. Write those with your own hand, not as pictures.',
          'End with the standing line। It closes the sentence the way a full stop does.',
        ],
      },
    },
    {
      id: 'bn-n05-ladder',
      beat: 'challenge',
      mode: 'production',
      minutes: 5,
      title: 'The ladder',
      prose: 'One line, everything so far: words from every night you have walked. Read it aloud at your natural pace. The only rival here is yesterday’s you, and the rail keeps your own mark to beat, no one else’s.',
      mechanic: {
        kind: 'ladder',
        text: 'মা ভাত মাছ ফল চা দুধ খাবার ঘর কথা মাথা নাম পানি সকাল খেলা',
        ledgerIds: [
          'bn.w.ma', 'bn.w.bhat', 'bn.w.mach', 'bn.w.phol', 'bn.w.cha', 'bn.w.dudh', 'bn.w.khabar',
          'bn.w.ghor', 'bn.w.kotha', 'bn.w.matha', 'bn.w.nam', 'bn.w.pani', 'bn.w.shokal', 'bn.w.khela',
        ],
      },
    },
    {
      id: 'bn-n05-reply',
      beat: 'apply',
      mode: 'production',
      minutes: 4,
      title: 'One line home',
      mechanic: {
        kind: 'reply',
        intro: 'Your own letter home grows by one line a night. Tonight, write about food, the oldest subject in every family letter. Take a frame and make it yours, or write your own line from tonight’s letters.',
        frames: [
          { text: 'আমি ভাত আর মাছ খাই', gloss: 'I eat rice and fish. The plainest true sentence at any table.' },
          { text: 'আমি চা খাই', gloss: 'I drink tea. In Bangla you eat your tea, and every kitchen agrees.' },
          { text: 'ভাই, কেমন আছিস?', gloss: 'Brother, how are you? The same warm opening the letter used on you.' },
          { text: 'ফুফু আর খালা কেমন আছে', gloss: 'How are my aunts? Both sides of the family in one line.' },
        ],
      },
    },
    {
      id: 'bn-n05-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Prove the rule with your palm',
      prose: 'Say the breath rule to someone, or to the empty room: every plain letter has a twin that adds a puff of air. Then prove it on your palm, bhat against bat, kotha against kota. If the puff lands on your hand where the breathy letter sits in the word, the rule is yours for good.',
    },
  ],
}
