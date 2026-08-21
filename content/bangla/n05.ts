/**
 * Night 5, "The breath twins". Aspiration as one system: eight letters,
 * each with its own portrait, its own words, and its own drill. The জ and ঝ
 * pair moved to night 6 to join য (the other jo) where the same-sound family
 * is taught whole; this module carries exactly the ledger rows taught
 * tonight; the track is assembled in ./index.ts.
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
  promise: 'Eight letters that add a puff of breath to sounds you already own, each with its own portrait, and a wall of fourteen words you can read tonight.',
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
      prose: 'Say bhat. Feel the puff of air land on your palm. Now say bat, the English word, without it. Your mouth has kept those two apart your whole life without being asked. Tonight the page catches up: one breath rule, eight letters, and by the end a wall of fourteen words you have said at home for years and will now read for the first time.',
    },
    {
      id: 'bn-n05-steady',
      beat: 'practice',
      mode: 'production',
      minutes: 3,
      title: 'Old ink first',
      mechanic: {
        kind: 'review',
        count: 6,
        intro: 'Before new ink, steady the old. A few of your letters have gone soft since you last wrote them. The road brings them back for a minute each, so tonight’s new shapes land on firm ground.',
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
      minutes: 1,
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
      minutes: 1,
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
      minutes: 1,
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
      minutes: 1,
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
      minutes: 1,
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
      id: 'bn-n05-wall',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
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
      id: 'bn-n05-copy',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Type the word for food',
      mechanic: {
        kind: 'scribe',
        mode: 'copy',
        target: 'খাবার',
        prompt: 'খাবার',
        hints: [
          'Five shapes: খ, the aa stroke, ব, another aa stroke, র.',
          'Type each consonant first, then its vowel stroke. The keyboard attaches the stroke for you.',
          'kha-bar, two beats. Say a beat, type a beat.',
        ],
      },
    },
    {
      id: 'bn-n05-dict',
      beat: 'practice',
      mode: 'production',
      minutes: 2,
      title: 'Write what the table says',
      mechanic: {
        kind: 'scribe',
        mode: 'dictation',
        target: 'দুধ ভাত',
        prompt: { audio: pending },
        hints: [
          'Two words you have heard together at one table your whole life.',
          'The first word ends in a pushed breath: that final letter is ধ, not দ.',
          'The second opens with a burst of air: ভ, then the aa stroke, then the plain soft ত.',
        ],
      },
    },
    {
      id: 'bn-n05-read',
      beat: 'challenge',
      mode: 'production',
      minutes: 2,
      title: 'Old words, new words, one line',
      mechanic: {
        kind: 'decoder',
        text: 'নানি চা ভাত মাছ ফল খাবার দুধ',
        ledgerIds: ['bn.w.nani', 'bn.w.cha', 'bn.w.bhat', 'bn.w.mach', 'bn.w.phol', 'bn.w.khabar', 'bn.w.dudh'],
        verify: ['self', 'listener'],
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
      id: 'bn-n05-echo',
      beat: 'echo',
      mode: 'exposition',
      minutes: 1,
      title: 'Prove the rule with your palm',
      prose: 'Say the breath rule to someone, or to the empty room: every plain letter has a twin that adds a puff of air. Then prove it on your palm, bhat against bat, kotha against kota. If the puff lands on your hand where the breathy letter sits in the word, the rule is yours for good.',
    },
  ],
}
