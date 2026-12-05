import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site } from '../data/property.js'

const links = [
  { href: '#la-quinta', label: 'La quinta' },
  { href: '#espacios', label: 'Espacios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#modalidades', label: 'Venta y alquiler' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <a href="#inicio" className="nav__brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="32" height="32" />
          <span>{site.name}</span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="btn btn--accent btn--sm" onClick={() => setOpen(false)}>
            Agendar visita
          </a>
        </nav>

        <button
          className="nav__toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
