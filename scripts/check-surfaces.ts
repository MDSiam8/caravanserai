/**
 * check:surfaces — the built app's chrome holds up under real light.
 * Drives headless Chrome across the core routes at 1440 and 360 and asserts:
 *   (a) every visible <a>/<button> label clears WCAG 4.5:1 contrast against
 *       its effective background — walking ancestors for a solid color, and
 *       pixel-sampling a screenshot when the background is a gradient or
 *       image (both sampled luminance extremes must clear the bar). When the
 *       gradient is the element's OWN background, a padding-ring of the
 *       normal screenshot is sampled; when it comes from behind (ancestor
 *       gradient, or nothing opaque anywhere), the element is visibility-
 *       hidden for a second screenshot and the FULL rect of the true
 *       backdrop is sampled — so the element's own foreground decorations
 *       (an ::after underline in the padding zone) are never mistaken for
 *       its background, while bright backdrop hotspots under the text
 *       cannot hide either;
 *   (b) the effective page background is one single color on every route
 *       (the two-blacks schism: subtly different near-blacks per route);
 *   (c) at 360, every visible button on the compass is at least 40px tall
 *       (the level picker must be tappable);
 *   (d) document.title differs on every route (useTitle is wired, not
 *       decorative).
 *
 * Requires `npm run build` first (CI orders it so). For fixture testing the
 * server spawn can be bypassed: SURFACES_BASE=http://host:port and
 * SURFACES_ROUTES=/a,/b point the same assertions at any server.
 */
