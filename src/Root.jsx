import { Suspense, lazy, useEffect, useState } from 'react'
import TemplateSwitcher from './TemplateSwitcher.jsx'
import { STORAGE_KEY, THEME_COLORS, initialTemplate } from './templates.js'

const apps = {
  notebook: lazy(() => import('./templates/notebook/App.jsx')),
  film: lazy(() => import('./App.jsx')),
  journal: lazy(() => import('./templates/journal/App.jsx')),
}

export default function Root() {
  const [template, setTemplate] = useState(initialTemplate)
  const App = apps[template]

  useEffect(() => {
    document.documentElement.dataset.template = template
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[template])
  }, [template])

  // Only an explicit pick is remembered, so a later change of default still reaches visitors
  const change = (id) => {
    try { localStorage.setItem(STORAGE_KEY, id) } catch { /* storage blocked */ }
    setTemplate(id)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Suspense fallback={null}>
        <App />
      </Suspense>
      {/* The switcher is only for local dev; the live site shows one template (?t=1|2|3 still works) */}
      {import.meta.env.DEV && <TemplateSwitcher current={template} onChange={change} />}
    </>
  )
}

