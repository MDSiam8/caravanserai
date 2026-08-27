/**
 * The observatory room: the backdrop behind every inner page. A fixed,
 * pointer-events-none, z-index-0 layer so no route ever reads as a flat
 * black rectangle. Deep lapis night washes, one static starfield (the
 * landing's box-shadow Starsheet technique: one 2px dot, every star a
 * shadow, zero animation), and the room's engraved great-circle arcs —
 * the meridian lines scribed on the wall, with a graduated quadrant cut
 * along the middle circle. Everything here is static and compositor-cheap:
 * no animation, no filters, one SVG painted once.
 *
 * Page content stands above it; .pagecol already carries z-index: 2.
 */
import { useMemo } from 'react'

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

const RAD = Math.PI / 180

/** The wall quadrant's graduations: ticks cut along the r=920 circle. */
function wallTicks(): { x1: number; y1: number; x2: number; y2: number; major: boolean }[] {
  const CX = 600
  const CY = -420
  const R = 920
  const out: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = []
  for (let a = -62; a <= 62; a += 2) {
    const major = a % 10 === 0
    const r2 = R - (major ? 18 : 9)
    out.push({
      x1: CX + R * Math.sin(a * RAD),
      y1: CY + R * Math.cos(a * RAD),
      x2: CX + r2 * Math.sin(a * RAD),
      y2: CY + r2 * Math.cos(a * RAD),
      major,
    })
  }
  return out
}

export function NightGround() {
  const shadows = useMemo(() => {
    const rnd = mulberry(4532)
    const out: string[] = []
    for (let i = 0; i < 130; i++) {
      /* stars thin out toward the horizon: bias y toward the top */
      const y = Math.pow(rnd(), 1.5) * 78
      const x = rnd() * 100
      const warm = rnd() < 0.14
      const a = (0.08 + rnd() * 0.26).toFixed(3)
      out.push(`${x.toFixed(2)}vw ${y.toFixed(2)}vh 0 0 rgba(${warm ? '255,228,178' : '220,232,255'},${a})`)
    }
    return out.join(',')
  }, [])
  const ticks = useMemo(wallTicks, [])
  return (
    <div className="nightground" aria-hidden="true">
      <i className="ng-stars" style={{ boxShadow: shadows }} />
      <svg className="ng-meridians" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMin slice">
        <g fill="none" stroke="#3a4a80" strokeOpacity="0.22" strokeWidth="1">
          <circle cx="600" cy="-420" r="760" />
          <circle cx="600" cy="-420" r="920" />
          <circle cx="600" cy="-420" r="1090" />
          <line x1="600" y1="-420" x2="60" y2="820" />
          <line x1="600" y1="-420" x2="600" y2="840" />
          <line x1="600" y1="-420" x2="1140" y2="820" />
        </g>
        <g fill="none" stroke="#8a6a2c" strokeOpacity="0.28">
          {ticks.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeWidth={t.major ? 1.4 : 1} />
          ))}
        </g>
      </svg>
    </div>
  )
}
