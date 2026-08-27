/**
 * The front door: the Scribe's Road scene. The four scripts stand overhead
 * as letterform constellations, the caravan walks toward the serai's warm
 * windows, and the illuminated page below carries the honest offer: a
 * published ledger, a dated contract, a night 30 Proof. Free today.
 *
 * One deliberate choice, nameable in a sentence: the hero's right column is
 * the qalam plate, so the very first thing a visitor does here is the thing
 * the whole platform teaches: trace one Bangla letter, watch the ink take
 * gold, and see the sky answer.
 */
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { tracks } from '@content/index'
import { useLangProgress } from '@/state/progress'
import { nextUnwalkedNight } from '@/lib/road'
import { mountScribeScene } from '@/scene/scribeScene'
import { Divider, Lamp, MsFrame, Pen } from '@/scene/frame'
import { RoadLine } from '@/components/chrome/RoadLine'

/*
 * In-page scrolls, hash-router-safe. A raw fragment href (hash plus a bare
 * section id) is a ROUTE to the HashRouter and lands on the 404 page, so
 * these anchors keep href="#/" (the
 * inn) as their no-JS fallback and scroll by element id on click, honoring
 * prefers-reduced-motion.
 */
function scrollToSection(id: string) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }
}

/* Decorative star sheets between sections (ported from the design source). */
function StarSheet({ seed }: { seed: number }) {
  const shadows = useMemo(() => {
    let a = seed >>> 0
    const rnd = () => {
      a |= 0
      a = (a + 0x6d2b79f5) | 0
      let t = Math.imul(a ^ (a >>> 15), 1 | a)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
    const out: string[] = []
    for (let i = 0; i < 95; i++) {
      out.push(`${(rnd() * 100).toFixed(2)}vw ${(rnd() * 100).toFixed(1)}% 0 0 rgba(220,232,255,${(0.09 + rnd() * 0.24).toFixed(3)})`)
    }
    return out.join(',')
  }, [seed])
  return (
    <div className="starsheet" aria-hidden="true">
      <i style={{ boxShadow: shadows }} />
    </div>
  )
}

/* Starlight inside the door letterforms (ported from the design source). */
function starFieldCSS(seed: number, n: number, bright: boolean, withBase: boolean): string {
  let a = seed >>> 0
  const rnd = () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const x = (rnd() * 100).toFixed(1)
    const y = (rnd() * 100).toFixed(1)
    const r = (bright ? 2.0 + rnd() * 2.2 : 1.0 + rnd() * 1.7).toFixed(1)
    const alpha = (bright ? 0.85 + rnd() * 0.15 : 0.6 + rnd() * 0.4).toFixed(2)
    const col = rnd() < 0.22 ? '255,228,178' : '240,246,255'
    out.push(`radial-gradient(${r}px ${r}px at ${x}% ${y}%, rgba(${col},${alpha}) 45%, rgba(${col},0) 72%)`)
  }
  if (withBase) {
    const nx = (20 + rnd() * 25).toFixed(0)
    const ny = (15 + rnd() * 30).toFixed(0)
    const mx = (55 + rnd() * 30).toFixed(0)
    const my = (50 + rnd() * 35).toFixed(0)
    out.push(`radial-gradient(46% 38% at ${nx}% ${ny}%, rgba(140,116,228,0.40), transparent 75%)`)
    out.push(`radial-gradient(52% 42% at ${mx}% ${my}%, rgba(76,158,214,0.36), transparent 75%)`)
    out.push('linear-gradient(165deg, #24336a, #32488e 42%, #1f2c60 78%, #2c3d78)')
  }
  return out.join(',')
}

function DoorGlyph({ glyph, glyphClass, lang, dir, index }: { glyph: string; glyphClass: string; lang: string; dir: 'ltr' | 'rtl'; index: number }) {
  const base = useMemo(() => starFieldCSS(11 + index * 7, 88, false, true), [index])
  const twinkle = useMemo(() => starFieldCSS(101 + index * 13, 24, true, false), [index])
  return (
    <span className="glyphwrap">
      <span className={`glyph ${glyphClass} stars-a`} lang={lang} dir={dir} aria-hidden="true" style={{ backgroundImage: base }}>
        {glyph}
      </span>
      <span
        className={`glyph ${glyphClass} stars-b`}
        lang={lang}
        dir={dir}
        aria-hidden="true"
        style={{ backgroundImage: twinkle, animationDelay: `${index * 1.4}s` }}
      >
        {glyph}
      </span>
    </span>
  )
}

