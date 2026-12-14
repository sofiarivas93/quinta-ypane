import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { site } from '../data/property.js'
import { whatsappLink } from '../whatsapp.js'

export default function Location() {
  return (
    <section id="ubicacion" className="section section--cream">
      <div className="container location">
        <div className="location__info">
          <span className="eyebrow">Ubicación y contacto</span>
          <h2>Cerca de la ciudad, rodeada de naturaleza</h2>
          <ul className="contact-list">
            <li><MapPin size={20} /> {site.location}</li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer">
                <MessageCircle size={20} /> WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:+${site.whatsapp}`}>
                <Phone size={20} /> Llamar al {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Consulta de alquiler – Quinta Doña Paty')}`}>
                <Mail size={20} /> {site.email}
              </a>
            </li>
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
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
