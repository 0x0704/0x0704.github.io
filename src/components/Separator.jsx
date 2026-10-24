/**
 * Faint strip of film sprocket holes between sections.
 */
function Separator() {
  return (
    <div className="w-full flex justify-center py-6">
      <div
        aria-hidden="true"
        className="w-3/4 h-2"
        style={{
          background: 'repeating-linear-gradient(to right, rgba(239,230,218,0.14) 0 8px, transparent 8px 20px)',
          maskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent)',
          borderRadius: 2,
        }}
      />
    </div>
  )
}

export default Separator
