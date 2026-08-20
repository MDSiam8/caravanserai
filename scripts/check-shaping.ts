/**
 * check:shaping — the scripts render shaped, in our font stacks, no tofu.
 * Drives headless Chrome over a generated harness containing every ledger
 * string plus a per-script battery of known shaping traps, and proves:
 *  1. no tofu: each string's rendered pixels differ from a "notdef twin" —
 *     the same string with every non-space code point replaced by a
 *     guaranteed-unmapped char (U+F0101). All unmapped chars in one style
 *     render the identical .notdef bitmap (probed: three different unmapped
 *     chars diff by 0 pixels), so tofu === twin while real glyphs diverge;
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
    const twin = [...s].map((ch) => (/\s/.test(ch) ? ch : '\u{F0101}')).join('')
    html += `<span id="${id}" style="font-family:${b.stack}">${s}</span><span id="${id}t" style="font-family:${b.stack}">${twin}</span><br>`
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
/* Tofu detection by PIXELS against the notdef twin: tofu renders the same
   .notdef glyph the twin does (bitmap-identical), real glyphs diverge. The
   earlier width heuristic false-positived on glyphs whose advance coincides
   with a box advance (র, চ, …) — caught by a builder who rightly refused to
   paper over it — and a U+25A1 pixel comparison failed the other way,
   passing genuine tofu. This is the version both probes agree on. */
for (const c of cases) {
  const verdict = await page.evaluate(`(function(){
    var a = document.getElementById('${c.id}');
    var b = document.getElementById('${c.id}t');
    var st = getComputedStyle(a);
    function draw(text){
      var cv = document.createElement('canvas');
      cv.width = 320; cv.height = 64;
      var x = cv.getContext('2d');
      x.font = '40px ' + st.fontFamily;
      x.fillStyle = '#000';
      x.textBaseline = 'middle';
      x.fillText(text, 4, 32);
      return x.getImageData(0, 0, 320, 64).data;
    }
    var A = draw(a.textContent), B = draw(b.textContent);
    var inkA = 0, diff = 0;
    for (var i = 3; i < A.length; i += 4) {
      if (A[i] > 16) inkA++;
      if (Math.abs(A[i] - B[i]) > 16) diff++;
    }
    return JSON.stringify({ inkA: inkA, diff: diff, w: a.getBoundingClientRect().width });
  })()`)
  const { inkA, diff, w } = JSON.parse(verdict as string)
  if (w === 0 || inkA === 0) problems.push(`${c.script}: "${c.text}" rendered no ink at all`)
  else if (diff < Math.max(24, inkA * 0.05))
    problems.push(`${c.script}: "${c.text}" renders pixel-identical to tofu boxes — glyphs missing (ink ${inkA}, diff ${diff})`)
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
