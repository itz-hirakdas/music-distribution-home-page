import { Link } from 'react-router-dom'
import { BRAND } from '../config.js'

export default function Footer() {
  return (
<footer style={{ background: "#0b0b0f", color: "#c4c4d4" }}>
<div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px", paddingTop: "40px", paddingBottom: "40px" }}>
<strong style={{ color: "#ffffff" }}>{BRAND}</strong>
<span>
<Link to="/sell-your-music" style={{ color: "#c4c4d4" }}>Sell Your Music</Link> ·{' '}
<Link to="/services" style={{ color: "#c4c4d4" }}>Services</Link> ·{' '}
<Link to="/pricing" style={{ color: "#c4c4d4" }}>Pricing</Link> ·{' '}
<Link to="/support" style={{ color: "#c4c4d4" }}>Support</Link>
</span>
<span>Privacy Policy · Terms · Refund Policy · Contact</span>
<span>© 2026 {BRAND}</span>
</div>
</footer>
  )
}
