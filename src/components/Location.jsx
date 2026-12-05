import { MapPin, Phone, Mail } from 'lucide-react'
import { site } from '../data/property.js'

export default function Location() {
  return (
    <section id="ubicacion" className="section">
      <div className="container location">
        <div className="location__info">
          <span className="eyebrow">Ubicación</span>
          <h2>Cerca de la ciudad, rodeada de naturaleza</h2>
          <ul className="contact-list">
            <li><MapPin size={20} /> {site.location}</li>
            <li><Phone size={20} /> {site.phoneDisplay}</li>
            <li><Mail size={20} /> {site.email}</li>
          </ul>
          <a
            className="btn btn--outline"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
          >
            Abrir en Google Maps
          </a>
        </div>
        <div className="location__map">
          <iframe
            title="Mapa de ubicación"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
