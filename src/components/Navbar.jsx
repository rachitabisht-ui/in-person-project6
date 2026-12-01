// Navbar
// State it needs: is the mobile menu open? (a boolean)
//
// Week 7 toggled the menu by changing classes on the DOM directly. Here the open/closed fact
// lives in React state, and the className is computed from that state on every render.

import { useState } from 'react'
import { scrollToSection } from '../utils/scrollToSection'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  // false = menu closed (the default when the page loads)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Hamburger click: flip the boolean. Using the "prev" form means we always
  // flip the latest value, never a stale one.
  const toggleMenu = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  // Link click: prevent the jump, scroll smoothly, then close the menu.
  const handleNavClick = (e) => {
    scrollToSection(e)
    setIsMobileMenuOpen(false)
  }

  return (
    <nav id="navbar">
      <div className="nav-brand">
        <span>Alex Johnson</span>
      </div>

      {/* className is DERIVED from state: "nav-menu active" when open, "nav-menu" when closed */}
      <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        {navLinks.map(link => (
          <li key={link.href}>
            <a href={link.href} className="nav-link" onClick={handleNavClick}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* The hamburger. The same state also adds "active" here, which animates it into an X (see App.css). */}
      <div
        className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        role="button"
        aria-label="Toggle navigation menu"
        aria-expanded={isMobileMenuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  )
}

export default Navbar
