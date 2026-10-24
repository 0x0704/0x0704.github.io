import { motion } from 'framer-motion'

// `icon` is the line-icon path data used on the mobile bar
const tabs = [
  { label: 'Home',          href: '#hero',     icon: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></> },
  { label: 'About',         href: '#about',    icon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></> },
  { label: 'Skills',        href: '#skills',   icon: <><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /></> },
  { label: 'Side Projects', href: '#projects', icon: <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" /> },
  { label: 'Contact',       href: '#contact',  icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></> },
]

function Navigation() {
  return (
    <>
      {/* Mobile top nav */}
      <nav aria-label="Mobile navigation" className="lg:hidden sticky top-0 z-50 bg-night/85 backdrop-blur-md border-b border-line">
        <div className="flex justify-around items-center max-w-md mx-auto px-4 py-2">
          {tabs.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              className="p-2.5 text-bone-dim transition-colors hover:text-amber focus-visible:text-amber"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icon}
              </svg>
            </a>
          ))}
        </div>
      </nav>

      {/* Desktop right-side links */}
      <nav aria-label="Desktop navigation" className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-4">
        {tabs.map(({ label, href }, i) => (
          <motion.a
            key={label}
            href={href}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
            className="group flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-bone-faint no-underline transition-colors hover:text-bone focus-visible:text-bone"
          >
            <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">{label}</span>
            <span className="block w-6 h-px bg-bone-faint transition-all group-hover:w-10 group-hover:bg-amber group-focus-visible:w-10 group-focus-visible:bg-amber" />
          </motion.a>
        ))}
      </nav>
    </>
  )
}

export default Navigation
