import { useState } from 'react'
import CallToAction from '../components/CallToAction.jsx'

export default function Support() {
  const [note, setNote] = useState('')

  // TODO: send the message to your backend (Supabase or Express)
  const send = (e) => {
    e.preventDefault()
    setNote('This form is not connected yet, so nothing was sent.')
  }

  return (
    <>
<section className="music" style={{ background: "#0b0b0f", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>Support</h1>
<p style={{ fontSize: "1.15rem", color: "#c4c4d4", maxWidth: "40rem" }}>Questions about a release, a claim or a payout? We are here to help.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section style={{ background: '#15151b' }}><div className="wrap sec" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}><h2>How we can help</h2><div className="grid"><div className="card"><h3>Free plan</h3><p>Raise a ticket. We reply within 48–72 hours.</p></div><div className="card"><h3>Artist and Pro</h3><p>24-hour support and a WhatsApp group.</p></div><div className="card"><h3>Label</h3><p>A dedicated manager, same-day replies and call support.</p></div><div className="card"><h3>Email us</h3><p>[SUPPORT EMAIL]</p></div></div></div></section>

<section>
  <div className="wrap sec calc">
    <h2>Send us a message</h2>
    <form onSubmit={send}>
      <label htmlFor="nm">Your name</label>
      <input id="nm" className="field" required />
      <label htmlFor="em">Email</label>
      <input id="em" type="email" className="field" required />
      <label htmlFor="ms">How can we help?</label>
      <textarea id="ms" rows="5" className="field" required />
      <button type="submit" className="btn primary">Send message</button>
    </form>
    <p aria-live="polite">{note}</p>
  </div>
</section>
<CallToAction />
    </>
  )
}
