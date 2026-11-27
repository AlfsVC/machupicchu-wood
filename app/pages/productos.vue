<script setup lang="ts">
import { ArrowRight, ChevronLeft, ChevronRight, Images, Layers, Package, Search, X } from '@lucide/vue'
import { products as iniciales, productGroups } from '~/data/products'
import type { CategoriaProducto, Producto } from '~/types/gestion'
import { etiquetaPersonalizada, rutaArchivo } from '~/utils/gestion'
import { quotationNumber, whatsappUrl } from '~/data/contact'
import { media, searchable } from '~/utils/media'

interface Product {
  id: string
  title: string
  group: string
  filter: string
  listing?: string
  description: string
  note: string
  searchTerms?: readonly string[]
  headers: readonly string[]
  sizes: readonly (readonly number[])[]
  images: readonly { src: string; name: string; model?: string }[]
}

const gestion = useRuntimeConfig().public.gestionContenido
const categoriasIniciales = Object.entries(productGroups).map(([clave, nombre]) => ({ clave, nombre }))
const [publicados, categoriasPublicadas] = await Promise.all([
  useContenidoPublicado<Producto[]>('productos/publicados', []),
  useContenidoPublicado<CategoriaProducto[]>('categorias-producto', categoriasIniciales)
    .catch(() => categoriasIniciales),
])
const products: readonly Product[] = gestion ? publicados.map(producto => ({
  id: producto.slug,
  title: producto.nombre,
  group: producto.categoria,
  filter: etiquetaPersonalizada(producto) || producto.nombre,
  listing: producto.nombreListado || undefined,
  description: producto.descripcion,
  note: producto.nota,
  searchTerms: producto.terminosBusqueda,
  headers: producto.cabecerasMedidas,
  sizes: producto.medidas.map(fila => fila.valores),
  images: producto.archivos
    .filter(archivo => archivo.tipo === 'imagen' && rutaArchivo(archivo))
    .map(archivo => ({ src: rutaArchivo(archivo), name: archivo.nombre, model: archivo.modelo })),
})) : iniciales

const categorias = new Map(categoriasPublicadas.map(({ clave, nombre }) => [clave, nombre]))
for (const { clave, nombre } of categoriasIniciales) {
  if (!categorias.has(clave)) categorias.set(clave, nombre)
}
for (const { group } of products) {
  if (categorias.has(group)) continue
  const nombre = group.replaceAll('-', ' ')
  categorias.set(group, nombre ? nombre.charAt(0).toLocaleUpperCase('es-PE') + nombre.slice(1) : 'Productos')
}

function imagenProducto(src: string) {
  return src.startsWith('/') ? { src } : media('productos/' + src)
}

const query = ref('')
const searchInput = ref<HTMLInputElement>()
const ready = useInteractive()
const category = ref<Product['id'] | 'todos'>('todos')
const currentProduct = ref<Product>()
const selectedPhoto = ref(0)
const selectedModelIndex = ref<number | ''>('')
const selectedSizeIndex = ref<number | ''>('')
const dialog = ref<HTMLDialogElement>()
const thumbnails = ref<HTMLElement>()
let previousButton: HTMLElement | undefined

