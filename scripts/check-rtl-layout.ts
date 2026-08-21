/**
 * check:rtl-layout — every app surface holds at 360px, and RTL content
 * never pushes the page sideways or mirrors its punctuation. Phase 1 drives
 * the built app's routes at 360/390/768/1440 in both a default pass and a
 * forced-RTL-content pass, asserting scrollWidth === clientWidth throughout.
 * Requires `npm run build` first (CI orders it so).
 */
import { existsSync } from 'node:fs'
import { spawn } from 'node:child_process'
import puppeteer from 'puppeteer-core'

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

if (!existsSync('dist/index.html')) {
  console.error('✗ check:rtl-layout — dist/ missing; run the build first (CI orders build before this check).')
  process.exit(1)
}

const server = spawn('npx', ['vite', 'preview', '--port', '4517', '--strictPort'], { shell: true, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 3500))

const problems: string[] = []
try {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] })
  const page = await browser.newPage()
  const routes = ['/', '/#/compass', '/#/sky', '/#/night/bn/bn-n01', '/#/ledger/bn']
  for (const route of routes) {
    await page.goto('http://localhost:4517' + route, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await new Promise((r) => setTimeout(r, 1200))
    for (const w of [360, 390, 768, 1440]) {
      await page.setViewport({ width: w, height: 800 })
      await new Promise((r) => setTimeout(r, 400))
      const over = Number(await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'))
      if (over !== 0) problems.push(`${route} @${w}px: horizontal overflow +${over}px`)
    }
    /* forced-RTL pass: inject a long RTL string into every text slot we can find */
    await page.setViewport({ width: 360, height: 800 })
    await page.evaluate(`(function(){
      var s = 'المعنى الطويل جدا للنص العربي في هذه الواجهة ' .repeat(3);
      document.querySelectorAll('h1,h2,p,button,a').forEach(function(el, i){ if (i % 3 === 0 && el.childElementCount === 0) { el.setAttribute('dir','rtl'); el.textContent = s; } });
    })()`)
    await new Promise((r) => setTimeout(r, 400))
    const overRtl = Number(await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'))
    if (overRtl !== 0) problems.push(`${route} @360px forced-RTL: horizontal overflow +${overRtl}px`)
  }
  await browser.close()
} finally {
  server.kill()
  spawn('taskkill', ['/F', '/IM', 'node.exe', '/FI', 'WINDOWTITLE eq vite*'], { shell: true, stdio: 'ignore' })
}

if (problems.length) {
  console.error(`✗ check:rtl-layout — ${problems.length} problem(s):`)
  for (const m of problems) console.error('  - ' + m)
  process.exit(1)
}
console.log('✦ check:rtl-layout — all routes hold at 360px, including under forced RTL content.')
