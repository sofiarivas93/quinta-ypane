import { useState } from 'react'
import { categories, spaces } from '../data/property.js'
import Photo from './Photo.jsx'

export default function Spaces() {
  const [active, setActive] = useState('todos')
  const list = active === 'todos' ? spaces : spaces.filter((s) => s.category === active)

  return (
    <section id="espacios" className="section section--cream">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Recorrido</span>
          <h2>Espacios e instalaciones</h2>
          <p className="lead">Doce sectores pensados para recrearse, recibir invitados y vivir el campo.</p>
        </div>

        <div className="filters" role="tablist" aria-label="Filtrar espacios">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              className={`filter ${active === c.id ? 'is-active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="spaces">
          {list.map((s) => (
            <article key={s.id} className="space-card">
              <div className="space-card__media">
                <Photo src={s.image} alt={s.title} />
                <span className="space-card__cat">
                  {categories.find((c) => c.id === s.category)?.label}
                </span>
              </div>
              <div className="space-card__body">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul className="chips">
                  {s.specs.map((sp) => (
                    <li key={sp}>{sp}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