/* ── the qalam plate: trace one letter, the ink turns gold, the sky answers ── */

const TRACE_GLYPH = 'অ'
const TRACE_FAMILY = '"Noto Sans Bengali","Nirmala UI",sans-serif'
const TRACE_SCALE = 0.56
const TRACE_DY = 0.02
const MSG_WAITING = 'The page is waiting. Trace the faint letter.'
const MSG_CLOSE = 'Close. Stay with the letter’s body and keep going; the judge is generous, but it does want the letter.'
const MSG_AUTO = 'The qalam remembers, but the sky only answers your hand. Clear the line and trace it yourself.'

function QalamPlate({ skyLit, onEarn }: { skyLit: boolean; onEarn: () => void }) {
  const plateRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState({ msg: MSG_WAITING, lit: false })
  const apiRef = useRef<{ clear: () => void; auto: () => void } | null>(null)
  const skyLitRef = useRef(skyLit)
  skyLitRef.current = skyLit
  const onEarnRef = useRef(onEarn)
  onEarnRef.current = onEarn

  useEffect(() => {
    const canvas = canvasRef.current
    const plate = plateRef.current
    if (!canvas || !plate) return
    const tctx = canvas.getContext('2d')
    if (!tctx) return
    const judge = document.createElement('canvas')
    const jctx = judge.getContext('2d', { willReadFrequently: true })
    if (!jctx) return

    let tW = 0
    let tH = 0
    let tdpr = 1
    let strokes: [number, number][][] = []
    let inkSamples: [number, number][] = []
    let passed = false
    let drawing = false
    let autoAnim = 0
    let successTimer = 0
    let dead = false

    const glyphFont = (h: number) => `600 ${Math.round(h * TRACE_SCALE)}px ${TRACE_FAMILY}`
    const glyphPos = () => ({ x: tW / 2, y: tH / 2 + tH * TRACE_DY })

    function buildInk() {
      jctx!.setTransform(1, 0, 0, 1, 0, 0)
      jctx!.clearRect(0, 0, tW, tH)
      jctx!.font = glyphFont(tH)
      jctx!.textAlign = 'center'
      jctx!.textBaseline = 'middle'
      jctx!.fillStyle = '#fff'
      const p = glyphPos()
      jctx!.fillText(TRACE_GLYPH, p.x, p.y)
      inkSamples = []
      const data = jctx!.getImageData(0, 0, tW, tH).data
      const step = 5
      for (let y = 0; y < tH; y += step) {
        for (let x = 0; x < tW; x += step) {
          if (data[(y * tW + x) * 4 + 3] > 100) inkSamples.push([x, y])
        }
      }
    }

    function drawGuide() {
      tctx!.font = glyphFont(tH)
      tctx!.textAlign = 'center'
      tctx!.textBaseline = 'middle'
      tctx!.fillStyle = 'rgba(236,223,196,0.16)'
      const p = glyphPos()
      tctx!.fillText(TRACE_GLYPH, p.x, p.y)
    }

    function goldGradient() {
      const g = tctx!.createLinearGradient(0, tH * 0.2, tW, tH * 0.85)
      g.addColorStop(0, '#8a6a2c')
      g.addColorStop(0.4, '#e9c96f')
      g.addColorStop(0.55, '#f6e7b4')
      g.addColorStop(0.75, '#cda14b')
      g.addColorStop(1, '#8a6a2c')
      return g
    }

    function drawStrokes(gold: boolean) {
      tctx!.lineWidth = gold ? 7 : 5
      if (gold) {
        tctx!.shadowColor = 'rgba(243,208,110,0.85)'
        tctx!.shadowBlur = 16
        tctx!.strokeStyle = goldGradient()
      } else {
        tctx!.shadowBlur = 0
        tctx!.strokeStyle = 'rgba(169,188,230,0.85)'
      }
      for (const s of strokes) {
        if (s.length < 2) {
          if (s.length === 1) {
            tctx!.beginPath()
            tctx!.arc(s[0][0], s[0][1], tctx!.lineWidth / 2, 0, 6.3)
            tctx!.fillStyle = gold ? '#e9c96f' : 'rgba(169,188,230,0.85)'
            tctx!.fill()
          }
          continue
        }
        tctx!.beginPath()
        tctx!.moveTo(s[0][0], s[0][1])
        for (let i = 1; i < s.length; i++) tctx!.lineTo(s[i][0], s[i][1])
        tctx!.stroke()
      }
      tctx!.shadowBlur = 0
    }

    function redraw() {
      tctx!.clearRect(0, 0, tW, tH)
      drawGuide()
      drawStrokes(passed)
    }

    function sizeTrace() {
      const rect = canvas!.getBoundingClientRect()
      if (rect.width < 10) return
      tdpr = Math.min(window.devicePixelRatio || 1, 2)
      tW = Math.round(rect.width)
      tH = Math.round(rect.height)
      canvas!.width = Math.round(tW * tdpr)
      canvas!.height = Math.round(tH * tdpr)
      tctx!.setTransform(tdpr, 0, 0, tdpr, 0, 0)
      tctx!.lineCap = 'round'
      tctx!.lineJoin = 'round'
      judge.width = tW
      judge.height = tH
      buildInk()
      redraw()
    }

    function resetTrace() {
      strokes = []
      passed = false
      if (autoAnim) cancelAnimationFrame(autoAnim)
      autoAnim = 0
      if (successTimer) window.clearTimeout(successTimer)
      successTimer = 0
      plate!.classList.remove('writing')
      if (tW) {
        buildInk()
        redraw()
      }
      setStatus({ msg: MSG_WAITING, lit: false })
    }

    function judgeTrace(): boolean {
      const pts: [number, number][] = []
      for (const s of strokes) for (const p of s) pts.push(p)
      if (pts.length < 18 || inkSamples.length === 0) return false
      const R = Math.max(22, tW * 0.075)
      const R2 = R * R
      const P = Math.max(28, tW * 0.095)
      const P2 = P * P
      let covered = 0
      for (const [sx, sy] of inkSamples) {
        for (const [px, py] of pts) {
          const dx = sx - px
          const dy = sy - py
          if (dx * dx + dy * dy < R2) {
            covered++
            break
          }
        }
      }
      let near = 0
      for (const [qx, qy] of pts) {
        for (const [ex, ey] of inkSamples) {
          const dx = qx - ex
          const dy = qy - ey
          if (dx * dx + dy * dy < P2) {
            near++
            break
          }
        }
      }
      return covered / inkSamples.length >= 0.52 && near / pts.length >= 0.58
    }

    function succeed() {
      passed = true
      redraw()
      plate!.classList.remove('writing')
      if (skyLitRef.current) {
        setStatus({ msg: 'Gold again. Bangla already burns over the road.', lit: true })
        return
      }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const still = document.documentElement.classList.contains('still')
      if (reduce || still) {
        onEarnRef.current()
        setStatus({ msg: 'The ink takes gold, and the sky answers: Bangla is lit over the road.', lit: true })
        return
      }
      setStatus({ msg: 'The ink takes gold...', lit: true })
      successTimer = window.setTimeout(() => {
        if (dead) return
        onEarnRef.current()
        setStatus({ msg: '...and the sky answers. Bangla burns over the road.', lit: true })
      }, 700)
    }

    const ptFromEvent = (e: PointerEvent): [number, number] => {
      const r = canvas!.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const onDown = (e: PointerEvent) => {
      if (passed) return
      e.preventDefault()
      try {
        canvas!.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort */
      }
      drawing = true
      plate!.classList.add('writing')
      strokes.push([ptFromEvent(e)])
    }
    const onMove = (e: PointerEvent) => {
      if (!drawing || passed) return
      const s = strokes[strokes.length - 1]
      const p = ptFromEvent(e)
      const last = s[s.length - 1]
      const dx = p[0] - last[0]
      const dy = p[1] - last[1]
      if (dx * dx + dy * dy < 9) return
      s.push(p)
      redraw()
    }
    const endStroke = () => {
      if (!drawing) return
      drawing = false
      plate!.classList.remove('writing')
      if (passed) return
      if (judgeTrace()) {
        succeed()
        return
      }
      let pts = 0
      for (const s of strokes) pts += s.length
      if (pts > 30) setStatus({ msg: MSG_CLOSE, lit: false })
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', endStroke)
    canvas.addEventListener('pointercancel', endStroke)

    apiRef.current = {
      clear: resetTrace,
      auto: () => {
        resetTrace()
        const p = glyphPos()
        const goldGlyph = (clipT: number) => {
          tctx!.clearRect(0, 0, tW, tH)
          drawGuide()
          tctx!.save()
          if (clipT < 1) {
            tctx!.beginPath()
            tctx!.rect(0, 0, tW, tH * clipT)
            tctx!.clip()
          }
          tctx!.font = glyphFont(tH)
          tctx!.textAlign = 'center'
          tctx!.textBaseline = 'middle'
          tctx!.shadowColor = 'rgba(243,208,110,0.8)'
          tctx!.shadowBlur = 18
          tctx!.fillStyle = goldGradient()
          tctx!.fillText(TRACE_GLYPH, p.x, p.y)
          tctx!.restore()
          tctx!.shadowBlur = 0
        }
        const finish = () => {
          autoAnim = 0
          passed = true
          goldGlyph(1)
          setStatus({ msg: MSG_AUTO, lit: false })
        }
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduce || document.documentElement.classList.contains('still')) {
          finish()
          return
        }
        const t0 = performance.now()
        const smooth = (k: number) => k * k * (3 - 2 * k)
        const stepA = (now: number) => {
          const k = Math.min(1, (now - t0) / 1300)
          goldGlyph(smooth(k))
          if (k < 1) autoAnim = requestAnimationFrame(stepA)
          else finish()
        }
        autoAnim = requestAnimationFrame(stepA)
      },
    }

    const ro = new ResizeObserver(() => sizeTrace())
    ro.observe(canvas)
    sizeTrace()
    /* the Bengali glyph re-measures once real fonts arrive */
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!dead && tW) {
          buildInk()
          redraw()
        }
      })
    }

    return () => {
      dead = true
      ro.disconnect()
      if (autoAnim) cancelAnimationFrame(autoAnim)
      if (successTimer) window.clearTimeout(successTimer)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', endStroke)
      canvas.removeEventListener('pointercancel', endStroke)
      apiRef.current = null
    }
  }, [])

  return (
    <div className="plate" ref={plateRef}>
      <div className="plate-pool" aria-hidden="true" />
      <canvas
        className="trace"
        ref={canvasRef}
        role="img"
        aria-label="Tracing plate. The first Bangla letter is shown faintly; trace over it with a mouse or finger. When the trace succeeds, the ink turns gold and the Bangla constellation lights in the sky above the dunes."
      />
      <Pen />
      <p className="q-caption">
        Your letter:{' '}
        <span className="bigchar script-bn" lang="bn" translate="no">
          অ
        </span>
        , the first vowel of the Bangla alphabet.
      </p>
      <p className={status.lit ? 'q-status lit' : 'q-status'} aria-live="polite">
        {status.msg}
      </p>
      <div className="q-actions">
        <button className="inkbtn" type="button" onClick={() => apiRef.current?.clear()}>
          Clear the line
        </button>
        <button className="inkbtn" type="button" onClick={() => apiRef.current?.auto()}>
          Let the qalam show you
        </button>
      </div>
    </div>
  )
}

