import { motion } from 'framer-motion'

const tabs = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Side Projects', href: '#projects' },
  { label: 'Contact',    href: '#contact' },
]

function Navigation() {
  return (
    <>
      {/* Mobile top nav */}
      <nav aria-label="Mobile navigation" className="lg:hidden sticky top-0 z-50 bg-night/80 backdrop-blur-md border-b border-line py-3">
        <div className="flex justify-center gap-6 flex-wrap">
          {tabs.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-bone-dim text-sm px-3 py-1.5 rounded-full transition-colors hover:text-bone hover:bg-white/5"
            >
              {label}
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
