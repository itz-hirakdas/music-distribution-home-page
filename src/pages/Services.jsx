import CallToAction from '../components/CallToAction.jsx'

export default function Services() {
  return (
    <>


<section className="music" style={{ background: "#0b0b0f", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>Services</h1>
<p style={{ fontSize: "1.15rem", color: "#c4c4d4", maxWidth: "40rem" }}>Hands-on help for artists and labels.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section id="services" className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>Services for artists and labels</h2>
<div className="grid">
<div className="card">
<h3>Artist profile linking</h3>
<p>Keep every release on the right artist page.</p>
</div>
<div className="card">
<h3>Smart links and pre-save</h3>
<p>Share one link for all stores, before and after release day.</p>
</div>
<div className="card">
<h3>Label management</h3>
<p>Handle multiple artists, team access and bulk uploads.</p>
</div>
</div>
</section>

<section style={{ background: "#15151b" }}>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>Also available</h2>
<div className="grid">
<div className="card">
<h3>Official Artist Channel</h3>
<p>Request a verified artist channel on YouTube.</p>
</div>
<div className="card">
<h3>Channel whitelisting</h3>
<p>Stop claims on your own channels.</p>
</div>
<div className="card">
<h3>Publishing registration</h3>
<p>Register the songs you write.</p>
</div>
<div className="card">
<h3>Support</h3>
<p>Help by ticket, WhatsApp or call, depending on your plan.</p>
</div>
</div>
</div>
</section>

<CallToAction />
    </>
  )
}