const DOORS = [
  {
    id: 'bn',
    glyph: 'অ',
    glyphClass: 'g-bn',
    lang: 'bn',
    dir: 'ltr' as const,
    word: 'চিঠি',
    wordClass: 'script-bn',
    name: 'Bangla',
    road: 'The Letter Home',
    open: true,
  },
  {
    id: 'ar',
    glyph: 'ع',
    glyphClass: 'g-ar',
    lang: 'ar',
    dir: 'rtl' as const,
    word: 'المعنى',
    wordClass: 'script-ar',
    name: 'Arabic',
    road: 'The Meaning Bridge',
    open: false,
  },
  {
    id: 'he',
    glyph: 'א',
    glyphClass: 'g-he',
    lang: 'he',
    dir: 'rtl' as const,
    word: 'שלום',
    wordClass: 'script-he',
    name: 'Hebrew',
    road: 'The Twenty-Two',
    open: false,
  },
  {
    id: 'tr',
    glyph: 'ı İ',
    glyphClass: 'g-tr',
    lang: 'tr',
    dir: 'ltr' as const,
    word: 'yol·lar·da',
    wordClass: '',
    name: 'Turkish',
    road: 'The Harmony Road',
    open: false,
  },
]

/* The pause: one quiet control, never gold. It sets html.still, which stops
   every CSS walk and tells the canvas scene to stop drawing. */
