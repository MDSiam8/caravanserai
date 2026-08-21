/**
 * Audio storage — IndexedDB, never localStorage (07 §6.2). Echo recordings
 * and own-voice dictation sources are blobs; localStorage's ~5 MB budget is
 * for structured state only.
 *
 * Recordings never leave the machine (07 §3.2): this module only ever talks
 * to the browser's own IndexedDB. The app must boot cleanly when this store
 * is missing or evicted (08 §G7): every function here rejects with a normal
 * Error rather than throwing synchronously, so callers can catch, say what
 * was lost, and carry on without corrupting the surviving progress store.
 */

import { useEffect, useState } from 'react'
import type { AudioRef } from '@content/types'

const DB_NAME = 'caravanserai-audio'
const DB_VERSION = 1
const STORE = 'audio'

let dbPromise: Promise<IDBDatabase> | null = null

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this browser.'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
    }
    req.onsuccess = () => {
      const db = req.result
      // If the browser force-closes the connection (eviction, version change
      // in another tab), let the next call reopen instead of failing forever.
      db.onclose = () => {
        dbPromise = null
      }
      resolve(db)
    }
    req.onerror = () => {
      dbPromise = null
      reject(req.error ?? new Error('Could not open the audio store.'))
    }
  })
  return dbPromise
}

function requestToPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error ?? new Error('The audio store request failed.'))
  })
}

/** Store a recording under its id, replacing any previous blob for that id. */
export async function putAudio(id: string, blob: Blob): Promise<void> {
  const db = await openDb()
  const tx = db.transaction(STORE, 'readwrite')
  await requestToPromise(tx.objectStore(STORE).put(blob, id))
}

/** Fetch a recording, or null when it does not exist (or was evicted). */
export async function getAudio(id: string): Promise<Blob | null> {
  const db = await openDb()
  const tx = db.transaction(STORE, 'readonly')
  const result = await requestToPromise<Blob | undefined>(tx.objectStore(STORE).get(id))
  return result ?? null
}

/** Delete a recording. Deleting a missing id is not an error. */
export async function deleteAudio(id: string): Promise<void> {
  const db = await openDb()
  const tx = db.transaction(STORE, 'readwrite')
  await requestToPromise(tx.objectStore(STORE).delete(id))
}

/* ── The one audio resolver (mechanic prompts: Ear, Scribe, Decoder) ─── */

/**
 * What an AudioRef resolves to for playing:
 * - 'asset': a shipped file under audio/;
 * - 'pending': declared-pending human recording — show the honest note;
 * - 'seed': the learner's own stored recording, as a Blob;
 * - 'seed-missing': a seed was named but no recording exists on this
 *   device (never made, or the store was evicted) — show the same honest
 *   pending-style note. A missing recording is never an error state.
 */
export type ResolvedAudio =
  | { kind: 'asset'; src: string }
  | { kind: 'pending' }
  | { kind: 'seed'; blob: Blob }
  | { kind: 'seed-missing' }

/**
 * Resolve an AudioRef to something playable. The blob fetcher is injectable
 * so the resolver is testable without IndexedDB; production callers take
 * the default, which reads the learner's own recordings from the store.
 */
export async function resolveAudio(
  audio: AudioRef,
  fetchBlob: (id: string) => Promise<Blob | null> = getAudio
): Promise<ResolvedAudio> {
  if (typeof audio === 'string') return { kind: 'asset', src: `audio/${audio}.mp3` }
  if (audio.pending) return { kind: 'pending' }
  try {
    const blob = await fetchBlob(audio.seed)
    return blob && blob.size > 0 ? { kind: 'seed', blob } : { kind: 'seed-missing' }
  } catch {
    return { kind: 'seed-missing' }
  }
}

/** ResolvedAudio flattened for rendering: seed blobs become object URLs. */
export type PlayableAudio =
  | { kind: 'none' }
  | { kind: 'resolving' }
  | { kind: 'asset'; src: string }
  | { kind: 'pending' }
  | { kind: 'seed'; src: string }
  | { kind: 'seed-missing' }

/**
 * React binding of resolveAudio. Pass null when the mechanic has no audio
 * (hooks cannot be conditional). Seed blobs become object URLs, revoked on
 * cleanup.
 */
export function useResolvedAudio(audio: AudioRef | null): PlayableAudio {
  const [state, setState] = useState<PlayableAudio>(() => {
    if (audio === null) return { kind: 'none' }
    if (typeof audio === 'string') return { kind: 'asset', src: `audio/${audio}.mp3` }
    if (audio.pending) return { kind: 'pending' }
    return { kind: 'resolving' }
  })
  const seed = audio !== null && typeof audio === 'object' && !audio.pending ? audio.seed : null
  useEffect(() => {
    if (audio === null) {
      setState({ kind: 'none' })
      return
    }
    if (typeof audio === 'string') {
      setState({ kind: 'asset', src: `audio/${audio}.mp3` })
      return
    }
    if (audio.pending) {
      setState({ kind: 'pending' })
      return
    }
    let alive = true
    let url: string | null = null
    setState({ kind: 'resolving' })
    resolveAudio(audio).then((r) => {
      if (!alive) return
      if (r.kind === 'seed') {
        url = URL.createObjectURL(r.blob)
        setState({ kind: 'seed', src: url })
      } else {
        setState({ kind: 'seed-missing' })
      }
    })
    return () => {
      alive = false
      if (url) URL.revokeObjectURL(url)
    }
    // The seed id is the identity of an object AudioRef; a fresh literal
    // with the same id must not re-resolve on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeof audio === 'string' ? audio : (audio?.pending ? 'pending' : null), seed])
  return state
}

/**
 * Ask the browser to protect this origin's storage from automatic eviction.
 * The app calls this at contract signing — the moment the learner first has
 * something to lose (07 §6.3, 08 §G7). Returns whether persistence was
 * granted; false also covers browsers without the API. The result is a
 * request honored at the browser's discretion, not a guarantee — on iOS it
 * guarantees very little, and copy built on this value must say so plainly.
 */
export async function requestPersistence(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false
  try {
    return await navigator.storage.persist()
  } catch {
    return false
  }
}
