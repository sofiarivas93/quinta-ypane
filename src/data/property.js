// =====================================================================
//  CONTENIDO DEL SITIO
//  Edite este archivo para cambiar textos, datos de contacto e imágenes.
//  Las imágenes van en /public/images/ (ver LEEME.txt). La galería se edita en `gallery`.
//  Si una imagen no existe todavía, el sitio muestra un recuadro de reemplazo.
// =====================================================================

export const site = {
  name: 'Quinta Doña Paty',
  tagline: 'Complejo recreativo y turístico',
  // TODO: confirmar ubicación exacta
  location: 'Ypané, Departamento Central, Paraguay',
  mapQuery: 'Ypané, Paraguay',
  // Número en formato internacional, sin "+", espacios ni guiones. Ej: 595981123456
  whatsapp: '595000000000', // TODO: reemplazar por el número oficial
  phoneDisplay: '0000 000 000',
  email: 'patojesus2008@hotmail.com',
}

export const hero = {
  eyebrow: 'Alquiler para eventos y estadías',
  title: 'Naturaleza, descanso y eventos en un solo lugar',
  subtitle:
    'Un espacio único con arroyo, piscina, quinchos, salón de eventos y alojamiento, ideal para celebrar o desconectarse.',
  image: '/images/sotelo-1-1280.webp',
}

export const stats = [
  { value: '8.800 m²', label: 'de naturaleza' },
  { value: '~50', label: 'personas en el salón' },
  { value: '280 m²', label: 'quincho principal' },
  { value: '2', label: 'casas para alojarse' },
]

export const about = {
  title: 'Un refugio verde para tus eventos y escapadas',
  paragraphs: [
    'La quinta reúne piscina, quinchos, salón de eventos y alojamiento en un amplio predio rodeado de verde, listo para recibir a familias, amigos y empresas.',
    'Un arroyo atraviesa el predio y la piscina se rodea de árboles y jardines, creando un entorno natural ideal para el descanso, la gastronomía y la vida al aire libre.',
  ],
  tags: ['Arroyo', 'Piscina', 'Quinchos', 'Salón de eventos', 'Alojamiento', 'Caballeriza'],
  images: ['/images/arroyo-1280.webp', '/images/piscina-web-1920.webp'],
}

export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'recreacion', label: 'Recreación' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'alojamiento', label: 'Alojamiento' },
  { id: 'naturaleza', label: 'Naturaleza' },
  { id: 'rural', label: 'Rural' },
  { id: 'servicios', label: 'Servicios' },
]

export const spaces = [
  {
    id: 'piscina',
    category: 'recreacion',
    title: 'Piscina, jardín y cantina',
    description:
      'Piscina de 240.000 litros con sector diferenciado para adultos y niños, cuatro sillas playeras, jardín alrededor y tres sombrillas de quebracho con techo de paja. Cantina de material cocido con terraza y vista al arroyo y la piscina.',
    specs: ['240.000 L', 'Adultos y niños', 'Terraza con vista'],
  },
  {
    id: 'banos',
    category: 'recreacion',
    title: 'Baños y vestidores',
    description:
      'Sanitarios separados para damas y caballeros, ambos con vestidores, ventiladores y sillones de madera.',
    specs: ['Damas y caballeros', 'Vestidores'],
  },
  {
    id: 'quincho-principal',
    category: 'eventos',
    title: 'Quincho principal',
    description:
      'Estructura de quebracho y lapacho, techo de zinc termoacústico, ventiladores, parrilla para asado y lavadero lateral con mesada.',
    specs: ['35 × 8 m', '280 m²', 'Parrilla'],
  },
  {
    id: 'quincho-secundario',
    category: 'eventos',
    title: 'Quincho secundario',
    description:
      'Ventilador de techo, mesa rústica de lapacho con ocho sillas, cortinas plásticas alrededor y paellera grande.',
    specs: ['8 × 4 m', 'Mesa para 8'],
  },
  {
    id: 'salon',
    category: 'eventos',
    title: 'Salón para eventos',
    description:
      'Aire acondicionado, baños separados, mesa grande y 100 sillas. Ventanales y puertas de vidrio con vista al arroyo, más un espacio libre lateral de 8 × 4 m.',
    specs: ['~50 personas', 'A/A', 'Vista al arroyo'],
  },
  {
    id: 'casa-patron',
    category: 'alojamiento',
    title: 'Casa principal',
    description:
      'Dormitorio matrimonial de 8 × 5 m con A/A, baño, vestidor, placard, tina con hidromasaje, sauna y ducha. Segundo dormitorio de 4 × 4 m con baño y placard. Cocina comedor de 5 × 4 m equipada.',
    specs: ['2 dormitorios', 'Hidromasaje', 'Sauna'],
  },
  {
    id: 'casa-huespedes',
    category: 'alojamiento',
    title: 'Casa de huéspedes',
    description: 'Construcción independiente con baño, aire acondicionado, cama y sillas.',
    specs: ['6 × 4 m', 'Baño privado', 'A/A'],
  },
  {
    id: 'arroyo',
    category: 'naturaleza',
    title: 'Arroyo y jardines',
    description:
      'Un arroyo atraviesa la propiedad, rodeado de árboles, jardines y espacios verdes para caminar y desconectarse.',
    specs: ['Arroyo propio', 'Jardines y arboleda'],
  },
  {
    id: 'caballeriza',
    category: 'rural',
    title: 'Caballeriza y galpón',
    description:
      'En quebracho y lapacho, techo de zinc con aislamiento y ventiladores. Incluye baño y depósito.',
    specs: ['9 × 5 m', '6 equinos'],
  },
  {
    id: 'produccion',
    category: 'rural',
    title: 'Granja y fauna',
    description:
      'Ganado que pasta en el predio, gallinero y pavos reales que pasean libres entre la piscina y los jardines. Ideal para que chicos y grandes conecten con los animales y la naturaleza.',
    specs: ['Ganado', 'Pavos reales', 'Ideal para niños'],
  },
  {
    id: 'agua',
    category: 'servicios',
    title: 'Agua propia todo el año',
    description:
      'La quinta se abastece con agua propia de pozo artesiano, con reserva en tanques. Piscina, baños y cocina funcionan con tranquilidad aun en los días de más calor.',
    specs: ['Agua de pozo artesiano', 'Reserva propia'],
  },
  {
    id: 'generador',
    category: 'servicios',
    title: 'Generador trifásico',
    description:
      'Ante un corte de luz, el generador trifásico mantiene la quinta en funcionamiento para que tu evento o tu estadía sigan sin interrupciones.',
    specs: ['Generador trifásico', 'Respaldo ante cortes de luz'],
  },
  {
    id: 'acceso',
    category: 'servicios',
    title: 'Seguridad en el ingreso',
    description:
      'Caseta de seguridad en la entrada del complejo, para que disfrutes tu evento o tu estadía con total tranquilidad.',
    specs: ['Caseta de seguridad', 'Ingreso por la entrada principal'],
  },
]