function StillToggle() {
  const [still, setStill] = useState(() => document.documentElement.classList.contains('still'))
  const toggle = () => {
    const next = !still
    document.documentElement.classList.toggle('still', next)
    try {
      localStorage.setItem('cv-still', next ? '1' : '0')
    } catch {
      /* the choice just does not survive a reload */
    }
    setStill(next)
  }
  return (
    <button type="button" className="stillbtn" aria-pressed={still} onClick={toggle}>
      {still ? 'Resume the walk' : 'Pause the walk'}
    </button>
  )
}

export function Landing() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const msRef = useRef<HTMLDivElement>(null)
  const stars = useLangProgress((s) => s.stars)
  const [earned, setEarned] = useState(false)
  const litTracks = useMemo(() => tracks.filter((t) => Object.keys(stars[t.id] ?? {}).length > 0).map((t) => t.id), [stars])
  const lit = useMemo(() => (earned && !litTracks.includes('bn') ? [...litTracks, 'bn'] : litTracks), [earned, litTracks])

  useEffect(() => {
    if (!heroRef.current || !canvasRef.current || !msRef.current) return
    const scene = mountScribeScene({
      host: heroRef.current,
      canvas: canvasRef.current,
      manuscript: msRef.current,
      lit,
    })
    return () => scene.destroy()
  }, [lit])

  const bangla = tracks.find((t) => t.id === 'bn')

  /* The returning learner's door. A signed contract means someone is on the
     road, and the front page must hand the road back, not restart the pitch:
     continue at the first unwalked built night (the same answer the Sky
     gives, via the shared helper), or the sky itself when every built night
     is walked. */
  const contracts = useLangProgress((s) => s.contracts)
  const nightsDone = useLangProgress((s) => s.nights)
  const onRoad = bangla !== undefined && contracts[bangla.id] !== undefined
  const nextNight = onRoad && bangla ? nextUnwalkedNight(bangla, nightsDone[bangla.id]) : undefined

  return (
    <div className="sroad">
      <RoadLine here="home" />
      <header className="hero" ref={heroRef}>
        <canvas
          className="scene"
          ref={canvasRef}
          role="img"
          aria-label="A moonlit desert night. The letterforms of four scripts stand in the sky as constellations of starlight, one per language track. Below them a caravan crosses layered dunes toward the warm windows of a distant caravanserai, and in the foreground an illuminated manuscript lies open under a small lamp."
        />
        <div className="skyline" aria-hidden="true" />
        <div className="manuscript" ref={msRef}>
          <div className="lampglow" aria-hidden="true" />
          <MsFrame full />
          <Lamp />
          <div className="ms-grid">
            <div className="ms-copy">
              <p className="kicker">languages.siamacademy.org</p>
              <h1 className="wordmark">The Caravanserai</h1>
              <p className="lede">
                Learn to read, write, and speak a language you have reasons to love. <b>Thirty nights, one honest hour a night</b>,
                walkable as two sittings, against a promise you can check: a published word ledger, a dated personal contract, and a
                night 30 Proof that examines exactly what was promised. Local and private. Free today.
              </p>
              <p className="creed">
                The scribe reads the road by the letters in the sky: the scripts stand overhead as constellations, and every letter you earn
                on this page is lit up there for good.
              </p>
              <div className="ms-actions">
                {onRoad && bangla ? (
                  nextNight ? (
                    <Link className="inkbtn lead" to={`/night/${bangla.id}/${nextNight.id}`} data-continue>
                      Continue the road: night {nextNight.index}
                    </Link>
                  ) : (
                    <Link className="inkbtn lead" to="/sky" data-continue>
                      Every built night is walked. Step under the sky
                    </Link>
                  )
                ) : (
                  <Link className="inkbtn lead" to="/compass">
                    Find your place on the road
                  </Link>
                )}
                <a className="inkbtn" href="#/" onClick={scrollToSection('promise')}>
                  Read the promise first
                </a>
              </div>
            </div>
            <QalamPlate skyLit={lit.includes('bn')} onEarn={() => setEarned(true)} />
          </div>
          <ul className="roadstrip">
            <li className="open">
              <span className="rl-glyph script-bn" lang="bn" translate="no" aria-hidden="true">
                অ
              </span>
              <span className="rl-name">Bangla</span>
              <span className="rl-state">open now</span>
            </li>
            <li>
              <span className="rl-glyph script-ar" lang="ar" dir="rtl" aria-hidden="true">
                ع
              </span>
              <span className="rl-name">Arabic</span>
              <span className="rl-state">in the writing</span>
            </li>
            <li>
              <span className="rl-glyph script-he" lang="he" dir="rtl" aria-hidden="true">
                א
              </span>
              <span className="rl-name">Hebrew</span>
              <span className="rl-state">in the writing</span>
            </li>
            <li>
              <span className="rl-glyph" lang="tr" aria-hidden="true">
                ı
              </span>
              <span className="rl-name">Turkish</span>
              <span className="rl-state">in the writing</span>
            </li>
          </ul>
        </div>
        <a className="walk-on" href="#/" onClick={scrollToSection('tracks')}>
          walk on
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
            <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </header>

      <main>
        <section id="tracks" aria-labelledby="tracks-h">
          <StarSheet seed={77} />
          <div className="panel">
            <MsFrame />
            <p className="rubric">four roads</p>
            <h2 id="tracks-h">Four stars to walk by</h2>
            <p className="lede center">
              Every caravan navigates by named stars, and the four overhead are the four tracks. One road is open tonight. The other three
              are being written with the same care, and they will open when their checks pass, not before. We name no dates, because a date
              we cannot promise is a small lie.
            </p>
            <div className="doorgrid">
              {DOORS.map((d) =>
                d.open ? (
                  <Link key={d.id} className="door open" to="/compass">
                    <DoorGlyph glyph={d.glyph} glyphClass={d.glyphClass} lang={d.lang} dir={d.dir} index={0} />
                    <span className={`doorword ${d.wordClass}`} lang={d.lang} dir={d.dir}>
                      {d.word}
                    </span>
                    <span className="doorname">
                      {d.name}
                      <br />
                      {d.road}
                    </span>
                    <span className="doorstate">open now</span>
                  </Link>
                ) : (
                  <div key={d.id} className="door shut">
                    <DoorGlyph glyph={d.glyph} glyphClass={d.glyphClass} lang={d.lang} dir={d.dir} index={DOORS.indexOf(d)} />
                    <span className={`doorword ${d.wordClass}`} lang={d.lang} dir={d.dir}>
                      {d.word}
                    </span>
                    <span className="doorname">
                      {d.name}
                      <br />
                      {d.road}
                    </span>
                    <span className="doorstate">in the writing</span>
                  </div>
                )
              )}
            </div>
            {bangla && (
              <p className="lede center" style={{ marginTop: 'var(--s6)' }}>
                <b>Bangla, The Letter Home</b>, is built for the fluent speaker who cannot read: thirty nights map the letters onto sounds
                you have known since childhood, toward a real letter written to someone you love. A from-zero path walks the same road with
                honest, smaller numbers.
              </p>
            )}
          </div>
        </section>

        <section id="promise" aria-labelledby="promise-h">
          <StarSheet seed={177} />
          <div className="panel">
            <MsFrame />
            <p className="rubric">the honest promise</p>
            <h2 id="promise-h">
              The honest <span className="gild">eighty percent</span>
            </h2>
            <p className="lede center">
              Sold flat, &ldquo;80 percent fluency in 30 days&rdquo; is a lie, and this platform does not ship lies. What is true is
              sharper: the words that get used are few, and a defined everyday core is finite and listable. So we list it.
            </p>
            <div className="entries">
              <div className="entry">
                <h3>The Ledger</h3>
                <p>
                  Every track publishes its Frequency Ledger before you begin: the exact letters, words, and situations it teaches. For
                  Bangla, that is the script itself, entry by entry. Here, a percentage means <span className="nums">measured coverage of
                  that ledger</span>. Not a vibe. A number with a check.
                </p>
              </div>
              <div className="entry">
                <h3>The Contract</h3>
                <p>
                  Placement writes you a dated, personal contract: what you, from your own starting point, will be able to do by night 30.
                  Its limits are printed as plainly as its promises. Where a target is not reachable in thirty nights, the contract says so
                  and promises the largest honest one instead.
                </p>
              </div>
              <div className="entry">
                <h3>The Proof</h3>
                <p>
                  Night 30 is an exam over exactly the contract, nothing vaguer. You leave with a dated score sheet against a dated promise,
                  each result marked with how it was verified: by the machine, by a listener, or by your own word, kept distinct and never
                  averaged.
                </p>
              </div>
            </div>
            <p className="nightline">
              A night is <b>one honest hour</b>: old ink first, then new letters, then production into something you keep. Two sittings
              are welcome, and the road holds your place. By night 30 you will read a letter home, and answer it.
            </p>
            <Divider />
            <p className="colophon">
              <b>Local first and private.</b> No accounts, no tracking of people. Your progress and your recordings stay on your own
              machine. Speaking is confirmed by you or by a listener you trust in this phase; machine scoring of speech is not here yet, and
              we say so instead of faking it. Free today.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>
          The Caravanserai is the night-road inn where travelers&rsquo; languages meet. It is night here by design: the page lives under the
          lamp, and the caravan walks by starlight.
        </p>
        <StillToggle />
      </footer>
    </div>
  )
}
