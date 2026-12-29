import RoyaltyCalculator from '../components/RoyaltyCalculator.jsx'
import CallToAction from '../components/CallToAction.jsx'

export default function Tools() {
  return (
    <>


<section style={{ background: "#14112b", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>Music Tools</h1>
<p style={{ fontSize: "1.15rem", color: "#cfccea", maxWidth: "40rem" }}>Check and plan your release before you submit it.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section id="tools" className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>Tools for your next release</h2>
<div className="grid">
<div className="card">
<h3>ISRC & UPC Finder</h3>
<p>Look up the codes of a released song.</p>
</div>
<div className="card">
<h3>Cover Art Checker</h3>
<p>Check size and format before you upload.</p>
</div>
<div className="card">
<h3>Royalty Calculator</h3>
<p>Estimate what your streams could earn.</p>
</div>
</div>
</section>

<RoyaltyCalculator />
<CallToAction />
    </>
  )
}
