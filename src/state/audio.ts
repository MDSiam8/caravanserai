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
