import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import logo from '../assets/dr-naveena-logo.png'
import './Header.css'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#treatments', label: 'Treatments' },
  { href: '#doctors', label: 'Dr. Naveena' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export const Logo = ({ light = false }) => (
  <a href="#home" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Dr. Naveena's Skin & Hair Clinic">
    <img src={logo} alt="" className="logo__img" />
    <span className="logo__text">
      <strong>DR. NAVEENA'S</strong>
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
