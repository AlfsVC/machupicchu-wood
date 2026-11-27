import type { ArchivoContenido, Producto, TipoContenido } from '~/types/gestion'

export const titulosContenido: Record<TipoContenido, string> = {
  productos: 'Productos',
  especies: 'Catálogo forestal',
  'actividades-sociales': 'Responsabilidad social',
}

export function rutaArchivo(archivo: ArchivoContenido): string {
  return archivo.medioId ? `/api/web/medios/${archivo.medioId}` : archivo.ruta ?? ''
}

export function direccionContenido(nombre: string): string {
  return nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/gu, '-').replace(/^-|-$/gu, '')
}


export function etiquetaPersonalizada(producto: Pick<Producto, 'etiqueta' | 'nombre' | 'slug'>): string {
  const etiqueta = producto.etiqueta.trim()
  const nombre = direccionContenido(producto.nombre)
  const clave = direccionContenido(etiqueta)

  if (!etiqueta || etiqueta === producto.nombre.trim().slice(0, 120)) return ''
  // Antes se guardaba el nombre como etiqueta. El identificador conserva ese nombre original.
  if (clave && clave === producto.slug && !nombre.startsWith(clave + '-')) return ''
  return etiqueta
}
