import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/mining-services', label: 'Mining Services' },
    { to: '/logistics-services', label: 'Logistics & Events' },
    { to: '/ict-consulting', label: 'ICT & Governance' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-logo">
          MMAKWENA <span className="accent">PROJECTS</span>
        </Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)}>
          {open ? <HiX /> : <HiMenu />}
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={location.pathname === link.to ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