import { existsSync } from 'node:fs'
import { spawn, spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 4519
const DEFAULT_ROUTES = ['/#/', '/#/compass', '/#/sky', '/#/night/bn/bn-n01', '/#/ledger/bn']

/* ── WCAG math ───────────────────────────────────────────────────────── */
export function luminance([r, g, b]: number[]): number {
  const f = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
export function contrast(a: number[], b: number[]): number {
  const la = luminance(a)
  const lb = luminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/* ── in-page collectors (STRING evaluate only) ───────────────────────── */

/** Visible a/button labels: text color, effective background (solid color by
 *  ancestor walk, or 'sample' when a gradient/image/translucency intervenes —
 *  with self:true when the element's OWN background is the trigger), and
 *  page-coordinate rect. Each collected element is tagged data-surf-i so the
 *  hide/restore pass can find it again. */
const COLLECT_CLICKABLES = `(function () {
  function parse(c) {
    var m = String(c).match(/rgba?\\(([\\d.]+),\\s*([\\d.]+),\\s*([\\d.]+)(?:,\\s*([\\d.]+))?\\)/)
    if (!m) return null
    return { rgb: [+m[1], +m[2], +m[3]], a: m[4] === undefined ? 1 : parseFloat(m[4]) }
  }
  function visible(el) {
    var r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return false
    var s = getComputedStyle(el)
    return s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity || '1') > 0.05
  }
  function effectiveBg(el) {
    var node = el
    while (node && node.nodeType === 1) {
      var s = getComputedStyle(node)
      if (s.backgroundImage && s.backgroundImage !== 'none') return { kind: 'sample', self: node === el }
      var bg = parse(s.backgroundColor)
      if (bg && bg.a >= 0.99) return { kind: 'color', rgb: bg.rgb }
      if (bg && bg.a > 0.01) return { kind: 'sample', self: node === el }
      node = node.parentElement
    }
    return { kind: 'sample', self: false }
  }
  var stale = document.querySelectorAll('[data-surf-i]')
  for (var k = 0; k < stale.length; k++) stale[k].removeAttribute('data-surf-i')
  var out = []
  var els = document.querySelectorAll('a, button')
  for (var i = 0; i < els.length; i++) {
    var el = els[i]
    if (!visible(el)) continue
    var text = (el.textContent || '').replace(/\\s+/g, ' ').trim()
    if (!text) continue
    var fg = parse(getComputedStyle(el).color)
    var r = el.getBoundingClientRect()
    el.setAttribute('data-surf-i', String(out.length))
    out.push({
      tag: el.tagName.toLowerCase(),
      text: text.slice(0, 40),
      color: fg ? fg.rgb : [0, 0, 0],
      bg: effectiveBg(el),
      rect: { x: r.x + window.scrollX, y: r.y + window.scrollY, w: r.width, h: r.height },
    })
  }
  return JSON.stringify(out)
})()`

/** Hide (visibility, layout-preserving) the elements whose true backdrop must
 *  be photographed, remembering any prior inline visibility; and the inverse. */
function hideScript(indices: number[]): string {
  return `(function () {
    var idx = ${JSON.stringify(indices)}
    for (var i = 0; i < idx.length; i++) {
      var el = document.querySelector('[data-surf-i="' + idx[i] + '"]')
      if (!el) continue
      el.setAttribute('data-surf-vis', el.style.visibility || '')
      el.style.visibility = 'hidden'
    }
    return 'ok'
  })()`
}
const RESTORE_HIDDEN = `(function () {
  var els = document.querySelectorAll('[data-surf-vis]')
  for (var i = 0; i < els.length; i++) {
    els[i].style.visibility = els[i].getAttribute('data-surf-vis')
    els[i].removeAttribute('data-surf-vis')
  }
  return 'ok'
})()`

/** Effective page background: body if opaque, else html, else null (caller
 *  falls back to a screenshot pixel). */
const PAGE_BG = `(function () {
  function parse(c) {
    var m = String(c).match(/rgba?\\(([\\d.]+),\\s*([\\d.]+),\\s*([\\d.]+)(?:,\\s*([\\d.]+))?\\)/)
    if (!m) return null
    return { rgb: [+m[1], +m[2], +m[3]], a: m[4] === undefined ? 1 : parseFloat(m[4]) }
  }
  var b = parse(getComputedStyle(document.body).backgroundColor)
  if (b && b.a >= 0.99) return JSON.stringify(b.rgb)
  var h = parse(getComputedStyle(document.documentElement).backgroundColor)
  if (h && h.a >= 0.99) return JSON.stringify(h.rgb)
  return 'null'
})()`

/** Draw a full-page screenshot onto a canvas and, for each rect, sample it —
 *  mode 'ring': a 2px-inset border ring (padding zone; used when the element's
 *  own background is what the text sits on); mode 'grid': a full-rect grid
 *  (used on the element-hidden screenshot, where every pixel is true backdrop,
 *  including the ones directly under the glyphs) — plus the page pixel at
 *  (1,1); report the 10th/90th-percentile luminance samples per rect. */
function sampleScript(
  b64: string,
  rects: { x: number; y: number; w: number; h: number; mode: 'ring' | 'grid' }[]
): string {
  return `(async function () {
    var img = new Image()
    img.src = 'data:image/png;base64,${b64}'
    await img.decode()
    var canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    var ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 0, 0)
    function lum(p) {
      function f(c) { var s = c / 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4) }
      return 0.2126 * f(p[0]) + 0.7152 * f(p[1]) + 0.0722 * f(p[2])
    }
    function px(x, y) {
      x = Math.max(0, Math.min(canvas.width - 1, Math.round(x)))
      y = Math.max(0, Math.min(canvas.height - 1, Math.round(y)))
      var d = ctx.getImageData(x, y, 1, 1).data
      return [d[0], d[1], d[2]]
    }
    var rects = ${JSON.stringify(rects)}
    var out = { corner: px(1, 1), rects: [] }
    for (var i = 0; i < rects.length; i++) {
      var r = rects[i]
      var pts = []
      var x0 = r.x + 2, x1 = r.x + r.w - 3, y0 = r.y + 2, y1 = r.y + r.h - 3
      if (r.mode === 'grid') {
        /* full 2px-inset grid over the true backdrop (the element itself was
           hidden for this screenshot); extremes are 10th/90th luminance
           percentiles so a lone star pixel cannot fail a dark-sky label */
        var cols = 15, rows = 9
        for (var gy = 0; gy <= rows; gy++) {
          for (var gx = 0; gx <= cols; gx++) {
            pts.push(px(x0 + ((x1 - x0) * gx) / cols, y0 + ((y1 - y0) * gy) / rows))
          }
        }
      } else {
        /* a 2px-inset ring, corner-trimmed 15% per edge so rounded corners and
           border pixels stay out; extremes are 10th/90th luminance percentiles
           so one stray star pixel cannot fail a transparent-background label */
        var tx = (x1 - x0) * 0.15, ty = (y1 - y0) * 0.15
        var steps = 24
        for (var s = 0; s <= steps; s++) {
          var fx = x0 + tx + ((x1 - x0 - 2 * tx) * s) / steps
          var fy = y0 + ty + ((y1 - y0 - 2 * ty) * s) / steps
          pts.push(px(fx, y0), px(fx, y1), px(x0, fy), px(x1, fy))
        }
      }
      pts.sort(function (a, b) { return lum(a) - lum(b) })
      var lo = pts[Math.floor(pts.length * 0.1)]
      var hi = pts[Math.min(pts.length - 1, Math.floor(pts.length * 0.9))]
      out.rects.push({ lo: lo, hi: hi })
    }
    return JSON.stringify(out)
  })()`
}

/* ── the guard ───────────────────────────────────────────────────────── */

export async function runSurfaceChecks(base: string, routes: string[]): Promise<string[]> {
  const problems: string[] = []
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] })
  const page = await browser.newPage()

  const titles = new Map<string, string>()
  const pageBg = new Map<string, string>()

  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await new Promise((r) => setTimeout(r, 1200))

    for (const width of [1440, 360]) {
      await page.setViewport({ width, height: 900 })
      await new Promise((r) => setTimeout(r, 500))
      /* fullPage capture relayouts the page at full-viewport height, and
         vh-clamped paddings grow with it — so on a long page every rect
         measured in the 900px layout points at the wrong pixels of the
         capture (this shifted the ledger by whole sections). Measure in
         the SAME layout the capture renders: resize the viewport to the
         page's own height first, converging twice because the resize
         itself moves vh units and grows the page. */
      for (let pass = 0; pass < 2; pass++) {
        const h = Number(await page.evaluate('document.documentElement.scrollHeight'))
        await page.setViewport({ width, height: Math.min(Math.max(h, 900), 30000) })
        await new Promise((r) => setTimeout(r, 400))
      }
      const at = `${route} @${width}px`

      const clickables = JSON.parse(String(await page.evaluate(COLLECT_CLICKABLES))) as {
        tag: string
        text: string
        color: number[]
        bg: { kind: 'color'; rgb: number[] } | { kind: 'sample'; self: boolean }
        rect: { x: number; y: number; w: number; h: number }
      }[]

      /* the normal screenshot serves self-background ring sampling and the
         corner pixel; elements lit only by the backdrop behind them get a
         second, element-hidden screenshot so their own glyphs and foreground
         decorations cannot be mistaken for background */
      const selfSample = clickables
        .map((c, i) => ({ c, i }))
        .filter(({ c }) => c.bg.kind === 'sample' && c.bg.self)
      const backSample = clickables
        .map((c, i) => ({ c, i }))
        .filter(({ c }) => c.bg.kind === 'sample' && !(c.bg as { self: boolean }).self)

      const b64 = String(await page.screenshot({ encoding: 'base64', fullPage: true }))
      const sampledSelf = JSON.parse(
        String(
          await page.evaluate(sampleScript(b64, selfSample.map(({ c }) => ({ ...c.rect, mode: 'ring' as const }))))
        )
      ) as { corner: number[]; rects: { lo: number[]; hi: number[] }[] }

      let sampledBack: { rects: { lo: number[]; hi: number[] }[] } = { rects: [] }
      if (backSample.length) {
        await page.evaluate(hideScript(backSample.map(({ i }) => i)))
        const b64hidden = String(await page.screenshot({ encoding: 'base64', fullPage: true }))
        await page.evaluate(RESTORE_HIDDEN)
        sampledBack = JSON.parse(
          String(
            await page.evaluate(
              sampleScript(b64hidden, backSample.map(({ c }) => ({ ...c.rect, mode: 'grid' as const })))
            )
          )
        ) as { corner: number[]; rects: { lo: number[]; hi: number[] }[] }
      }

      const sampleFor = new Map<number, { lo: number[]; hi: number[] }>()
      selfSample.forEach(({ i }, k) => sampleFor.set(i, sampledSelf.rects[k]))
      backSample.forEach(({ i }, k) => sampleFor.set(i, sampledBack.rects[k]))

      /* (a) contrast */
      for (let ci = 0; ci < clickables.length; ci++) {
        const c = clickables[ci]
        if (c.bg.kind === 'color') {
          const ratio = contrast(c.color, c.bg.rgb)
          if (ratio < 4.5)
            problems.push(
              `${at}: <${c.tag}> "${c.text}" contrast ${ratio.toFixed(2)}:1 against rgb(${c.bg.rgb.join(',')}) — WCAG wants 4.5:1`
            )
        } else {
          const s = sampleFor.get(ci)
          if (!s) continue
          const worst = Math.min(contrast(c.color, s.lo), contrast(c.color, s.hi))
          if (worst < 4.5)
            problems.push(
              `${at}: <${c.tag}> "${c.text}" contrast ${worst.toFixed(2)}:1 at a sampled gradient extreme (lo rgb(${s.lo.join(',')}), hi rgb(${s.hi.join(',')})) — WCAG wants 4.5:1`
            )
        }
      }

      /* (b) page background, recorded once per route at 1440 */
      if (width === 1440) {
        const solid = JSON.parse(String(await page.evaluate(PAGE_BG))) as number[] | null
        pageBg.set(route, JSON.stringify(solid ?? sampledSelf.corner))
        titles.set(route, String(await page.evaluate('document.title')))
      }

      /* (c) tap targets on the compass at 360 */
      if (width === 360 && route.includes('/compass')) {
        for (const c of clickables) {
          if (c.tag !== 'button') continue
          if (c.rect.h < 40)
            problems.push(`${at}: <button> "${c.text}" is ${Math.round(c.rect.h)}px tall — a tap target needs 40px`)
        }
      }
    }
  }

  /* (b) one color everywhere */
  const distinctBg = new Map<string, string[]>()
  for (const [route, bg] of pageBg) {
    if (!distinctBg.has(bg)) distinctBg.set(bg, [])
    distinctBg.get(bg)!.push(route)
  }
  if (distinctBg.size > 1)
    problems.push(
      `page background schism — ${distinctBg.size} different colors across routes: ` +
        [...distinctBg.entries()].map(([bg, rs]) => `${bg} on ${rs.join(', ')}`).join(' | ')
    )

  /* (d) titles differ per route */
  const byTitle = new Map<string, string[]>()
  for (const [route, title] of titles) {
    if (!byTitle.has(title)) byTitle.set(title, [])
    byTitle.get(title)!.push(route)
  }
  for (const [title, rs] of byTitle)
    if (rs.length > 1) problems.push(`document.title "${title}" is identical on ${rs.join(', ')} — every route names itself`)

  await browser.close()
  return problems
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const base = process.env.SURFACES_BASE
  const routes = process.env.SURFACES_ROUTES ? process.env.SURFACES_ROUTES.split(',') : DEFAULT_ROUTES

  let server: ReturnType<typeof spawn> | undefined
  if (!base) {
    if (!existsSync('dist/index.html')) {
      console.error('✗ check:surfaces — dist/ missing; run the build first (CI orders build before this check).')
      process.exit(1)
    }
    server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { shell: true, stdio: 'ignore' })
    await new Promise((r) => setTimeout(r, 3500))
  }

  let problems: string[] = []
  try {
    problems = await runSurfaceChecks(base ?? `http://localhost:${PORT}`, routes)
  } finally {
    if (server) {
      /* shell:true wraps the preview in cmd on Windows; kill the whole tree,
         synchronously, so process.exit cannot outrun the cleanup */
      if (process.platform === 'win32' && server.pid)
        spawnSync('taskkill', ['/F', '/T', '/PID', String(server.pid)], { shell: true, stdio: 'ignore' })
      else server.kill()
    }
  }

  if (problems.length) {
    console.error(`✗ check:surfaces — ${problems.length} problem(s):`)
    for (const m of problems) console.error('  - ' + m)
    process.exit(1)
  }
  console.log(`✦ check:surfaces — ${routes.length} routes at 1440/360: contrast holds, one night sky, tappable compass, titled rooms.`)
}
