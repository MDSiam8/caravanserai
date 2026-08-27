/**
 * The road line: the Observatory's nav band, ported from the r2-fusion
 * design source. Wordmark, then the Compass (which becomes the Contract
 * once one is signed) and the Sky, then the engraved thirty-night scale.
 *
 * Props (pinned interface):
 *   here?       names the current stop: 'home' | 'compass' | 'sky' | ...
 *   nightIndex? 1-based night the learner is on. With it, the scale gets
 *               gold fill under the walked nights and an index pointer;
 *               without it, the scale is shown unpointed.
 *
 * On the landing the band stays the quiet floating line over the painted
 * sky (scribe-road.css handles that via :has(+ .hero)); everywhere else it
 * is the sticky brass-ruled band.
 *
 * This file also exports EngravedScale, the shared numbers-on-a-scale
 * readout every claimed number renders on (minutes, seated sorts, words
 * read, stars lit). Wave-2 surfaces import it from here.
 */
import { Link } from 'react-router-dom'
import { useLangProgress } from '@/state/progress'

/**
 * EngravedScale — a graduated brass rule with an honest gold fill.
 *
 *   <EngravedScale max={30} value={24} unit="minutes, measured" />
 *
 *   max        the promised total (right end of the rule)
 *   value      the measured amount; gold fills exactly this far, and the
 *              index triangle plus numeral sit over it. Omit for an
 *              unpointed rule.
 *   unit       optional italic label engraved above the left end
 *   majorEvery a labeled-weight tick every N graduations (default 5)
 *
 * Renders a block SVG that fills its container's width. Gold appears only
 * under `value` — earned light, never chrome. Numbers are engraved at
 * 15px+ equivalents at natural size; keep the rule at least 220px wide.
 */
export function EngravedScale({
  max,
  value,
  unit,
  majorEvery = 5,
}: {
  max: number
  value?: number
  unit?: string
  majorEvery?: number
}) {
  const x0 = 14
  const x1 = 306
  const y = 40
  const step = (x1 - x0) / max
  const ticks = []
  for (let m = 0; m <= max; m++) {
    const x = x0 + m * step
    const major = m % majorEvery === 0
    ticks.push(<line key={m} x1={x} y1={y} x2={x} y2={y - (major ? 11 : 6)} stroke="var(--sr-grad-dim)" strokeWidth={major ? 1.6 : 1} />)
  }
  const xv = value === undefined ? null : x0 + Math.max(0, Math.min(max, value)) * step
  return (
    <svg
      className="scalerule"
      viewBox="0 0 320 66"
      role="img"
      aria-label={
        value === undefined
          ? `A rule graduated from zero to ${max}${unit ? ', ' + unit : ''}, not yet pointed.`
          : `A rule graduated from zero to ${max}${unit ? ', ' + unit : ''}. The index stands at ${value}.`
      }
    >
      <line x1={x0} y1={y} x2={x1} y2={y} stroke="var(--sr-brass-dark)" strokeWidth="3" />
      <line x1={x0} y1={y - 1.4} x2={x1} y2={y - 1.4} stroke="var(--sr-brass)" strokeWidth="1" opacity="0.85" />
      {ticks}
      {xv !== null && (
        <>
          {xv > x0 && <line x1={x0} y1={y + 4} x2={xv} y2={y + 4} stroke="var(--sr-gold)" strokeWidth="4" strokeLinecap="round" />}
          <path d={`M ${xv} ${y - 15} l 5.5 -8 l -11 0 z`} fill="var(--sr-gold-hi)" />
          <text x={xv} y={y - 27} textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--sr-gold-hi)">
            {value}
          </text>
        </>
      )}
      <text x={x0} y={y + 20} textAnchor="middle" fontSize="13.5" fill="var(--sr-skydim)">
        0
      </text>
      <text x={x1} y={y + 20} textAnchor="middle" fontSize="13.5" fill="var(--sr-skydim)">
        {max}
      </text>
      {unit && (
        <text x={x0} y={14} fontSize="15" fontStyle="italic" fill="var(--sr-skydim)">
          {unit}
        </text>
      )}
    </svg>
  )
}

/** The thirty-night road cut as a rule: compact, for the nav band. */
function RoadRule({ nightIndex }: { nightIndex?: number }) {
  const x0 = 12
  const x1 = 308
  const y = 24
  const step = (x1 - x0) / 29
  const walked = nightIndex === undefined ? 0 : Math.max(0, nightIndex - 1)
  const ticks = []
  for (let i = 1; i <= 30; i++) {
    const x = x0 + (i - 1) * step
    const major = i === 1 || i % 5 === 0
    ticks.push(
      <line
        key={i}
        x1={x}
        y1={y}
        x2={x}
        y2={y - (major ? 9 : 5)}
        stroke={i <= walked ? 'var(--sr-gold)' : 'var(--sr-grad-dim)'}
        strokeWidth={major ? 1.6 : 1}
      />,
    )
  }
  const ix = nightIndex === undefined ? null : x0 + (Math.max(1, Math.min(30, nightIndex)) - 1) * step
  return (
    <svg
      viewBox="0 0 320 40"
      role="img"
      aria-label={
        nightIndex === undefined
          ? 'The thirty night road, engraved as a rule.'
          : `The thirty night road, engraved as a rule. ${walked} night${walked === 1 ? '' : 's'} walked; the index sits on night ${nightIndex}.`
      }
    >
      <line x1={x0} y1={y} x2={x1} y2={y} stroke="var(--sr-brass-dark)" strokeWidth="2.6" />
      <line x1={x0} y1={y - 1} x2={x1} y2={y - 1} stroke="var(--sr-brass)" strokeWidth="1" opacity="0.8" />
      {ticks}
      {ix !== null && (
        <>
          {walked > 0 && <line x1={x0} y1={y + 3} x2={x0 + walked * step} y2={y + 3} stroke="var(--sr-gold)" strokeWidth="3" strokeLinecap="round" />}
          <path d={`M ${ix} ${y - 13} l 5 -7 l -10 0 z`} fill="var(--sr-gold-hi)" />
          <text x={ix} y={y - 24} textAnchor="middle" fontSize="15" fontWeight="600" fill="var(--sr-gold-hi)">
            {nightIndex}
          </text>
        </>
      )}
      <text x={x1} y={y - 13} textAnchor="middle" fontSize="13" fill="var(--sr-skydim)">
        30
      </text>
    </svg>
  )
}

export function RoadLine({ here, nightIndex }: { here?: string; nightIndex?: number }) {
  const contracts = useLangProgress((s) => s.contracts)
  const signed = Object.keys(contracts ?? {}).length > 0
  return (
    <nav className="roadline" aria-label="The road">
      <Link className="rl-mark" to="/" aria-current={here === 'home' ? 'page' : undefined}>
        The Caravanserai
      </Link>
      <Link className="rl-stop" to="/compass" aria-current={here === 'compass' ? 'page' : undefined}>
        {signed ? 'The Contract' : 'The Compass'}
      </Link>
      <Link className="rl-stop" to="/sky" aria-current={here === 'sky' ? 'page' : undefined}>
        The Sky
      </Link>
      <div className="rl-road">
        <RoadRule nightIndex={nightIndex} />
        {nightIndex !== undefined && (
          <span className="rl-night">
            Night <b>{nightIndex}</b> of 30
          </span>
        )}
      </div>
    </nav>
  )
}
