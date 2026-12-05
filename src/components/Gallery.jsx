import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/property.js'
import Photo from './Photo.jsx'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (d) => setIndex((i) => (i + d + gallery.length) % gallery.length),
    [],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  return (
    <section id="galeria" className="section">
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <span className="eyebrow">Galería</span>
            <h2>Conocé la quinta en imágenes</h2>
          </div>
          <p className="lead">Hacé clic en una foto para verla en grande.</p>
        </div>

        <div className="gallery">
          {gallery.map((g, i) => (
            <button key={g.src + i} className={`gallery__item gallery__item--${i % 5}`} onClick={() => setIndex(i)}>
              <Photo src={g.src} alt={g.alt} />
              <span className="gallery__caption">{g.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[index].alt} onClick={close}>
          <button className="lightbox__btn lightbox__close" onClick={close} aria-label="Cerrar">
            <X />
          </button>
          <button
            className="lightbox__btn lightbox__prev"
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Anterior"
          >
            <ChevronLeft />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Photo key={index} src={gallery[index].src} alt={gallery[index].alt} />
            <figcaption>
              {gallery[index].alt} · {index + 1}/{gallery.length}
            </figcaption>
          </figure>
          <button
            className="lightbox__btn lightbox__next"
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Siguiente"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  )
}
