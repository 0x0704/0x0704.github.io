import { TEMPLATES } from './templates.js'

/** Small floating pill for flipping between the site's templates. */
function TemplateSwitcher({ current, onChange }) {
  return (
    <nav
      aria-label="Site template"
      className="fixed bottom-4 left-4 sm:left-auto sm:right-4 z-[9999] flex items-center gap-1 rounded-full bg-[#1a1714]/80 p-1 font-mono text-[11px] text-white/70 shadow-lg backdrop-blur"
    >
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          title={t.name}
          aria-label={`Template ${t.label}: ${t.name}`}
          aria-pressed={current === t.id}
          onClick={() => onChange(t.id)}
          className={`h-7 w-7 rounded-full transition-colors ${current === t.id ? 'bg-white text-[#1a1714]' : 'hover:bg-white/15 hover:text-white'}`}
        >
          {t.label}
        </button>
      ))}
    </nav>
  )
}

export default TemplateSwitcher
