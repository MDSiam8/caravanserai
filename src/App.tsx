/**
 * The Caravanserai's roads. The Scribe's Road shell replaced the
 * guards-first placeholders: the landing scene is the front door, the
 * Compass places and contracts, the Sky holds the earned light, the
 * Frequency Ledger is published whole at /ledger/bn, and each built night
 * is a room of its own (NightPage, from the mechanics suite).
 *
 * Titles: routes set their own name through useTitle. App only titles what
 * it renders directly (the 404); every other page titles itself, owned by
 * that page's author.
 */
import { lazy, Suspense, type ComponentType } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { Landing } from './pages/Landing'
import { CompassPage } from './pages/Compass'
import { SkyPage } from './pages/Sky'
import { NightPage } from './pages/NightPage'
import { useTitle } from './lib/title'
import { MsFrame } from './scene/frame'

/*
 * The published Frequency Ledger page lands with the ledger wave; imported
 * blind. Its export name is not pinned, so accept a default export or
 * either likely named export without breaking the lazy contract.
 */
const LedgerPage = lazy(() =>
  import('./pages/Ledger').then((m) => {
    const mod = m as Record<string, unknown>
    return { default: (mod.default ?? mod.Ledger ?? mod.LedgerPage) as ComponentType }
  })
)

function NotFound() {
  useTitle('Off the map')
  return (
    <div className="sroad">
      <div className="pagecol">
        <div className="panel">
          <MsFrame />
          <p className="rubric">off the map</p>
          <h2>This road is not drawn yet</h2>
          <p className="prose" style={{ textAlign: 'center' }}>
            Nothing lives at this address. The caravan knows the way back.
          </p>
          <div className="stepnav">
            <Link className="goldbtn" to="/">
              Return to the caravanserai
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/compass" element={<CompassPage />} />
      <Route path="/sky" element={<SkyPage />} />
      <Route
        path="/ledger/bn"
        element={
          <Suspense fallback={null}>
            <LedgerPage />
          </Suspense>
        }
      />
      <Route path="/night/:trackId/:nightId" element={<NightPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
