import { Droplets, PartyPopper, Home, Leaf } from 'lucide-react'
import { features } from '../data/property.js'

const icons = { droplets: Droplets, party: PartyPopper, home: Home, leaf: Leaf }

export default function Features() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section__head section__head--center">
          <span className="eyebrow eyebrow--light">Por qué esta quinta</span>
          <h2>Todo lo necesario, listo para usar</h2>
        </div>
        <div className="features">
          {features.map((f) => {
            const Icon = icons[f.icon]
            return (
              <article key={f.title} className="feature">
                <div className="feature__icon"><Icon size={26} strokeWidth={1.75} /></div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
