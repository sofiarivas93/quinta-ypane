import { categories, spaces } from '../data/property.js'

export default function Spaces() {
  const groups = categories
    .filter((c) => c.id !== 'todos')
    .map((c) => ({ ...c, items: spaces.filter((s) => s.category === c.id) }))
    .filter((g) => g.items.length > 0)

  let n = 0

  return (
    <section id="espacios" className="section section--cream">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow">Recorrido</span>
            <h2>Espacios e instalaciones</h2>
          </div>
          <p className="lead">
            Doce sectores pensados para recrearse, recibir invitados y vivir el campo.{' '}
            <a href="#galeria" className="link">Ver fotos en la galería →</a>
          </p>
        </div>

        <div className="space-groups">
          {groups.map((g) => (
            <div key={g.id} className="space-group">
              <h3 className="space-group__title">{g.label}</h3>
              <ul className="space-list">
                {g.items.map((s) => {
                  n += 1
                  return (
                    <li key={s.id} className="space-item">
                      <span className="space-item__num">{String(n).padStart(2, '0')}</span>
                      <div>
                        <h4>{s.title}</h4>
                        <p>{s.description}</p>
                        <ul className="chips">
                          {s.specs.map((sp) => (
                            <li key={sp}>{sp}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
