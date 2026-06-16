import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/activities', label: 'Activities' },
  { to: '/extracurricular', label: 'Extracurricular' },
  { to: '/projects', label: 'Projects' },
  { to: '/growth', label: 'Growth' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        padding: scrolled ? '12px 0' : '20px 0',
        background: scrolled ? 'rgba(2,2,10,0.7)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(123,44,255,0.2)' : '1px solid transparent',
        transition: 'all .4s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 10,
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 900,
              fontSize: 20,
              letterSpacing: '0.15em',
              background: 'linear-gradient(120deg,#fff,#c7b8ff,#67e8f9)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            AIRA
          </span>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 10,
              letterSpacing: '0.4em',
              color: 'rgba(199,184,255,0.6)',
              textTransform: 'uppercase',
            }}
          >
            · Galaxy
          </span>
        </Link>

        {/* desktop links */}
        <div className="nav-links-desktop" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={({ isActive }) => ({
                padding: '8px 16px',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: isActive ? '#fff' : 'rgba(230,232,255,0.65)',
                borderRadius: 999,
                background: isActive ? 'rgba(123,44,255,0.18)' : 'transparent',
                border: isActive
                  ? '1px solid rgba(123,44,255,0.4)'
                  : '1px solid transparent',
                transition: 'all .3s ease',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="nav-toggle"
          style={{
            display: 'none',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff',
            width: 42,
            height: 42,
            borderRadius: 12,
            cursor: 'pointer',
            fontSize: 18,
          }}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div
          className="nav-mobile"
          style={{
            display: 'none',
            padding: '16px 28px 24px',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                padding: '14px 18px',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 14,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: isActive ? '#fff' : 'rgba(230,232,255,0.7)',
                borderRadius: 12,
                background: isActive ? 'rgba(123,44,255,0.2)' : 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-links-desktop { display: none !important; }
          .nav-toggle { display: inline-flex !important; align-items: center; justify-content: center; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
