/**
 * LampRail — the astronomer's lamp on its graduated rail (pinned interface).
 *
 * Renders the brass rail down the page's left edge, the boom-arm lantern
 * riding it, and the lamp's warm pool of light. It observes every element
 * carrying `data-station`, marks the one the learner is working with
 * `data-awake="true"`, and glides the lamp to stand beside it. Pages opt in
 * by adding `data-station` to block containers and mounting <LampRail />
 * once inside their `.sroad` root (which must wrap the page; the rail
 * anchors to it).
 *
 * Attention model, lifted from the r2-fusion design source:
 *   - scroll: rAF-throttled; the station nearest 44% of the viewport wins,
 *     with hysteresis — the current station keeps the lamp while it still
 *     spans the 32%–55% reading band, so the light never flickers between
 *     neighbours.
 *   - pointerdown / focusin anywhere inside a station claims the lamp
 *     immediately.
 *   - stations may mount and unmount (blocks advance); a MutationObserver
 *     refreshes the roster.
 *
 * Everything the lamp does is transform/opacity only (~1.3s glide, CSS
 * transition in scribe-road.css). prefers-reduced-motion is honored by the
 * existing .sroad reduced-motion block: transitions collapse, so the lamp
 * rests by the active station instead of gliding, and the flame stands
 * still. While the tab is hidden the host gets `.lamp-hidden` (pausing the
 * flame/halo animations) and scroll work is skipped.
 *
 * The half-shadow: scribe-road.css dims non-awake stations
 * (brightness .78 / saturate .85 — the fusion-tuned values that keep text
 * contrast at or above 4.5:1) via the `.lamplit` class this component puts
 * on its .sroad host.
 */
import { useEffect, useRef } from 'react'

