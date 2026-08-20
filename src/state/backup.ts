/**
 * Progress backup — the local-first alternative to accounts (07 §6.5).
 * Everything the learner has earned lives in 'lang-'-prefixed localStorage
 * keys; export walks them into one versioned JSON file the learner owns.
 *
 * Two laws live here:
 * - The AI key never leaves the device. It is stripped by an explicit
 *   denylist, on export AND on import, so a shared backup can never leak it
 *   and a tampered file can never plant one.
 * - Import never half-applies and never silently merges. A corrupt file is
 *   rejected whole, with a message that says what is wrong; importing into a
 *   browser that already holds progress requires an explicit replace choice
 *   (08 §G8 — a silent merge would forge two learners' records).
 */

const PREFIX = 'lang-'
export const BACKUP_VERSION = 1

/**
 * localStorage keys that must never cross the device boundary, in either
 * direction. 'lang-ai' is reserved for the BYO AI key (07 §7); when that
 * feature ships, its key MUST live under a name on this list.
 */
export const EXPORT_DENYLIST: readonly string[] = ['lang-ai']

export interface LangBackup {
  app: 'caravanserai'
  version: number
  exportedAt: string
  /** Raw localStorage values, byte-for-byte. */
  data: Record<string, string>
}

/** Gather every exportable 'lang-' key into a backup object. Pure; no DOM. */
export function collectBackup(): LangBackup {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (!key || !key.startsWith(PREFIX)) continue
    if (EXPORT_DENYLIST.includes(key)) continue
    const raw = localStorage.getItem(key)
    if (raw != null) data[key] = raw
  }
  return {
    app: 'caravanserai',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  }
}

export function serializeBackup(backup: LangBackup): string {
  return JSON.stringify(backup, null, 2)
}

/** Browser entry point: build the backup and hand it over as a download. */
export function exportBackupFile(): void {
  const blob = new Blob([serializeBackup(collectBackup())], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `caravanserai-progress-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export type ImportFailure =
  | 'not-json'
  | 'not-backup'
  | 'newer-version'
  | 'corrupt-entry'
  | 'needs-replace'

export type ImportOutcome =
  | { ok: true; keysRestored: number; message: string }
  | { ok: false; reason: ImportFailure; message: string }

/**
 * Restore a backup from its JSON text. Validates everything before writing
 * anything: a rejected file leaves localStorage untouched, always. When the
 * browser already holds progress, the caller must pass `replace: true` after
 * the learner explicitly chose to replace it; there is no merge.
 *
 * On success the caller should reload, so every store re-hydrates from the
 * restored localStorage.
 */
export function importBackup(text: string, opts: { replace?: boolean } = {}): ImportOutcome {
  let payload: unknown
  try {
    payload = JSON.parse(text)
  } catch {
    return {
      ok: false,
      reason: 'not-json',
      message:
        'That file could not be read. It is not valid JSON. Pick the backup file you exported from the Caravanserai.',
    }
  }

  const p = payload as Partial<LangBackup> | null
  if (!p || typeof p !== 'object' || p.app !== 'caravanserai' || typeof p.data !== 'object' || p.data === null) {
    return {
      ok: false,
      reason: 'not-backup',
      message: 'That does not look like a Caravanserai backup file. Nothing was changed.',
    }
  }
  if (typeof p.version !== 'number' || !Number.isInteger(p.version) || p.version < 1) {
    return {
      ok: false,
      reason: 'not-backup',
      message: 'That backup file has no valid version number. It may be damaged. Nothing was changed.',
    }
  }
  if (p.version > BACKUP_VERSION) {
    return {
      ok: false,
      reason: 'newer-version',
      message:
        'That backup was made by a newer version of the app. Update the app first, then import it again. Nothing was changed.',
    }
  }
  // p.version <= BACKUP_VERSION from here. Version 1 is the only shape so
  // far; each future version adds its forward-migration step at this point.

  // Validate every entry before touching storage: reject whole, never half-apply.
  const entries: Array<[string, string]> = []
  for (const [key, value] of Object.entries(p.data)) {
    if (typeof key !== 'string' || !key.startsWith(PREFIX) || typeof value !== 'string') {
      return {
        ok: false,
        reason: 'corrupt-entry',
        message: `The entry "${String(key)}" in that backup is damaged, so the file was not imported. Nothing was changed.`,
      }
    }
    if (EXPORT_DENYLIST.includes(key)) continue // never import a device secret
    entries.push([key, value])
  }

  // Existing progress means an explicit choice, never a silent merge (08 §G8).
  const existing: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.startsWith(PREFIX) && !EXPORT_DENYLIST.includes(key)) existing.push(key)
  }
  if (existing.length > 0 && !opts.replace) {
    return {
      ok: false,
      reason: 'needs-replace',
      message:
        'This browser already holds progress. Importing replaces it with the backup. Choose replace to continue, or cancel to keep what is here.',
    }
  }

  // Apply: clear the old progress (the device AI key stays), then write.
  for (const key of existing) localStorage.removeItem(key)
  for (const [key, value] of entries) localStorage.setItem(key, value)

  const n = entries.length
  return {
    ok: true,
    keysRestored: n,
    message: `Restored ${n} item${n === 1 ? '' : 's'}. Welcome back.`,
  }
}