const shown = computed(() => products.filter(product =>
  (category.value === 'todos' || category.value === product.id)
  && searchable([
    product.title, product.listing || '', product.filter, categorias.get(product.group) || '',
    ...(product.searchTerms ?? []),
  ].join(' ')).includes(searchable(query.value)),
))
const groups = computed(() => {
  const porCategoria = new Map<string, Product[]>()
  for (const product of shown.value) {
    const agrupados = porCategoria.get(product.group)
    if (agrupados) agrupados.push(product)
    else porCategoria.set(product.group, [product])
  }
  return [...categorias].flatMap(([id, label]) => {
    const agrupados = porCategoria.get(id)
    return agrupados ? [{ id, label, products: agrupados }] : []
  })
})
const selected = computed(() => currentProduct.value?.images[selectedPhoto.value])
const tieneMedidas = computed(() => Boolean(currentProduct.value?.headers.length && currentProduct.value?.sizes.length))
const tieneFicha = computed(() => tieneMedidas.value || Boolean(currentProduct.value?.note))
const modelos = computed(() => currentProduct.value?.images.flatMap((image, index) =>
  image.model ? [{ index, label: image.model }] : [],
) ?? [])
const numberText = new Intl.NumberFormat('es-PE', { useGrouping: false })
const productQuoteUrl = computed(() => {
  const product = currentProduct.value
  if (!product) return undefined
  const size = selectedSizeIndex.value === '' ? undefined : product.sizes[selectedSizeIndex.value]
  const message = [`Hola, deseo solicitar información y cotización de ${product.title}.`]
  if (selectedModelIndex.value !== '') {
    const model = product.images[selectedModelIndex.value]?.model
    if (model) message.push(`Modelo: ${model}`)
  }
  if (size) message.push(`Medida de referencia: ${formatSize(size, product.headers)}`)
  message.push('Cantidad: ', 'Destino de entrega: ')
  if (gestion) return '/contacto/?producto=' + encodeURIComponent(product.title) + '&detalle=' + encodeURIComponent(message.slice(1).join('\n')) + '#cotizacion'
  return whatsappUrl(quotationNumber, message.join('\n'))
})

watch(selectedModelIndex, index => {
  if (index !== '') selectedPhoto.value = index
})

watch(selectedPhoto, () => {
  const strip = thumbnails.value
  const activo = strip?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!strip || !activo) return

  const inicio = strip.scrollLeft
  const fin = inicio + strip.clientWidth
  const bordeInicio = activo.offsetLeft - 4
  const bordeFin = activo.offsetLeft + activo.offsetWidth + 4
  if (bordeInicio < inicio) strip.scrollLeft = bordeInicio
  else if (bordeFin > fin) strip.scrollLeft += bordeFin - fin
}, { flush: 'post' })

function moverFoto(paso: -1 | 1) {
  const cantidad = currentProduct.value?.images.length ?? 0
  if (cantidad > 1) selectedPhoto.value = (selectedPhoto.value + paso + cantidad) % cantidad
}

function resetSearch() {
  query.value = ''
  category.value = 'todos'
  searchInput.value?.focus()
}

function formatSize(size: readonly number[], headers: readonly string[]) {
  return size.map((value, index) => {
    const unit = headers[index]?.match(/\(([^)]+)\)$/)?.[1]
    return unit ? `${numberText.format(value)} ${unit}` : numberText.format(value)
  }).join(' × ')
}

async function openDetails(product: Product, event: MouseEvent) {
  if (event.currentTarget instanceof HTMLElement) previousButton = event.currentTarget
  currentProduct.value = product
  selectedPhoto.value = 0
  selectedModelIndex.value = ''
  selectedSizeIndex.value = ''
  await nextTick()
  dialog.value?.showModal()
}

function closeDetails() {
  currentProduct.value = undefined
  previousButton?.focus({ preventScroll: true })
  previousButton = undefined
}

usePageMeta('Productos', 'Tablas, listones, parihuelas y jabas para la industria, la construcción, el almacenamiento y el transporte.', '/productos/')
</script>

