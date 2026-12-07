const folds = [-54, -36, -18, 0, 18, 36, 54]

export default function FoldedFan({ className = '' }) {
  return (
    <div className={`folded-fan ${className}`} aria-hidden="true" data-ambient>
      {folds.map((angle, index) => (
        <span key={angle} style={{ '--fan-angle': `${angle}deg`, '--fan-depth': `${index * 2}px`, '--fold-delay': `${index * -.32}s` }} />
      ))}
    </div>
  )
}
