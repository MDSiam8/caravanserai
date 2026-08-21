/**
 * The content registry. Guards run over this; the app renders from it.
 *
 * Empty is a legal state (guards-first: the suite exists before the content
 * does), but every track added here is held to the full covenant from its
 * first commit.
 */
import type { Track } from './types'
import { bangla } from './bangla/index'

export const tracks: Track[] = [bangla]

export const trackById = (id: string) => tracks.find((t) => t.id === id)
