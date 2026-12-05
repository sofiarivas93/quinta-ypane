import { useState } from 'react'
import { Send } from 'lucide-react'
import { whatsappLink } from '../whatsapp.js'

const interests = ['Comprar la propiedad', 'Alquilar para un evento', 'Alquilar por fin de semana', 'Agendar una visita']

export default function Contact() {
  const [form, setForm] = useState({ name: '', interest: interests[0], date: '', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Hola, soy ${form.name}.`,
      `Me interesa: ${form.interest}.`,
      form.date && `Fecha tentativa: ${form.date}.`,
      form.message,
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="contacto" className="section section--contact">
      <div className="container contact">
        <div className="contact__intro">
          <span className="eyebrow eyebrow--light">Contacto</span>
          <h2>Coordiná tu visita</h2>
          <p>
            Completá el formulario y te respondemos por WhatsApp con disponibilidad, precios y
            todos los detalles de la propiedad.
          </p>
        </div>

        <form className="contact__form" onSubmit={onSubmit}>
          <label>
            Nombre
            <input required value={form.name} onChange={update('name')} placeholder="Tu nombre" />
          </label>
          <label>
            ¿Qué te interesa?
            <select value={form.interest} onChange={update('interest')}>
              {interests.map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <label>
            Fecha tentativa <span className="optional">(opcional)</span>
            <input type="date" value={form.date} onChange={update('date')} />
          </label>
          <label className="full">
            Mensaje <span className="optional">(opcional)</span>
            <textarea rows="4" value={form.message} onChange={update('message')} placeholder="Contanos un poco más…" />
          </label>
          <button type="submit" className="btn btn--accent btn--block full">
            Enviar por WhatsApp <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
