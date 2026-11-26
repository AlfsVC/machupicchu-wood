export const productGroups = {
  dimensionada: 'Madera dimensionada',
  embalaje: 'Embalaje de madera',
} as const

export const products = [
  {
    id: 'tablas', group: 'dimensionada', title: 'Tablas de madera', filter: 'Tablas',
    description: 'Tablas de madera para diferentes aplicaciones. Disponibles para cotización según las dimensiones, especie de madera y cantidades requeridas.',
    headers: ['Espesor (pulg.)', 'Ancho (pulg.)', 'Largo (pies)'],
    sizes: [[1, 8, 10], [1, 10, 10], [1, 12, 10]],
    images: [{ name: 'Tablas de madera', src: 'tabla1.png' }, { name: 'Otra vista de las tablas', src: 'tabla2.jpg' }],
    note: 'Consulte disponibilidad y otras dimensiones según su requerimiento.',
  },
  {
    id: 'listones', group: 'dimensionada', title: 'Listones de madera', filter: 'Listones',
    description: 'Listones de madera para diferentes aplicaciones. Consulta las medidas, especie de madera y cantidades requeridas.',
    headers: ['Espesor (pulg.)', 'Ancho (pulg.)', 'Largo (pies)'],
    sizes: [[1, 2, 10], [1, 3, 10], [1, 4, 10], [2, 2, 10], [2, 3, 10], [2, 4, 10], [3, 3, 10], [3, 4, 10], [4, 4, 10]],
    images: [{ name: 'Listones de madera', src: 'liston.png' }],
    note: 'Consulte disponibilidad y otras dimensiones según su requerimiento.',
  },
  {
    id: 'parihuelas', group: 'embalaje', title: 'Parihuelas de madera', filter: 'Parihuelas',
    searchTerms: ['pallets', 'palés', 'palets'],
    description: 'Parihuelas para almacenamiento, manipulación y transporte de productos. Consulta las dimensiones, cantidades y especificaciones requeridas.',
    headers: ['Ancho (m)', 'Largo (m)'],
    sizes: [[1, 1.2], [0.9, 1.3], [1.2, 1.8], [1.1, 1.3]],
    images: [
      { model: 'Cuatro entradas', name: 'Cuatro entradas · Versatilidad de manipuleo', src: 'parihuela-1.jpg' },
      { model: 'Dos entradas', name: 'Dos entradas · Resistencia a bajo costo', src: 'parihuela-2.jpg' },
      { model: 'Traslapada', name: 'Traslapada', src: 'parihuela-3.jpg' },
      { model: 'Reforzada', name: 'Reforzada', src: 'parihuela-4.jpg' },
      { model: 'Una cara', name: 'Una cara · Ahorro de material', src: 'parihuela-5.jpg' },
    ],
    note: 'También fabricamos parihuelas según las medidas y especificaciones del cliente.',
  },
  {
    id: 'jabas', group: 'embalaje', title: 'Jabas de madera', listing: 'Cajones y jabas para frutas', filter: 'Jabas de madera',
    description: 'Jabas para naranja, rocoto, piña y otros productos agrícolas. Se fabrican según las medidas solicitadas por el cliente.',
    headers: ['Largo (cm)', 'Ancho (cm)', 'Alto (cm)'],
    sizes: [[42, 26, 33]],
    images: [{ name: 'Jaba de madera', src: 'jaba1.png' }, { name: 'Jabas apiladas', src: 'jaba2.jpg' }, { name: 'Otra vista de la jaba', src: 'jaba3.png' }],
    note: 'Medida aproximada de referencia. Fabricamos jabas para productos agrícolas según las medidas del cliente.',
  },
] as const

export type Product = typeof products[number]