export function LampRail() {
  const railRef = useRef<HTMLDivElement>(null)
  const carryRef = useRef<HTMLDivElement>(null)
  const poolRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const rail = railRef.current
    const carry = carryRef.current
    const pool = poolRef.current
    if (!rail || !carry || !pool) return

    const host = (rail.closest('.sroad') as HTMLElement | null) ?? document.body
    host.classList.add('lamplit')

    let stations: HTMLElement[] = []
    let active: HTMLElement | null = null
    let hidden = document.hidden
    let lastY = -1

    function railTop(): number {
      return rail!.getBoundingClientRect().top + window.scrollY
    }

    /** Anchor pool and carry beside the active station (document-anchored,
     *  so plain scrolling moves the lamp with the page and the transition
     *  only fires when the active station actually changes). */
    function place(force?: boolean) {
      if (!active) return
      const r = active.getBoundingClientRect()
      const top = r.top + window.scrollY - railTop()
      const y = top + Math.min(r.height * 0.45, 320)
      if (!force && Math.abs(y - lastY) < 1) return
      lastY = y
      pool!.style.transform = 'translateY(' + Math.round(y - 550) + 'px)'
      carry!.style.transform = 'translateY(' + Math.round(Math.max(60, y - 205)) + 'px)'
    }

    function setActive(el: HTMLElement, force?: boolean) {
      if (el === active && !force) return
      active = el
      for (const s of stations) {
        if (s === el) s.setAttribute('data-awake', 'true')
        else s.removeAttribute('data-awake')
      }
      place(true)
    }

    function nearestStation(): HTMLElement | null {
      const mid = window.innerHeight * 0.44
      let best: HTMLElement | null = null
      let bd = Infinity
      for (const s of stations) {
        const r = s.getBoundingClientRect()
        const d = Math.abs(r.top + r.height / 2 - mid)
        if (d < bd) {
          bd = d
          best = s
        }
      }
      return best
    }

    function collect() {
      stations = Array.from(host.querySelectorAll<HTMLElement>('[data-station]'))
      if (active && !stations.includes(active)) active = null
      if (!active) {
        const s = nearestStation() ?? stations[0] ?? null
        if (s) setActive(s, true)
      } else {
        setActive(active, true)
      }
    }

    let tick = false
    function onScroll() {
      if (tick || hidden) return
      tick = true
      requestAnimationFrame(() => {
        tick = false
        if (hidden) return
        if (active) {
          const r = active.getBoundingClientRect()
          const bandTop = window.innerHeight * 0.32
          const bandBot = window.innerHeight * 0.55
          /* hysteresis: keep the station while it spans the reading band */
          if (r.top < bandBot && r.bottom > bandTop) {
            place() /* re-anchor only if layout moved under us */
            return
          }
        }
        const s = nearestStation()
        if (s) setActive(s)
      })
    }

    function onClaim(e: Event) {
      const t = e.target as Element | null
      const st = t && t.closest ? (t.closest('[data-station]') as HTMLElement | null) : null
      if (st) setActive(st)
    }

    function onResize() {
      place(true)
    }

    function onVisibility() {
      hidden = document.hidden
      host.classList.toggle('lamp-hidden', hidden)
      if (!hidden) place(true)
    }

    collect()
    host.classList.toggle('lamp-hidden', hidden)

    /* Coalesced roster refresh: the observer fires at React's commit
       checkpoint, when layout is dirty — collecting synchronously there
       forces a second full-page layout inside the commit task (measured:
       ~25ms extra on a bench strike at 4x CPU throttle). One rAF later,
       layout is clean and the same reads are nearly free. */
    let collectQueued = 0
    const queueCollect = () => {
      if (collectQueued) return
      collectQueued = requestAnimationFrame(() => {
        collectQueued = 0
        collect()
      })
    }
    const mo = new MutationObserver(queueCollect)
    mo.observe(host, { childList: true, subtree: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('pointerdown', onClaim, { passive: true })
    document.addEventListener('focusin', onClaim)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      mo.disconnect()
      if (collectQueued) cancelAnimationFrame(collectQueued)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerdown', onClaim)
      document.removeEventListener('focusin', onClaim)
      document.removeEventListener('visibilitychange', onVisibility)
      host.classList.remove('lamplit', 'lamp-hidden')
      for (const s of stations) s.removeAttribute('data-awake')
    }
  }, [])

  return (
    <>
      <div className="poolclip" aria-hidden="true">
        <div className="pool" ref={poolRef}>
          <i className="p1" />
          <i className="p2" />
          <i className="p3" />
        </div>
      </div>
      <div className="lamprail" aria-hidden="true">
        <div className="railline" ref={railRef} />
        <div className="carry" ref={carryRef}>
          <div className="halo" />
          <svg className="lampsvg" viewBox="0 0 170 210">
            <defs>
              <linearGradient id="lr-brass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c5d24" />
                <stop offset="40%" stopColor="#caa251" />
                <stop offset="65%" stopColor="#5c451b" />
                <stop offset="100%" stopColor="#2c2009" />
              </linearGradient>
              <linearGradient id="lr-glass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,220,150,0.10)" />
                <stop offset="55%" stopColor="rgba(255,200,110,0.22)" />
                <stop offset="100%" stopColor="rgba(255,180,90,0.08)" />
              </linearGradient>
              <radialGradient id="lr-flame" cx="50%" cy="62%" r="55%">
                <stop offset="0%" stopColor="#fff3cf" />
                <stop offset="45%" stopColor="#ffca6e" />
                <stop offset="100%" stopColor="#e0741f" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* the trolley collar gripping the rail */}
            <rect x="14" y="8" width="20" height="42" rx="4" fill="url(#lr-brass)" stroke="#3a2b0c" strokeWidth="1" />
            <circle cx="24" cy="16" r="3" fill="#241a06" />
            <circle cx="24" cy="42" r="3" fill="#241a06" />
            {/* the boom arm, cambered like an alidade, with its strut */}
            <path d="M 32 20 C 56 13 78 14 100 21 L 100 28 C 78 21 56 20 32 27 Z" fill="url(#lr-brass)" stroke="#3a2b0c" strokeWidth="1" />
            <path d="M 34 27 L 86 46 L 86 41 L 38 24 Z" fill="#8a6a2c" opacity="0.85" />
            {/* the hook and hanging ring */}
            <path d="M 100 28 C 104 31 104 37 100 40" fill="none" stroke="#8a6a2c" strokeWidth="3" strokeLinecap="round" />
            {/* the lamp itself, its handle threaded through the hanging ring */}
            <g transform="translate(52,28) scale(0.8)">
              <path d="M32 54 A 28 30 0 0 1 88 54" fill="none" stroke="#6b5426" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M42 52 Q 60 34 78 52 Z" fill="url(#lr-brass)" stroke="#8a6a2c" strokeWidth="1.2" />
              <ellipse cx="60" cy="54" rx="24" ry="5.5" fill="#33240d" stroke="#caa251" strokeWidth="1.3" />
              <path d="M42 58 C 35 78 35 95 43 110 L 77 110 C 85 95 85 78 78 58 Z" fill="url(#lr-glass)" stroke="rgba(202,162,81,0.55)" strokeWidth="1.2" />
              <line x1="47" y1="59" x2="47" y2="109" stroke="rgba(60,45,15,0.55)" strokeWidth="1.6" />
              <line x1="73" y1="59" x2="73" y2="109" stroke="rgba(60,45,15,0.55)" strokeWidth="1.6" />
              <g className="flamegrp">
                <g className="flamewob">
                  <ellipse cx="60" cy="90" rx="17" ry="20" fill="url(#lr-flame)" opacity="0.9" />
                  <path d="M60 74 C 54 84 53 92 60 100 C 67 92 66 83 60 74 Z" fill="#ffdf9a" />
                  <path d="M60 82 C 57 87 57 92 60 96.5 C 63 92 63 86.5 60 82 Z" fill="#fff6dd" />
                </g>
              </g>
              <rect x="57" y="100" width="6" height="6" fill="#1c1206" />
              <ellipse cx="60" cy="112" rx="21" ry="5" fill="#33240d" stroke="#caa251" strokeWidth="1.2" />
              <path d="M40 115 L 80 115 C 87 122 87 132 80 139 L 40 139 C 33 132 33 122 40 115 Z" fill="url(#lr-brass)" stroke="#8a6a2c" strokeWidth="1.2" />
              <circle cx="88" cy="127" r="5" fill="#5c451b" stroke="#caa251" strokeWidth="1.2" />
              <ellipse cx="60" cy="142" rx="27" ry="5" fill="#221809" stroke="#8a6a2c" strokeWidth="1.2" />
            </g>
            {/* the hanging ring paints over the handle: the lamp truly hangs */}
            <circle cx="100" cy="45" r="5" fill="none" stroke="url(#lr-brass)" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </>
  )
}
