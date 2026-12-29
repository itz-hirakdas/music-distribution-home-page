const BARS = Array.from({ length: 56 }, (_, i) => ({
  height: `${Math.round(25 + 70 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)))}%`,
  animationDelay: `${-(i % 9) * 0.17}s`,
}))
const NOTES = [['♪', 6, 0], ['♫', 22, -5], ['♩', 48, -2], ['♬', 71, -7], ['♪', 92, -3.5]]

export default function MusicBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="vinyl" />
      {NOTES.map(([note, left, delay]) => (
        <span key={left} className="note" style={{ left: `${left}%`, animationDelay: `${delay}s` }}>{note}</span>
      ))}
      <div className="wave">
        {BARS.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
    </div>
  )
}
