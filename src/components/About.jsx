import { about } from '../data/property.js'
import Photo from './Photo.jsx'

export default function About() {
  return (
    <section id="la-quinta" className="section">
      <div className="container about">
        <div className="about__text">
          <span className="eyebrow">La quinta</span>
          <h2>{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="lead">{p}</p>
          ))}
          <ul className="tags">
            {about.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="about__media">
          <Photo src={about.images[0]} alt="Arroyo que atraviesa la propiedad" className="about__img about__img--main" />
          <Photo src={about.images[1]} alt="Piscina y jardín" className="about__img about__img--small" />
          <div className="about__badge">
            <strong>Arroyo + piscina</strong>
            <span>dentro de la propiedad</span>
          </div>
        </div>
      </div>
    </section>
  )
}
