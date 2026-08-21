/**
 * Shared script constants for the Bangla track.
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

/* Nukta letters in NFC (base + U+09BC nukta; composition exclusions).
   Every use in this track goes through these constants so a precomposed
   codepoint (U+09DC, U+09DD, U+09DF) can never sneak in. */
export const RRA = 'ড়' /* the dotted Do, romanized Ro */
export const RRHA = 'ঢ়' /* the dotted Dho, romanized Rho */
export const YYA = 'য়' /* the dotted jo, romanized yo */
/* Dotted circle: how a vowel sign is shown when it stands alone. */
export const DC = '◌'

export const BARI = `বা${RRA}ি` /* bari, home */

export const pending = { pending: true } as const