<template>
  <header class="shell page-intro listing-intro product-page-intro">
    <p class="kicker">Nuestros productos</p><h1>Soluciones de madera para cada proyecto</h1>
    <p>Productos para la industria, la construcción, el almacenamiento y el transporte.</p>
  </header>
  <section class="shell listing-section pb-16" aria-label="Productos de madera">
    <div class="listing-toolbar product-toolbar">
      <label class="search-field">
        <Search :size="19" aria-hidden="true" /><span class="sr-only">Buscar producto</span>
        <input ref="searchInput" v-model="query" type="search" placeholder="Buscar producto" :disabled="!ready">
      </label>
      <div class="filter-list" role="group" aria-label="Filtrar por producto">
        <button type="button" :aria-pressed="category === 'todos'" :disabled="!ready" @click="category = 'todos'">Todos</button>
        <button v-for="product in products" :key="product.id" type="button" :aria-pressed="category === product.id"
          :disabled="!ready" @click="category = product.id">{{ product.filter }}</button>
      </div>
      <div class="product-results" :class="{ 'product-results--empty': !shown.length }">
        <p class="listing-status product-listing-status muted" role="status">{{ shown.length ? `${shown.length} ${shown.length === 1 ? 'producto' : 'productos'}` : 'No encontramos productos con esa búsqueda.' }}</p>
        <button v-if="!shown.length" class="button button-outline" type="button" @click="resetSearch">Limpiar búsqueda y filtros</button>
      </div>
    </div>
    <div class="product-groups">
      <section v-for="group in groups" :key="group.id" class="product-group" :data-group="group.id"
        :aria-labelledby="`grupo-${group.id}`">
        <h2 :id="`grupo-${group.id}`">
          <span class="product-group__icon" aria-hidden="true">
            <Layers v-if="group.id === 'dimensionada'" :size="20" /><Package v-else :size="20" />
          </span>
          {{ group.label }}
        </h2>
        <div class="cards-grid product-grid">
          <article v-for="product in group.products" :key="product.id" class="collection-card">
            <div v-if="product.images[0]" class="product-card-photo">
              <img class="product-picture" v-bind="imagenProducto(product.images[0].src)" :alt="product.images[0].name" loading="lazy">
              <button v-if="product.images.length > 1" class="product-photo-count" type="button"
                :aria-label="`Ver ${product.images.length} fotos de ${product.title}`" :disabled="!ready" @click="openDetails(product, $event)">
                <span><Images :size="16" aria-hidden="true" /> {{ product.images.length }} fotos</span>
              </button>
            </div>
            <div class="collection-card__content">
              <h3>{{ product.listing || product.title }}</h3>
              <p class="product-size-summary hidden">
                <template v-if="product.sizes.length === 1">{{ formatSize(product.sizes[0]!, product.headers) }} de referencia</template>
                <template v-else>{{ product.sizes.length }} medidas de referencia</template>
              </p>
              <button class="text-link collection-action" type="button" :aria-label="`Ver detalles de ${product.title}`" :disabled="!ready" @click="openDetails(product, $event)">Ver detalles <ArrowRight :size="17" aria-hidden="true" /></button>
            </div>
          </article>
        </div>
      </section>
    </div>
    <NuxtLink to="/catalogo/" class="text-link listing-next">Consultar especies maderables <ArrowRight :size="17" aria-hidden="true" /></NuxtLink>
  </section>
  <section class="surface-band section-space made-to-order">
    <div class="shell editorial-split">
      <div><h2>¿Necesitas un producto a medida?</h2><p>Fabricamos según tus especificaciones y requerimientos.</p></div>
      <div><p class="mb-4">Calidad, diversas especies, atención personalizada y envíos según proyecto.</p>
        <a class="button button-primary" :href="gestion ? '/contacto/#cotizacion' : whatsappUrl(quotationNumber, 'Hola, deseo cotizar un producto de madera.')"><WhatsAppIcon class="whatsapp-small" /> Solicitar cotización</a>
      </div>
    </div>
  </section>

  <dialog ref="dialog" class="dialog product-dialog" :class="{ 'product-dialog--compacto': !selected || !tieneFicha }"
    aria-labelledby="product-dialog-title" @close="closeDetails" @click.self="dialog?.close()">
    <template v-if="currentProduct">
      <div class="dialog-heading">
        <h2 id="product-dialog-title">{{ currentProduct.title }}</h2>
        <button class="icon-button product-dialog__close" type="button" aria-label="Cerrar detalles" autofocus @click="dialog?.close()">
          <span><X :size="17" aria-hidden="true" /></span>
        </button>
      </div>
      <div class="product-dialog__body" :class="{ 'product-dialog__body--una-columna': !selected || !tieneFicha }"
        role="region" aria-label="Galería y medidas del producto" tabindex="0">
        <div class="product-dialog__overview">
          <div v-if="selected" class="product-gallery" @keydown.left.prevent="moverFoto(-1)" @keydown.right.prevent="moverFoto(1)">
            <figure class="product-dialog__figure">
              <img class="product-main-photo" v-bind="imagenProducto(selected.src)" :alt="selected.name">
              <figcaption v-if="modelos.length">{{ selected.name }}</figcaption>
            </figure>
            <template v-if="currentProduct.images.length > 1">
              <div class="product-gallery-controls" role="group" aria-label="Navegación de fotos">
                <button class="icon-button" type="button" aria-label="Foto anterior" @click="moverFoto(-1)">
                  <ChevronLeft :size="20" aria-hidden="true" />
                </button>
                <div class="product-gallery-strip">
                  <div ref="thumbnails" class="thumbnails product-thumbnails" role="group" aria-label="Galería de producto">
                    <button v-for="(image, index) in currentProduct.images" :key="`${index}-${image.src}`" type="button"
                      :aria-label="`Ver imagen ${index + 1}: ${image.name}`" :aria-pressed="index === selectedPhoto" @click="selectedPhoto = index">
                      <img v-bind="imagenProducto(image.src)" alt="" loading="lazy">
                    </button>
                  </div>
                  <p class="product-photo-position" aria-live="polite" aria-atomic="true">
                    Foto {{ selectedPhoto + 1 }} de {{ currentProduct.images.length }}<span class="sr-only">. {{ selected.name }}</span>
                  </p>
                </div>
                <button class="icon-button" type="button" aria-label="Foto siguiente" @click="moverFoto(1)">
                  <ChevronRight :size="20" aria-hidden="true" />
                </button>
              </div>
            </template>
          </div>
          <p v-if="currentProduct.description" class="product-description">{{ currentProduct.description }}</p>
        </div>
        <div v-if="tieneFicha" class="product-dialog__details">
          <div v-if="tieneMedidas" class="product-measures" :class="{ 'product-measures--muchas-columnas': currentProduct.headers.length > 4 }">
            <table v-if="currentProduct.headers.length <= 4" class="technical-table">
              <caption>Medidas referenciales</caption>
              <thead><tr><th v-for="(heading, index) in currentProduct.headers" :key="index" scope="col">{{ heading }}</th></tr></thead>
              <tbody><tr v-for="(row, index) in currentProduct.sizes" :key="index">
                <td v-for="(value, cell) in row" :key="cell">{{ numberText.format(value) }}</td>
              </tr></tbody>
            </table>
            <div class="product-measure-rows">
              <h3>Medidas referenciales</h3>
              <ol aria-label="Opciones de medida">
                <li v-for="(row, index) in currentProduct.sizes" :key="index">
                  <dl>
                    <div v-for="(value, cell) in row" :key="cell">
                      <dt>{{ currentProduct.headers[cell] || 'Medida' }}</dt>
                      <dd>{{ numberText.format(value) }}</dd>
                    </div>
                  </dl>
                </li>
              </ol>
            </div>
          </div>
          <p v-if="currentProduct.note" class="product-measures-note muted">{{ currentProduct.note }}</p>
        </div>
      </div>
      <div class="product-quotation" :class="{
        'product-quotation--models': modelos.length && tieneMedidas,
        'product-quotation--sin-opciones': !modelos.length && !tieneMedidas,
      }">
        <label v-if="modelos.length" class="product-quotation__size">
          <span>Modelo <small>(opcional)</small></span>
          <select v-model="selectedModelIndex">
            <option value="">Sin modelo</option>
            <option v-for="modelo in modelos" :key="modelo.index" :value="modelo.index">{{ modelo.label }}</option>
          </select>
        </label>
        <label v-if="tieneMedidas" class="product-quotation__size">
          <span>Medida para cotizar <small>(opcional)</small></span>
          <select v-model="selectedSizeIndex">
            <option value="">Sin medida</option>
            <option v-for="(row, index) in currentProduct.sizes" :key="index" :value="index">
              {{ formatSize(row, currentProduct.headers) }}
            </option>
          </select>
        </label>
        <a class="button button-primary" :href="productQuoteUrl"><WhatsAppIcon class="whatsapp-small" /> {{ gestion ? 'Solicitar cotización' : 'Consultar por WhatsApp' }}</a>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
