/**
 * The night ground: the desert behind every inner page. A fixed,
 * pointer-events-none, z-index-0 backdrop so no route ever reads as a flat
 * black rectangle. One static starfield (the landing's box-shadow Starsheet
 * technique: one 2px dot, every star a shadow, zero animation) over a low
 * dune horizon, with a single faint moonlit crest.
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
  return (
    <div className="nightground" aria-hidden="true">
      <i className="ng-stars" style={{ boxShadow: shadows }} />
      <div className="ng-crest" />
      <div className="ng-dunes" />
    </div>
  )
}
