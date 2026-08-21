import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
/*
 * Import order is load order: the shell sheet (app.css → tokens →
 * scribe-road.css) must land BEFORE the component sheets that App pulls in
 * (mechanics.css and friends), so a component style of equal specificity
 * always wins over the shell. Do not move app.css below App.
 */
import './app.css'
import { App } from './App'

/* The pause-the-walk choice survives a reload on any route. */
try {
  if (localStorage.getItem('cv-still') === '1') document.documentElement.classList.add('still')
} catch {
  /* storage may be unavailable; the walk simply resumes */
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
)
