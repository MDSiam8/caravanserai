/**
 * The road line: one quiet serif line at the top of every route. Wordmark
 * home, then the Compass (which becomes the Contract once one is signed),
 * then the Sky. Small caps, no borders, no pills; the current stop is
 * simply cream, because gold is earned light, not chrome.
 *
 * `here` names the current stop: 'home' | 'compass' | 'sky'.
 */
import { Link } from 'react-router-dom'
import { useLangProgress } from '@/state/progress'

export function RoadLine({ here }: { here?: string }) {
  const contracts = useLangProgress((s) => s.contracts)
  const signed = Object.keys(contracts ?? {}).length > 0
  return (
    <nav className="roadline" aria-label="The road">
      <Link className="rl-mark" to="/" aria-current={here === 'home' ? 'page' : undefined}>
        The Caravanserai
      </Link>
      <span className="rl-span" aria-hidden="true" />
      <Link className="rl-stop" to="/compass" aria-current={here === 'compass' ? 'page' : undefined}>
        {signed ? 'The Contract' : 'The Compass'}
      </Link>
      <Link className="rl-stop" to="/sky" aria-current={here === 'sky' ? 'page' : undefined}>
        The Sky
      </Link>
    </nav>
  )
}
