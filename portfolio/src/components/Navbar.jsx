import { useState, useEffect } from 'react'

export default function Navbar({ pages, currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on page change
  useEffect(() => {
    setMenuOpen(false)
  }, [currentPage])

  return (
    <nav className="navbar scrolled" id="navbar">
      <div className="navbar-inner">
        <button
          className="nav-logo"
          onClick={() => onNavigate(0)}
          style={{ cursor: 'pointer' }}
        >
          <span className="logo-bracket">&lt;</span>
          MERLIN
          <span className="logo-bracket">/&gt;</span>
        </button>

        <button
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {pages.map((page, idx) => (
            <li key={page.id}>
              <button
                className={`nav-link${currentPage === idx ? ' active' : ''}`}
                onClick={() => {
                  onNavigate(idx)
                  setMenuOpen(false)
                }}
              >
                <span className="nav-level">{page.level || 'HOME'}</span>
                {page.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Page indicator bar */}
      <div
        className="nav-progress"
        style={{ width: `${(currentPage / (pages.length - 1)) * 100}%` }}
      />
    </nav>
  )
}
