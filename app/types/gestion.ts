export type EstadoCotizacion = 'nueva' | 'revisada' | 'contactada'
export type TipoMedio = 'imagen' | 'video'

export interface Respuesta<T> { data: T }
export interface Paginacion<T> {
  items: T[]
  meta: { currentPage: number; totalPages: number; totalItems: number }
}

export interface CotizacionPanel {
  id: string
  pais: string
  region: string
  nombre: string
  empresa: string | null
  email: string
  telefono: string
  interes: string
  mensaje: string
  referencia: string | null
  estado: EstadoCotizacion
  createdAt: string
  revisadaAt: string | null
  revisadaPor: string | null
  contactadaAt: string | null
  contactadaPor: string | null
}

export interface ArchivoContenido {
  tipo: TipoMedio
  nombre: string
  medioId?: string
  ruta?: string
  poster?: string
  modelo?: string
}

export interface Contenido {
  slug: string
  nombre: string
  descripcion: string
  archivos: ArchivoContenido[]
}

export interface DatoEspecie { etiqueta: string; valor: string }

export interface CategoriaProducto { clave: string; nombre: string }

export interface Producto extends Contenido {
  categoria: string
  etiqueta: string
  nombreListado: string
  nota: string
  terminosBusqueda: string[]
  cabecerasMedidas: string[]
  medidas: { valores: number[] }[]
}

export interface Especie extends Contenido {
  cientifico: string
  comercial: string
  caracteristicas: DatoEspecie[]
  fisicas: DatoEspecie[]
  mecanicas: DatoEspecie[]
  trabajo: DatoEspecie[]
  usos: DatoEspecie[]
}

export interface ActividadSocial extends Contenido {
  ambito: 'carreteras' | 'socios' | 'espacios'
  fecha: string | null
}

export interface EstadoContenido {
  id: string
  visible: boolean
  archivado: boolean
  tieneCambios: boolean
}

export type TipoContenido = 'productos' | 'especies' | 'actividades-sociales'
export type RegistroContenido = (Producto | Especie | ActividadSocial) & EstadoContenido
