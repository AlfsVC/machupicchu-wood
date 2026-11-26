import { quotationNumber, whatsappUrl } from '~/data/contact'

export const interests = {
  productos: 'Productos de madera',
  servicios: 'Servicios',
  otros: 'Otros / Consulta general',
} as const

export interface Quotation {
  pais: string
  region: string
  nombre: string
  empresa: string
  email: string
  telefono: string
  interes: string
  mensaje: string
}

export type QuotationField = keyof Quotation

export const fieldLabels: Record<QuotationField, string> = {
  pais: 'País',
  region: 'Estado / Región / Departamento',
  nombre: 'Nombre completo',
  empresa: 'Empresa',
  email: 'Correo electrónico',
  telefono: 'Teléfono',
  interes: 'Producto o servicio de interés',
  mensaje: 'Requerimiento',
}

export const fields = Object.keys(fieldLabels) as QuotationField[]

function validInterest(value: string): value is keyof typeof interests {
  return Object.hasOwn(interests, value)
}

export function validateQuotation(input: Quotation) {
  const errors: Partial<Record<QuotationField, string>> = {}
  for (const key of fields) {
    if (key !== 'empresa' && !input[key].trim()) errors[key] = 'Completa este campo.'
  }
  if (input.pais.trim().length > 100) errors.pais = 'Usa hasta 100 caracteres para el país.'
  if (input.region.trim().length > 150) errors.region = 'Usa hasta 150 caracteres para la región.'
  if (input.email.trim() && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(input.email.trim())) {
    errors.email = 'Introduce un correo válido, por ejemplo nombre@empresa.com.'
  }
  const phone = input.telefono.trim()
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    errors.telefono = 'Introduce un teléfono de 7 a 15 dígitos. Puedes incluir el prefijo internacional.'
  }
  if (input.interes && !validInterest(input.interes)) errors.interes = 'Selecciona una de las opciones.'
  return errors
}

export function quotationUrl(input: Quotation) {
  const lines = fields.map((key) => {
    const value = input[key].trim()
    const display = key === 'interes' && validInterest(value) ? interests[value] : value
    return key === 'mensaje'
      ? `\n${fieldLabels[key]}:\n${display}`
      : `${fieldLabels[key]}: ${display || 'No indicada'}`
  })
  return whatsappUrl(quotationNumber, ['Hola, Machu Picchu Wood. Quisiera solicitar una cotización.', '', ...lines].join('\n'))
}
