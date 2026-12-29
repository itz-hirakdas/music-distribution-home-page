import CallToAction from '../components/CallToAction.jsx'

export default function SellYourMusic() {
  return (
    <>


<section className="music" style={{ background: "#0b0b0f", color: "#ffffff" }}>
<div className="wrap sec rise" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
<h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.4rem)", lineHeight: "1.1" }}>Sell Your Music</h1>
<p style={{ fontSize: "1.15rem", color: "#c4c4d4", maxWidth: "40rem" }}>Put your songs in stores and earn each time they are streamed or bought.</p>
<div>
<a className="btn lime" href="#start">Get Started</a>
</div>
</div>
</section>
<section id="sell" className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>Sell your music in three steps</h2>
<div className="grid">
<div className="card">
<strong style={{ color: "#a99dff" }}>Step 1</strong>
<h3>Upload</h3>
<p>Add your audio, cover art and song details.</p>
</div>
<div className="card">
<strong style={{ color: "#a99dff" }}>Step 2</strong>
<h3>Review</h3>
<p>We check quality and metadata, then deliver to the stores you choose.</p>
</div>
<div className="card">
<strong style={{ color: "#a99dff" }}>Step 3</strong>
<h3>Earn</h3>
<p>Follow streams and royalties, and withdraw to your bank.</p>
</div>
</div>
</section>

<section style={{ background: "#15151b" }}>
<div className="wrap sec" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
<h2>What you need before uploading</h2>
<div className="grid">
<div className="card">
<h3>Audio file</h3>
<p>A final WAV master of each track.</p>
</div>
<div className="card">
<h3>Cover art</h3>
<p>A square 3000 × 3000 px image without web links or store logos.</p>
</div>
<div className="card">
<h3>Song details</h3>
<p>Title, artists, writers, language and release date.</p>
</div>
<div className="card">
<h3>Rights</h3>
<p>You own the music or have permission to release it.</p>
</div>
</div>
</div>
</section>

<CallToAction />
    </>
  )
}
