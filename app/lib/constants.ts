/**
 * Brand Colors
 */
export const BRAND_COLORS = {
  green: '#7BAE8C',
  beige: '#F3EFEA',
  brown: '#8B6F4E',
  blue: '#CFE8EF',
  white: '#FFFFFF',
} as const

/**
 * WhatsApp Configuration
 */
export const WHATSAPP_NUMBER = '+573013851608'
export const WHATSAPP_URL = `https://wa.me/573013851608`

/**
 * Service Section Constants
 */
export const SERVICE_HOURS = {
  weekdays: {
    open: '8:00 a.m.',
    close: '9:00 p.m.',
    days: 'Lun-Sáb',
  },
  sunday: {
    open: '7:00 a.m.',
    close: '8:00 p.m.',
    days: 'Dom',
  },
} as const

export const SERVICE_PRICE = {
  perHour: 80000, // $80.000 COP per hour
} as const

export const SERVICES = [
  {
    id: 'cancha',
    title: 'Cancha de Fútbol',
    description: 'Cancha de fútbol profesional para disfrutar con amigos y familia',
    icon: 'sports_soccer',
  },
  {
    id: 'parqueadero',
    title: 'Parqueadero',
    description: 'Amplio espacio de parqueo para tu vehículo',
    icon: 'local_parking',
  },
  {
    id: 'banos',
    title: 'Baños',
    description: 'Baños limpios y cómodos para tu comodidad',
    icon: 'wc',
  },
] as const

/**
 * Stay Section Constants
 */
export const ROOM_PRICES = {
  adult: 50000, // $50.000 COP for ages 12+
  child: 30000, // $30.000 COP for ages under 12
} as const

export const ROOMS = [
  {
    id: 'room1',
    name: 'Habitación 1',
    capacity: 4,
    description: 'Habitación amueblada para 4 personas, ideal para familias',
    features: ['2 camas dobles', 'Ventilador', 'Vista al campo'],
  },
  {
    id: 'room2',
    name: 'Habitación 2',
    capacity: 4,
    description: 'Habitación amueblada para 4 personas, con todas las comodidades',
    features: ['2 camas dobles', 'Ventilador', 'Vista al jardín'],
  },
  {
    id: 'room3',
    name: 'Habitación 3',
    capacity: 2,
    description: 'Habitación amueblada para 2 personas, perfecta para parejas',
    features: ['1 cama doble', 'Ventilador', 'Baño privado'],
  },
  {
    id: 'room4',
    name: 'Habitación 4',
    capacity: 2,
    description: 'Habitación amueblada para 2 personas, cómoda y acogedora',
    features: ['1 cama doble', 'Ventilador', 'Vista al campo'],
  },
  {
    id: 'room5',
    name: 'Habitación 5',
    capacity: 2,
    description: 'Habitación amueblada para 2 personas, ideal para descanso',
    features: ['1 cama doble', 'Ventilador', 'Baño compartido'],
  },
] as const

/**
 * Promotions
 */
export const PROMOTIONS = {
  comboStayCourt: {
    title: 'Combo Estadía + Cancha',
    description: 'Reserva estadía y cancha juntos con descuento especial',
    discount: 10,
  },
  earlyBooking: {
    title: 'Reserva Anticipada',
    description: '10% de descuento por reserva anticipada',
    discount: 10,
  },
  familyOffer: {
    title: 'Ofertas Familiares',
    description: 'Descuentos especiales para grupos familiares',
  },
  groupDiscount: {
    title: 'Descuentos Grupales',
    description: 'Tarifas especiales para grupos grandes',
  },
} as const

/**
 * WhatsApp Messages
 */
export const WHATSAPP_MESSAGES = {
  serviceReservation: `Hola, me gustaría reservar la cancha de fútbol`,
  availabilityInquiry: `Hola, me gustaría consultar la disponibilidad de la cancha`,
  stayReservation: `Hola, me gustaría reservar una habitación`,
  generalInquiry: `Hola, tengo una consulta sobre Finca La Carmelita`,
} as const