.product-card-photo { position: relative; width: 100%; }
.product-photo-count {
  position: absolute;
  inset: auto .25rem .25rem auto;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: .25rem;
}
.product-photo-count span {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  padding: .28rem .55rem;
  color: var(--ivory);
  background: var(--forest);
  border: 1px solid var(--ivory);
  border-radius: 999px;
  font-size: .76rem;
  font-weight: 750;
  line-height: 1.25;
}
.product-photo-count:not(:disabled):hover span {
  color: var(--forest);
  background: var(--sand);
}
.product-dialog {
  --dialog-inset: clamp(.75rem, 2vw, 1.65rem);
  width: min(calc(100% - clamp(1.5rem, 7vw, 7.5rem)), 68rem);
  max-height: calc(100dvh - clamp(1.5rem, 6dvh, 4.5rem));
}
.product-dialog.product-dialog--compacto { width: min(calc(100% - 1.5rem), 42rem); }
.product-dialog .dialog-heading {
  gap: .5rem;
  padding: .35rem var(--dialog-inset);
}
.product-dialog .dialog-heading h2 {
  min-width: 0;
  font-size: clamp(1.45rem, 2.55vw, 2.1rem);
  line-height: 1.07;
  overflow-wrap: anywhere;
}
.product-dialog .dialog-heading .product-dialog__close {
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  background: transparent;
}
.product-dialog__close span {
  display: grid;
  width: 1.9rem;
  height: 1.9rem;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
}
.product-dialog__close:hover span { color: var(--wood); border-color: var(--field-line); }
.product-dialog .product-dialog__body {
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  padding: .9rem var(--dialog-inset) 1rem;
  scrollbar-gutter: auto;
}
.product-dialog__overview { display: grid; gap: .65rem; }
.product-dialog .product-dialog__figure {
  margin: 0;
  border: 0;
  border-radius: var(--media-inner-radius);
}
.product-dialog .product-main-photo {
  height: clamp(8rem, 22dvh, 13rem);
  padding: 0;
  object-fit: scale-down;
}
.product-dialog .product-dialog__figure figcaption {
  padding: .35rem .45rem 0;
  color: var(--muted);
  background: transparent;
  border: 0;
  font-size: .82rem;
  text-align: center;
}
.product-gallery-controls {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: .2rem;
  margin-top: .3rem;
}
.product-gallery-controls .icon-button {
  width: 2.75rem;
  height: 2.75rem;
  border-color: transparent;
}
.product-gallery-strip { min-width: 0; }
.product-photo-position {
  margin: 0;
  color: var(--muted);
  font-size: .78rem;
  font-weight: 700;
  text-align: center;
}
.product-thumbnails.thumbnails {
  position: relative;
  flex-wrap: nowrap;
  justify-content: safe center;
  gap: .35rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  margin: 0;
  padding: .15rem .3rem .25rem;
  scrollbar-width: thin;
}
.product-thumbnails button {
  flex: 0 0 auto;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: .15rem;
}
.product-thumbnails img { width: clamp(2.35rem, 5vw, 3rem); height: 2.35rem; }
.product-dialog .product-description {
  margin: 0;
  color: var(--coal);
  font-size: .95rem;
  line-height: 1.54;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
.product-dialog__details {
  display: grid;
  gap: .55rem;
  min-width: 0;
}
.product-dialog .product-measures {
  min-width: 0;
  overflow: visible;
  border: 0;
  border-radius: 0;
}
.product-dialog .product-measures .technical-table {
  table-layout: fixed;
  font-size: .9rem;
  line-height: 1.35;
}
.product-dialog .product-measures caption,
.product-measure-rows h3 {
  margin: 0;
  padding: 0 0 .45rem;
  color: var(--forest);
  font: 700 1.27rem/1.1 var(--font-display);
  text-align: start;
}
.product-dialog .product-measures .technical-table thead,
.product-dialog .product-measures .technical-table tbody tr { background: transparent; }
.product-dialog .product-measures .technical-table :is(th, td) {
  padding: .31rem clamp(.22rem, .65vw, .65rem);
  overflow-wrap: anywhere;
}
.product-dialog .product-measures .technical-table th {
  color: var(--forest);
  border-block-end-color: var(--field-line);
  font-size: .81rem;
}
.product-dialog .product-measures .technical-table tr:last-child td { border-block-end: 1px solid var(--line); }
.product-dialog .product-measures-note {
  margin: 0;
  padding: .15rem 0 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
  background: transparent;
  border: 0;
  border-radius: 0;
}
.product-measure-rows { display: none; }
.product-measures--muchas-columnas .product-measure-rows { display: block; }
.product-measure-rows ol { margin: 0; padding: 0; list-style: none; }
.product-measure-rows li { padding: .45rem 0; border-block-start: 1px solid var(--line); }
.product-measure-rows li:last-child { border-block-end: 1px solid var(--line); }
.product-measure-rows dl { display: grid; gap: .15rem .8rem; }
.product-measure-rows dl > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(2ch, 5ch);
  gap: .45rem;
  font-size: .85rem;
  overflow-wrap: anywhere;
}
.product-measure-rows dd {
  margin: 0;
  color: var(--forest);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  text-align: end;
}
.product-dialog .product-quotation {
  gap: .4rem .75rem;
  padding: .55rem var(--dialog-inset) .65rem;
  background: var(--paper);
}
.product-dialog .product-quotation__size { min-width: 0; }
.product-dialog .product-quotation--sin-opciones { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 42rem) {
  .product-dialog .product-quotation {
    grid-template-columns: minmax(0, 17rem) auto;
    justify-content: end;
  }
  .product-dialog .product-quotation--models {
    grid-template-columns: repeat(2, minmax(0, 15rem)) auto;
  }
  .product-dialog .product-quotation--sin-opciones {
    grid-template-columns: auto;
    justify-content: end;
  }
}
@media (min-width: 45rem) {
  .product-dialog .product-dialog__body:not(.product-dialog__body--una-columna) {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: clamp(1.15rem, 2.5vw, 2.25rem);
  }
  .product-dialog .product-main-photo { height: clamp(8.5rem, 29dvh, 17rem); }
}
@media (max-width: 44.99rem) {
  .product-dialog { max-height: calc(100dvh - 1.5rem); }
  .product-dialog .product-dialog__body { padding-block: .7rem .85rem; }
  .product-dialog .product-measures .technical-table :is(th, td) { padding-block: .22rem; }
}
@media (min-width: 20rem) and (max-width: 44.99rem) {
  .product-dialog__body:has(.technical-table tbody tr:nth-child(7)) .product-main-photo {
    height: clamp(8rem, 17dvh, 10rem);
  }
}
@media (min-width: 20rem) and (max-width: 41.99rem) {
  .product-dialog .product-quotation--models { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 19.99rem) {
  .product-dialog .product-measures .technical-table { display: none; }
  .product-measure-rows { display: block; }
}
@media (max-height: 30rem) {
  .product-dialog .dialog-heading { padding-block: .2rem; }
  .product-dialog .product-dialog__body { padding-block: .55rem; }
  .product-dialog .product-quotation { padding-block: .35rem; }
}
</style>
