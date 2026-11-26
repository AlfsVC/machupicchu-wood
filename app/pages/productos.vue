<script setup lang="ts">
import { ArrowRight, Layers, Package, Search, X } from '@lucide/vue'
import { products, productGroups } from '~/data/products'
import type { Product } from '~/data/products'
import { quotationNumber, whatsappUrl } from '~/data/contact'
import { media, searchable } from '~/utils/media'

const query = ref('')
const searchInput = ref<HTMLInputElement>()
const ready = useInteractive()
const category = ref<Product['id'] | 'todos'>('todos')
const currentProduct = ref<Product>()
const selectedPhoto = ref(0)
const selectedModelIndex = ref<number | ''>('')
const selectedSizeIndex = ref<number | ''>('')
const dialog = ref<HTMLDialogElement>()
let previousButton: HTMLElement | undefined

const shown = computed(() => products.filter(product =>
  (category.value === 'todos' || category.value === product.id)
  && searchable([
    product.title, 'listing' in product ? product.listing : '', product.filter,
    ...('searchTerms' in product ? product.searchTerms : []),
  ].join(' ')).includes(searchable(query.value)),
))
const groups = computed(() => Object.entries(productGroups)
  .map(([id, label]) => ({ id, label, products: shown.value.filter(product => product.group === id) }))
  .filter(group => group.products.length))
const selected = computed(() => currentProduct.value?.images[selectedPhoto.value])
const numberText = new Intl.NumberFormat('es-PE', { useGrouping: false })
const productQuoteUrl = computed(() => {
  const product = currentProduct.value
  if (!product) return undefined
  const size = selectedSizeIndex.value === '' ? undefined : product.sizes[selectedSizeIndex.value]
  const message = [`Hola, deseo solicitar información y cotización de ${product.title}.`]
  if (product.id === 'parihuelas' && selectedModelIndex.value !== '') {
    const model = product.images[selectedModelIndex.value]?.model
    if (model) message.push(`Modelo: ${model}`)
  }
  if (size) message.push(`Medida de referencia: ${formatSize(size, product.headers)}`)
  message.push('Cantidad: ', 'Destino de entrega: ')
  return whatsappUrl(quotationNumber, message.join('\n'))
})

watch(selectedModelIndex, index => {
  if (index !== '') selectedPhoto.value = index
})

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
  previousButton?.focus()
  currentProduct.value = undefined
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
            <img class="product-picture" v-bind="media('productos/' + product.images[0].src)" :alt="product.images[0].name" loading="lazy">
            <div class="collection-card__content">
              <h3>{{ 'listing' in product ? product.listing : product.title }}</h3>
              <p class="product-size-summary hidden">
                <template v-if="product.sizes.length === 1">{{ formatSize(product.sizes[0], product.headers) }} de referencia</template>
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
        <a class="button button-primary" :href="whatsappUrl(quotationNumber, 'Hola, deseo cotizar un producto de madera.')"><WhatsAppIcon class="whatsapp-small" /> Solicitar cotización</a>
      </div>
    </div>
  </section>

  <dialog ref="dialog" class="dialog product-dialog" aria-labelledby="product-dialog-title" @close="closeDetails"
    @click.self="dialog?.close()">
    <template v-if="currentProduct && selected">
      <div class="dialog-heading">
        <h2 id="product-dialog-title">{{ currentProduct.title }}</h2>
        <button class="icon-button" type="button" aria-label="Cerrar detalles" autofocus @click="dialog?.close()"><X aria-hidden="true" /></button>
      </div>
      <div class="product-dialog__body" role="region" aria-label="Galería y medidas del producto" tabindex="0">
        <div>
          <figure class="product-dialog__figure">
            <img class="product-main-photo" v-bind="media('productos/' + selected.src)" :alt="selected.name">
            <figcaption v-if="currentProduct.id === 'parihuelas'" aria-live="polite">{{ selected.name }}</figcaption>
          </figure>
          <div v-if="currentProduct.images.length > 1" class="thumbnails" role="group" aria-label="Galería de producto">
            <button v-for="(image, index) in currentProduct.images" :key="image.src" type="button" :aria-label="`Ver imagen ${index + 1}: ${image.name}`"
              :aria-pressed="index === selectedPhoto" @click="selectedPhoto = index">
              <img v-bind="media('productos/' + image.src)" alt="">
            </button>
          </div>
        </div>
        <div class="product-dialog__details">
          <p class="product-description">{{ currentProduct.description }}</p>
          <div class="product-measures">
            <table class="technical-table">
              <caption>Medidas referenciales</caption>
              <thead><tr><th v-for="heading in currentProduct.headers" :key="heading" scope="col">{{ heading }}</th></tr></thead>
              <tbody><tr v-for="(row, index) in currentProduct.sizes" :key="index">
                <td v-for="(value, cell) in row" :key="cell">{{ numberText.format(value) }}</td>
              </tr></tbody>
            </table>
          </div>
          <p class="product-measures-note muted">{{ currentProduct.note }}</p>
        </div>
      </div>
      <div class="product-quotation" :class="{ 'product-quotation--models': currentProduct.id === 'parihuelas' }">
        <label v-if="currentProduct.id === 'parihuelas'" class="product-quotation__size">
          <span>Modelo <small>(opcional)</small></span>
          <select v-model="selectedModelIndex">
            <option value="">Sin modelo</option>
            <option v-for="(image, index) in currentProduct.images" :key="image.src" :value="index">{{ image.model }}</option>
          </select>
        </label>
        <label class="product-quotation__size">
          <span>Medida para cotizar <small>(opcional)</small></span>
          <select v-model="selectedSizeIndex">
            <option value="">Sin medida</option>
            <option v-for="(row, index) in currentProduct.sizes" :key="index" :value="index">
              {{ formatSize(row, currentProduct.headers) }}
            </option>
          </select>
        </label>
        <a class="button button-primary" :href="productQuoteUrl"><WhatsAppIcon class="whatsapp-small" /> Consultar por WhatsApp</a>
      </div>
    </template>
  </dialog>
</template>
