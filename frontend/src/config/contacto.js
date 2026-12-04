const NUMERO_WHATSAPP = '573105985538'
const MENSAJE = 'Hola, quisiera más información sobre sus productos'

export const crearWhatsappUrl = (mensaje = MENSAJE) =>
  `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`

export const whatsappUrl = crearWhatsappUrl()