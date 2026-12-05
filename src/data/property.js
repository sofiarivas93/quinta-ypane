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
  eyebrow: 'En venta · Alquiler para eventos',
  title: 'Naturaleza, descanso y eventos en un solo lugar',
  subtitle:
    'Una propiedad única sobre 11 lotes contiguos, con arroyo, laguna, piscina, quinchos, salón de eventos y actividad ecuestre.',
  image: '/images/hero.jpg',
}

export const stats = [
  { value: '11', label: 'lotes contiguos' },
  { value: '8.800 m²', label: 'superficie estimada' },
  { value: '280 m²', label: 'quincho principal' },
  { value: '2', label: 'pozos artesianos' },
]

export const about = {
  title: 'Un refugio verde listo para disfrutar o invertir',
  paragraphs: [
    'El complejo se desarrolla sobre 11 lotes contiguos e integra instalaciones recreativas, viviendas, espacios para eventos, infraestructura de servicio y sectores de producción.',
    'Un arroyo atraviesa la propiedad y una laguna se encuentra en la zona central, creando un entorno natural ideal para el descanso, la gastronomía y la vida al aire libre.',
  ],
  tags: ['Arroyo', 'Laguna', 'Piscina', 'Quinchos', 'Salón de eventos', 'Caballeriza', 'Agua propia'],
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
    title: 'Producción animal y forraje',
    image: '/images/produccion.jpg',
    description:
      'Gallinero con capacidad para 400 aves. Media hectárea de pasto y alfalfa, depósito, espacio para forraje y almacenamiento de alimento.',
    specs: ['400 aves', '½ ha de pasturas'],
  },
  {
    id: 'agua',
    category: 'servicios',
    title: 'Infraestructura de agua',
    image: '/images/agua.jpg',
    description:
      'Dos pozos artesianos, uno de 70 m y otro de 120 m. Tanque elevado de 5.000 litros y tanque inferior de 10.000 litros.',
    specs: ['2 pozos', '15.000 L de reserva'],
  },
  {
    id: 'acceso',
    category: 'servicios',
    title: 'Acceso y seguridad',
    image: '/images/acceso.jpg',
    description: 'Caseta ubicada en la entrada del complejo, con baño para el personal de seguridad.',
    specs: ['Caseta de guardia'],
  },
]

export const features = [
  {
    icon: 'droplets',
    title: 'Agua propia',
    text: 'Dos pozos artesianos y 15.000 litros de reserva en tanques.',
  },
  {
    icon: 'party',
    title: 'Listo para eventos',
    text: 'Salón climatizado, quincho de 280 m² y quincho secundario.',
  },
  {
    icon: 'home',
    title: 'Alojamiento',
    text: 'Casa principal con hidromasaje y sauna, más casa de huéspedes.',
  },
  {
    icon: 'leaf',
    title: 'Vida rural',
    text: 'Caballeriza para 6 equinos, gallinero y media hectárea de pasturas.',
  },
]

export const offers = [
  {
    id: 'venta',
    badge: 'Venta',
    title: 'Propiedad completa',
    price: 'Consultar precio',
    text: 'Ideal para desarrollar un emprendimiento turístico, recreativo o como residencia familiar de fin de semana.',
    items: [
      '11 lotes contiguos',
      'Todas las construcciones e instalaciones',
      'Infraestructura de agua propia',
      'Documentación a verificar en la visita',
    ],
    cta: 'Consultar por la venta',
    highlight: true,
  },
  {
    id: 'alquiler',
    badge: 'Alquiler',
    title: 'Eventos y estadías',
    price: 'Consultar tarifas',
    text: 'Cumpleaños, casamientos, encuentros empresariales, fines de semana en familia o temporadas de verano.',
    items: [
      'Salón para ~50 personas',
      'Quinchos con parrilla',
      'Piscina y espacios verdes',
      'Alojamiento disponible',
    ],
    cta: 'Consultar disponibilidad',
    highlight: false,
  },
]

export const gallery = [
  { src: '/images/hero.jpg', alt: 'Vista general de la quinta' },
  { src: '/images/piscina.jpg', alt: 'Piscina y jardín' },
  { src: '/images/quincho-principal.jpg', alt: 'Quincho principal' },
  { src: '/images/arroyo.jpg', alt: 'Arroyo' },
  { src: '/images/salon.jpg', alt: 'Salón de eventos' },
  { src: '/images/casa-principal.jpg', alt: 'Casa principal' },
  { src: '/images/caballeriza.jpg', alt: 'Caballeriza' },
  { src: '/images/laguna.jpg', alt: 'Laguna' },
]

export const disclaimer =
  'Presentación informativa. Las superficies, medidas, servicios, títulos y condiciones deberán verificarse antes de la operación. La superficie de 8.800 m² es una estimación (11 lotes de 20 × 40 m).'
