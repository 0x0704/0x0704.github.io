const VALID_LEVELS = [1, 2, 3, 4]

/**
 * Section heading with optional subtitle and a short amber rule.
 *
 * @param {React.ReactNode} children - Heading text
 * @param {string} [subtitle] - Smaller muted line below the heading
 * @param {string} [jp] - Small Japanese label shown above the heading
 * @param {1|2|3|4} [level=2] - Heading level (h1–h4); invalid values fall back to h2
 */
function Header({ children, subtitle, jp, level = 2 }) {
  const Tag = `h${VALID_LEVELS.includes(level) ? level : 2}`
  return (
    <div className="mb-12">
      {jp && (
        <p lang="ja" className="text-amber text-lg mb-3">{jp}</p>
      )}
      <Tag className="section-heading text-5xl md:text-6xl text-bone">{children}</Tag>
      {subtitle && (
        <p className="text-bone-dim mt-4 text-base">{subtitle}</p>
      )}
    </div>
  )
}

export default Header
