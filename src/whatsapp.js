import { site } from './data/property.js'

export const whatsappLink = (text = 'Hola, me interesa alquilar la quinta. ¿Podrían darme información?') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
