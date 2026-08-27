/**
 * The Scribe's Road scene — the desert night ported from the design source
 * (SiamAcademy/experiments/caravanserai/c-scribe.html, Schema F).
 *
 * One idea, kept intact: the scribe reads the road by the letters in the sky.
 * The four scripts stand overhead as letterform constellations, a caravan
 * crosses layered dunes toward the warm windows of the serai, and the
 * illuminated page below sits in one warm pool of lamplight under a cold sky.
 *
 * Instance-scoped (no module globals) so React can mount and unmount it.
 * Honors prefers-reduced-motion: the caravan stands resting, loops stop,
 * and lit letters simply appear lit, no travel.
 */

export interface SceneTrackSpec {
  id: string
  langName: string
  roadName: string
  skyGlyph: string
  family: string
  mult: number
}

export const SCENE_TRACKS: SceneTrackSpec[] = [
  { id: 'bn', langName: 'Bangla', roadName: 'The Letter Home', skyGlyph: 'অ', family: '"Noto Sans Bengali","Nirmala UI",sans-serif', mult: 1.0 },
  { id: 'ar', langName: 'Arabic', roadName: 'The Meaning Bridge', skyGlyph: 'المعنى', family: '"Traditional Arabic","Segoe UI",sans-serif', mult: 0.62 },
  { id: 'he', langName: 'Hebrew', roadName: 'The Twenty-Two', skyGlyph: 'א', family: '"Segoe UI","David",sans-serif', mult: 0.98 },
  { id: 'tr', langName: 'Turkish', roadName: 'The Harmony Road', skyGlyph: 'ı İ', family: '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif', mult: 0.9 },
]

export interface ScribeSceneOptions {
  host: HTMLElement
  canvas: HTMLCanvasElement
  /** The manuscript element, for the lamp's pool of warm light. */
  manuscript: HTMLElement
  /** Track ids whose constellation burns gold (earned light only). */
  lit: string[]
}

export interface ScribeSceneHandle {
  destroy: () => void
}

interface Layer {
  c: HTMLCanvasElement
  ridge: Float32Array
  padX: number
  padY: number
  shift: number
  w: number
  h: number
}

interface ConstBake {
  cx: number
  cy: number
  dx: number
  dy: number
  gw: number
  gh: number
  fs: number
  norm: HTMLCanvasElement
  litc: HTMLCanvasElement
  twinkles: { x: number; y: number; sp: number; ph: number }[]
  lit: boolean
}

