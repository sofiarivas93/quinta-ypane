import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../whatsapp.js'

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
      <MessageCircle size={28} />
    </a>
  )
}
