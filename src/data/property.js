// =====================================================================
//  CONTENIDO DEL SITIO
//  Edite este archivo para cambiar textos, datos de contacto e imágenes.
//  Las imágenes van en /public/images/ con el nombre indicado en `image`.
//  Si una imagen no existe todavía, el sitio muestra un recuadro de reemplazo.
// =====================================================================

export const site = {
  name: 'Quinta Doña Paty',
  tagline: 'Complejo recreativo y turístico',
  // TODO: confirmar ubicación exacta
  location: 'Ypané, Departamento Central, Paraguay',
  mapQuery: 'Ypané, Paraguay',
  // Número en formato internacional, sin "+", espacios ni guiones. Ej: 595981123456
  whatsapp: '595000000000',
  phoneDisplay: '+595 000 000 000',
  email: 'contacto@ejemplo.com',
}

export const hero = {
  eyebrow: 'Alquiler para eventos y estadías',
  title: 'Naturaleza, descanso y eventos en un solo lugar',
  subtitle:
    'Un espacio único con arroyo, laguna, piscina, quinchos, salón de eventos y alojamiento, ideal para celebrar o desconectarse.',
  image: '/images/hero.jpg',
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
    'Un arroyo atraviesa el predio y una laguna se encuentra en la zona central, creando un entorno natural ideal para el descanso, la gastronomía y la vida al aire libre.',
  ],
  tags: ['Arroyo', 'Laguna', 'Piscina', 'Quinchos', 'Salón de eventos', 'Alojamiento', 'Caballeriza'],
  images: ['/images/arroyo.jpg', '/images/piscina.jpg'],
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
    image: '/images/piscina.jpg',
    description:
      'Piscina de 2.400 litros con sector diferenciado para adultos y niños, cuatro sillas playeras, jardín alrededor y tres sombrillas de quebracho con techo de paja. Cantina de material cocido con terraza y vista al lago, arroyo y piscina.',
    specs: ['2.400 L', 'Adultos y niños', 'Terraza con vista'],
  },
  {
    id: 'banos',
    category: 'recreacion',
    title: 'Baños y vestidores',
    image: '/images/banos.jpg',
    description:
      'Sanitarios separados para damas y caballeros, ambos con vestidores, ventiladores y sillones de madera.',
    specs: ['Damas y caballeros', 'Vestidores'],
  },
  {
    id: 'quincho-principal',
    category: 'eventos',
    title: 'Quincho principal',
    image: '/images/quincho-principal.jpg',
    description:
      'Estructura de quebracho y lapacho, techo de zinc termoacústico, ventiladores, parrilla para asado y lavadero lateral con mesada.',
    specs: ['35 × 8 m', '280 m²', 'Parrilla'],
  },
  {
    id: 'quincho-secundario',
    category: 'eventos',
    title: 'Quincho secundario',
    image: '/images/quincho-secundario.jpg',
    description:
      'Ventilador de techo, mesa rústica de lapacho con ocho sillas, cortinas plásticas alrededor y paellera grande.',
    specs: ['8 × 4 m', 'Mesa para 8'],
  },
  {
    id: 'salon',
    category: 'eventos',
    title: 'Salón para eventos',
    image: '/images/salon.jpg',
    description:
      'Aire acondicionado, baños separados, mesa grande y 100 sillas. Ventanales y puertas de vidrio con vista al arroyo, más un espacio libre lateral de 8 × 4 m.',
    specs: ['~50 personas', 'A/A', 'Vista al arroyo'],
  },
  {
    id: 'casa-patron',
    category: 'alojamiento',
    title: 'Casa principal',
    image: '/images/casa-principal.jpg',
    description:
      'Dormitorio matrimonial de 8 × 5 m con A/A, baño, vestidor, placard, tina con hidromasaje, sauna y ducha. Segundo dormitorio de 4 × 4 m con baño y placard. Cocina comedor de 5 × 4 m equipada.',
    specs: ['2 dormitorios', 'Hidromasaje', 'Sauna'],
  },
  {
    id: 'casa-huespedes',
    category: 'alojamiento',
    title: 'Casa de huéspedes',
    image: '/images/casa-huespedes.jpg',
    description: 'Construcción independiente con baño, aire acondicionado, cama y sillas.',
    specs: ['6 × 4 m', 'Baño privado', 'A/A'],
  },
  {
    id: 'arroyo',
    category: 'naturaleza',
    title: 'Arroyo y laguna',
    image: '/images/arroyo.jpg',
    description:
      'El arroyo atraviesa la propiedad y la laguna se ubica en la zona central, rodeados de jardines y espacios verdes.',
    specs: ['Arroyo propio', 'Laguna central'],
  },
  {
    id: 'caballeriza',
    category: 'rural',
    title: 'Caballeriza y galpón',
    image: '/images/caballeriza.jpg',
    description:
      'En quebracho y lapacho, techo de zinc con aislamiento y ventiladores. Incluye baño y depósito.',
    specs: ['9 × 5 m', '6 equinos'],
  },
  {
    id: 'produccion',
    category: 'rural',
    title: 'Granja y fauna',
    image: '/images/produccion.jpg',
    description:
      'Un rincón de campo con gallinero, caballos y media hectárea de pasto y alfalfa. Ideal para que chicos y grandes se acerquen a los animales y conecten con la naturaleza.',
    specs: ['Animales de granja', 'Ideal para niños', 'Contacto con la naturaleza'],
  },
  {
    id: 'agua',
    category: 'servicios',
    title: 'Agua propia todo el año',
    image: null, // sin foto: no aparece en la galería
    description:
      'La quinta se abastece con agua propia de pozo artesiano, con reserva en tanques. Piscina, baños y cocina funcionan con tranquilidad aun en los días de más calor.',
    specs: ['Agua de pozo artesiano', 'Reserva propia'],
  },
  {
    id: 'acceso',
    category: 'servicios',
    title: 'Seguridad en el ingreso',
    image: '/images/acceso.jpg',
    description:
      'Caseta de seguridad en la entrada del complejo, para que disfrutes tu evento o tu estadía con total tranquilidad.',
    specs: ['Caseta de seguridad', 'Ingreso por la entrada principal'],
  },
]