export const features = [
  {
    icon: 'party',
    title: 'Listo para eventos',
    text: 'Salón climatizado, quinchos con parrilla y generador trifásico ante cortes de luz.',
  },
  {
    icon: 'droplets',
    title: 'Piscina y naturaleza',
    text: 'Piscina para adultos y niños, arroyo y amplios jardines.',
  },
  {
    icon: 'home',
    title: 'Alojamiento',
    text: 'Casa principal con hidromasaje y sauna, más casa de huéspedes.',
  },
  {
    icon: 'leaf',
    title: 'Vida de campo',
    text: 'Caballeriza, animales y espacios verdes para disfrutar al aire libre.',
  },
]

export const offers = [
  {
    id: 'eventos',
    badge: 'Eventos',
    title: 'Celebraciones',
    price: 'Consultar tarifas',
    text: 'Cumpleaños, casamientos, bautismos, egresos y encuentros empresariales.',
    items: ['Salón climatizado para ~50 personas', 'Quincho de 280 m² con parrilla', 'Baños separados', 'Generador ante cortes de luz', 'Jardines y vista al arroyo'],
    cta: 'Consultar para un evento',
    whatsappText: 'Hola, estoy interesado en alquilar la quinta para un evento. ¿Me podrían pasar disponibilidad y tarifas?',
    highlight: true,
  },
  {
    id: 'dia',
    badge: 'Día de campo',
    title: 'Pasá el día',
    price: 'Consultar tarifas',
    text: 'Un día de piscina, asado y naturaleza con familia o amigos.',
    items: ['Piscina para adultos y niños', 'Quinchos con parrilla', 'Baños y vestidores', 'Arroyo y jardines'],
    cta: 'Consultar disponibilidad',
    whatsappText: 'Hola, estoy interesado en alquilar la quinta para pasar el día. ¿Me podrían pasar disponibilidad y tarifas?',
    highlight: false,
  },
  {
    id: 'estadia',
    badge: 'Estadías',
    title: 'Fin de semana',
    price: 'Consultar tarifas',
    text: 'Escapadas de fin de semana o temporadas de verano con alojamiento incluido.',
    items: ['Casa principal con hidromasaje y sauna', 'Casa de huéspedes', 'Uso de piscina y quinchos', 'Tranquilidad y seguridad'],
    cta: 'Consultar una estadía',
    whatsappText: 'Hola, estoy interesado en alquilar la quinta por un fin de semana. ¿Me podrían pasar disponibilidad y tarifas?',
    highlight: false,
  },
]

// Fotos de la galería, en el orden en que se muestran (la primera sale en grande).
// Las imágenes van en /public/images/.
export const gallery = [
  { src: '/images/sotelo-1-1280.webp', alt: 'Piscinas con puente de madera y sombrillas de paja' },
  { src: '/images/quincho-principal-1280.webp', alt: 'Quincho principal: bienvenidos a Quinta Doña Paty' },
  { src: '/images/piscina-web-1920.webp', alt: 'Piscina para adultos rodeada de vegetación' },
  { src: '/images/arroyo-1280.webp', alt: 'Vista aérea: arroyo y piscina' },
  { src: '/images/sombrilla-quebracho-1280.webp', alt: 'Pavos reales junto a la sombrilla de paja' },
  { src: '/images/vista-piscina.webp', alt: 'Vista de la piscina y las sombrillas' },
  { src: '/images/quincho-secundario-1280.webp', alt: 'Vista aérea de la piscina y el quincho' },
  { src: '/images/ganado-1280.webp', alt: 'Ganado pastando en el predio' },
  { src: '/images/acceso-1280.webp', alt: 'Senderos y escaleras entre la vegetación' },
]

export const disclaimer =
  'Información de referencia. Capacidades, servicios, disponibilidad y tarifas se confirman al momento de la reserva.'
