/**
 * The Bangla track, "The Letter Home". Nights 1 through 7 of thirty.
 *
 * Source of truth: SiamAcademy/docs/proposals/languages/02-TRACK-BANGLA.md
 * (the night table in section 3, the registry in section 5) under
 * 01-PRODUCT-SPEC and 00-PRINCIPLES. This is data under contract: ids are
 * binding, every ledger entry is examinable, every distractor teaches.
 *
 * Phase 1, no ASR: speaking and reading aloud are compare-and-confirm,
 * verified 'self' or 'listener', never 'machine'. All audio is declared
 * pending: recording real Bangla audio is a human task (the founder and
 * family) and check:audio-ledger keeps that debt loudly visible.
 *
 * Encoding notes, load-bearing:
 * - Every script string must be NFC. The nukta letters are composition
 *   exclusions in Unicode, so their NFC form is base letter + nukta
 *   (two codepoints). They are built from the constants below so a
 *   precomposed codepoint can never sneak in from an editor or keyboard.
 * - A vowel sign shown alone is displayed on a dotted circle (U+25CC),
 *   the standard teaching convention, which also keeps the shaping guard
 *   honest about rendering it.
 */
import type { Track, Night, ProofItem, ContractTemplate, AssaySpec, Misconception, LedgerEntry } from './types'

/* Nukta letters in NFC (base + U+09BC nukta; composition exclusions).
   Every use in this file goes through these constants so a precomposed
   codepoint (U+09DC, U+09DD, U+09DF) can never sneak in. */
const RRA = 'ড়' /* the dotted Do, romanized Ro */
const RRHA = 'ঢ়' /* the dotted Dho, romanized Rho */
const YYA = 'য়' /* the dotted jo, romanized yo */
/* Dotted circle: how a vowel sign is shown when it stands alone. */
const DC = '◌'

const BARI = `বা${RRA}ি` /* bari, home */

const pending = { pending: true } as const

/* ── The ledger: everything nights 1 to 7 promise ────────────────────── */