function mulberry(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const LCFG = [
  { base: 0.6, amp: 18, cycles: 5.4, shift: 12, top: '#243659', bot: '#131e38', lit: 0.22, crest: 0.16, grain: 700, sheen: 0.11, seed: 11 },
  { base: 0.665, amp: 28, cycles: 4.2, shift: 18, top: '#1d2c4c', bot: '#101a30', lit: 0.27, crest: 0.21, grain: 1400, sheen: 0.1, seed: 23 },
  { base: 0.74, amp: 38, cycles: 3.2, shift: 25, top: '#17223e', bot: '#0c1426', lit: 0.31, crest: 0.27, grain: 2300, sheen: 0.09, seed: 37 },
  { base: 0.828, amp: 44, cycles: 2.4, shift: 33, top: '#101a30', bot: '#070d1a', lit: 0.35, crest: 0.34, grain: 3600, sheen: 0.07, seed: 49 },
  { base: 0.965, amp: 56, cycles: 1.7, shift: 45, top: '#0a1120', bot: '#03060d', lit: 0.38, crest: 0.42, grain: 5800, sheen: 0.05, seed: 61 },
]
const SERAI_LAYER = 2
const CARAVAN_LAYER = 3

export function mountScribeScene(opts: ScribeSceneOptions): ScribeSceneHandle {
  const { host, canvas, manuscript } = opts
  const sctx = canvas.getContext('2d')
  if (!sctx) return { destroy: () => undefined }

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)')
  let reduced = RM.matches
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5)

  /* One unified parallax shift for the whole static composite. */
  const USHIFT = 10
  const SPADX = 12
  const SPADY = 6

  let W = 0
  let H = 0
  let SCH = 0
  let msRect = { x: 0, y: 0, w: 0 }
  let sky: { c: HTMLCanvasElement; padX: number; padY: number; shift: number } | null = null
  let layers: Layer[] = []
  let twinkles: { x: number; y: number; r: number; a: number; sp: number; ph: number }[] = []
  let flares: { x: number; y: number; r: number; f: number; sp: number; ph: number }[] = []
  let meteor: { x: number; y: number; vx: number; vy: number; t0: number; life: number } | null = null
  let nextMeteor = 8
  let caravan: { kind: string; x: number; ph: number }[] = []
  let particles: { l: number; x: number; sp: number; ph: number; life: number; t0: number }[] = []
  let serai: { x: number; y: number } | null = null
  const CONST: Record<string, ConstBake> = {}
  const litSet = new Set(opts.lit)
  let px = 0
  let py = 0
  let tx = 0
  let ty = 0
  let T = 0
  let lastTs = 0
  let acc = 0
  let raf = 0
  let running = false
  let hidden = document.hidden
  let offscreen = false
  let destroyed = false
  let staticC: HTMLCanvasElement | null = null
  let hostLeft = 0
  let hostTop = 0
  let hostW = 1
  let hostH = 1

  function cacheHostRect(): void {
    const r = host.getBoundingClientRect()
    hostLeft = r.left + window.scrollX
    hostTop = r.top + window.scrollY
    hostW = r.width || 1
    hostH = r.height || 1
  }

  function makeRidge(w: number, base: number, amp: number, cycles: number, rnd: () => number): Float32Array {
    const p1 = rnd() * 6.283
    const p2 = rnd() * 6.283
    const p3 = rnd() * 6.283
    const f1 = (cycles * 6.283) / w
    const f2 = f1 * 2.17
    const f3 = f1 * 4.31
    const a = new Float32Array(w)
    for (let x = 0; x < w; x++) {
      const t1 = x * f1 + p1
      const t2 = x * f2 + p2
      const t3 = x * f3 + p3
      const s = 0.6 * Math.sin(t1 + 0.9 * Math.sin(t1)) + 0.28 * Math.sin(t2 + 0.7 * Math.sin(t2)) + 0.12 * Math.sin(t3)
      a[x] = base - s * amp
    }
    return a
  }

  function drawStarDot(g: CanvasRenderingContext2D, x: number, y: number, r: number, a: number): void {
    g.fillStyle = 'rgba(230,238,255,' + a.toFixed(3) + ')'
    g.beginPath()
    g.arc(x, y, r, 0, 6.283)
    g.fill()
  }

  function drawFlare(g: CanvasRenderingContext2D, x: number, y: number, r: number, f: number, a: number, warm: boolean): void {
    const col = warm ? '255,230,190' : '220,232,255'
    g.fillStyle = 'rgba(' + (warm ? '255,236,204' : '230,238,255') + ',' + a.toFixed(3) + ')'
    g.beginPath()
    g.arc(x, y, r, 0, 6.283)
    g.fill()
    const lg = g.createLinearGradient(x - f, y, x + f, y)
    lg.addColorStop(0, 'rgba(' + col + ',0)')
    lg.addColorStop(0.5, 'rgba(' + col + ',' + (a * 0.65).toFixed(3) + ')')
    lg.addColorStop(1, 'rgba(' + col + ',0)')
    g.strokeStyle = lg
    g.lineWidth = 1
    g.beginPath()
    g.moveTo(x - f, y)
    g.lineTo(x + f, y)
    g.stroke()
    const vg = g.createLinearGradient(x, y - f, x, y + f)
    vg.addColorStop(0, 'rgba(' + col + ',0)')
    vg.addColorStop(0.5, 'rgba(' + col + ',' + (a * 0.65).toFixed(3) + ')')
    vg.addColorStop(1, 'rgba(' + col + ',0)')
    g.strokeStyle = vg
    g.beginPath()
    g.moveTo(x, y - f)
    g.lineTo(x, y + f)
    g.stroke()
  }

  function buildSky(): void {
    const padX = 10
    const padY = 8
    const w = W + padX * 2
    const h = SCH + padY * 2
    const c = document.createElement('canvas')
    c.width = Math.ceil(w * DPR)
    c.height = Math.ceil(h * DPR)
    const g = c.getContext('2d')
    if (!g) return
    g.scale(DPR, DPR)
    const rnd = mulberry(5)

    const grad = g.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, '#03040c')
    grad.addColorStop(0.45, '#091026')
    grad.addColorStop(0.72, '#101c38')
    grad.addColorStop(1, '#1a2b4f')
    g.fillStyle = grad
    g.fillRect(0, 0, w, h)

    /* the Milky Way, pouring down toward the serai */
    const bx0 = -0.05 * w
    const by0 = 0.04 * h
    const bx1 = 1.06 * w
    const by1 = 0.94 * h
    const ang = Math.atan2(by1 - by0, bx1 - bx0)
    const len = Math.hypot(bx1 - bx0, by1 - by0)
    g.save()
    g.translate(bx0, by0)
    g.rotate(ang)
    let i: number, u: number, v: number, r: number
    const bandGlow = g.createLinearGradient(0, -95, 0, 95)
    bandGlow.addColorStop(0, 'rgba(150,165,255,0)')
    bandGlow.addColorStop(0.5, 'rgba(165,180,255,0.075)')
    bandGlow.addColorStop(1, 'rgba(150,165,255,0)')
    g.fillStyle = bandGlow
    g.fillRect(-40, -95, len + 80, 190)
    for (i = 0; i < 30; i++) {
      u = rnd() * len
      v = (rnd() + rnd() - 1) * 52
      r = 55 + rnd() * 120
      const neb = g.createRadialGradient(u, v, 0, u, v, r)
      const hueA = 0.05 + rnd() * 0.05
      neb.addColorStop(0, 'rgba(' + (160 + ((rnd() * 35) | 0)) + ',' + (168 + ((rnd() * 28) | 0)) + ',255,' + hueA.toFixed(3) + ')')
      neb.addColorStop(1, 'rgba(150,160,255,0)')
      g.fillStyle = neb
      g.beginPath()
      g.arc(u, v, r, 0, 6.283)
      g.fill()
    }
    for (i = 0; i < 6400; i++) {
      u = rnd() * len
      const g1 = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd())
      v = g1 * 56
      const a2 = 0.1 + rnd() * rnd() * 0.75
      const sz = 0.4 + rnd() * 1.0
      g.fillStyle = 'rgba(' + (210 + ((rnd() * 45) | 0)) + ',' + (218 + ((rnd() * 32) | 0)) + ',255,' + a2.toFixed(3) + ')'
      g.fillRect(u, v, sz, sz)
    }
    for (i = 0; i < 2400; i++) {
      u = len * (0.26 + rnd() * 0.5)
      const g2 = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd())
      v = g2 * 26
      g.fillStyle = 'rgba(' + (222 + ((rnd() * 33) | 0)) + ',' + (228 + ((rnd() * 24) | 0)) + ',255,' + (0.16 + rnd() * rnd() * 0.7).toFixed(3) + ')'
      g.fillRect(u, v, 0.5 + rnd() * 1.0, 0.5 + rnd() * 1.0)
    }
    for (i = 0; i < 12; i++) {
      u = len * (0.24 + rnd() * 0.54)
      v = -10 + (rnd() - 0.5) * 18
      r = 35 + rnd() * 70
      const dust = g.createRadialGradient(u, v, 0, u, v, r)
      dust.addColorStop(0, 'rgba(4,6,15,0.16)')
      dust.addColorStop(1, 'rgba(4,6,15,0)')
      g.fillStyle = dust
      g.beginPath()
      g.arc(u, v, r, 0, 6.283)
      g.fill()
    }
    g.restore()

    /* horizon airglow */
    const air = g.createLinearGradient(0, h * 0.5, 0, h)
    air.addColorStop(0, 'rgba(110,145,215,0)')
    air.addColorStop(0.72, 'rgba(115,150,220,0.07)')
    air.addColorStop(1, 'rgba(130,165,235,0.15)')
    g.fillStyle = air
    g.fillRect(0, h * 0.5, w, h * 0.5)

    /* field stars */
    for (i = 0; i < 620; i++) {
      const x = rnd() * w
      const y = rnd() * h * 0.96
      const cls = rnd()
      let alpha: number, size: number
      if (cls < 0.72) {
        size = 0.5 + rnd() * 0.5
        alpha = 0.18 + rnd() * 0.25
      } else if (cls < 0.94) {
        size = 0.9 + rnd() * 0.5
        alpha = 0.4 + rnd() * 0.3
      } else {
        size = 1.3 + rnd() * 0.7
        alpha = 0.7 + rnd() * 0.3
      }
      g.fillStyle = 'rgba(' + (220 + ((rnd() * 35) | 0)) + ',' + (228 + ((rnd() * 27) | 0)) + ',255,' + alpha.toFixed(3) + ')'
      g.beginPath()
      g.arc(x, y, size, 0, 6.283)
      g.fill()
    }

    /* live twinkles and flares (baked when reduced) */
    twinkles = []
    flares = []
    const rnd2 = mulberry(99)
    for (i = 0; i < 40; i++) {
      twinkles.push({ x: rnd2() * w, y: rnd2() * h * 0.85, r: 0.8 + rnd2() * 1.1, a: 0.5 + rnd2() * 0.5, sp: 0.6 + rnd2() * 1.6, ph: rnd2() * 6.283 })
    }
    for (i = 0; i < 4; i++) {
      flares.push({ x: 0.08 * w + rnd2() * 0.84 * w, y: 0.06 * h + rnd2() * 0.5 * h, r: 1.6 + rnd2() * 0.8, f: 9 + rnd2() * 10, sp: 0.3 + rnd2() * 0.5, ph: rnd2() * 6.283 })
    }
    if (reduced) {
      for (const tw of twinkles) drawStarDot(g, tw.x, tw.y, tw.r, tw.a * 0.8)
      for (const fl of flares) drawFlare(g, fl.x, fl.y, fl.r, fl.f, 0.85, false)
    }

    /* the crescent moon: small, high, out of the letters' way — and now
       also below the road line, which floats over the top of the scene */
    const narrow = W < 760
    const mx = narrow ? 0.5 * w : 0.055 * w
    const my = narrow ? 0.085 * h : 0.17 * h
    const mr = narrow ? 13 : 17
    const halo = g.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 6)
    halo.addColorStop(0, 'rgba(190,210,255,0.20)')
    halo.addColorStop(0.35, 'rgba(170,195,255,0.07)')
    halo.addColorStop(1, 'rgba(160,185,255,0)')
    g.fillStyle = halo
    g.beginPath()
    g.arc(mx, my, mr * 6, 0, 6.283)
    g.fill()
    g.fillStyle = 'rgba(120,140,190,0.10)'
    g.beginPath()
    g.arc(mx, my, mr, 0, 6.283)
    g.fill()
    g.save()
    g.beginPath()
    g.arc(mx, my, mr, 0, 6.283)
    g.clip()
    g.fillStyle = '#e8efff'
    g.beginPath()
    g.arc(mx, my, mr, 0, 6.283)
    g.fill()
    g.fillStyle = '#0a1124'
    g.beginPath()
    g.arc(mx + mr * 0.42, my - mr * 0.18, mr * 0.94, 0, 6.283)
    g.fill()
    g.restore()

    sky = { c, padX, padY, shift: 7 }
  }

  /* ---------- the letterform constellations ---------- */
  function sampleMask(mask1x: HTMLCanvasElement, gw: number, gh: number, count: number, minDist: number, rnd: () => number) {
    const g = mask1x.getContext('2d', { willReadFrequently: true })
    const pts: [number, number][] = []
    if (g) {
      const data = g.getImageData(0, 0, gw, gh).data
      for (let y = 0; y < gh; y += 3) {
        for (let x = 0; x < gw; x += 3) {
          if (data[(y * gw + x) * 4 + 3] > 120) pts.push([x, y])
        }
      }
    }
    for (let i = pts.length - 1; i > 0; i--) {
      const j = (rnd() * (i + 1)) | 0
      const t = pts[i]
      pts[i] = pts[j]
      pts[j] = t
    }
    const out: [number, number][] = []
    const md2 = minDist * minDist
    for (let i = 0; i < pts.length && out.length < count; i++) {
      let ok = true
      for (const o of out) {
        const dx = pts[i][0] - o[0]
        const dy = pts[i][1] - o[1]
        if (dx * dx + dy * dy < md2) {
          ok = false
          break
        }
      }
      if (ok) out.push(pts[i])
    }
    return { anchors: out, all: pts }
  }

  function bakeGlyphCanvas(
    t: SceneTrackSpec,
    fs: number,
    gw: number,
    gh: number,
    gx: number,
    gy: number,
    samples: { anchors: [number, number][] },
    lit: boolean,
    rnd: () => number,
    oneLine: boolean
  ): HTMLCanvasElement {
    const c = document.createElement('canvas')
    c.width = Math.ceil(gw * DPR)
    c.height = Math.ceil(gh * DPR)
    const g = c.getContext('2d')
    if (!g) return c
    g.scale(DPR, DPR)
    const font = '700 ' + fs + 'px ' + t.family

    const maskD = document.createElement('canvas')
    maskD.width = c.width
    maskD.height = c.height
    const mg = maskD.getContext('2d')
    if (mg) {
      mg.scale(DPR, DPR)
      mg.font = font
      mg.textAlign = 'center'
      mg.textBaseline = 'middle'
      mg.fillStyle = '#fff'
      mg.fillText(t.skyGlyph, gx, gy)
    }

    const starsC = document.createElement('canvas')
    starsC.width = c.width
    starsC.height = c.height
    const sg = starsC.getContext('2d')
    if (sg) {
      sg.scale(DPR, DPR)
      const n = Math.round((gw * gh) / (lit ? 26 : 42))
      for (let i = 0; i < n; i++) {
        const x = rnd() * gw
        const y = rnd() * gh
        const a = lit ? 0.35 + rnd() * 0.65 : 0.2 + rnd() * 0.6
        const warm = lit && rnd() < 0.4
        sg.fillStyle = warm
          ? 'rgba(255,' + (216 + ((rnd() * 24) | 0)) + ',' + (160 + ((rnd() * 40) | 0)) + ',' + a.toFixed(3) + ')'
          : 'rgba(' + (214 + ((rnd() * 40) | 0)) + ',' + (222 + ((rnd() * 30) | 0)) + ',255,' + a.toFixed(3) + ')'
        sg.fillRect(x, y, 0.6 + rnd() * 1.2, 0.6 + rnd() * 1.2)
      }
      const neb = sg.createRadialGradient(gx, gy, 2, gx, gy, fs * 0.75)
      neb.addColorStop(0, lit ? 'rgba(255,214,150,0.22)' : 'rgba(150,170,255,0.16)')
      neb.addColorStop(1, 'rgba(150,160,255,0)')
      sg.fillStyle = neb
      sg.fillRect(0, 0, gw, gh)
      sg.globalCompositeOperation = 'destination-in'
      sg.setTransform(1, 0, 0, 1, 0, 0)
      sg.drawImage(maskD, 0, 0)
    }

    g.font = font
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.strokeStyle = lit ? 'rgba(255,224,170,0.55)' : 'rgba(165,190,250,0.30)'
    g.lineWidth = lit ? 1.4 : 1
    g.strokeText(t.skyGlyph, gx, gy)
    g.drawImage(starsC, 0, 0, gw, gh)

    for (const p of samples.anchors) {
      if (lit) drawFlare(g, p[0], p[1], 1.9, 8, 0.95, true)
      else drawFlare(g, p[0], p[1], 1.3, 5, 0.7, false)
    }

    /* the engraved name beneath */
    const ly = gy + fs * 0.78 + 18
    g.textAlign = 'center'
    g.textBaseline = 'alphabetic'
    g.font = '600 15px "Segoe UI", system-ui, sans-serif'
    g.fillStyle = 'rgba(4,7,15,0.8)'
    g.fillText(t.langName.toUpperCase(), gx + 1, ly + 1)
    g.fillStyle = lit ? 'rgba(255,217,160,0.92)' : 'rgba(158,175,215,0.85)'
    g.fillText(t.langName.toUpperCase(), gx, ly)
    if (!oneLine) {
      g.font = 'italic 16px Georgia, "Iowan Old Style", serif'
      g.fillStyle = 'rgba(4,7,15,0.8)'
      g.fillText(t.roadName, gx + 1, ly + 22)
      g.fillStyle = lit ? 'rgba(255,229,185,0.95)' : 'rgba(196,209,240,0.9)'
      g.fillText(t.roadName, gx, ly + 22)
    }
    return c
  }

  /** Metric signature of the glyph faces: if fonts.ready lands and none of
   *  the measured widths moved, the first bake was already right and the
   *  rebuild (8 glyph bakes + mask readbacks) is skipped entirely. */
  function glyphMetricsSig(): string {
    const g = document.createElement('canvas').getContext('2d')
    if (!g) return ''
    return SCENE_TRACKS.map((t) => {
      g.font = '700 64px ' + t.family
      const m = g.measureText(t.skyGlyph)
      return [m.width, m.actualBoundingBoxAscent, m.actualBoundingBoxDescent].map((v) => Math.round(v * 4)).join(':')
    }).join(',')
  }
  let constSig = ''

  function buildConstellations(): void {
    constSig = glyphMetricsSig()
    const wide = W >= 760
    const S = wide ? Math.max(92, Math.min(W * 0.105, 160)) : Math.max(54, Math.min(W * 0.155, 84))
    const pos: Record<string, [number, number]> = wide
      ? { bn: [0.135, 0.29], ar: [0.4, 0.185], he: [0.635, 0.28], tr: [0.865, 0.2] }
      : { bn: [0.25, 0.175], ar: [0.745, 0.165], he: [0.25, 0.415], tr: [0.75, 0.405] }
    SCENE_TRACKS.forEach((t, idx) => {
      const fs = Math.round(S * t.mult)
      const meas = document.createElement('canvas').getContext('2d')
      if (!meas) return
      meas.font = '700 ' + fs + 'px ' + t.family
      const tw = Math.ceil(meas.measureText(t.skyGlyph).width)
      const gw = Math.max(tw + 90, wide ? 190 : 130)
      const gh = Math.ceil(fs * 1.6) + (wide ? 74 : 50)
      const gx = gw / 2
      const gy = Math.round(fs * 0.78)
      const rnd = mulberry(211 + idx * 37)

      const mask1x = document.createElement('canvas')
      mask1x.width = gw
      mask1x.height = gh
      /* first getContext call decides the backing: keep this throwaway mask
         CPU-backed so sampleMask's getImageData readback is cheap */
      const m1 = mask1x.getContext('2d', { willReadFrequently: true })
      if (m1) {
        m1.font = '700 ' + fs + 'px ' + t.family
        m1.textAlign = 'center'
        m1.textBaseline = 'middle'
        m1.fillStyle = '#fff'
        m1.fillText(t.skyGlyph, gx, gy)
      }
      const samples = sampleMask(mask1x, gw, gh, 13, fs * 0.24, rnd)

      const cx = pos[t.id][0] * W
      const cy = pos[t.id][1] * SCH
      const dx = cx - gw / 2
      const dy = cy - gy
      const twk: { x: number; y: number; sp: number; ph: number }[] = []
      for (let i = 0; i < Math.min(6, samples.all.length); i++) {
        const p = samples.all[(rnd() * samples.all.length) | 0]
        twk.push({ x: dx + p[0], y: dy + p[1], sp: 0.8 + rnd() * 1.6, ph: rnd() * 6.283 })
      }
      CONST[t.id] = {
        cx,
        cy,
        dx,
        dy,
        gw,
        gh,
        fs,
        norm: bakeGlyphCanvas(t, fs, gw, gh, gx, gy, samples, false, mulberry(400 + idx * 7), !wide),
        litc: bakeGlyphCanvas(t, fs, gw, gh, gx, gy, samples, true, mulberry(500 + idx * 7), !wide),
        twinkles: twk,
        lit: litSet.has(t.id),
      }
    })
  }

  /** The static part (halos + glyph images), baked once into the composite. */
  function bakeConstellationsInto(g: CanvasRenderingContext2D, ox: number, oy: number): void {
    for (const spec of SCENE_TRACKS) {
      const c = CONST[spec.id]
      if (!c) continue
      const x = ox + c.dx
      const y = oy + c.dy
      const hx = ox + c.cx
      const hy = oy + c.cy
      const hal = g.createRadialGradient(hx, hy, c.fs * 0.12, hx, hy, c.fs * 1.25)
      hal.addColorStop(0, 'rgba(145,168,238,0.055)')
      hal.addColorStop(1, 'rgba(140,160,255,0)')
      g.fillStyle = hal
      g.beginPath()
      g.arc(hx, hy, c.fs * 1.25, 0, 6.283)
      g.fill()
      if (c.lit) {
        const whal = g.createRadialGradient(hx, hy, c.fs * 0.12, hx, hy, c.fs * 1.35)
        whal.addColorStop(0, 'rgba(255,206,140,0.10)')
        whal.addColorStop(1, 'rgba(255,190,110,0)')
        g.fillStyle = whal
        g.beginPath()
        g.arc(hx, hy, c.fs * 1.35, 0, 6.283)
        g.fill()
      }
      g.drawImage(c.norm, x, y, c.gw, c.gh)
      if (c.lit) g.drawImage(c.litc, x, y, c.gw, c.gh)
    }
  }

  /** The live part: only the handful of twinkling anchor stars. */
  function drawConstTwinkles(g: CanvasRenderingContext2D, t: number, ox: number, oy: number): void {
    if (reduced) return
    for (const spec of SCENE_TRACKS) {
      const c = CONST[spec.id]
      if (!c) continue
      for (const tw of c.twinkles) {
        const al = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * tw.sp + tw.ph))
        drawStarDot(g, ox + tw.x, oy + tw.y, 1.0, al * (c.lit ? 1 : 0.8))
      }
    }
  }

  /* ---------- dunes ---------- */
  function buildLayer(idx: number): void {
    const cfg = LCFG[idx]
    const amp = cfg.amp * Math.min(1, W / 1200)
    const padX = cfg.shift + 12
    const padY = Math.ceil(cfg.shift * 0.45) + 6
    const w = W + padX * 2
    const h = H + padY * 2
    const c = document.createElement('canvas')
    c.width = Math.ceil(w * DPR)
    c.height = Math.ceil(h * DPR)
    const g = c.getContext('2d')
    if (!g) return
    g.scale(DPR, DPR)
    const rnd = mulberry(cfg.seed)
    const ridge = makeRidge(w, cfg.base * SCH, amp, cfg.cycles, rnd)
    let x: number, y: number

    const top = Math.max(0, cfg.base * SCH - amp - 4)
    const grad = g.createLinearGradient(0, top, 0, Math.min(h, SCH * 1.25))
    grad.addColorStop(0, cfg.top)
    grad.addColorStop(1, cfg.bot)
    g.fillStyle = grad
    g.beginPath()
    g.moveTo(0, ridge[0])
    for (x = 1; x < w; x++) g.lineTo(x, ridge[x])
    g.lineTo(w, h)
    g.lineTo(0, h)
    g.closePath()
    g.fill()

    const depth = 30 + amp * 1.4
    for (x = 2; x < w; x += 2) {
      const slope = (ridge[x] - ridge[x - 2]) / 2
      if (slope < -0.015) {
        const lit = Math.min(1, -slope * 2.4) * cfg.lit
        const lg2 = g.createLinearGradient(0, ridge[x], 0, ridge[x] + depth)
        lg2.addColorStop(0, 'rgba(158,180,235,' + lit.toFixed(3) + ')')
        lg2.addColorStop(1, 'rgba(158,180,235,0)')
        g.fillStyle = lg2
        g.fillRect(x - 2, ridge[x] - 0.5, 2.2, depth)
      }
    }
    for (x = 4; x < w; x += 3) {
      const sl = (ridge[x] - ridge[x - 3]) / 3
      const la = cfg.crest * (0.35 + Math.min(1, Math.max(0, -sl * 3)))
      g.strokeStyle = 'rgba(190,208,255,' + la.toFixed(3) + ')'
      g.lineWidth = 0.9
      g.beginPath()
      g.moveTo(x - 3, ridge[x - 3])
      g.lineTo(x, ridge[x])
      g.stroke()
    }

    g.save()
    g.beginPath()
    g.moveTo(0, ridge[0])
    for (x = 1; x < w; x++) g.lineTo(x, ridge[x])
    g.lineTo(w, h)
    g.lineTo(0, h)
    g.closePath()
    g.clip()
    const mx2 = 0.12 * w
    const my2 = cfg.base * SCH - amp * 0.4
    const sheen = g.createRadialGradient(mx2, my2, 10, mx2, my2, 0.55 * w)
    sheen.addColorStop(0, 'rgba(150,175,235,' + cfg.sheen.toFixed(3) + ')')
    sheen.addColorStop(0.5, 'rgba(140,165,225,' + (cfg.sheen * 0.45).toFixed(3) + ')')
    sheen.addColorStop(1, 'rgba(130,155,215,0)')
    g.fillStyle = sheen
    g.fillRect(0, 0, w, h)
    g.restore()

    for (let i = 0; i < cfg.grain; i++) {
      x = (rnd() * w) | 0
      const d = rnd() * rnd() * (depth * 2.2)
      y = ridge[x] + 1 + d
      if (y > h) continue
      const sl2 = x > 2 ? (ridge[x] - ridge[x - 2]) / 2 : 0
      const bright = sl2 < -0.02 ? 0.1 : 0.045
      g.fillStyle =
        rnd() < 0.75 ? 'rgba(185,200,240,' + (bright * (0.4 + rnd())).toFixed(3) + ')' : 'rgba(6,10,20,' + (0.1 * (0.4 + rnd())).toFixed(3) + ')'
      g.fillRect(x, y, 1, 1)
    }

    if (idx >= 2) {
      let lastPeak = -999
      for (x = 20; x < w - 70; x++) {
        if (x - lastPeak < 170) continue
        if (ridge[x] < ridge[x - 9] && ridge[x] <= ridge[x + 9] && rnd() < 0.5) {
          lastPeak = x
          const wl = 34 + rnd() * 46
          const lift = 5 + rnd() * 7
          const wg = g.createLinearGradient(x, 0, x + wl, 0)
          wg.addColorStop(0, 'rgba(195,210,248,' + (0.1 + idx * 0.015).toFixed(3) + ')')
          wg.addColorStop(1, 'rgba(195,210,248,0)')
          g.strokeStyle = wg
          g.lineCap = 'round'
          g.lineWidth = 2.2
          g.beginPath()
          g.moveTo(x, ridge[x] - 0.5)
          g.quadraticCurveTo(x + wl * 0.45, ridge[x] - lift * 0.8, x + wl, ridge[x] - lift)
          g.stroke()
          g.lineWidth = 1
          g.beginPath()
          g.moveTo(x + 4, ridge[x + 4])
          g.quadraticCurveTo(x + wl * 0.5, ridge[x] - lift * 0.4, x + wl * 0.85, ridge[x] - lift * 0.55)
          g.stroke()
        }
      }
    }

    layers[idx] = { c, ridge, padX, padY, shift: cfg.shift, w, h }

    if (idx === SERAI_LAYER) {
      const sx = Math.round(0.72 * w)
      let best = sx
      for (x = sx - 80; x < sx + 80; x++) {
        if (x > 1 && x < w - 1 && ridge[x] < ridge[best]) best = x
      }
      serai = { x: best, y: ridge[best] }
    }
  }

  /* ---------- the caravanserai's warm windows ---------- */
  /** Static base: glow, lamplight pool, silhouette, doorway. Baked once. */
  function drawSeraiBase(g: CanvasRenderingContext2D): void {
    if (!serai) return
    const x = serai.x
    const y = serai.y
    const warm = reduced ? 0.62 : 0.92
    const gl = g.createRadialGradient(x, y - 14, 5, x, y - 14, 200)
    gl.addColorStop(0, 'rgba(255,170,80,' + (0.3 * warm).toFixed(3) + ')')
    gl.addColorStop(0.35, 'rgba(255,152,62,' + (0.11 * warm).toFixed(3) + ')')
    gl.addColorStop(1, 'rgba(255,140,50,0)')
    g.fillStyle = gl
    g.fillRect(x - 205, y - 215, 410, 265)
    const pool = g.createRadialGradient(x, y + 5, 2, x, y + 5, 92)
    pool.addColorStop(0, 'rgba(255,172,86,' + (0.22 * warm).toFixed(3) + ')')
    pool.addColorStop(1, 'rgba(255,150,60,0)')
    g.save()
    g.translate(x, y + 5)
    g.scale(1, 0.3)
    g.fillStyle = pool
    g.beginPath()
    g.arc(0, 0, 92, 0, 6.283)
    g.fill()
    g.restore()
    g.save()
    g.translate(x, y)
    g.scale(1.3, 1.3)
    g.fillStyle = '#040810'
    g.fillRect(-34, -15, 68, 16)
    g.fillRect(-36, -27, 9, 28)
    g.beginPath()
    g.arc(-31.5, -27, 4.5, 3.1416, 0)
    g.fill()
    g.fillRect(-32.3, -32.5, 1.6, 6)
    g.beginPath()
    g.arc(12, -15, 13, 3.1416, 0)
    g.fill()
    g.fillRect(30, -20, 4, 21)
    g.fillStyle = 'rgba(255,178,94,' + (0.9 * warm).toFixed(3) + ')'
    g.beginPath()
    g.moveTo(-8, 1)
    g.lineTo(-8, -6)
    g.arc(-4.5, -6, 3.5, 3.1416, 0)
    g.lineTo(-1, 1)
    g.closePath()
    g.fill()
    g.restore()
  }

  /** Live part: only the three flickering windows, cheap fillRects. */
  function drawSeraiWindows(g: CanvasRenderingContext2D, t: number): void {
    if (!serai) return
    const warm = reduced ? 0.62 : 0.92 + 0.08 * Math.sin(t * 2.4)
    g.save()
    g.translate(serai.x, serai.y)
    g.scale(1.3, 1.3)
    let wf = 0.75 * warm * (reduced ? 1 : 0.9 + 0.1 * Math.sin(t * 3.1))
    g.fillStyle = 'rgba(255,190,110,' + wf.toFixed(3) + ')'
    g.fillRect(-24, -10, 2.4, 3.4)
    wf = 0.75 * warm * (reduced ? 1 : 0.9 + 0.1 * Math.sin(t * 2.7 + 2))
    g.fillStyle = 'rgba(255,190,110,' + wf.toFixed(3) + ')'
    g.fillRect(18, -9, 2.4, 3.2)
    wf = 0.65 * warm * (reduced ? 1 : 0.9 + 0.1 * Math.sin(t * 3.6 + 4))
    g.fillStyle = 'rgba(255,190,110,' + wf.toFixed(3) + ')'
    g.fillRect(-33.5, -23, 2, 2.6)
    g.restore()
  }

  /* ---------- the caravan ---------- */
  function buildCaravan(): void {
    caravan = []
    const L = layers[CARAVAN_LAYER]
    const kinds = ['lead', 'camel', 'camel', 'walker', 'camel', 'camelL', 'walker', 'camel']
    const gaps = [0, 40, 34, 30, 42, 34, 30, 38]
    const rnd = mulberry(7)
    let x = 0.5 * L.w
    for (let i = 0; i < kinds.length; i++) {
      x -= gaps[i]
      caravan.push({ kind: kinds[i], x, ph: rnd() * 6.283 })
    }
  }

  function ridgeAt(L: Layer, x: number): number {
    const xi = Math.max(0, Math.min(L.w - 1, Math.round(x)))
    return L.ridge[xi]
  }

  function drawCamel(g: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, u: { kind: string; ph: number }, still: boolean): void {
    const swing = still ? 0 : Math.sin(t * 2.1 + u.ph)
    const swing2 = still ? 0 : Math.sin(t * 2.1 + u.ph + 3.1416)
    const bob = still ? 0 : Math.abs(Math.sin(t * 2.1 + u.ph)) * 1.1 * s
    y -= bob
    g.save()
    g.translate(x, y)
    g.scale(s, s)
    g.strokeStyle = '#04070f'
    g.fillStyle = '#04070f'
    g.lineWidth = 1.7
    g.lineCap = 'round'
    const legs = [
      { hx: 8.5, ph: swing },
      { hx: -8.0, ph: swing },
      { hx: 7.0, ph: swing2 },
      { hx: -9.5, ph: swing2 },
    ]
    for (let i = 0; i < legs.length; i++) {
      const lg = legs[i]
      const fx = lg.hx + (still ? (i % 2 ? 1.6 : -1.6) : lg.ph * 4.6)
      g.beginPath()
      g.moveTo(lg.hx, -11)
      g.lineTo((lg.hx + fx) / 2 + 0.6, -5.5)
      g.lineTo(fx, 0.4)
      g.stroke()
    }
    g.beginPath()
    g.moveTo(-15, -11.5)
    g.quadraticCurveTo(-17, -15, -14.5, -17)
    g.quadraticCurveTo(-9, -23.5, -2, -21.5)
    g.quadraticCurveTo(3, -19.5, 8, -17.5)
    g.quadraticCurveTo(12.6, -17, 13.6, -22)
    g.quadraticCurveTo(14.2, -25.5, 17, -25.8)
    g.lineTo(21.5, -25)
    g.lineTo(21, -23.2)
    g.lineTo(17.5, -23)
    g.quadraticCurveTo(15.6, -22.5, 15, -19)
    g.quadraticCurveTo(13.5, -13.5, 10.5, -11)
    g.quadraticCurveTo(0, -8.2, -10, -9.4)
    g.closePath()
    g.fill()
    g.beginPath()
    g.ellipse(17.4, -24.6, 3.0, 2.1, -0.18, 0, 6.283)
    g.fill()
    if (u.kind === 'camelL') {
      g.beginPath()
      g.moveTo(-8, -21.4)
      g.quadraticCurveTo(-3, -26.6, 2.5, -21)
      g.quadraticCurveTo(-3, -23.4, -8, -21.4)
      g.closePath()
      g.fill()
      g.fillRect(-7.5, -22.6, 9, 3.4)
    }
    g.lineWidth = 1.1
    g.beginPath()
    g.moveTo(-15.5, -14.5)
    g.quadraticCurveTo(-18, -12, -17.4, -8.4)
    g.stroke()
    g.strokeStyle = 'rgba(168,192,250,0.34)'
    g.lineWidth = 0.9
    g.beginPath()
    g.moveTo(-14, -17.2)
    g.quadraticCurveTo(-9, -23.6, -2, -21.6)
    g.moveTo(12.8, -18.5)
    g.quadraticCurveTo(13.4, -23, 16.4, -25.4)
    g.stroke()
    g.restore()
  }

  function drawWalker(
    g: CanvasRenderingContext2D,
    x: number,
    y: number,
    s: number,
    t: number,
    u: { ph: number },
    still: boolean,
    isLead: boolean
  ): void {
    const swing = still ? 0 : Math.sin(t * 3.3 + u.ph)
    const bob = still ? 0 : Math.abs(Math.sin(t * 3.3 + u.ph)) * 0.7 * s
    y -= bob
    g.save()
    g.translate(x, y)
    g.scale(s, s)
    g.fillStyle = '#04070f'
    g.strokeStyle = '#04070f'
    g.lineWidth = 1.5
    g.lineCap = 'round'
    const f1 = still ? -1.4 : swing * 3.4
    const f2 = still ? 1.4 : -swing * 3.4
    g.beginPath()
    g.moveTo(0, -6.4)
    g.lineTo(f1, 0.4)
    g.stroke()
    g.beginPath()
    g.moveTo(0, -6.4)
    g.lineTo(f2, 0.4)
    g.stroke()
    g.beginPath()
    g.moveTo(0, -15.5)
    g.quadraticCurveTo(3.1, -12.5, 2.9, -6)
    g.lineTo(-2.9, -6)
    g.quadraticCurveTo(-3.1, -12.5, 0, -15.5)
    g.closePath()
    g.fill()
    g.beginPath()
    g.arc(0.4, -17.3, 2.3, 0, 6.283)
    g.fill()
    g.beginPath()
    g.moveTo(-1.6, -17.8)
    g.quadraticCurveTo(-3.4, -15.6, -2.6, -12.8)
    g.lineWidth = 1.2
    g.stroke()
    if (isLead) {
      g.lineWidth = 1.4
      g.beginPath()
      g.moveTo(0.6, -12.6)
      g.lineTo(5.2, -10.2)
      g.stroke()
      g.lineWidth = 1.1
      g.beginPath()
      g.moveTo(5.2, -10.2)
      g.lineTo(5.4, -7.6)
      g.stroke()
      if (litSet.size > 0) {
        const fl = reduced ? 1 : 0.82 + 0.13 * Math.sin(t * 9 + Math.sin(t * 23))
        const glow = g.createRadialGradient(5.4, -6.2, 0.4, 5.4, -6.2, 16)
        glow.addColorStop(0, 'rgba(255,186,100,' + (0.5 * fl).toFixed(3) + ')')
        glow.addColorStop(0.35, 'rgba(255,166,76,' + (0.16 * fl).toFixed(3) + ')')
        glow.addColorStop(1, 'rgba(255,150,60,0)')
        g.fillStyle = glow
        g.beginPath()
        g.arc(5.4, -6.2, 16, 0, 6.283)
        g.fill()
        const pool = g.createRadialGradient(4, 0.6, 0.5, 4, 0.6, 11)
        pool.addColorStop(0, 'rgba(255,176,90,' + (0.16 * fl).toFixed(3) + ')')
        pool.addColorStop(1, 'rgba(255,160,70,0)')
        g.save()
        g.translate(4, 0.8)
        g.scale(1, 0.34)
        g.fillStyle = pool
        g.beginPath()
        g.arc(0, 0, 11, 0, 6.283)
        g.fill()
        g.restore()
        g.fillStyle = 'rgba(255,222,170,' + fl.toFixed(3) + ')'
        g.fillRect(4.7, -7.1, 1.5, 2.0)
      } else {
        g.fillStyle = '#04070f'
        g.fillRect(4.6, -7.2, 1.7, 2.2)
      }
    } else {
      g.lineWidth = 1.1
      g.beginPath()
      g.moveTo(1.2, -11.6)
      g.lineTo(3.4, 0.6)
      g.stroke()
    }
    g.restore()
  }

  function drawCaravanLine(g: CanvasRenderingContext2D, t: number, still: boolean): void {
    const L = layers[CARAVAN_LAYER]
    for (let i = caravan.length - 1; i >= 0; i--) {
      const u = caravan[i]
      const y = ridgeAt(L, u.x) + 1
      if (u.kind === 'lead') drawWalker(g, u.x, y, 1.32, t, u, still, true)
      else if (u.kind === 'walker') drawWalker(g, u.x, y, 1.26, t, u, still, false)
      else drawCamel(g, u.x, y, 1.32, t, u, still)
    }
  }

  /* ---------- wind-blown sand ---------- */
  function buildParticles(): void {
    particles = []
    const rnd = mulberry(13)
    for (let i = 0; i < 26; i++) {
      particles.push({ l: i % 2 ? 4 : 3, x: rnd(), sp: 26 + rnd() * 44, ph: rnd() * 7, life: 1.4 + rnd() * 2.2, t0: rnd() * 4 })
    }
  }

  function drawParticles(g: CanvasRenderingContext2D, t: number, shiftX: number, shiftY: number): void {
    for (const p of particles) {
      const L = layers[p.l]
      const cyc = ((t + p.t0) % p.life) / p.life
      const x = (p.x * L.w + (t + p.t0) * p.sp) % L.w
      const y = ridgeAt(L, x) - 1 - Math.sin(p.ph + cyc * 6.283) * 2
      const a = Math.sin(cyc * 3.1416) * 0.13
      g.save()
      g.translate(shiftX - L.padX, shiftY - L.padY)
      g.strokeStyle = 'rgba(208,222,255,' + a.toFixed(3) + ')'
      g.lineWidth = 0.8
      g.beginPath()
      g.moveTo(x, y)
      g.lineTo(x + 5.5, y + 0.5)
      g.stroke()
      g.restore()
    }
  }

  /* ---------- the lamp's pool: one warm light below the cold sky ---------- */
  function drawDeskLight(g: CanvasRenderingContext2D): void {
    const cx = msRect.x + msRect.w / 2
    const top = msRect.y
    const wash = g.createRadialGradient(cx, top + 40, 20, cx, top + 40, Math.max(320, W * 0.42))
    wash.addColorStop(0, 'rgba(255,178,90,0.075)')
    wash.addColorStop(0.6, 'rgba(255,168,80,0.028)')
    wash.addColorStop(1, 'rgba(255,160,70,0)')
    g.fillStyle = wash
    g.fillRect(cx - Math.max(320, W * 0.42), top - 260, Math.max(640, W * 0.84), 420)
    const lx = msRect.x + msRect.w * 0.86
    const lp = g.createRadialGradient(lx, top - 8, 4, lx, top - 8, 240)
    lp.addColorStop(0, 'rgba(255,190,100,0.16)')
    lp.addColorStop(0.5, 'rgba(255,176,86,0.06)')
    lp.addColorStop(1, 'rgba(255,160,70,0)')
    g.fillStyle = lp
    g.fillRect(lx - 240, top - 248, 480, 300)
  }

  /* ---------- the static composite ----------
   * Sky, constellations, dunes, serai base, and desk light, flattened into
   * one offscreen canvas rebuilt only on resize (or font arrival). Per frame
   * that single image pans by one unified parallax offset; only the truly
   * live elements (twinkles, flares, meteor, caravan, windows, sand) are
   * drawn on top. */
  function buildStatic(): void {
    if (!sky) return
    const w = W + SPADX * 2
    const h = H + SPADY * 2
    const c = document.createElement('canvas')
    c.width = Math.ceil(w * DPR)
    c.height = Math.ceil(h * DPR)
    const g = c.getContext('2d')
    if (!g) return
    g.scale(DPR, DPR)
    g.translate(SPADX, SPADY)
    g.fillStyle = '#04060f'
    g.fillRect(-SPADX, -SPADY, w, h)
    g.drawImage(sky.c, -sky.padX, -sky.padY, sky.c.width / DPR, sky.c.height / DPR)
    bakeConstellationsInto(g, -sky.padX, -sky.padY)
    for (let i = 0; i < layers.length; i++) {
      const L = layers[i]
      if (!L) continue
      g.drawImage(L.c, -L.padX, -L.padY, L.c.width / DPR, L.c.height / DPR)
      if (i === SERAI_LAYER) {
        g.save()
        g.translate(-L.padX, -L.padY)
        drawSeraiBase(g)
        g.restore()
      }
    }
    drawDeskLight(g)
    staticC = c
  }

  /* ---------- composite ---------- */
  function render(t: number): void {
    if (!staticC || !sky || !sctx) return
    const shiftX = px * USHIFT
    const shiftY = py * USHIFT * 0.45
    sctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    sctx.drawImage(staticC, -SPADX + shiftX, -SPADY + shiftY, staticC.width / DPR, staticC.height / DPR)

    const skyOx = shiftX - sky.padX
    const skyOy = shiftY - sky.padY
    if (!reduced) {
      sctx.save()
      sctx.translate(skyOx, skyOy)
      for (const tw of twinkles) {
        drawStarDot(sctx, tw.x, tw.y, tw.r, tw.a * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * tw.sp + tw.ph))))
      }
      for (const fl of flares) {
        drawFlare(sctx, fl.x, fl.y, fl.r, fl.f * (0.85 + 0.15 * Math.sin(t * fl.sp + fl.ph)), 0.7 + 0.3 * Math.sin(t * fl.sp * 1.7 + fl.ph), false)
      }
      if (meteor) {
        const mp = (t - meteor.t0) / meteor.life
        if (mp >= 1) {
          meteor = null
        } else {
          const mx = meteor.x + meteor.vx * (t - meteor.t0)
          const my = meteor.y + meteor.vy * (t - meteor.t0)
          const ma = Math.sin(mp * 3.1416) * 0.75
          const tail = 0.09
          const mg = sctx.createLinearGradient(mx - meteor.vx * tail, my - meteor.vy * tail, mx, my)
          mg.addColorStop(0, 'rgba(200,220,255,0)')
          mg.addColorStop(1, 'rgba(225,238,255,' + ma.toFixed(3) + ')')
          sctx.strokeStyle = mg
          sctx.lineWidth = 1.3
          sctx.beginPath()
          sctx.moveTo(mx - meteor.vx * tail, my - meteor.vy * tail)
          sctx.lineTo(mx, my)
          sctx.stroke()
        }
      } else if (t > nextMeteor) {
        nextMeteor = t + 9 + mulberry((t * 997) | 0)() * 11
        const mr2 = mulberry((t * 131) | 0)
        meteor = { x: W * (0.15 + mr2() * 0.7), y: SCH * 0.05 + mr2() * SCH * 0.16, vx: 260 + mr2() * 160, vy: 110 + mr2() * 90, t0: t, life: 0.7 }
      }
      sctx.restore()
    }

    drawConstTwinkles(sctx, t, skyOx, skyOy)

    const L2 = layers[SERAI_LAYER]
    if (L2) {
      sctx.save()
      sctx.translate(shiftX - L2.padX, shiftY - L2.padY)
      drawSeraiWindows(sctx, t)
      sctx.restore()
    }
    const L3 = layers[CARAVAN_LAYER]
    if (L3) {
      sctx.save()
      sctx.translate(shiftX - L3.padX, shiftY - L3.padY)
      drawCaravanLine(sctx, t, reduced)
      sctx.restore()
    }
    if (!reduced) drawParticles(sctx, t, shiftX, shiftY)
  }

  /* ---------- frame loop ----------
   * Ambient motion reads the same at ~30fps, so frames only render once
   * 33ms have accumulated; all animation math is dt-based, so cadence does
   * not change speed. A root 'still' class (the pause control) skips drawing
   * without tearing the loop down. */
  function frame(ts: number): void {
    raf = requestAnimationFrame(frame)
    if (!lastTs) {
      lastTs = ts
      return
    }
    acc += ts - lastTs
    lastTs = ts
    if (acc < 33) return
    if (document.documentElement.classList.contains('still')) {
      acc = 0
      return
    }
    const dt = Math.min(acc / 1000, 0.05)
    acc = 0
    T += dt
    const ease = 1 - Math.pow(0.945, dt * 60)
    px += (tx - px) * ease
    py += (ty - py) * ease
    const L = layers[CARAVAN_LAYER]
    for (const u of caravan) {
      u.x += dt * 7
      if (u.x > L.w + 40) u.x -= L.w + 80
    }
    render(T)
  }
  function startLoop(): void {
    if (running || reduced || hidden || offscreen || destroyed) return
    running = true
    lastTs = 0
    acc = 0
    raf = requestAnimationFrame(frame)
  }
  function stopLoop(): void {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  function buildAll(): void {
    W = host.clientWidth
    H = host.clientHeight
    if (W < 10 || H < 10) return
    cacheHostRect()
    canvas.width = Math.ceil(W * DPR)
    canvas.height = Math.ceil(H * DPR)
    msRect = { x: manuscript.offsetLeft, y: manuscript.offsetTop, w: manuscript.offsetWidth }
    SCH = Math.max(380, msRect.y + 40)
    buildSky()
    buildConstellations()
    layers = []
    for (let i = 0; i < LCFG.length; i++) buildLayer(i)
    buildCaravan()
    buildParticles()
    buildStatic()
    render(T)
  }

  /* ---------- events ---------- */
  let resizeTimer = 0
  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      const w2 = host.clientWidth
      const h2 = host.clientHeight
      if (w2 === W && Math.abs(h2 - H) < 60) {
        cacheHostRect()
        render(T)
        return
      }
      stopLoop()
      buildAll()
      startLoop()
    }, 160)
  }
  const onPointerMove = (e: PointerEvent) => {
    if (reduced) return
    /* page-space math against the rect cached on mount/resize: no
     * getBoundingClientRect on the pointermove hot path */
    tx = ((e.pageX - hostLeft) / hostW - 0.5) * 2
    ty = Math.max(-1, Math.min(1, ((e.pageY - hostTop) / Math.min(hostH, window.innerHeight) - 0.5) * 2))
  }
  const onPointerLeave = () => {
    tx = 0
    ty = 0
  }
  const onVisibility = () => {
    hidden = document.hidden
    if (hidden) stopLoop()
    else startLoop()
  }
  const onMotionChange = () => {
    reduced = RM.matches
    stopLoop()
    buildAll()
    if (!reduced) startLoop()
  }

  /* stop the loop entirely while the hero is under 1% visible */
  const io = new IntersectionObserver(
    (entries) => {
      const e = entries[entries.length - 1]
      offscreen = !(e.isIntersecting && e.intersectionRatio >= 0.01)
      if (offscreen) stopLoop()
      else startLoop()
    },
    { threshold: [0, 0.01] }
  )
  io.observe(host)

  window.addEventListener('resize', onResize)
  host.addEventListener('pointermove', onPointerMove)
  host.addEventListener('pointerleave', onPointerLeave)
  document.addEventListener('visibilitychange', onVisibility)
  RM.addEventListener('change', onMotionChange)

  /* rebuild letter constellations once real fonts have arrived */
  if (document.fonts?.ready) {
    /* Canvas text does not trigger webfont fetches, and the landing may
       render no DOM text in these faces — so a registered webfont
       (index.html's Noto Sans Bengali) would silently shadow a same-named
       system font forever and the glyphs would stay on their fallbacks.
       After fonts.ready (the @font-face rules are registered by then),
       explicitly load each sky face, then rebuild only if a metric moved. */
    void document.fonts.ready
      .then(() =>
        Promise.all(
          SCENE_TRACKS.map((t) =>
            document.fonts.load ? document.fonts.load('700 64px ' + t.family, t.skyGlyph).catch(() => []) : []
          )
        )
      )
      .then(() => {
        if (destroyed || !W) return
        /* fonts that were already active at first bake change no metric:
           skip the rebuild instead of re-baking eight glyph canvases */
        if (glyphMetricsSig() === constSig) return
        buildConstellations()
        buildStatic()
        if (!running) render(T)
      })
  }

  buildAll()
  startLoop()

  return {
    destroy() {
      destroyed = true
      stopLoop()
      io.disconnect()
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      RM.removeEventListener('change', onMotionChange)
    },
  }
}
