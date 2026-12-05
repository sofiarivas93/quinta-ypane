import { Check } from 'lucide-react'
import { offers } from '../data/property.js'
import { whatsappLink } from '../whatsapp.js'

export default function Offers() {
  return (
    <section id="alquiler" className="section section--cream">
      <div className="container">
        <div className="section__head section__head--center">
          <span className="eyebrow">Alquiler</span>
          <h2>Elegí cómo disfrutar la quinta</h2>
          <p className="lead">Tarifas según fecha, cantidad de personas y duración. Escribinos y te pasamos un presupuesto.</p>
        </div>

        <div className="offers">
          {offers.map((o) => (
            <article key={o.id} className={`offer ${o.highlight ? 'offer--highlight' : ''}`}>
              <span className="pill">{o.badge}</span>
              <h3>{o.title}</h3>
              <p className="offer__price">{o.price}</p>
              <p className="offer__text">{o.text}</p>
              <ul className="offer__list">
                {o.items.map((it) => (
                  <li key={it}><Check size={18} /> {it}</li>
                ))}
              </ul>
              <a
                className={`btn ${o.highlight ? 'btn--accent' : 'btn--outline'} btn--block`}
                href={whatsappLink(`Hola, quisiera información sobre el alquiler: ${o.badge} – ${o.title}.`)}
                target="_blank"
                rel="noreferrer"
              >
                {o.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
