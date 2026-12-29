export default function Marquee({ label, items, style, reverse = false }) {
  // Repeated four times so the loop has no visible gap
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div className="marquee" style={style} role="img" aria-label={`${label}: ${items.join(', ')}`}>
      <div className={reverse ? 'track back' : 'track'} aria-hidden="true">
        {repeated.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
