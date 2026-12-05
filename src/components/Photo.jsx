import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

// Muestra la imagen; si todavía no existe, un recuadro elegante con el nombre esperado.
export default function Photo({ src, alt, className = '', label }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={`photo-placeholder ${className}`} role="img" aria-label={alt}>
        <ImageIcon size={28} strokeWidth={1.5} />
        <span>{label ?? alt}</span>
        {src && <small>{src.replace('/images/', '')}</small>}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
