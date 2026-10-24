const colors = {
  yellow: '#e8a24a',
  pink:   '#e07a5f',
}

/**
 * Inline emphasis — tints the text and gives it a soft underline.
 *
 * @param {React.ReactNode} children - Text to highlight
 * @param {'yellow'|'pink'} [color='yellow'] - Amber or film red-orange; unknown values fall back to yellow
 */
function Highlight({ children, color = 'yellow' }) {
  const c = colors[color] ?? colors.yellow
  return (
    <span className="font-display italic" style={{ color: c, textDecoration: 'underline', textDecorationColor: `${c}55`, textUnderlineOffset: '0.25em', textDecorationThickness: 1 }}>
      {children}
    </span>
  )
}

export default Highlight
