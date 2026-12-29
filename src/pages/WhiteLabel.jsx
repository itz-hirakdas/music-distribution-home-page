import CallToAction from '../components/CallToAction.jsx'

export default function WhiteLabel() {
  return (
    <>


<section style={{ background: "#14112b", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>White Label Distribution</h1>
<p style={{ fontSize: "1.15rem", color: "#cfccea", maxWidth: "40rem" }}>Run a distribution business under your own brand.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>What you get</h2>
<div className="grid">
<div className="card">
<h3>Your branding</h3>
<p>Your logo, colours and domain.</p>
</div>
<div className="card">
<h3>Artist accounts</h3>
<p>Onboard and manage artists and labels.</p>
</div>
<div className="card">
<h3>Release review</h3>
<p>Approve or return releases before delivery.</p>
</div>
<div className="card">
<h3>Royalty reports</h3>
<p>Share earnings and reports with your users.</p>
</div>
</div>
</div>
</section>
<section style={{ background: "#ffffff" }}>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>How to start</h2>
<div className="grid">
<div className="card">
<h3>1. Request a demo</h3>
<p>Tell us about your business.</p>
</div>
<div className="card">
<h3>2. Set up your brand</h3>
<p>Add your logo and domain.</p>
</div>
<div className="card">
<h3>3. Invite artists</h3>
<p>Start accepting releases.</p>
</div>
</div>
</div>
</section>

<CallToAction />
    </>
  )
}
