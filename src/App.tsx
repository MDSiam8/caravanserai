/**
 * The Caravanserai's roads. The Scribe's Road shell replaced the
 * guards-first placeholders: the landing scene is the front door, the
 * Compass places and contracts, the Sky holds the earned light, and each
 * built night is a room of its own (NightPage, from the mechanics suite).
 */
import { Link, Route, Routes } from 'react-router-dom'
import { Landing } from './pages/Landing'
import { CompassPage } from './pages/Compass'
import { SkyPage } from './pages/Sky'
import { NightPage } from './pages/NightPage'
import { MsFrame } from './scene/frame'

function NotFound() {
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
      <Route path="/night/:trackId/:nightId" element={<NightPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