const ledger: LedgerEntry[] = [
  /* Night 1: the hidden vowel and the first five consonants */
  { id: 'bn.l.a', text: 'অ', roman: 'o', gloss: 'the first vowel, the sound hiding inside every bare consonant', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ka', text: 'ক', roman: 'ko', gloss: 'the k you already say in kotha and kaka', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ta', text: 'ত', roman: 'to', gloss: 'the soft t of tumi, tongue on the teeth', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.na', text: 'ন', roman: 'no', gloss: 'the n of na and nam', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ma', text: 'ম', roman: 'mo', gloss: 'the m of ma, the first sound most of us ever made', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.l.ra', text: 'র', roman: 'ro', gloss: 'the rolled r of rat and rasta', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.mon', text: 'মন', roman: 'mon', gloss: 'mind, heart', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },
  { id: 'bn.w.kor', text: 'কর', roman: 'kor', gloss: 'do', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 1, audio: pending },

  /* Night 2: aa and its kar, the i signs, the position trap */
  { id: 'bn.l.aa', text: 'আ', roman: 'a', gloss: 'the open aa of aam and abba, standing on its own', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.aa-kar', text: DC + 'া', roman: 'a-kar', gloss: 'the aa vowel riding on a consonant, as in মা', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.aa' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.i-kar', text: DC + 'ি', roman: 'i-kar', gloss: 'the i vowel sign, written before its consonant but read after it', kind: 'sign', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.s.ii-kar', text: DC + 'ী', roman: 'ii-kar', gloss: 'the other i sign, same sound today, chosen by spelling convention', kind: 'sign', anchor: { type: 'prior', id: 'bn.s.i-kar' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.nam', text: 'নাম', roman: 'nam', gloss: 'name', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.mama', text: 'মামা', roman: 'mama', gloss: 'uncle, your mother’s brother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.am', text: 'আম', roman: 'am', gloss: 'mango', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },
  { id: 'bn.w.nani', text: 'নানি', roman: 'nani', gloss: 'grandmother, your mother’s mother', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 2, audio: pending },

  /* Night 3: six everyday consonants */
  { id: 'bn.l.pa', text: 'প', roman: 'po', gloss: 'the p of pani', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.ba', text: 'ব', roman: 'bo', gloss: 'the b of baba and bari', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.la', text: 'ল', roman: 'lo', gloss: 'the l of lal', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.sa', text: 'স', roman: 'so', gloss: 'usually sh in speech, as in shob; a true s in clusters', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.da', text: 'দ', roman: 'do', gloss: 'the soft d of dada, tongue on the teeth', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.l.ga', text: 'গ', roman: 'go', gloss: 'the g of gan', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.baba', text: 'বাবা', roman: 'baba', gloss: 'father', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.dada', text: 'দাদা', roman: 'dada', gloss: 'grandfather, your father’s father', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.kolom', text: 'কলম', roman: 'kolom', gloss: 'pen', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },
  { id: 'bn.w.gan', text: 'গান', roman: 'gan', gloss: 'song', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 3, audio: pending },

  /* Night 4: vowels that stand alone, and four more kars */
  { id: 'bn.l.e', text: 'এ', roman: 'e', gloss: 'the e of ek, standing alone at the start of a word', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.i', text: 'ই', roman: 'i', gloss: 'the i of ilish, the independent form', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.ii', text: 'ঈ', roman: 'ii', gloss: 'the other independent i, same sound, spelling convention', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.i' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.u', text: 'উ', roman: 'u', gloss: 'the u of uth, the independent form', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.uu', text: 'ঊ', roman: 'uu', gloss: 'the other independent u, same sound, spelling convention', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.u' }, taughtNight: 4, audio: pending },
  { id: 'bn.l.o', text: 'ও', roman: 'o', gloss: 'the o of oshudh, standing alone', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.u-kar', text: DC + 'ু', roman: 'u-kar', gloss: 'the u vowel sign, tucked under its consonant', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.u' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.uu-kar', text: DC + 'ূ', roman: 'uu-kar', gloss: 'the other u sign, same sound, chosen by spelling', kind: 'sign', anchor: { type: 'prior', id: 'bn.s.u-kar' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.e-kar', text: DC + 'ে', roman: 'e-kar', gloss: 'the e sign, written before its consonant like i-kar', kind: 'sign', anchor: { type: 'prior', id: 'bn.l.e' }, taughtNight: 4, audio: pending },
  { id: 'bn.s.oi-kar', text: DC + 'ৈ', roman: 'oi-kar', gloss: 'the oi sign, as in toiri, also written before its consonant', kind: 'sign', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.dui', text: 'দুই', roman: 'dui', gloss: 'two', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.she', text: 'সে', roman: 'she', gloss: 'he or she', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },
  { id: 'bn.w.nodi', text: 'নদী', roman: 'nodi', gloss: 'river', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 4, audio: pending },

  /* Night 5: aspiration as one system, ten letters in one breath */
  { id: 'bn.l.kha', text: 'খ', roman: 'kho', gloss: 'ko with a puff of breath, as in khabar', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ka' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.gha', text: 'ঘ', roman: 'gho', gloss: 'go with breath, as in ghor', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ga' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.tha', text: 'থ', roman: 'tho', gloss: 'soft to with breath, as in thala', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ta' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.dha', text: 'ধ', roman: 'dho', gloss: 'soft do with breath, as in dhan', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.da' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.pha', text: 'ফ', roman: 'pho', gloss: 'po with breath, as in phol; many speakers say it like f', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.pa' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.bha', text: 'ভ', roman: 'bho', gloss: 'bo with breath, as in bhat and bhai', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ba' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.ca', text: 'চ', roman: 'cho', gloss: 'the ch of chithi and cha', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.cha', text: 'ছ', roman: 'chho', gloss: 'cho with breath, as in chhobi and chhele', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ca' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.ja', text: 'জ', roman: 'jo', gloss: 'the j of jol, the borgio jo', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.l.jha', text: 'ঝ', roman: 'jho', gloss: 'jo with breath, as in jhal', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ja' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.bhat', text: 'ভাত', roman: 'bhat', gloss: 'cooked rice', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.cha', text: 'চা', roman: 'cha', gloss: 'tea', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.mach', text: 'মাছ', roman: 'mach', gloss: 'fish', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },
  { id: 'bn.w.phol', text: 'ফল', roman: 'phol', gloss: 'fruit', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 5, audio: pending },

  /* Night 6: the retroflex row, the dotted letters, and the two jo/yo */
  { id: 'bn.l.tta', text: 'ট', roman: 'To', gloss: 'the heavy t of Taka, tongue curled back', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ttha', text: 'ঠ', roman: 'Tho', gloss: 'heavy To with breath, as in Thik', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.tta' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.dda', text: 'ড', roman: 'Do', gloss: 'the heavy d of Dim, tongue curled back', kind: 'letter', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ddha', text: 'ঢ', roman: 'Dho', gloss: 'heavy Do with breath, as in Dhaka', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.dda' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.rra', text: RRA, roman: 'Ro', gloss: 'the flap in the middle of bari, a dotted Do', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.dda' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.rrha', text: RRHA, roman: 'Rho', gloss: 'the breathy flap, a dotted Dho, as in ashaRh', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ddha' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.ya', text: 'য', roman: 'jo', gloss: 'the ontostho jo, sounds like জ today; spelling is history', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ja' }, taughtNight: 6, audio: pending },
  { id: 'bn.l.yya', text: YYA, roman: 'yo', gloss: 'the glide y between vowels, a dotted য', kind: 'letter', anchor: { type: 'prior', id: 'bn.l.ya' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.taka', text: 'টাকা', roman: 'Taka', gloss: 'money', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.bari', text: BARI, roman: 'bari', gloss: 'home, house', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
  { id: 'bn.w.math', text: 'মাঠ', roman: 'maTh', gloss: 'field', kind: 'word', anchor: { type: 'spoken' }, taughtNight: 6, audio: pending },
]

/* ── The misconception registry (02-TRACK-BANGLA section 5, binding) ─── */

const misconceptions: Misconception[] = [
  {
    id: 'bn.inherent-vowel-everywhere',
    name: 'Every consonant carries its vowel out loud',
    reply: 'The hidden vowel does not always speak. At the end of most words it goes silent, so কল is kol, not kolo. Your mouth already does this every day. Trust the way you say the word; the page simply writes less than you pronounce.',
  },
  {
    id: 'bn.inherent-vowel-is-a',
    name: 'The inherent vowel sounds like ah',
    reply: 'Romanized a misleads here. The vowel inside a bare consonant is the rounded o of mon, never the open aa. When you hear a true aa, as in aam, the page shows আ or its sign. If you hear o, no sign is needed at all.',
  },
  {
    id: 'bn.sho-by-ear',
    name: 'Choosing between the three sh letters by listening',
    reply: 'Your ear cannot settle this one, because শ, ষ and স all sound like sh in most words. The choice comes from word history, not sound. Reading them is easy. Writing them takes the rules of thumb, and sometimes a dictionary, which fluent writers also reach for.',
  },
  {
    id: 'bn.jo-by-ear',
    name: 'Hearing the difference between জ and য',
    reply: 'There is nothing to hear. In modern Bangla জ and য are the same sound, and which letter a word takes is spelling history. So listen for the sound, then learn which words wear which letter, the way English keeps two spellings in meet and meat.',
  },
  {
    id: 'bn.vowel-length-real',
    name: 'Long and short vowels sound different',
    reply: 'The names dirgho and hrosso promise a length difference that modern speech no longer keeps. ই and ঈ sound identical, and so do উ and ঊ. The pairs live on in spelling only. You choose between them by convention, never by listening harder.',
  },
  {
    id: 'bn.kar-order-visual',
    name: 'A sign written first must be read first',
    reply: 'The signs ি and ে stand to the left of their consonant, but the consonant still speaks first. কি is ki, never ik. Where a letter is drawn and when it is spoken are two different orders. Later you will meet signs that wrap both sides of one letter.',
  },
  {
    id: 'bn.jophola-is-y',
    name: 'Jophola sounds like y',
    reply: 'The little jophola almost never says y. It usually doubles the consonant or opens the vowel toward ae, so ব্যস্ত comes out baesto. At the start of a word it gives the ae of ক্যামেরা. Say the word as you know it, then trust that sound over the shape.',
  },
  {
    id: 'bn.bophola-is-w',
    name: 'Bophola adds a w sound',
    reply: 'The attached ব is usually silent or doubles the letter it hangs from. স্বপ্ন is shopno, and বিশ্ব is bissho. No w anywhere. You already say these words correctly, so the rule to keep is simple: the written ব under a letter is not a sound you add.',
  },
  {
    id: 'bn.no-vs-murdhonno',
    name: 'ণ and ন sound different',
    reply: 'In modern speech they are one sound. No amount of careful listening separates ণ from ন, because the split is etymological. Words follow the old placement rule for ণ, which you will learn as a writing rule, the way English writers learn silent letters.',
  },
  {
    id: 'bn.ro-one-shape',
    name: 'র always keeps its own shape',
    reply: 'র is a shapeshifter with three faces. Standing free it looks like র. Before a consonant it becomes a small hook above, as in কর্ম. After a consonant it becomes a slash below, as in প্রথম. Same sound each time; only the costume changes with position.',
  },
  {
    id: 'bn.hasanta-visible',
    name: 'Killing a vowel always shows the hasanta mark',
    reply: 'Usually the mark vanishes into the joined shape. When two consonants fuse, the hasanta that glued them hides inside the conjunct, and you never see it. A visible hasanta is a deliberate rarity, used when the script wants to show the bare join on purpose.',
  },
  {
    id: 'bn.conjunct-transparent',
    name: 'Every conjunct looks like its parts stacked',
    reply: 'Many joins are honest stacks you can read on sight. But some fuse into brand new shapes: ক্ষ, জ্ঞ and হ্ম keep no visible trace of their parts. Those you learn as whole characters, the way you once learned single letters, and there are only a few of them.',
  },
  {
    id: 'bn.khanda-ta-letter',
    name: 'ৎ is a separate sound',
    reply: 'ৎ brings no new sound at all. It is simply ত at the end of a word with no vowel after it, wearing a special shape. Say hothat and listen to the final t. That clipped t is all ৎ ever writes. One familiar sound, one extra costume.',
  },
  {
    id: 'bn.anusvar-vs-ungo',
    name: 'ং and ঙ differ in sound',
    reply: 'Both write the same ng sound, the one at the end of Bangla itself. Which symbol a word takes is convention: বাংলা wears ং while আঙুল wears ঙ. Your ear cannot pick between them, so you learn the spelling with the word, not from the sound.',
  },
  {
    id: 'bn.chandrabindu-optional',
    name: 'The chandrabindu is decoration',
    reply: 'That little moon changes meaning. কাঁদা is to cry and কাদা is mud, and the only written difference is the chandrabindu. You already make this nasal difference when you speak without thinking about it. The sign simply records something your voice does.',
  },
]

/* ── The nights ──────────────────────────────────────────────────────── */

const nights: Night[] = [
  {
    id: 'bn-n01',
    index: 1,
    title: 'The hidden vowel',
    promise: 'Five letters, the vowel that hides inside them, and your first two words read aloud.',
    isGate: false,
    introduces: ['bn.l.a', 'bn.l.ka', 'bn.l.ta', 'bn.l.na', 'bn.l.ma', 'bn.l.ra', 'bn.w.mon', 'bn.w.kor'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n01-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 3,
        title: 'A letter you cannot read',
        prose: 'Here is a real letter, written in Bangla. Tonight you cannot read a word of it. Keep it. On night 30 you will read it aloud, at pace, and it will feel easy. That distance, from this page to that reading, is the whole road.',
      },
      {
        id: 'bn-n01-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'The vowel you never see',
        prose: 'Bangla consonants come with a vowel built in. Write ক and you have already written ko, no vowel mark needed. The hidden vowel is the rounded o of mon, not the aa of aam. Tonight you take five letters whose sounds you have owned since childhood: ক, ত, ন, ম, র. Say each one out loud as you meet it. The page is only catching up with your mouth.',
      },
      {
        id: 'bn-n01-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'মন',
              correct: true,
              feedback: 'Yes. ম then ন, and the hidden o lives inside ম. You read mon with no vowel mark in sight.',
            },
            {
              text: 'নম',
              feedback: 'Check the order. You heard m first, so ম must come first. This spelling reads nom, the reverse of the word you heard.',
            },
            {
              text: 'মত',
              feedback: 'The final sound you heard was n, not t. ন writes the n. ত is the soft t of tumi. This spelling reads mot, which means opinion.',
            },
          ],
        },
      },
      {
        id: 'bn-n01-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the first five',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: 'অ ক ত ন ম র',
          prompt: 'অ ক ত ন ম র',
          hints: [
            'Every letter hangs from its top line, the matra. Start there.',
            'Say the sound out loud as you trace each shape.',
            'ক and ত share a curve. Watch where each one closes.',
          ],
        },
      },
      {
        id: 'bn-n01-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy your first word',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'মন',
          prompt: 'মন',
          hints: [
            'Two letters, one word: mon. The o sound is free.',
            'Write ম first. Its hidden vowel does the singing.',
            'The final ন keeps its vowel silent here. Most last letters do.',
          ],
        },
      },
      {
        id: 'bn-n01-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'কর',
          prompt: { audio: pending },
          hints: [
            'Two sounds: ko, then r. Two letters do all the work.',
            'The o after k is the hidden vowel. Do not write a mark for it.',
            'The word is kor, do. You say it every day.',
          ],
        },
      },
      {
        id: 'bn-n01-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 3,
        title: 'Read your first words aloud',
        prose: 'Read both words out loud, then play them back in your head. When the sounds assemble, the word snaps into meaning, because it was your word all along.',
        mechanic: {
          kind: 'decoder',
          text: 'মন কর',
          ledgerIds: ['bn.w.mon', 'bn.w.kor'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n01-record',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'Speak the letter home',
        prose: 'Now record the letter itself. Two minutes, your own words, spoken to someone you love. This recording never leaves your device. It becomes your dictation voice for the next 29 nights, and on night 30 you will hold its written form in your hands.',
      },
      {
        id: 'bn-n01-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Out loud, in Bangla if you like: what vowel hides inside every bare consonant, and what happens to it at the end of মন? Teaching the rule to the air is how you find out whether you own it.',
      },
    ],
  },
  {
    id: 'bn-n02',
    index: 2,
    title: 'The vowel that walks ahead',
    promise: 'আ and its kar, the two i signs, and the position trap: written before, read after.',
    isGate: false,
    introduces: ['bn.l.aa', 'bn.s.aa-kar', 'bn.s.i-kar', 'bn.s.ii-kar', 'bn.w.nam', 'bn.w.mama', 'bn.w.am', 'bn.w.nani'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n02-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 2,
        title: 'Your name is close now',
        prose: 'The word নাম is three shapes away. By the end of tonight you will write nam, mama, and nani, words that have been in your mouth your whole life.',
      },
      {
        id: 'bn-n02-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'Vowels that ride on consonants',
        prose: 'When a vowel follows a consonant, it becomes a sign that rides on the letter. The aa of মা is the tall stroke after ম. The i sound is the curl ি, and here is the trap: it stands to the LEFT of its consonant, but you read it after. মি is written i-then-m on the page and spoken mi. There is a second i sign, ী, that sounds exactly the same today. Which one a word takes is convention, not sound. And when a vowel starts a word, it stands alone as a full letter: আম begins with আ, never with a bare sign.',
      },
      {
        id: 'bn-n02-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'নানি',
              correct: true,
              feedback: 'Right. The curl ি sits to the left of the final ন, but you read it after. Written order and spoken order are two different things.',
            },
            {
              text: 'নানী',
              misconceptionId: 'bn.vowel-length-real',
              feedback: 'ি and ী sound exactly the same in modern Bangla, so your ear cannot choose here. Spelling convention chooses, and for nani the common spelling uses ি.',
            },
            {
              text: 'নানই',
              misconceptionId: 'bn.kar-order-visual',
              feedback: 'You gave the final i its full letter ই, as if written order must follow spoken order. Inside a word, i after a consonant becomes the sign ি, drawn before the letter it follows in sound.',
            },
          ],
        },
      },
      {
        id: 'bn-n02-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the vowel signs',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: 'মা মি মী',
          prompt: 'মা মি মী',
          hints: [
            'Say each syllable as you trace: ma, mi, mi.',
            'The curl of ি starts before the consonant and hooks over it.',
            'ী hangs after the letter. Same sound as ি, different costume.',
          ],
        },
      },
      {
        id: 'bn-n02-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy the word for name',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'নাম',
          prompt: 'নাম',
          hints: [
            'Three shapes: ন, the tall aa stroke, then ম.',
            'The aa stroke leans on ন. They share the top line.',
            'The final ম keeps its vowel silent: nam, not namo.',
          ],
        },
      },
      {
        id: 'bn-n02-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'মামা',
          prompt: { audio: pending },
          hints: [
            'Four beats: ma, ma. Two letters, two aa strokes.',
            'Each ম takes its own tall stroke for the aa.',
            'This is the mama you have called across a room a thousand times.',
          ],
        },
      },
      {
        id: 'bn-n02-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 4,
        title: 'Read the family aloud',
        mechanic: {
          kind: 'decoder',
          text: 'নাম মামা আম নানি',
          ledgerIds: ['bn.w.nam', 'bn.w.mama', 'bn.w.am', 'bn.w.nani'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n02-apply',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'One word from your letter',
        prose: 'Somewhere in your night 1 recording there is a word you can now write. Listen for it, then take it down.',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'আম',
          prompt: { audio: pending },
          hints: [
            'The word starts with a vowel, so it starts with a full letter.',
            'আ stands alone at the front. No sign can start a word.',
            'Two shapes only: আ, then ম.',
          ],
        },
      },
      {
        id: 'bn-n02-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Explain the trap out loud: where is ি written, and when is it read? If you can teach it to an empty room, you own it.',
      },
    ],
  },
  {
    id: 'bn-n03',
    index: 3,
    title: 'The everyday letters',
    promise: 'Six workhorse consonants, and suddenly dozens of daily words are readable.',
    isGate: false,
    introduces: ['bn.l.pa', 'bn.l.ba', 'bn.l.la', 'bn.l.sa', 'bn.l.da', 'bn.l.ga', 'bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n03-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 2,
        title: 'The floodgate night',
        prose: 'Tonight the script starts paying rent. With six more letters, baba, dada, gan and kolom all come into reach, and so do dozens of words you say before breakfast.',
      },
      {
        id: 'bn-n03-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'Six letters you already say',
        prose: 'প is the p of pani. ব is the b of baba. ল is the l of lal. দ is the soft d of dada, tongue touching the teeth. গ is the g of gan. And স usually sounds like sh in speech, the sh of shob; it keeps a true s sound inside clusters like skul. Every one of these sounds has lived in your mouth for years. Tonight each one gets its shape.',
      },
      {
        id: 'bn-n03-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'বাবা',
              correct: true,
              feedback: 'Yes. ব is the voiced b your throat buzzes on, and each syllable carries its own tall aa stroke.',
            },
            {
              text: 'পাপা',
              feedback: 'প is p with the voice switched off, as in pani. The word you heard buzzes from the first sound: that voiced b is ব.',
            },
            {
              text: 'বাব',
              feedback: 'You heard four beats, ba and ba again. This spelling stops short and reads bab. The second syllable needs its own ব and its own aa stroke.',
            },
          ],
        },
      },
      {
        id: 'bn-n03-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the six',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: 'প ব ল স দ গ',
          prompt: 'প ব ল স দ গ',
          hints: [
            'প and গ open at the top. ব closes into a triangle.',
            'Say each sound as you trace it. The sound is the anchor.',
            'দ curls like a hook. Keep its belly round.',
          ],
        },
      },
      {
        id: 'bn-n03-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy the word for pen',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'কলম',
          prompt: 'কলম',
          hints: [
            'Three letters, three hidden vowels: ko-lo-m.',
            'No vowel marks anywhere. The built-in o does all the work.',
            'The final ম goes silent on its vowel: kolom, not kolomo.',
          ],
        },
      },
      {
        id: 'bn-n03-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'দাদা',
          prompt: { audio: pending },
          hints: [
            'The soft d, tongue on the teeth: that is দ.',
            'Two syllables, two aa strokes.',
            'Same pattern as মামা, different first letter.',
          ],
        },
      },
      {
        id: 'bn-n03-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 4,
        title: 'Read the house aloud',
        mechanic: {
          kind: 'decoder',
          text: 'বাবা দাদা কলম গান',
          ledgerIds: ['bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n03-apply',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'One word from your letter',
        prose: 'Find baba, or another word you can now spell, in your night 1 recording. Write it down. The letter is assembling, one owned word at a time.',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'বাবা',
          prompt: { audio: pending },
          hints: [
            'The voiced b: ব, closed like a triangle.',
            'Each syllable takes its own aa stroke.',
            'You have written this shape pattern twice tonight already.',
          ],
        },
      },
      {
        id: 'bn-n03-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Out loud: which letter usually sounds like sh even though roman letters write it s? Where does it keep a true s sound? Teach it back.',
      },
    ],
  },
  {
    id: 'bn-n04',
    index: 4,
    title: 'Vowels that stand alone',
    promise: 'Four more kars, six independent vowels, and the full rule for which form goes where.',
    isGate: false,
    introduces: ['bn.l.e', 'bn.l.i', 'bn.l.ii', 'bn.l.u', 'bn.l.uu', 'bn.l.o', 'bn.s.u-kar', 'bn.s.uu-kar', 'bn.s.e-kar', 'bn.s.oi-kar', 'bn.w.dui', 'bn.w.she', 'bn.w.nodi'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n04-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 2,
        title: 'Every vowel, both costumes',
        prose: 'A Bangla vowel owns two costumes: a full letter when it opens a word, and a sign when it rides a consonant. Tonight you learn the rule once, and it covers them all.',
      },
      {
        id: 'bn-n04-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'The kar rule, complete',
        prose: 'Word-initial vowels stand alone: আম starts with the full letter আ, ই opens ilish, এ opens ek. After a consonant, the same vowel shrinks to a sign: ু tucks under the letter for u, ূ is its convention twin, ে stands before its consonant just like ি, and ৈ writes the oi glide of toiri. The signs ে and ৈ share the position trap you already beat on night 2: drawn before, read after. And the pairs ই ঈ and উ ঊ are one sound each in modern speech. The split is spelling convention, and you will choose by convention, never by ear.',
      },
      {
        id: 'bn-n04-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'আম',
              correct: true,
              feedback: 'Yes. A vowel that opens a word stands as a full letter. আ opens the word and ম closes it, vowel silent.',
            },
            {
              text: 'াম',
              feedback: 'The sign for aa cannot start a word, because a sign must ride on a consonant. At the front of a word the vowel wears its full costume: আ.',
            },
            {
              text: 'অম',
              misconceptionId: 'bn.inherent-vowel-is-a',
              feedback: 'অ is the rounded o of mon, not the open aa you heard. Roman spelling writes both as a, which sets this trap. The open aa at the front of aam is আ.',
            },
          ],
        },
      },
      {
        id: 'bn-n04-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the new signs',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: 'মু মূ মে মৈ',
          prompt: 'মু মূ মে মৈ',
          hints: [
            'Say each syllable as you trace: mu, mu, me, moi.',
            'ু and ূ hang below the letter. Small, but they carry the vowel.',
            'ে and ৈ stand before ম and are read after it.',
          ],
        },
      },
      {
        id: 'bn-n04-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy the word for river',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'নদী',
          prompt: 'নদী',
          hints: [
            'Three sounds: no, di. The ী rides after দ.',
            'নদী takes ী by convention. The sound would allow either i sign.',
            'Keep the matra unbroken across all three shapes.',
          ],
        },
      },
      {
        id: 'bn-n04-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'সে',
          prompt: { audio: pending },
          hints: [
            'One syllable: she. Consonant plus one vowel sign.',
            'The e sign stands before স on the page.',
            'Two shapes on paper, one beat in the mouth.',
          ],
        },
      },
      {
        id: 'bn-n04-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 4,
        title: 'Read aloud',
        mechanic: {
          kind: 'decoder',
          text: 'দুই সে নদী আম',
          ledgerIds: ['bn.w.dui', 'bn.w.she', 'bn.w.nodi', 'bn.w.am'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n04-apply',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'One word from your letter',
        prose: 'Listen through your recording for dui, or any word tonight unlocked. Take it down in script.',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'দুই',
          prompt: { audio: pending },
          hints: [
            'The u rides under দ as the small hook ু.',
            'The final i sound closes the word, so it stands as full ই.',
            'A vowel with no consonant before it always wears the full letter.',
          ],
        },
      },
      {
        id: 'bn-n04-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Teach the two-costume rule out loud: when does a vowel stand alone, and when does it become a sign? One sentence each.',
      },
    ],
  },
  {
    id: 'bn-n05',
    index: 5,
    title: 'One breath, ten letters',
    promise: 'Aspiration as a single system: ten letters in one night, because the sounds are already yours.',
    isGate: false,
    introduces: ['bn.l.kha', 'bn.l.gha', 'bn.l.tha', 'bn.l.dha', 'bn.l.pha', 'bn.l.bha', 'bn.l.ca', 'bn.l.cha', 'bn.l.ja', 'bn.l.jha', 'bn.w.bhat', 'bn.w.cha', 'bn.w.mach', 'bn.w.phol'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n05-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 2,
        title: 'Hold your palm to your mouth',
        prose: 'Say bhat. Feel the puff of air on your palm. Now say bat without it. Your mouth has kept these two apart your whole life. Tonight the page catches up: one breath rule, ten letters.',
      },
      {
        id: 'bn-n05-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'The breath rule',
        prose: 'Every plain consonant you know has a breathy twin. ক has খ, গ has ঘ, ত has থ, দ has ধ, প has ফ, ব has ভ. Same mouth position, plus a puff of air. Two new pairs ride along: চ is the ch of chithi with its twin ছ, and জ is the j of jol with its twin ঝ. That is ten letters, but only one new idea, and the idea already lives in your mouth. Say each pair aloud with your palm up and let the breath sort them.',
      },
      {
        id: 'bn-n05-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'ভাত',
              correct: true,
              feedback: 'Yes. ভ carries the breathy bh your palm just felt, and the soft ত closes the word.',
            },
            {
              text: 'বাত',
              feedback: 'ব is the plain b, no puff of air. Say the word with your palm at your mouth: that burst of breath at the start is ভ, not ব.',
            },
            {
              text: 'ভাথ',
              feedback: 'The final sound is a plain soft t. থ would add a puff of breath at the end, and bhat ends clean. The breathy letter here is the first one, not the last.',
            },
          ],
        },
      },
      {
        id: 'bn-n05-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the breathy ten',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: 'খ ঘ থ ধ ফ ভ চ ছ জ ঝ',
          prompt: 'খ ঘ থ ধ ফ ভ চ ছ জ ঝ',
          hints: [
            'Trace each twin right after saying its plain partner.',
            'ফ is প with a loop. ভ is ব with an open belly.',
            'Say the pair aloud each time: ko kho, go gho, and on.',
          ],
        },
      },
      {
        id: 'bn-n05-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy the word for fish',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'মাছ',
          prompt: 'মাছ',
          hints: [
            'Three shapes: ম, the aa stroke, then ছ.',
            'The final sound is the breathy chh, so the letter is ছ.',
            'Mach, the fish on every table you grew up at.',
          ],
        },
      },
      {
        id: 'bn-n05-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'চা ফল',
          prompt: { audio: pending },
          hints: [
            'Two words. The first is one syllable with an aa stroke.',
            'The f-like sound of phol is the breathy ফ.',
            'The final l of phol keeps its vowel silent.',
          ],
        },
      },
      {
        id: 'bn-n05-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 4,
        title: 'Read the table aloud',
        mechanic: {
          kind: 'decoder',
          text: 'ভাত মাছ ফল চা',
          ledgerIds: ['bn.w.bhat', 'bn.w.mach', 'bn.w.phol', 'bn.w.cha'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n05-apply',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'One word from your letter',
        prose: 'Somewhere in your recording is bhat, or cha, or another word tonight unlocked. Listen for it and write it down.',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'ভাত',
          prompt: { audio: pending },
          hints: [
            'The opening sound bursts with breath: that is ভ.',
            'The aa stroke rides on ভ.',
            'The soft ত ends it, vowel silent.',
          ],
        },
      },
      {
        id: 'bn-n05-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Teach the breath rule out loud in one sentence, then prove it with your palm and any pair you like.',
      },
    ],
  },
  {
    id: 'bn-n06',
    index: 6,
    title: 'The heavy letters',
    promise: 'The retroflex row, the dotted flap letters, and the two letters that both say jo.',
    isGate: false,
    introduces: ['bn.l.tta', 'bn.l.ttha', 'bn.l.dda', 'bn.l.ddha', 'bn.l.rra', 'bn.l.rrha', 'bn.l.ya', 'bn.l.yya', 'bn.w.taka', 'bn.w.bari', 'bn.w.math'],
    audioPending: true,
    blocks: [
      {
        id: 'bn-n06-spark',
        beat: 'spark',
        mode: 'exposition',
        minutes: 2,
        title: 'Curl your tongue back',
        prose: 'Say Taka, then say tumi. Feel where your tongue lands: curled back for the first, on your teeth for the second. Bangla writes that difference, and tonight you claim the heavy row.',
      },
      {
        id: 'bn-n06-learn',
        beat: 'learn',
        mode: 'exposition',
        minutes: 6,
        title: 'The heavy row and the honest families',
        prose: 'ট ঠ ড ঢ are the heavy letters, tongue curled to the roof of the mouth, with the same breath pairing you learned last night. Put a dot under ড and ঢ and you get ' + RRA + ' and ' + RRHA + ', the flap in the middle of bari. And now the first honest family: য sounds exactly like জ in modern speech. Which one a word wears is history, not sound. Its dotted cousin ' + YYA + ' is the y glide you hear between vowels. Same-sound families are named plainly the moment they appear, so your ear never gets blamed for a spelling choice.',
      },
      {
        id: 'bn-n06-check',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 4,
        title: 'Which spelling did you hear?',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: BARI,
              correct: true,
              feedback: 'Yes. The middle sound is the flap ' + RRA + ', the dotted heavy D, made by the tongue tip tapping the roof of the mouth on its way down.',
            },
            {
              text: 'বারি',
              feedback: 'র is the rolled r of rasta. The middle of bari has the heavier flap ' + RRA + ', a single tap of the curled tongue. Different letter, and in careful speech a different sound.',
            },
            {
              text: `বা${RRA}ী`,
              misconceptionId: 'bn.vowel-length-real',
              feedback: 'ি and ী are the same sound today, so listening cannot pick between them. Convention picks, and the common modern spelling of bari ends with ি.',
            },
          ],
        },
      },
      {
        id: 'bn-n06-trace',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Trace the heavy row',
        mechanic: {
          kind: 'scribe',
          mode: 'trace',
          target: `ট ঠ ড ঢ ${RRA} ${RRHA} য ${YYA}`,
          prompt: `ট ঠ ড ঢ ${RRA} ${RRHA} য ${YYA}`,
          hints: [
            'Say each sound with the tongue curled back as you trace.',
            'The dot under ' + RRA + ' and ' + RRHA + ' is part of the letter. Never skip it.',
            'য and ' + YYA + ' differ only by the dot. The dot changes the sound.',
          ],
        },
      },
      {
        id: 'bn-n06-copy',
        beat: 'practice',
        mode: 'production',
        minutes: 3,
        title: 'Copy the word for money',
        mechanic: {
          kind: 'scribe',
          mode: 'copy',
          target: 'টাকা',
          prompt: 'টাকা',
          hints: [
            'The heavy T opens it: ট, tongue curled back.',
            'Two syllables, two aa strokes.',
            'Taka: the word on every price tag you will soon read.',
          ],
        },
      },
      {
        id: 'bn-n06-dict',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Write what you hear',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'মাঠ',
          prompt: { audio: pending },
          hints: [
            'The final sound is heavy and breathy: ঠ.',
            'Three shapes: ম, the aa stroke, then ঠ.',
            'maTh, the field. The capital T in the roman is the tongue curl.',
          ],
        },
      },
      {
        id: 'bn-n06-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 4,
        title: 'Read aloud',
        mechanic: {
          kind: 'decoder',
          text: `টাকা ${BARI} মাঠ`,
          ledgerIds: ['bn.w.taka', 'bn.w.bari', 'bn.w.math'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n06-apply',
        beat: 'apply',
        mode: 'production',
        minutes: 3,
        title: 'One word from your letter',
        prose: 'Bari is almost certainly in your recording. A letter home usually is about home. Find it and write it.',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: BARI,
          prompt: { audio: pending },
          hints: [
            'The middle flap is the dotted letter, not র.',
            'The dot lives under the letter. It is not decoration.',
            'The final i is the sign ি, written before its consonant.',
          ],
        },
      },
      {
        id: 'bn-n06-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'Say the rule back',
        prose: 'Two rules to teach back tonight: where does the tongue go for the heavy row, and why can your ear never choose between জ and য?',
      },
    ],
  },
  {
    id: 'bn-n07',
    index: 7,
    title: 'Gate one',
    promise: 'No new letters. Prove the first six nights: timed sound-to-spelling, dictation, and reading aloud.',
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
        prose: 'Tonight adds nothing new. It asks what stuck. A gate is never a punishment: whatever wavers tonight simply reshapes the nights ahead, and the plan will tell you exactly what changed and why.',
      },
      {
        id: 'bn-n07-ear',
        beat: 'checkpoint',
        mode: 'recognition',
        minutes: 6,
        title: 'The timed Ear',
        prose: 'A timed run of sound-to-spelling over everything so far. Here is the kind of choice you will face.',
        mechanic: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'দুই',
              correct: true,
              feedback: 'Yes. দ with the u sign tucked under it, then the final i standing tall as full ই because no consonant comes before it.',
            },
            {
              text: 'দই',
              feedback: 'Listen for the u in the middle. Without the ু under দ this spelling reads doi, the yogurt, a different word on a different shelf.',
            },
            {
              text: 'দূই',
              misconceptionId: 'bn.vowel-length-real',
              feedback: 'ু and ূ are one sound in modern speech, so the ear cannot split them. Convention writes dui with ু. When sound cannot decide, convention does.',
            },
          ],
        },
      },
      {
        id: 'bn-n07-dict1',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Dictation: the first nights',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'মন নাম',
          prompt: { audio: pending },
          hints: [
            'Two words, both from your first two nights.',
            'One takes no vowel mark at all. One takes a tall stroke.',
            'Say each word before you write it.',
          ],
        },
      },
      {
        id: 'bn-n07-dict2',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Dictation: the middle nights',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: 'বাবা ভাত',
          prompt: { audio: pending },
          hints: [
            'One plain b, one breathy bh. Palm to your mouth if unsure.',
            'Both words carry the tall aa stroke.',
            'The second word ends in the soft ত.',
          ],
        },
      },
      {
        id: 'bn-n07-dict3',
        beat: 'practice',
        mode: 'production',
        minutes: 4,
        title: 'Dictation: the late nights',
        mechanic: {
          kind: 'scribe',
          mode: 'dictation',
          target: `নদী ${BARI}`,
          prompt: { audio: pending },
          hints: [
            'One word ends with ী, the other with ি. Convention, not sound.',
            'The flap in the second word is the dotted letter.',
            'Both words are two syllables. Take them one beat at a time.',
          ],
        },
      },
      {
        id: 'bn-n07-read',
        beat: 'challenge',
        mode: 'production',
        minutes: 6,
        title: 'Read aloud, against the clock',
        prose: 'Read the line aloud at your natural pace. Confirm it yourself against the playback, or read it to someone who knows. This is practice for night 14, when your timed read becomes your own baseline.',
        mechanic: {
          kind: 'decoder',
          text: `মামা ভাত মাছ নদী টাকা ${BARI}`,
          ledgerIds: ['bn.w.mama', 'bn.w.bhat', 'bn.w.mach', 'bn.w.nodi', 'bn.w.taka', 'bn.w.bari'],
          verify: ['self', 'listener'],
        },
      },
      {
        id: 'bn-n07-echo',
        beat: 'echo',
        mode: 'exposition',
        minutes: 2,
        title: 'The gate verdict',
        prose: 'Say out loud which letters still feel soft. Name them. Whatever you name, the coming nights will fold extra review of exactly those letters into the five review minutes. Nothing is failed. The road just bends to fit you.',
      },
    ],
  },
]

