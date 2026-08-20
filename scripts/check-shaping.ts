/**
 * check:shaping — the scripts render shaped, in our font stacks, no tofu.
 * Drives headless Chrome over a generated harness containing every ledger
 * string plus a per-script battery of known shaping traps, and proves:
 *  1. no tofu: each string's rendered width differs from a string of U+25A1
 *     boxes of the same cluster count in the same style;
 *  2. shaping is live where the script requires it: for Bengali, a conjunct
 *     renders NARROWER than its unjoined parts laid side by side (ligature
 *     formed); for Arabic (later phases), joined text is narrower than
 *     letter-by-letter isolated forms.
 * A language app that breaks its own script is dead on arrival, so this
 * check exists before the first night ships.
 */
import { writeFileSync, rmSync } from 'node:fs'
import puppeteer from 'puppeteer-core'
import { tracks } from '../content/index'

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const BATTERY: Record<string, { stack: string; strings: string[]; conjunct?: { joined: string; parts: string[] } }> = {
  bengali: {
    stack: `'Noto Sans Bengali','Nirmala UI','Vrinda',sans-serif`,
    strings: ['অ আ ক খ গ', 'চিঠি', 'বাংলা', 'ক্ষ', 'স্কুল', 'হাত', '০১২৩৪৫৬৭৮৯'],
    conjunct: { joined: 'ক্ষ', parts: ['ক', 'ষ'] },
  },
  arabic: {
    stack: `'Traditional Arabic','Segoe UI','Arial',sans-serif`,
    strings: ['كتاب', 'المعنى', 'بسم'],
    conjunct: { joined: 'بسم', parts: ['ب', 'س', 'م'] },
  },
  hebrew: {
    stack: `'Segoe UI','David','Arial',sans-serif`,
    strings: ['שלום', 'אבג'],
  },
}

const used = new Set<string>(tracks.map((t) => t.script).filter((s) => s !== 'latin'))
/* Guards-first: with no tracks yet, prove the battery itself renders. */
if (used.size === 0) used.add('bengali')

let html = `<!doctype html><meta charset="utf-8"><body style="font-size:32px">`
const cases: { id: string; script: string; text: string }[] = []
let i = 0
for (const script of used) {
  const b = BATTERY[script]
  const strings = [...b.strings]
  for (const t of tracks) if (t.script === script) for (const e of t.ledger) strings.push(e.text)
  for (const s of new Set(strings)) {
    const id = `c${i++}`
    cases.push({ id, script, text: s })
    html += `<span id="${id}" style="font-family:${b.stack}">${s}</span><span id="${id}t" style="font-family:${b.stack}">${'□'.repeat([...s].length)}</span><br>`
  }
  if (b.conjunct) {
    html += `<span id="j-${script}" style="font-family:${b.stack}">${b.conjunct.joined}</span>`
    html += `<span id="p-${script}" style="font-family:${b.stack}">${b.conjunct.parts.join('\u200C')}</span><br>`
  }
}
writeFileSync('scripts/_shaping-harness.html', html)

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.goto('file:///' + process.cwd().replace(/\\/g, '/') + '/scripts/_shaping-harness.html')
await new Promise((r) => setTimeout(r, 400))

const problems: string[] = []
for (const c of cases) {
  const w = await page.evaluate(`(function(){var a=document.getElementById('${c.id}'),b=document.getElementById('${c.id}t');return JSON.stringify([a.getBoundingClientRect().width, b.getBoundingClientRect().width])})()`)
  const [real, tofu] = JSON.parse(w as string)
  if (real === 0) problems.push(`${c.script}: "${c.text}" rendered at zero width`)
  else if (Math.abs(real - tofu) < 0.5 && c.text.trim().length > 0)
    problems.push(`${c.script}: "${c.text}" renders exactly like tofu boxes — glyphs missing`)
}
for (const script of used) {
  const b = BATTERY[script]
  if (!b.conjunct) continue
  const w = await page.evaluate(`(function(){var j=document.getElementById('j-${script}'),p=document.getElementById('p-${script}');return j&&p?JSON.stringify([j.getBoundingClientRect().width,p.getBoundingClientRect().width]):'null'})()`)
  if (w === 'null') continue
  const [joined, parts] = JSON.parse(w as string)
  if (joined >= parts)
    problems.push(`${script}: shaping appears dead — "${b.conjunct.joined}" (${joined}px) is not narrower than its unjoined parts (${parts}px)`)
}
await browser.close()
rmSync('scripts/_shaping-harness.html')

if (problems.length) {
  console.error(`✗ check:shaping — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log(`✦ check:shaping — ${cases.length} strings render shaped, no tofu, ligatures live.`)
