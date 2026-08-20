/**
 * The front door: the Scribe's Road scene. The four scripts stand overhead
 * as letterform constellations, the caravan walks toward the serai's warm
 * windows, and the illuminated page below carries the honest offer: a
 * published ledger, a dated contract, a night 30 Proof. Free today.
 *
 * One deliberate choice, nameable in a sentence: the scribe reads the road
 * by the letters in the sky, so everything earned on the page is lit up
 * there, and the page never promises what the Proof cannot check.
 */
import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { tracks } from '@content/index'
import { useLangProgress } from '@/state/progress'
import { mountScribeScene } from '@/scene/scribeScene'
import { Divider, Lamp, MsFrame } from '@/scene/frame'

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

export function Landing() {
  const heroRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const msRef = useRef<HTMLDivElement>(null)
  const stars = useLangProgress((s) => s.stars)
  const litTracks = useMemo(() => tracks.filter((t) => Object.keys(stars[t.id] ?? {}).length > 0).map((t) => t.id), [stars])

  useEffect(() => {
    if (!heroRef.current || !canvasRef.current || !msRef.current) return
    const scene = mountScribeScene({
      host: heroRef.current,
      canvas: canvasRef.current,
      manuscript: msRef.current,
      lit: litTracks,
    })
    return () => scene.destroy()
  }, [litTracks])

  const bangla = tracks.find((t) => t.id === 'bn')

  return (
    <div className="sroad">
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
                Learn to read, write, and speak a language you have reasons to love. <b>Thirty nights, thirty honest minutes a night</b>,
                against a promise you can check: a published word ledger, a dated personal contract, and a night 30 Proof that examines
                exactly what was promised. Local and private. Free today.
              </p>
              <p className="creed">
                The scribe reads the road by the letters in the sky: the scripts stand overhead as constellations, and every letter you earn
                on this page is lit up there for good.
              </p>
              <div className="ms-actions">
                <Link className="goldbtn" to="/compass">
                  Find your place on the road
                </Link>
                <a className="inkbtn" href="#promise">
                  Read the promise first
                </a>
              </div>
            </div>
            <div className="roads-plate">
              <h2>Four roads</h2>
              <ul className="roadlist">
                <li className="open">
                  <span className="rl-glyph script-bn" lang="bn" aria-hidden="true">
                    অ
                  </span>
                  <span className="rl-name">
                    Bangla
                    <span className="rl-road">The Letter Home</span>
                  </span>
                  <span className="rl-state">open now</span>
                </li>
                <li>
                  <span className="rl-glyph script-ar" lang="ar" dir="rtl" aria-hidden="true">
                    ع
                  </span>
                  <span className="rl-name">
                    Arabic
                    <span className="rl-road">The Meaning Bridge</span>
                  </span>
                  <span className="rl-state">in the writing</span>
                </li>
                <li>
                  <span className="rl-glyph script-he" lang="he" dir="rtl" aria-hidden="true">
                    א
                  </span>
                  <span className="rl-name">
                    Hebrew
                    <span className="rl-road">The Twenty-Two</span>
                  </span>
                  <span className="rl-state">in the writing</span>
                </li>
                <li>
                  <span className="rl-glyph" lang="tr" aria-hidden="true">
                    ı
                  </span>
                  <span className="rl-name">
                    Turkish
                    <span className="rl-road">The Harmony Road</span>
                  </span>
                  <span className="rl-state">in the writing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <a className="walk-on" href="#tracks">
          walk on
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
            <path d="M1 1l6 6 6-6" stroke="#7e90b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
              A night is <b>thirty honest minutes</b>: five of review, twenty of new material, five of production into something you keep.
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
      </footer>
    </div>
  )
}
