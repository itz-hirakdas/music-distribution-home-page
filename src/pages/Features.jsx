import CallToAction from '../components/CallToAction.jsx'

export default function Features() {
  return (
    <>


<section style={{ background: "#14112b", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>Features</h1>
<p style={{ fontSize: "1.15rem", color: "#cfccea", maxWidth: "40rem" }}>Everything you need to release, protect and earn from your catalogue.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section id="features" style={{ background: "#ffffff" }}>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>Features that protect and grow your catalogue</h2>
<div className="grid">
<div className="card">
<h3>Digital Distribution</h3>
<p>Release singles, EPs and albums from one place.</p>
</div>
<div className="card">
<h3>Rights Management</h3>
<p>Manage Content ID claims and protect your recordings.</p>
</div>
<div className="card">
<h3>Music Publishing</h3>
<p>Register your songs and collect publishing royalties.</p>
</div>
<div className="card">
<h3>Royalty Splits</h3>
<p>Share earnings with producers, writers and featured artists.</p>
</div>
</div>
</div>
</section>

<section>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>More in your dashboard</h2>
<div className="grid">
<div className="card">
<h3>Analytics</h3>
<p>See streams and revenue by store and track.</p>
</div>
<div className="card">
<h3>Bulk upload</h3>
<p>Add a whole catalogue from a spreadsheet.</p>
</div>
<div className="card">
<h3>Pre-save links</h3>
<p>Build interest before release day.</p>
</div>
<div className="card">
<h3>Team access</h3>
<p>Invite managers and label staff.</p>
</div>
</div>
</div>
</section>

<CallToAction />
    </>
  )
}