/* ── The Proof bank: every ledger entry examinable ───────────────────── */

const proofBank: ProofItem[] = [
  {
    id: 'bn-proof-scribe-row1',
    kind: 'scribe',
    samples: ['bn.l.a', 'bn.l.ka', 'bn.l.ta', 'bn.l.na', 'bn.l.ma', 'bn.l.ra'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'অ ক ত ন ম র',
      prompt: { audio: pending },
      hints: [
        'Six letters, spoken one at a time. Write each as you hear it.',
        'Start every letter from its top line.',
        'Say each sound back before writing the next.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n1',
    kind: 'decoder',
    samples: ['bn.w.mon', 'bn.w.kor'],
    payload: { kind: 'decoder', text: 'মন কর', ledgerIds: ['bn.w.mon', 'bn.w.kor'], verify: ['self', 'listener'] },
    verify: ['self', 'listener'],
  },
  {
    id: 'bn-proof-scribe-n2',
    kind: 'scribe',
    samples: ['bn.l.aa', 'bn.s.aa-kar', 'bn.w.am', 'bn.w.mama', 'bn.w.nam'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'আম মামা নাম',
      prompt: { audio: pending },
      hints: [
        'One word starts with a vowel, so it starts with a full letter.',
        'Inside a word, aa after a consonant is the tall stroke.',
        'Three words, seven beats. Take them one at a time.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-ear-i',
    kind: 'ear',
    samples: ['bn.s.i-kar', 'bn.w.nani'],
    payload: {
      kind: 'ear',
      audio: pending,
      options: [
        {
          text: 'নানি',
          correct: true,
          feedback: 'Right. The curl ি stands left of the final ন and is read after it.',
        },
        {
          text: 'নানী',
          misconceptionId: 'bn.vowel-length-real',
          feedback: 'The two i signs are one sound in modern speech. Convention spells nani with ি, and only convention could tell you so.',
        },
        {
          text: 'নানই',
          misconceptionId: 'bn.kar-order-visual',
          feedback: 'Inside a word the i after a consonant is the sign ি, not the full letter ই. The full letter is for vowels with no consonant before them.',
        },
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-scribe-row3',
    kind: 'scribe',
    samples: ['bn.l.pa', 'bn.l.ba', 'bn.l.la', 'bn.l.sa', 'bn.l.da', 'bn.l.ga'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'প ব ল স দ গ',
      prompt: { audio: pending },
      hints: [
        'Six letters, spoken one at a time.',
        'The sh-sounding one here is স.',
        'Soft d on the teeth is দ.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n3',
    kind: 'decoder',
    samples: ['bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan'],
    payload: {
      kind: 'decoder',
      text: 'বাবা দাদা কলম গান',
      ledgerIds: ['bn.w.baba', 'bn.w.dada', 'bn.w.kolom', 'bn.w.gan'],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
  },
  {
    id: 'bn-proof-scribe-vowels',
    kind: 'scribe',
    samples: ['bn.l.e', 'bn.l.i', 'bn.l.ii', 'bn.l.u', 'bn.l.uu', 'bn.l.o'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'এ ই ঈ উ ঊ ও',
      prompt: { audio: pending },
      hints: [
        'The independent vowels, spoken with their traditional names.',
        'The name tells you which twin to write.',
        'Full letters only. No signs in this row.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-scribe-n4',
    kind: 'scribe',
    samples: ['bn.s.u-kar', 'bn.s.ii-kar', 'bn.s.e-kar', 'bn.w.dui', 'bn.w.nodi', 'bn.w.she'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'দুই নদী সে',
      prompt: { audio: pending },
      hints: [
        'One u sign tucked under, one ী riding after, one ে standing before.',
        'A word-final i with no consonant before it is full ই.',
        'Three words, four vowel decisions.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-ear-uu',
    kind: 'ear',
    samples: ['bn.s.uu-kar', 'bn.s.u-kar'],
    payload: {
      kind: 'ear',
      audio: pending,
      options: [
        {
          text: 'দূর',
          correct: true,
          feedback: 'Right, and only convention could tell you so: dur, far, takes ূ by spelling tradition, not by sound.',
        },
        {
          text: 'দুর',
          misconceptionId: 'bn.vowel-length-real',
          feedback: 'ু and ূ sound identical today. The old long u lives on only in spelling, and dur keeps the ূ by convention. Your ear was never going to settle this one.',
        },
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-ear-oi',
    kind: 'ear',
    samples: ['bn.s.oi-kar', 'bn.s.e-kar'],
    payload: {
      kind: 'ear',
      audio: pending,
      options: [
        {
          text: 'তৈরি',
          correct: true,
          feedback: 'Yes. The oi glide of toiri is the sign ৈ, standing before its consonant and read after it.',
        },
        {
          text: 'তেরি',
          feedback: 'ে writes a plain e. The word you heard glides from o into i, and that glide has its own sign, ৈ. Say toiri slowly and feel the two vowels in one beat.',
        },
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-scribe-row5',
    kind: 'scribe',
    samples: ['bn.l.kha', 'bn.l.gha', 'bn.l.tha', 'bn.l.dha', 'bn.l.pha', 'bn.l.bha', 'bn.l.ca', 'bn.l.cha', 'bn.l.ja', 'bn.l.jha'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'খ ঘ থ ধ ফ ভ চ ছ জ ঝ',
      prompt: { audio: pending },
      hints: [
        'The breathy twins plus the ch and j pairs.',
        'Palm to your mouth: the puff tells you which twin.',
        'Say the plain partner first if a shape will not come.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n5',
    kind: 'decoder',
    samples: ['bn.w.bhat', 'bn.w.mach', 'bn.w.phol', 'bn.w.cha'],
    payload: {
      kind: 'decoder',
      text: 'ভাত মাছ ফল চা',
      ledgerIds: ['bn.w.bhat', 'bn.w.mach', 'bn.w.phol', 'bn.w.cha'],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
  },
  {
    id: 'bn-proof-scribe-row6',
    kind: 'scribe',
    samples: ['bn.l.tta', 'bn.l.ttha', 'bn.l.dda', 'bn.l.ddha', 'bn.l.rra', 'bn.l.rrha', 'bn.l.ya', 'bn.l.yya'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: `ট ঠ ড ঢ ${RRA} ${RRHA} য ${YYA}`,
      prompt: { audio: pending },
      hints: [
        'The heavy row, then the dotted letters.',
        'The dot under a letter is part of the letter.',
        'Curl the tongue back and say each sound as you write.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n6',
    kind: 'decoder',
    samples: ['bn.w.taka', 'bn.w.bari', 'bn.w.math'],
    payload: {
      kind: 'decoder',
      text: `টাকা ${BARI} মাঠ`,
      ledgerIds: ['bn.w.taka', 'bn.w.bari', 'bn.w.math'],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
  },
]

/* ── The contracts ───────────────────────────────────────────────────── */

const contracts: ContractTemplate[] = [
  {
    id: 'bn-contract-letter-home',
    /* The literacy profile: fluent in the mouth, new to the page. */
    fits: [
      { axis: 'speak', min: 3 },
      { axis: 'listen', min: 3 },
      { axis: 'read', max: 1 },
    ],
    promises: [
      {
        text: 'You will write every letter taught so far from its sound alone, and the machine will grade every one.',
        provedBy: ['bn-proof-scribe-row1', 'bn-proof-scribe-row3', 'bn-proof-scribe-vowels', 'bn-proof-scribe-row5', 'bn-proof-scribe-row6'],
      },
      {
        text: 'You will take dictation of words you already say, in your own recorded voice once the recordings land.',
        provedBy: ['bn-proof-scribe-n2', 'bn-proof-scribe-n4'],
      },
      {
        text: 'You will read real everyday words aloud and feel them snap into meaning, confirmed by you or by a listener you trust.',
        provedBy: ['bn-proof-decoder-n1', 'bn-proof-decoder-n3', 'bn-proof-decoder-n5', 'bn-proof-decoder-n6'],
      },
      {
        text: 'When you hear a word you know, you will pick its correct spelling from convincing lookalikes.',
        provedBy: ['bn-proof-ear-i', 'bn-proof-ear-uu', 'bn-proof-ear-oi'],
      },
    ],
    limits: [
      'Your reading speed will not match someone schooled in Bangla. That takes months of reading after the course, and we will not pretend otherwise.',
      'Rare conjuncts beyond the taught set will still stop you sometimes. The assembly rule rescues the transparent ones, not the opaque ones.',
      'Spelling choices like শ, ষ and স will sometimes need a dictionary. Fluent Bangla writers look them up too.',
      'The track teaches the modern written register. Older literary Bangla is out of scope.',
      'Legible handwriting, yes. Beautiful handwriting, no.',
      'Reading aloud and speaking are confirmed by you or a listener for now. Machine scoring of speech is not part of this phase, and we say so rather than fake it.',
    ],
  },
  {
    id: 'bn-contract-first-steps',
    /* The from-zero profile, and the fallback for every other compass:
       no learner places into a void. */
    fits: [],
    promises: [
      {
        text: 'You will write the letters you are taught from their sounds alone, graded by the machine.',
        provedBy: ['bn-proof-scribe-row1', 'bn-proof-scribe-row3', 'bn-proof-scribe-vowels', 'bn-proof-scribe-row5', 'bn-proof-scribe-row6'],
      },
      {
        text: 'You will hear a taught word and pick its correct spelling from lookalikes that each teach you something when you miss.',
        provedBy: ['bn-proof-ear-i', 'bn-proof-ear-uu', 'bn-proof-ear-oi'],
      },
      {
        text: 'You will read short lines of taught words aloud, confirmed by you or by a listener.',
        provedBy: ['bn-proof-decoder-n1', 'bn-proof-decoder-n3', 'bn-proof-decoder-n5', 'bn-proof-decoder-n6'],
      },
    ],
    limits: [
      'Thirty nights from zero is not fluency of any kind, and this contract will never call it that.',
      'You will decode script and hold a small set of words. Conversation comes later, with more road.',
      'Without spoken Bangla in your head, reading will be slower than the literacy track promises, and that is said here at placement, not discovered at night 19.',
      'The audio for this track is still being recorded by real speakers. Until it lands, dictation items are visible but waiting, and the app says which.',
    ],
  },
]

/* ── Placement assays (Phase 1: no machine scoring of speech) ────────── */

const assays: AssaySpec[] = [
  {
    id: 'bn-assay-read',
    axis: 'read',
    forLevels: [1, 2, 3, 4],
    intro: 'You said you can read some Bangla. Two minutes to see where you stand, so your nights start in the right place. An assay can only confirm your claim or place you higher, never lower than a fresh start.',
    items: [
      {
        id: 'bn-assay-read-1',
        kind: 'ear',
        prompt: 'Listen, then choose the spelling of the word you heard.',
        payload: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: BARI,
              correct: true,
              feedback: 'Right. The flap in the middle of bari is the dotted letter, and the final i is the sign ি.',
            },
            {
              text: 'বারি',
              feedback: 'The middle sound is the flap of the dotted heavy D, not the rolled র. A reader who has met the dotted letters catches this one.',
            },
            {
              text: `বা${RRA}ী`,
              misconceptionId: 'bn.vowel-length-real',
              feedback: 'The two i signs sound identical. Convention spells bari with ি in the modern register, and only convention decides.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-read-2',
        kind: 'ear',
        prompt: 'Listen, then choose the spelling of the word you heard.',
        payload: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'ভাত',
              correct: true,
              feedback: 'Yes. The breathy bh opens it and the soft ত closes it.',
            },
            {
              text: 'বাত',
              feedback: 'The opening sound bursts with breath, which is ভ, not the plain ব. The two letters split exactly on that puff of air.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-read-3',
        kind: 'decoder',
        prompt: 'Read this line aloud at your natural pace, then confirm against the playback or with a listener.',
        payload: {
          kind: 'decoder',
          text: 'মামা ভাত নদী টাকা',
          ledgerIds: ['bn.w.mama', 'bn.w.bhat', 'bn.w.nodi', 'bn.w.taka'],
          verify: ['self', 'listener'],
        },
      },
    ],
  },
  {
    id: 'bn-assay-listen',
    axis: 'listen',
    forLevels: [1, 2, 3, 4],
    intro: 'You said you understand spoken Bangla. Two minutes of listening, nothing written. This can only confirm your claim or raise your placement.',
    items: [
      {
        id: 'bn-assay-listen-1',
        kind: 'ear',
        prompt: 'Listen to the word, then choose what it means.',
        payload: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'cooked rice',
              correct: true,
              feedback: 'Right. Bhat is the rice on the table, the everyday meal.',
            },
            {
              text: 'fish',
              feedback: 'The word for fish is mach. The word you heard names the rice it is usually served with.',
            },
            {
              text: 'money',
              feedback: 'Money is Taka. The word you heard is closer to the kitchen than the market.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-listen-2',
        kind: 'ear',
        prompt: 'Listen to the word, then choose what it means.',
        payload: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'home',
              correct: true,
              feedback: 'Right. Bari is home, the house you go back to.',
            },
            {
              text: 'river',
              feedback: 'River is nodi. The word you heard is where the day ends, not where the water runs.',
            },
            {
              text: 'field',
              feedback: 'Field is maTh. The word you heard has walls and a door.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-listen-3',
        kind: 'ear',
        prompt: 'Listen to the word, then choose what it means.',
        payload: {
          kind: 'ear',
          audio: pending,
          options: [
            {
              text: 'two',
              correct: true,
              feedback: 'Right. Dui is the number two.',
            },
            {
              text: 'tea',
              feedback: 'Tea is cha, one short syllable. The word you heard counts things.',
            },
            {
              text: 'name',
              feedback: 'Name is nam. The word you heard belongs with ek, tin, char: it is a number.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'bn-assay-speak',
    axis: 'speak',
    forLevels: [1, 2, 3, 4],
    intro: 'You said you speak Bangla. Say each answer out loud first, in your own voice. Then pick the line closest to what you said. In this phase your speech is confirmed by you or a listener, never scored by a machine, and we tell you that plainly.',
    items: [
      {
        id: 'bn-assay-speak-1',
        kind: 'meaning',
        prompt: 'Someone greets you: apni kemon achhen? Answer out loud in Bangla, then choose the reply nearest to yours.',
        payload: {
          kind: 'meaning',
          prompt: 'Which reply fits the question apni kemon achhen?',
          options: [
            {
              text: 'bhalo achhi, apni?',
              correct: true,
              feedback: 'That is the natural turn: I am well, and you? If this is what you said, your speech claim stands.',
            },
            {
              text: 'amar nam Siam',
              feedback: 'That answers a different question, ki nam or apnar nam ki. The question you heard asked how you are, not who you are.',
            },
            {
              text: 'dhonnobad, abar dekha hobe',
              feedback: 'That is a goodbye: thanks, see you again. The question opened the conversation, and this line closes one.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-speak-2',
        kind: 'meaning',
        prompt: 'You want two kilos of rice at the shop. Say it out loud in Bangla, then choose the line nearest to yours.',
        payload: {
          kind: 'meaning',
          prompt: 'Which line asks for two kilos of rice?',
          options: [
            {
              text: 'dui keji chal din',
              correct: true,
              feedback: 'That does the job: two kilos of rice, please give. If your spoken line was close to this, the claim holds.',
            },
            {
              text: 'chal koto kore?',
              feedback: 'That asks the price of rice, a fine bazaar move, but it buys nothing yet. The task was to ask for a quantity.',
            },
            {
              text: 'amar bhat bhalo lage',
              feedback: 'That says you like rice, a statement of love rather than an order. The shopkeeper will smile and wait.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'bn-assay-understand',
    axis: 'understand',
    forLevels: [1, 2, 3, 4],
    intro: 'You said you understand Bangla. Two minutes of meaning, no script needed. This can only confirm or raise where you start.',
    items: [
      {
        id: 'bn-assay-understand-1',
        kind: 'meaning',
        prompt: 'A family word.',
        payload: {
          kind: 'meaning',
          prompt: 'Nani is which person in the family?',
          options: [
            {
              text: 'your mother’s mother',
              correct: true,
              feedback: 'Right. Nani is the maternal grandmother. The paternal grandmother is dadi in many families.',
            },
            {
              text: 'your father’s mother',
              feedback: 'That side of the family uses dadi or thakuma, depending on the house. Nani belongs to the mother’s side.',
            },
            {
              text: 'an older sister',
              feedback: 'An older sister is apa or didi. Nani is a grandmother, two generations up on the mother’s side.',
            },
          ],
        },
      },
      {
        id: 'bn-assay-understand-2',
        kind: 'meaning',
        prompt: 'A place word.',
        payload: {
          kind: 'meaning',
          prompt: 'If someone says they are going to the maTh, where are they going?',
          options: [
            {
              text: 'an open field',
              correct: true,
              feedback: 'Right. The maTh is the open field, where the cricket happens and the evening walks go.',
            },
            {
              text: 'the market',
              feedback: 'The market is the bazar. The maTh is open ground, not stalls and haggling.',
            },
            {
              text: 'the river bank',
              feedback: 'The river is the nodi and its bank the ghat. The maTh is dry, open, and usually full of children by late afternoon.',
            },
          ],
        },
      },
    ],
  },
]

/* ── The track ───────────────────────────────────────────────────────── */

export const bangla: Track = {
  id: 'bn',
  title: 'Bangla',
  road: 'The Letter Home',
  script: 'bengali',
  dir: 'ltr',
  ledger,
  misconceptions,
  nights,
  contracts,
  proofBank,
  assays,
}
