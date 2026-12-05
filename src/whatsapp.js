import { site } from './data/property.js'

export const whatsappLink = (text = 'Hola, me interesa la quinta. ¿Podrían darme más información?') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
