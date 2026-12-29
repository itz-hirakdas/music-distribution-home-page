
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BRAND } from '../config.js'

const MENU = [
  { label: 'Sell Your Music', to: '/sell-your-music' },
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Support', to: '/support' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash, key])

  return (
    <header className="site-header">
      <div className="wrap header-row">

        <Link to="/" className="logo">
          {BRAND}
        </Link>

        <button
          className="menubtn"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          className={open ? 'nav open' : 'nav'}
          aria-label="Main navigation"
        >
          <div className="links">
            {MENU.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={pathname === item.to ? 'nav-active' : ''}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <a className="login" href="#start">
            Log in
          </a>

          <a className="btn primary header-cta" href="#start">
            Get Started
          </a>
        </nav>

      </div>
    </header>
  )
}
