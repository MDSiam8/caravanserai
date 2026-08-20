import { Route, Routes } from 'react-router-dom'

/**
 * Guards-first scaffold. These holds are placeholders the layout guard can
 * drive; the Scribe's Road shell, the Compass, and the sky replace them as
 * the vertical slice lands. Copy here obeys the laws: honest, no promises
 * the Proof cannot check.
 */
function Hold({ title, line }: { title: string; line: string }) {
  return (
    <main className="hold">
      <div>
        <h1>{title}</h1>
        <p>{line}</p>
        <p className="fine">LANGUAGES.SIAMACADEMY.ORG · GUARDS BEFORE CONTENT</p>
      </div>
    </main>
  )
}

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Hold
            title="The Caravanserai"
            line="Four scripts, thirty nights, thirty honest minutes a night. The inn is being built, and its checks were built first. Free today."
          />
        }
      />
      <Route path="/compass" element={<Hold title="The Skill Compass" line="Five skills, placed separately, verified kindly. Arriving with the first track." />} />
      <Route path="/sky" element={<Hold title="The Sky" line="One star per promise, none lit until earned. Arriving with the first track." />} />
      <Route path="*" element={<Hold title="The Caravanserai" line="This road is not drawn yet." />} />
    </Routes>
  )
}
