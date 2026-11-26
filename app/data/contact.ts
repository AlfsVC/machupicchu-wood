export const contact = {
  company: 'Machu Picchu Wood Perú S.A.C.',

  location: 'Mazamari, Satipo, Junín, Perú',

  address: 'Car. Principal Nro. S/n C.P. Capirushari (Km 20 Cruce con Carretera Pau)',

  emails: [
    'ventas@machupicchuwood.com.pe',
    'logistica@machupicchuwood.com.pe',
    'zenaida1210@gmail.com',
  ],

  hours: [
    'Lunes a viernes: 7:00 a. m. – 5:30 p. m.',
    'Sábados: 7:00 a. m. – 12:00 p. m.',
  ],

  whatsapp: [
    { number: '51998412111', label: '+51 998 412 111' },
    { number: '51929049478', label: '+51 929 049 478' },
  ],

  // Identificador del aserradero publicado en la página de contacto original.
  map: 'https://www.google.com/maps/search/?api=1&query=Aserradero%20machupicchu&query_place_id=ChIJz4d5cgCVC5ER2EhnuyUKdhc',

  // Mapa integrado sin parámetro pb
  mapEmbed: 'https://maps.google.com/maps?q=Aserradero%20Machupicchu%20Mazamari%20Peru&t=&z=16&ie=UTF8&iwloc=&output=embed',

} as const

// Número principal para las cotizaciones
export const quotationNumber = contact.whatsapp[0].number

// Ruta del formulario de cotización
export const quotationLocation = { path: '/contacto/', hash: '#cotizacion' } as const
export const quotationPath = `${quotationLocation.path}${quotationLocation.hash}`

// Generar enlace de WhatsApp
export function whatsappUrl(number: string, message?: string) {
  const url = `https://wa.me/${number}`

  if (message === undefined) return url

  const safeMessage = message.replace(/[\uD800-\uDFFF]/gu, '\uFFFD')

  return `${url}?text=${encodeURIComponent(safeMessage)}`
}
