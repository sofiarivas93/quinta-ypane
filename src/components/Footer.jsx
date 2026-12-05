import { site, disclaimer } from '../data/property.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong className="footer__brand">{site.name}</strong>
          <p>{site.tagline} · {site.location}</p>
        </div>
        <p className="footer__disclaimer">{disclaimer}</p>
        <p className="footer__copy">© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
