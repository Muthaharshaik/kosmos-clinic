import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import './Header.css'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#treatments', label: 'Treatments' },
  { href: '#doctors', label: 'Our Doctors' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export const Logo = ({ light = false }) => (
  <a href="#home" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Kosmos Skin & Hair Clinic">
    <svg className="logo__mark" viewBox="0 0 40 48" aria-hidden="true">
      <path d="M22 2c-9 8-14 18-12 30 1 6 4 10 8 13-2-8-1-17 4-25 3-5 5-11 0-18z" fill="currentColor" />
      <path d="M30 26c-6 1-11 6-12 13 6 0 12-5 12-13z" fill="var(--gold)" />
      <path d="M33 5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="var(--gold)" />
    </svg>
    <span className="logo__text">
      <strong>KOSMOS</strong>
      <small>SKIN & HAIR CLINIC</small>
    </span>
  </a>
)

export const Header = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${open ? 'header--open' : ''}`}>
      <div className="header__container">
        <Logo />

        <nav className={`header__nav ${open ? 'header__nav--open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#appointment" className="btn btn--primary header__mobile-cta" onClick={() => setOpen(false)}>
            Book Appointment
          </a>
        </nav>

        <div className="header__actions">
          <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="header__phone" aria-label="Call us">
            <Phone size={16} />
            <span>{clinic.phone}</span>
          </a>
          <a href="#appointment" className="btn btn--primary header__appointment">
            Book Appointment
          </a>
          <button
            className="header__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  )
}
