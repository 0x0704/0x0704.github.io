export const TEMPLATES = [
  { id: 'notebook', label: '1', name: 'Notebook' },
  { id: 'film', label: '2', name: 'Late-night film' },
  { id: 'journal', label: '3', name: 'Scrapbook' },
]

const DEFAULT_TEMPLATE = 'journal'
export const STORAGE_KEY = 'site-template'

// Browser toolbar colour (meta theme-color) per template
export const THEME_COLORS = { notebook: '#f4f1e8', film: '#0e0b09', journal: '#d4ccc0' }

// ?t=1|2|3 (or the template id) in the URL wins, then (in dev) the last pick, then the default
export function initialTemplate() {
  const param = new URLSearchParams(window.location.search).get('t')
  const fromUrl = TEMPLATES.find((t) => t.label === param || t.id === param)
  if (fromUrl) return fromUrl.id
  // The switcher only exists in dev, so the live site ignores any saved pick
  if (!import.meta.env.DEV) return DEFAULT_TEMPLATE
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (TEMPLATES.some((t) => t.id === saved)) return saved
  } catch { /* storage blocked */ }
  return DEFAULT_TEMPLATE
}
