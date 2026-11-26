export const siteOrigin = 'https://machupicchuwood.com.pe'

export const navigation = [
  { label: 'Inicio', path: '/', legacy: [] },
  { label: 'Nosotros', path: '/nosotros/', legacy: ['/nosotros.html'] },
  { label: 'Productos', path: '/productos/', legacy: ['/productos.html', '/pages/productos.html'] },
  { label: 'Servicios', path: '/servicios/', legacy: ['/servicios.html'] },
  { label: 'Catálogo forestal', path: '/catalogo/', legacy: ['/catalogo.html'] },
  { label: 'Responsabilidad social', path: '/responsabilidad-social/', legacy: ['/responsabilidad.html'] },
  { label: 'Contacto', path: '/contacto/', legacy: ['/contacto.html'] },
]

export function pagePaths(species: readonly { slug: string }[]) {
  return [...navigation.map(page => page.path), ...species.map(item => `/catalogo/${item.slug}/`)]
}
