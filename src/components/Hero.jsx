import { ArrowRight, MapPin } from 'lucide-react'
import { hero, site, stats } from '../data/property.js'
import { whatsappLink } from '../whatsapp.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${hero.image}), linear-gradient(135deg, #2b5640, #1d3a2a 60%, #3d6b4c)` }} aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <span className="pill pill--light">{hero.eyebrow}</span>
        <h1>{hero.title}</h1>
        <p className="hero__subtitle">{hero.subtitle}</p>
        <p className="hero__location">
          <MapPin size={18} /> {site.location}
        </p>
        <div className="hero__actions">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn--accent">
            Consultar disponibilidad <ArrowRight size={18} />
          </a>
          <a href="#espacios" className="btn btn--ghost">
            Ver los espacios
          </a>
        </div>
      </div>

      <div className="container hero__stats-wrap">
        <dl className="hero__stats">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
