import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { products } from '../app/data/products.ts'

const leer = async (archivo) => JSON.parse(await readFile(new URL(`../app/data/${archivo}`, import.meta.url), 'utf8'))
const [imagenes, especies, responsabilidad] = await Promise.all([leer('assets.json'), leer('species.json'), leer('responsibility.json')])
const url = key => {
  const entry = imagenes[key]
  if (!entry) throw new Error(`Recurso desconocido: ${key}`)
  return entry.src
}
const foto = (key, nombre) => ({ tipo: 'imagen', nombre, ruta: url(key) })
const video = (index) => ({
  tipo: 'video',
  nombre: 'Video de habilitación de carreteras',
  ruta: url(`rsc/carreteras/ruta_${index}_resumen.mp4`),
  poster: url(`rsc/carreteras/ruta_${index}_portada.jpg`),
})
const fichas = especies.map(ficha => ({
  slug: ficha.slug,
  nombre: ficha.nombre,
  cientifico: ficha.cientifico || ficha.cardScientific,
  comercial: ficha.commercial || '',
  descripcion: ficha.descripcion,
  archivos: [foto(`catalogo/${ficha.imagen}`, `Muestra de madera de ${ficha.nombre}`)],
  ...Object.fromEntries(['caracteristicas', 'fisicas', 'mecanicas', 'trabajo', 'usos'].map(seccion =>
    [seccion, ficha[seccion].map(([etiqueta, valor]) => ({ etiqueta: String(etiqueta), valor: String(valor ?? '') }))])),
}))
const productos = products.map(producto => ({
  slug: producto.id,
  nombre: producto.title,
  categoria: producto.group,
  etiqueta: producto.filter,
  nombreListado: producto.listing ?? '',
  descripcion: producto.description,
  nota: producto.note,
  terminosBusqueda: producto.searchTerms ?? [],
  cabecerasMedidas: producto.headers,
  medidas: producto.sizes.map(valores => ({ valores })),
  archivos: producto.images.map(item => ({ ...foto(`productos/${item.src}`, item.name), ...(item.model ? { modelo: item.model } : {}) })),
}))
const fotosSociales = responsabilidad.images.map(imagen => foto(imagen.src, imagen.alt))
const actividades = ['carreteras', 'socios', 'espacios'].map((ambito, indice) => ({
  slug: ambito,
  ambito,
  nombre: responsabilidad.sections[indice].title,
  descripcion: responsabilidad.sections[indice].body,
  fecha: null,
  archivos: indice === 0 ? [...fotosSociales.slice(0, 5), video(1), video(2)] : [fotosSociales[indice + 4]],
}))
const destino = process.argv[2]
if (!destino) throw new Error('Indica el archivo de salida.')
await writeFile(resolve(destino), JSON.stringify({ productos, especies: fichas, actividades }, null, 2) + '\n')
