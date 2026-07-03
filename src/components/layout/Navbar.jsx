import { useEffect, useState } from 'react'
import { navLinks, personalInfo } from '../../data/portfolioData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.add('is-loaded')
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen((open) => !open)

  return (
    <nav className="navbar wrap navbar--spaced nav-enter" aria-label="Main navigation">
      <div className="nav-logo">
        <span className="sq" aria-hidden="true">
          ■
        </span>{' '}
        {personalInfo.name}
      </div>

      <ul className={`nav-links${menuOpen ? ' is-open' : ''}`}>
        {navLinks.map(({ label, href }) => (
          <li key={href}>
            <a href={href} data-nav onClick={closeMenu}>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="nav-cta">
        Say hi 👋
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        ☰
      </button>
    </nav>
  )
}
