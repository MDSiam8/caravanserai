/**
 * Track-level meta for the Bangla track: the Proof bank, the contracts,
 * the placement assays, and the road-ahead misconceptions that no night
 * 1 to 7 block references yet. The track is assembled in ./index.ts.
 */
import type { ProofItem, ContractTemplate, AssaySpec, Misconception } from '../types'
import { pending, RRA, RRHA, YYA, BARI } from './glyphs'

/* ── Road-ahead misconceptions ───────────────────────────────────────────
   The registry (02-TRACK-BANGLA section 5) is binding and larger than the
   first seven nights: these twelve entries are housed here, each exactly
   once. Some are already referenced by id from night blocks (bn.sho-by-ear,
   bn.jo-by-ear); housing them here keeps those ids resolvable without
   duplicating an entry, and ./index.ts restores the canonical registry
   order either way. */

export const misconceptionsAhead: Misconception[] = [
  {
    id: 'bn.inherent-vowel-everywhere',
    name: 'Every consonant carries its vowel out loud',
    reply: 'The hidden vowel does not always speak. At the end of most words it goes silent, so কল is kol, not kolo. Your mouth already does this every day. Trust the way you say the word; the page writes less than you pronounce.',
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
    reply: 'র is a shapeshifter with three faces. Standing free it looks like র. Before a consonant it becomes a small hook above, as in কর্ম. After a consonant it becomes a slash below, as in প্রথম. Same sound each time; only the written shape changes with position.',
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
    reply: 'ৎ brings no new sound at all. It is ত at the end of a word with no vowel after it, wearing a special shape. Say hothat and listen to the final t. That clipped t is all ৎ ever writes. One familiar sound, one extra shape.',
  },
  {
    id: 'bn.anusvar-vs-ungo',
    name: 'ং and ঙ differ in sound',
    reply: 'Both write the same ng sound, the one at the end of Bangla itself. Which symbol a word takes is convention: বাংলা wears ং while আঙুল wears ঙ. Your ear cannot pick between them, so you learn the spelling with the word, not from the sound.',
  },
  {
    id: 'bn.chandrabindu-optional',
    name: 'The chandrabindu is decoration',
    reply: 'That little moon changes meaning. কাঁদা is to cry and কাদা is mud, and the only written difference is the chandrabindu. You already make this nasal difference when you speak without thinking about it. The sign records something your voice already does.',
  },
]

/* ── The Proof bank: every ledger entry examinable ───────────────────── */

