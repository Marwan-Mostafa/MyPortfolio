// The frame every icon shares. Icons are hidden from screen readers, so the text next to them
// names the action. `move` says how the icon reacts when its link or button is engaged.
export default function Icon({ size = 20, viewBox = '0 0 24 24', solid = false, move = {}, className = '', children }) {
  const paint = solid
    ? { fill: 'currentColor' }
    : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' }

  const motion = { '--move-x': move.x, '--move-y': move.y, '--turn': move.turn, '--grow': move.grow }

  return (
    <svg width={size} height={size} viewBox={viewBox} aria-hidden="true" className={`icon ${className}`} style={motion} {...paint}>
      {children}
    </svg>
  )
}
