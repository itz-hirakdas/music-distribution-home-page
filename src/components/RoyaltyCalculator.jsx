import { useState } from 'react'

export default function RoyaltyCalculator() {
  const [streams, setStreams] = useState(10000)
  const [rate, setRate] = useState(0.1)
  const [share, setShare] = useState(80)
  const total = Math.max(0, (streams * rate * share) / 100)

  return (
    <section style={{ background: '#ffffff' }}>
      <div className="wrap sec calc">
        <h2>Royalty Calculator</h2>
        <p>Enter your own figures. Actual store rates vary by platform and country.</p>
        <label htmlFor="st">Streams</label>
        <input id="st" type="number" min="0" className="field" value={streams} onChange={(e) => setStreams(e.target.value)} />
        <label htmlFor="rt">Rate per stream (₹)</label>
        <input id="rt" type="number" min="0" step="0.01" className="field" value={rate} onChange={(e) => setRate(e.target.value)} />
        <label htmlFor="sh">Your share (%)</label>
        <input id="sh" type="number" min="0" max="100" className="field" value={share} onChange={(e) => setShare(e.target.value)} />
        <p className="total" aria-live="polite">
          Estimated: ₹{total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
        </p>
      </div>
    </section>
  )
}