export const proofBank: ProofItem[] = [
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
        'Each letter is one key, and no vowel signs appear anywhere in this row.',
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
    id: 'bn-proof-scribe-own-voice',
    kind: 'scribe',
    samples: ['bn.w.mon', 'bn.w.kor'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'মন কর',
      prompt: { audio: { seed: 'bn-seed-letter' } },
      hints: [
        'Your own night-one recording is the prompt here. Play it as often as you need.',
        'Both words ride the hidden vowel: no signs, four consonants in all.',
        'Say each word back in your own voice, then type its two shapes.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-scribe-n1-words',
    kind: 'scribe',
    samples: ['bn.w.koto', 'bn.w.kom', 'bn.w.norom'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'কত কম নরম',
      prompt: { audio: pending },
      hints: [
        'Three words, no vowel signs anywhere. The hidden vowel carries them.',
        'Say each word before you type it; the consonants come in speaking order.',
        'The last word runs three shapes: no, ro, mo.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n1-words',
    kind: 'decoder',
    samples: ['bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.kom'],
    payload: {
      kind: 'decoder',
      text: 'মত অত তত কম',
      ledgerIds: ['bn.w.mot', 'bn.w.oto', 'bn.w.toto', 'bn.w.kom'],
      verify: ['self', 'listener'],
    },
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
        'Three words, six shapes on the page. Take them one at a time.',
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
    id: 'bn-proof-scribe-n2-words',
    kind: 'scribe',
    samples: ['bn.w.ma', 'bn.w.tin', 'bn.w.rat'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'মা তিন রাত',
      prompt: { audio: pending },
      hints: [
        'One word is a single consonant wearing the tall stroke.',
        'তিন shows its i sign to the left of ত on screen, but the keyboard takes ত first, then ি, then ন.',
        'The last word ends on the soft ত, and its tall া types after the র.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n2-words',
    kind: 'decoder',
    samples: ['bn.w.ami', 'bn.w.ar', 'bn.w.ki', 'bn.w.kii', 'bn.w.kan', 'bn.w.kaka', 'bn.w.nana', 'bn.w.tara'],
    payload: {
      kind: 'decoder',
      text: 'আমি আর কি কী কান কাকা নানা তারা',
      ledgerIds: ['bn.w.ami', 'bn.w.ar', 'bn.w.ki', 'bn.w.kii', 'bn.w.kan', 'bn.w.kaka', 'bn.w.nana', 'bn.w.tara'],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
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
    id: 'bn-proof-scribe-n3-words',
    kind: 'scribe',
    samples: ['bn.w.pani', 'bn.w.din', 'bn.w.dam'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'পানি দিন দাম',
      prompt: { audio: pending },
      hints: [
        'Three words you say every day.',
        'পানি takes two signs: the tall া after প, then ি typed after ন even though it shows before it.',
        'দিন and দাম both open on দ; the sign that follows decides the word.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n3-words',
    kind: 'decoder',
    samples: ['bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.shokal', 'bn.w.gorom', 'bn.w.mash', 'bn.w.bas', 'bn.w.kal'],
    payload: {
      kind: 'decoder',
      text: 'না সব লাল সকাল গরম মাস বাস কাল',
      ledgerIds: ['bn.w.na', 'bn.w.shob', 'bn.w.lal', 'bn.w.shokal', 'bn.w.gorom', 'bn.w.mash', 'bn.w.bas', 'bn.w.kal'],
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
    samples: ['bn.s.uu-kar', 'bn.s.u-kar', 'bn.w.dur'],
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
    samples: ['bn.s.oi-kar', 'bn.s.e-kar', 'bn.w.toiri'],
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
    id: 'bn-proof-scribe-n4-words',
    kind: 'scribe',
    samples: ['bn.w.ek', 'bn.w.tumi', 'bn.w.tel', 'bn.w.doi'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'এক তুমি তেল দই',
      prompt: { audio: pending },
      hints: [
        'Four short words from the vowel night.',
        'এক opens with the full letter এ, because no consonant comes before the vowel.',
        'দই is doi, the yogurt: দ then full ই, because the i owns a beat of its own.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n4-words',
    kind: 'decoder',
    samples: ['bn.w.ei', 'bn.w.ke', 'bn.w.keno', 'bn.w.uni', 'bn.w.ora', 'bn.w.eid', 'bn.w.dupur'],
    payload: {
      kind: 'decoder',
      text: 'এই কে কেন উনি ওরা ঈদ দুপুর',
      ledgerIds: ['bn.w.ei', 'bn.w.ke', 'bn.w.keno', 'bn.w.uni', 'bn.w.ora', 'bn.w.eid', 'bn.w.dupur'],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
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
    id: 'bn-proof-scribe-n5-words',
    kind: 'scribe',
    samples: ['bn.w.ghor', 'bn.w.dudh', 'bn.w.bhai', 'bn.w.kotha'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'ঘর দুধ ভাই কথা',
      prompt: { audio: pending },
      hints: [
        'Four words from the breath night. Palm to your mouth if a twin wavers.',
        'দুধ tucks the u sign under দ and closes on the breathy ধ.',
        'ভাই ends on full ই: after the a, the i starts a beat of its own.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n5-words',
    kind: 'decoder',
    samples: [
      'bn.w.khabar',
      'bn.w.khala',
      'bn.w.khela',
      'bn.w.matha',
      'bn.w.thala',
      'bn.w.phul',
      'bn.w.phuphu',
      'bn.w.chacha',
      'bn.w.chul',
      'bn.w.chhobi',
    ],
    payload: {
      kind: 'decoder',
      text: 'খাবার খালা খেলা মাথা থালা ফুল ফুফু চাচা চুল ছবি',
      ledgerIds: [
        'bn.w.khabar',
        'bn.w.khala',
        'bn.w.khela',
        'bn.w.matha',
        'bn.w.thala',
        'bn.w.phul',
        'bn.w.phuphu',
        'bn.w.chacha',
        'bn.w.chul',
        'bn.w.chhobi',
      ],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
  },
  {
    id: 'bn-proof-scribe-letter-line',
    kind: 'scribe',
    samples: ['bn.w.ma', 'bn.w.shob', 'bn.w.thik'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'মা সব ঠিক',
      prompt: { audio: pending },
      hints: [
        'A whole line of the letter home: ma, all is well.',
        'Three words, five shapes. মা is one consonant wearing the tall stroke.',
        'ঠিক opens on the breathy curled ঠ and wears its i sign: consonant key first, sign second.',
      ],
    },
    verify: ['machine'],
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
  {
    id: 'bn-proof-scribe-n6-words',
    kind: 'scribe',
    samples: ['bn.w.dim', 'bn.w.kaj', 'bn.w.jhal', 'bn.w.thik'],
    payload: {
      kind: 'scribe',
      mode: 'dictation',
      target: 'ডিম কাজ ঝাল ঠিক',
      prompt: { audio: pending },
      hints: [
        'Four words from the heavy row and the j family.',
        'ডিম and ঠিক both wear the i sign: consonant key first, sign second.',
        'ঝাল opens on ঝ, the breathy jho. The heavy T and D sit on their own keys, not on ত or দ.',
      ],
    },
    verify: ['machine'],
  },
  {
    id: 'bn-proof-decoder-n6-words',
    kind: 'decoder',
    samples: [
      'bn.w.dal',
      'bn.w.dhaka',
      'bn.w.tupi',
      'bn.w.gari',
      'bn.w.pora',
      'bn.w.jama',
      'bn.w.aj',
      'bn.w.jhor',
      'bn.w.ja',
      'bn.w.bhoy',
    ],
    payload: {
      kind: 'decoder',
      text: `ডাল ঢাকা টুপি গা${RRA}ি প${RRA}া জামা আজ ঝ${RRA} যা ভ${YYA}`,
      ledgerIds: [
        'bn.w.dal',
        'bn.w.dhaka',
        'bn.w.tupi',
        'bn.w.gari',
        'bn.w.pora',
        'bn.w.jama',
        'bn.w.aj',
        'bn.w.jhor',
        'bn.w.ja',
        'bn.w.bhoy',
      ],
      verify: ['self', 'listener'],
    },
    verify: ['self', 'listener'],
  },
]

/* ── The contracts ───────────────────────────────────────────────────── */

export const contracts: ContractTemplate[] = [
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
        text: 'You will take dictation of words you already say, and once you have made your night-one recording, some dictation plays back your own voice.',
        provedBy: ['bn-proof-scribe-n2', 'bn-proof-scribe-n4', 'bn-proof-scribe-own-voice'],
      },
      {
        text: 'You will read real everyday words aloud and feel them snap into meaning, confirmed by you or by a listener you trust.',
        provedBy: ['bn-proof-decoder-n1', 'bn-proof-decoder-n3', 'bn-proof-decoder-n5', 'bn-proof-decoder-n6'],
      },
      {
        text: 'When you hear a word you know, you will pick its correct spelling from convincing lookalikes.',
        provedBy: ['bn-proof-ear-i', 'bn-proof-ear-uu', 'bn-proof-ear-oi'],
      },
      {
        text: 'You will write a real letter home in your own hand. Each night closes by adding a line or two of your own, machine-graded word by word, and the finished letter is yours to send.',
        provedBy: ['bn-proof-scribe-letter-line', 'bn-proof-scribe-own-voice'],
      },
    ],
    limits: [
      'A night asks one honest hour, and we say so up front rather than promise minutes it does not take. Two sittings are welcome: the night keeps your place and resumes where you stopped.',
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
      'A night asks one honest hour, and we say so up front rather than promise minutes it does not take. Two sittings are welcome: the night keeps your place and resumes where you stopped.',
      'These first nights are written for people who already speak Bangla and are learning to read it. A road that starts from zero spoken Bangla is not built yet. You are welcome to walk this one in the meantime, and it will sometimes lean on words you do not know; we say that here rather than let you find it out at night three.',
      'Thirty nights from zero is not fluency of any kind, and this contract will never call it that.',
      'You will decode script and hold a small set of words. Conversation comes later, with more road.',
      'Without spoken Bangla in your head, reading will be slower than the literacy track promises, and that is said here at placement, not discovered at night 19.',
      'The audio for this track is still being recorded by real speakers. Until it lands, dictation items are visible but waiting, and the app says which.',
    ],
  },
]

/* ── Placement assays (Phase 1: no machine scoring of speech) ────────── */

export const assays: AssaySpec[] = [
  {
    id: 'bn-assay-read',
    axis: 'read',
    forLevels: [1, 2, 3, 4],
    intro: 'You said you can read some Bangla. Two minutes to see where you stand, so your nights start in the right place. However it goes, you cannot lose ground here: the result either confirms what you said or starts you further along.',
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
        prompt: 'Read this line aloud at your natural pace, then confirm it word by word yourself, or read it to a listener who knows the script.',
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
              feedback: 'That is the natural turn: I am well, and you? If that is close to what you said, you are placed right.',
            },
            {
              text: 'amar nam Rahim',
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
              feedback: 'That does the job: two kilos of rice, please give. If you said something close, you are starting in the right place.',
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
