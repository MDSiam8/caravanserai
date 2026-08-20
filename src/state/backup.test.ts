import './test-localstorage'
import { beforeEach, describe, expect, it } from 'vitest'
import { collectBackup, serializeBackup, importBackup, BACKUP_VERSION, EXPORT_DENYLIST } from './backup'

/** Snapshot every localStorage key/value for byte-identity comparisons. */
function snapshot(): Record<string, string> {
  const out: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i) as string
    out[key] = localStorage.getItem(key) as string
  }
  return out
}

beforeEach(() => {
  localStorage.clear()
})

describe('export', () => {
  it('walks every lang- key and skips everything else', () => {
    localStorage.setItem('lang-progress', '{"state":{"xp":1}}')
    localStorage.setItem('lang-notes', 'plain')
    localStorage.setItem('siam-progress', 'not ours')
    const backup = collectBackup()
    expect(Object.keys(backup.data).sort()).toEqual(['lang-notes', 'lang-progress'])
    expect(backup.app).toBe('caravanserai')
    expect(backup.version).toBe(BACKUP_VERSION)
  })

  it('strips the AI key by the explicit denylist; the secret never serializes', () => {
    expect(EXPORT_DENYLIST).toContain('lang-ai')
    localStorage.setItem('lang-ai', 'sk-very-secret')
    localStorage.setItem('lang-progress', '{}')
    const text = serializeBackup(collectBackup())
    expect(text).not.toContain('lang-ai')
    expect(text).not.toContain('sk-very-secret')
  })
})

describe('round-trip', () => {
  it('export then import reproduces every lang- key byte-identically', () => {
    // Bengali NFC text rides along to prove encoding survives the trip.
    localStorage.setItem('lang-progress', '{"state":{"stars":{"bn":{"bn-chithi":"চিঠি"}}},"version":1}')
    localStorage.setItem('lang-scratch', '  spaces\tand\nnewlines kept  ')
    const original = snapshot()
    const text = serializeBackup(collectBackup())

    localStorage.clear()
    const result = importBackup(text)
    expect(result.ok).toBe(true)
    expect(snapshot()).toEqual(original)
  })
})

describe('import rejection', () => {
  it('rejects non-JSON with a kind, specific message and touches nothing', () => {
    localStorage.setItem('lang-progress', 'keep-me')
    const before = snapshot()
    const result = importBackup('{definitely not json')
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.reason).toBe('not-json')
      expect(result.message).toMatch(/not valid JSON/)
    }
    expect(snapshot()).toEqual(before)
  })

  it('rejects JSON that is not a Caravanserai backup, untouched', () => {
    localStorage.setItem('lang-progress', 'keep-me')
    const before = snapshot()
    const result = importBackup(JSON.stringify({ app: 'siamacademy', version: 1, data: {} }))
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.reason).toBe('not-backup')
    expect(snapshot()).toEqual(before)
  })

  it('rejects a backup from a newer app version, untouched', () => {
    const result = importBackup(
      JSON.stringify({ app: 'caravanserai', version: BACKUP_VERSION + 1, exportedAt: 'x', data: {} })
    )
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.reason).toBe('newer-version')
      expect(result.message).toMatch(/newer version/)
    }
  })

  it('never half-applies: one corrupt entry rejects the whole file', () => {
    localStorage.setItem('lang-progress', 'keep-me')
    const before = snapshot()
    const result = importBackup(
      JSON.stringify({
        app: 'caravanserai',
        version: 1,
        exportedAt: 'x',
        data: { 'lang-good': 'fine', 'lang-bad': 42 },
      }),
      { replace: true }
    )
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.reason).toBe('corrupt-entry')
      expect(result.message).toContain('lang-bad')
    }
    // The good entry was NOT written and the old state is intact.
    expect(localStorage.getItem('lang-good')).toBeNull()
    expect(snapshot()).toEqual(before)
  })

  it('rejects a file smuggling keys outside the lang- prefix', () => {
    const result = importBackup(
      JSON.stringify({
        app: 'caravanserai',
        version: 1,
        exportedAt: 'x',
        data: { 'siam-settings': '{"evil":true}' },
      })
    )
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.reason).toBe('corrupt-entry')
    expect(localStorage.getItem('siam-settings')).toBeNull()
  })
})

describe('replace flag', () => {
  const validBackup = JSON.stringify({
    app: 'caravanserai',
    version: 1,
    exportedAt: 'x',
    data: { 'lang-progress': '{"from":"backup"}' },
  })

  it('requires an explicit replace choice when the browser already holds progress', () => {
    localStorage.setItem('lang-progress', '{"from":"this-browser"}')
    const before = snapshot()
    const result = importBackup(validBackup)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.reason).toBe('needs-replace')
      expect(result.message).toMatch(/replace/)
    }
    expect(snapshot()).toEqual(before)
  })

  it('with replace: applies the backup and removes old keys the backup lacks', () => {
    localStorage.setItem('lang-progress', '{"from":"this-browser"}')
    localStorage.setItem('lang-orphan', 'should-go')
    const result = importBackup(validBackup, { replace: true })
    expect(result.ok).toBe(true)
    expect(localStorage.getItem('lang-progress')).toBe('{"from":"backup"}')
    expect(localStorage.getItem('lang-orphan')).toBeNull()
  })

  it('replace keeps the device AI key, and a planted one is never imported', () => {
    localStorage.setItem('lang-ai', 'device-secret')
    localStorage.setItem('lang-progress', 'old')
    const planted = JSON.stringify({
      app: 'caravanserai',
      version: 1,
      exportedAt: 'x',
      data: { 'lang-progress': 'new', 'lang-ai': 'attacker-key' },
    })
    const result = importBackup(planted, { replace: true })
    expect(result.ok).toBe(true)
    expect(localStorage.getItem('lang-ai')).toBe('device-secret')
    expect(localStorage.getItem('lang-progress')).toBe('new')
  })

  it('an empty browser needs no replace flag', () => {
    const result = importBackup(validBackup)
    expect(result.ok).toBe(true)
    expect(localStorage.getItem('lang-progress')).toBe('{"from":"backup"}')
  })
})