export const features = [
  {
    icon: 'party',
    title: 'Listo para eventos',
    text: 'Salón climatizado, quincho de 280 m² y quincho secundario con parrilla.',
  },
  {
    icon: 'droplets',
    title: 'Piscina y naturaleza',
    text: 'Piscina para adultos y niños, arroyo, laguna y amplios jardines.',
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
    items: ['Salón climatizado para ~50 personas', 'Quincho de 280 m² con parrilla', 'Baños separados', 'Jardines y vista al arroyo'],
    cta: 'Consultar para un evento',
    highlight: true,
  },
  {
    id: 'dia',
    badge: 'Día de campo',
    title: 'Pasá el día',
    price: 'Consultar tarifas',
    text: 'Un día de piscina, asado y naturaleza con familia o amigos.',
    items: ['Piscina para adultos y niños', 'Quinchos con parrilla', 'Baños y vestidores', 'Arroyo y laguna'],
    cta: 'Consultar disponibilidad',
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
    highlight: false,
  },
]

// La galería reúne todas las fotos: la portada, una por cada espacio y las extras.
// Para sumar más fotos, agréguelas a `extraPhotos`.
const extraPhotos = [
  { src: '/images/laguna.jpg', alt: 'Laguna' },
]

export const gallery = [
  { src: hero.image, alt: 'Vista general de la quinta' },
  ...spaces.filter((s) => s.image).map((s) => ({ src: s.image, alt: s.title })),
  ...extraPhotos,
].filter((photo, i, all) => all.findIndex((p) => p.src === photo.src) === i)

export const disclaimer =
  'Información de referencia. Capacidades, servicios, disponibilidad y tarifas se confirman al momento de la reserva.'
