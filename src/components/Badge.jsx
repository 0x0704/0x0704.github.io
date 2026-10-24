/**
 * @param {{ children: React.ReactNode, color?: string, className?: string }} props
 */
function Badge({ children, color, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`date-stamp inline-block text-sm uppercase ${className}`}
      style={color ? { color, textShadow: `0 0 6px ${color}88` } : undefined}
    >
      {children}
    </div>
  )
}

export default Badge
