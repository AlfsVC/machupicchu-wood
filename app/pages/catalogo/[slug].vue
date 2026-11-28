<script setup lang="ts">
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Maximize2, X } from '@lucide/vue'
import species from '~/data/species.json'
import type { Especie } from '~/types/gestion'
import { rutaArchivo } from '~/utils/gestion'
import { contact, whatsappUrl } from '~/data/contact'
import { media } from '~/utils/media'
import { siteOrigin } from '~/data/navigation'

definePageMeta({ key: route => String(route.params.slug) })
const route = useRoute()
const router = useRouter()
const slug = String(route.params.slug)
const gestion = useRuntimeConfig().public.gestionContenido
const publicada = await useContenidoPublicado<Especie | null>('especies/publicados/' + encodeURIComponent(slug), null)
const filas = (lista: { etiqueta: string; valor: string }[]) => lista.map(({ etiqueta, valor }) => [etiqueta, valor])
const original = species.find(entry => entry.slug === slug)
const item = gestion
  ? publicada && {
    ...publicada,
    imagen: publicada.archivos[0] ? rutaArchivo(publicada.archivos[0]) : '',
    cardScientific: publicada.cientifico,
    commercial: publicada.comercial,
    caracteristicas: filas(publicada.caracteristicas), fisicas: filas(publicada.fisicas),
    mecanicas: filas(publicada.mecanicas), trabajo: filas(publicada.trabajo), usos: filas(publicada.usos),
  }
  : original
if (!item) throw createError({ statusCode: 404, statusMessage: 'Especie no encontrada', fatal: true })
const path = `/catalogo/${item.slug}/`
const originalImage = original && media('catalogo/' + original.imagen)
const image = gestion
  ? item.imagen && (item.imagen === originalImage?.src ? originalImage : { src: item.imagen })
  : originalImage
const anchoMuestra = image && 'width' in image && image.width
  ? Math.round(image.width * 2 / 3) + 'px'
  : undefined
const cotizar = '/contacto/?especie=' + encodeURIComponent(item.nombre) + '#cotizacion'
const valorNumerico = /^(?:[≈~<>≤≥]\s*)?[+−-]?\d+(?:[.,\s]\d+)*(?:\s*(?:%|[\p{L}µ°][\p{L}\d²³·°/%^−-]*))?$/u
function esValorNumerico(valor?: string) {
  return valorNumerico.test(valor?.trim() ?? '')
}

function grupoBreve(filas: readonly (readonly string[])[]) {
  return filas.length <= 4 && filas.reduce((total, fila) => total + fila.join(' ').length, 0) <= 180
}

const technicalColumns = [
  {
    id: 'madera',
    groups: [
      { title: 'Características de la madera', rows: item.caracteristicas, initiallyOpen: true },
      { title: 'Propiedades físicas', rows: item.fisicas, initiallyOpen: true },
    ],
  },
  {
    id: 'desempeno',
    groups: [
      { title: 'Propiedades mecánicas', rows: item.mecanicas, initiallyOpen: true },
      { title: 'Trabajabilidad', rows: item.trabajo, initiallyOpen: grupoBreve(item.trabajo) },
      { title: 'Usos y aplicaciones', rows: item.usos, initiallyOpen: grupoBreve(item.usos) },
    ],
  },
].map(column => ({ ...column, groups: column.groups.filter(group => group.rows.length) }))
  .filter(column => column.groups.length)
const message = `Hola, estoy interesado en la madera ${item.nombre} de su catálogo web. Quisiera consultar disponibilidad, medidas y cotización.`

const visor = ref<HTMLDialogElement>()
const activadorFoto = ref<HTMLAnchorElement>()
const fotoEnVisor = ref(false)

async function ampliarFoto(evento: MouseEvent) {
  if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.altKey || evento.shiftKey) return
  if (!visor.value?.showModal) return
  evento.preventDefault()
  if (fotoEnVisor.value) return
  fotoEnVisor.value = true
  await nextTick()
  visor.value?.showModal()
}

function cerrarVisor() {
  fotoEnVisor.value = false
  activadorFoto.value?.focus({ preventScroll: true })
}

function returnToCatalogue(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const previousPath = window.history.state?.back?.split(/[?#]/, 1)[0]
  if (previousPath !== '/catalogo/' && previousPath !== '/catalogo') return
  event.preventDefault()
  router.back()
}

usePageMeta(`${item.nombre} · Ficha técnica`, item.descripcion, path, image ? image.src : undefined)
useHead({
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteOrigin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Catálogo forestal', item: siteOrigin + '/catalogo/' },
        { '@type': 'ListItem', position: 3, name: item.nombre, item: siteOrigin + path },
      ],
    }),
  }],
})
</script>

<template>
  <nav class="shell ficha-migas" aria-label="Ruta de navegación">
    <ol>
      <li><NuxtLink to="/">Inicio</NuxtLink></li>
      <li>
        <ChevronRight :size="13" aria-hidden="true" />
        <NuxtLink to="/catalogo/" @click.capture="returnToCatalogue">Catálogo forestal</NuxtLink>
      </li>
      <li>
        <ChevronRight :size="13" aria-hidden="true" />
        <span aria-current="page">{{ item.nombre }}</span>
      </li>
    </ol>
  </nav>

  <article class="shell ficha-especie" aria-labelledby="species-title">
    <div class="ficha-especie__portada" :class="{ 'ficha-especie__portada--sin-foto': !image }">
      <header class="ficha-especie__identidad">
        <p class="ficha-especie__tipo">Especie forestal</p>
        <h1 id="species-title">{{ item.nombre }}</h1>
        <p v-if="item.cientifico" class="ficha-especie__taxonomia">
          <span class="sr-only">Nombre científico: </span><em>{{ item.cientifico }}</em>
        </p>
      </header>

      <figure v-if="image" class="ficha-especie__muestra" :style="{ '--ancho-muestra': anchoMuestra }">
        <a ref="activadorFoto" class="ficha-especie__ampliar" :href="image.src"
          :aria-label="`Ampliar fotografía de ${item.nombre}`" aria-haspopup="dialog" @click="ampliarFoto">
          <img
            v-bind="image"
            :alt="`Detalle de la veta de ${item.nombre}`"
            sizes="(max-width: 52rem) 90vw, (max-width: 91rem) 46vw, 38rem"
            fetchpriority="high"
          >
          <span class="ficha-especie__zoom" aria-hidden="true"><Maximize2 :size="17" /></span>
        </a>
        <figcaption>{{ item.nombre }}</figcaption>
      </figure>

      <div class="ficha-especie__consulta">
        <p class="ficha-especie__descripcion">{{ item.descripcion }}</p>
        <div id="consulta-especie" class="ficha-especie__acciones">
          <NuxtLink class="button button-primary ficha-especie__cotizar" :to="cotizar">
            Solicitar cotización <ArrowRight :size="16" aria-hidden="true" />
          </NuxtLink>
          <div class="ficha-especie__whatsapp">
            <p><WhatsAppIcon width="16" height="16" /> WhatsApp</p>
            <ul>
              <li v-for="entry in contact.whatsapp" :key="entry.number">
                <a :href="whatsappUrl(entry.number, message)" :aria-label="`WhatsApp ${entry.label}`">{{ entry.label }}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <section v-if="technicalColumns.length" class="ficha-tecnica" aria-labelledby="species-properties-title">
      <h2 id="species-properties-title">Datos técnicos</h2>
      <div class="ficha-tecnica__columnas" :class="{ 'ficha-tecnica__columnas--una': technicalColumns.length === 1 }">
        <div v-for="column in technicalColumns" :key="column.id" class="ficha-tecnica__columna">
          <details v-for="group in column.groups" :key="group.title" :open="group.initiallyOpen">
            <summary><span>{{ group.title }}</span><ChevronDown :size="18" aria-hidden="true" /></summary>
            <table :aria-label="group.title" :class="{ 'ficha-tecnica__tabla--medidas': group.rows.every(row => esValorNumerico(row[1])) }">
              <colgroup><col class="ficha-tecnica__etiqueta"><col></colgroup>
              <thead class="sr-only"><tr><th scope="col">Dato técnico</th><th scope="col">Valor</th></tr></thead>
              <tbody>
                <tr v-for="(row, index) in group.rows" :key="index">
                  <th scope="row">{{ row[0] }}</th>
                  <td :class="{ 'ficha-tecnica__numero': esValorNumerico(row[1]) }">{{ row[1] }}</td>
                </tr>
              </tbody>
            </table>
          </details>
        </div>
      </div>
    </section>

    <div class="ficha-especie__retorno">
      <NuxtLink class="text-link" to="/catalogo/" @click.capture="returnToCatalogue">
        <ArrowLeft :size="16" aria-hidden="true" /> Volver al catálogo forestal
      </NuxtLink>
    </div>

    <dialog v-if="image" ref="visor" class="ficha-visor" aria-labelledby="ficha-visor-titulo"
      @close="cerrarVisor" @click.self="visor?.close()">
      <div class="ficha-visor__barra">
        <h2 id="ficha-visor-titulo">{{ item.nombre }}</h2>
        <button class="ficha-visor__cerrar" type="button" aria-label="Cerrar fotografía" autofocus @click="visor?.close()">
          <X :size="21" aria-hidden="true" />
        </button>
      </div>
      <img v-if="fotoEnVisor" :src="image.src" :alt="`Detalle de la veta de ${item.nombre}`">
    </dialog>
  </article>
</template>

<style scoped>
.ficha-migas {
  margin-block: .65rem .75rem;
  color: var(--muted);
  font-size: .84rem;
}

.ficha-migas ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 .55rem;
}

.ficha-migas li {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.ficha-migas a {
  display: inline-flex;
  align-items: center;
  min-block-size: 2.75rem;
  color: var(--forest);
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: .22em;
}

.ficha-migas a:hover {
  text-decoration-color: currentColor;
}

.ficha-especie {
  padding-block-end: var(--desktop-section);
}

.ficha-especie__portada {
  display: grid;
  grid-template-columns: minmax(0, .91fr) minmax(0, 1.09fr);
  grid-template-areas:
    "identidad muestra"
    "consulta muestra";
  grid-template-rows: auto 1fr;
  align-items: start;
  gap: .85rem clamp(1.75rem, 4.4vw, 4.5rem);
  padding-block: clamp(.7rem, 1.6vw, 1.4rem) clamp(1.25rem, 2.8vw, 2.5rem);
}

.ficha-especie__portada--sin-foto {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "identidad" "consulta";
}

.ficha-especie__identidad {
  grid-area: identidad;
  min-inline-size: 0;
}

.ficha-especie__tipo {
  margin-block-end: .4rem;
  color: var(--muted);
  font-size: .85rem;
  font-weight: 700;
}

.ficha-especie__identidad h1 {
  font-size: clamp(2.7rem, 5.15vw, 4.6rem);
  line-height: 1;
  overflow-wrap: anywhere;
}

.ficha-especie__taxonomia {
  max-inline-size: 40ch;
  margin-block-start: .6rem;
  color: var(--wood);
  font-size: clamp(.98rem, 1.4vw, 1.2rem);
  line-height: 1.42;
  overflow-wrap: anywhere;
}

.ficha-especie__muestra {
  grid-area: muestra;
  align-self: center;
  justify-self: center;
  inline-size: fit-content;
  max-inline-size: min(100%, 38rem, var(--ancho-muestra, 38rem));
  min-inline-size: 0;
  margin: 0;
}

.ficha-especie__ampliar {
  position: relative;
  display: block;
  border-radius: .25rem;
  cursor: zoom-in;
}

.ficha-especie__muestra img {
  display: block;
  inline-size: auto;
  max-inline-size: 100%;
  block-size: auto;
  border-radius: inherit;
}

.ficha-especie__zoom {
  position: absolute;
  inset: auto .45rem .45rem auto;
  display: grid;
  place-items: center;
  inline-size: 2.25rem;
  block-size: 2.25rem;
  border-radius: 50%;
  color: var(--paper);
  background: var(--forest);
}

.ficha-especie__ampliar:is(:hover, :focus-visible) .ficha-especie__zoom {
  color: var(--forest);
  background: var(--paper);
}

.ficha-especie__muestra figcaption {
  margin-block-start: .4rem;
  color: var(--muted);
  font-size: .83rem;
  overflow-wrap: anywhere;
}

.ficha-especie__consulta {
  grid-area: consulta;
  min-inline-size: 0;
}

.ficha-especie__descripcion {
  max-inline-size: 57ch;
  color: var(--coal);
  font-size: clamp(.98rem, 1.21vw, 1.1rem);
  line-height: 1.62;
  overflow-wrap: anywhere;
}

.ficha-especie__acciones {
  margin-block-start: 1.15rem;
  scroll-margin-block-start: 1rem;
}

.ficha-especie__cotizar {
  min-block-size: 2.75rem;
}

.ficha-especie__whatsapp,
.ficha-especie__whatsapp ul {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 .95rem;
  font-size: .85rem;
}

.ficha-especie__whatsapp {
  margin-block-start: .55rem;
}

.ficha-especie__whatsapp p {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  color: var(--muted);
}

.ficha-especie__whatsapp a {
  display: inline-flex;
  align-items: center;
  min-block-size: 2.75rem;
  color: var(--forest);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--line);
  text-underline-offset: .24em;
}

.ficha-especie__whatsapp a:hover {
  text-decoration-color: currentColor;
}

.ficha-tecnica {
  border-block-start: 1px solid var(--line);
  padding-block-start: clamp(1rem, 2vw, 1.65rem);
}

.ficha-tecnica h2 {
  margin-block-end: .65rem;
  font-size: clamp(2.15rem, 3.9vw, 3.3rem);
}

.ficha-tecnica__columnas {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.ficha-tecnica__columnas--una {
  grid-template-columns: minmax(0, 46rem);
}

.ficha-tecnica__columna {
  display: grid;
  align-content: start;
  gap: .65rem;
  min-inline-size: 0;
}

.ficha-tecnica details {
  border-block: 1px solid var(--line);
}

.ficha-tecnica summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  min-block-size: 2.75rem;
  padding: .5rem .65rem;
  background: var(--surface-sage);
  color: var(--forest);
  font: 750 .98rem/1.4 var(--font-sans);
  list-style: none;
}

.ficha-tecnica summary::-webkit-details-marker {
  display: none;
}

.ficha-tecnica summary:hover span {
  color: var(--wood);
}

.ficha-tecnica details[open] summary svg {
  rotate: 180deg;
}

.ficha-tecnica table {
  inline-size: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font: 500 .925rem/1.48 var(--font-sans);
  font-variant-numeric: tabular-nums;
  text-align: start;
}

.ficha-tecnica__etiqueta { width: 38%; }
.ficha-tecnica__tabla--medidas .ficha-tecnica__etiqueta { width: 64%; }

.ficha-tecnica tbody tr + tr {
  border-block-start: 1px solid var(--line);
}

.ficha-tecnica :is(th, td) {
  padding: .43rem .65rem;
  vertical-align: top;
  overflow-wrap: anywhere;
}

.ficha-tecnica .ficha-tecnica__numero {
  text-align: end;
}

.ficha-tecnica th {
  padding-inline-end: .65rem;
  text-align: start;
  color: var(--forest);
  font-weight: 700;
}

.ficha-especie__retorno {
  display: flex;
  margin-block-start: clamp(.9rem, 2vw, 1.35rem);
}

.ficha-especie__retorno a {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  min-block-size: 2.75rem;
  font-size: .9rem;
}

.ficha-visor {
  position: fixed;
  inset: 0;
  inline-size: fit-content;
  max-inline-size: min(calc(100% - 1.5rem), 62rem);
  max-block-size: calc(100dvh - 1.5rem);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 1px solid var(--editorial-rule);
  border-radius: .5rem;
  color: var(--ivory);
  background: var(--forest);
}

.ficha-visor::backdrop { background: rgb(15 28 22 / .78); }

.ficha-visor__barra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: .65rem;
  padding: .45rem .65rem;
}

.ficha-visor h2 {
  color: inherit;
  font: 750 1rem/1.35 var(--font-sans);
  overflow-wrap: anywhere;
}

.ficha-visor__cerrar {
  display: grid;
  flex: 0 0 2.75rem;
  place-items: center;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  border: 1px solid var(--editorial-rule);
  border-radius: .25rem;
}
.ficha-visor__cerrar:hover { color: var(--forest); background: var(--sand); }
.ficha-visor__cerrar:focus-visible { outline-color: var(--sand); outline-offset: 2px; }

.ficha-visor img {
  display: block;
  inline-size: auto;
  block-size: auto;
  max-inline-size: 100%;
  max-block-size: calc(100dvh - 6.5rem);
  margin-inline: auto;
  object-fit: contain;
}

@media (max-width: 52rem) {
  .ficha-especie__portada,
  .ficha-especie__portada--sin-foto {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto;
    gap: 1rem;
  }

  .ficha-especie__portada {
    grid-template-areas: "identidad" "muestra" "consulta";
  }

  .ficha-especie__portada--sin-foto {
    grid-template-areas: "identidad" "consulta";
  }

  .ficha-especie__muestra {
    justify-self: start;
  }

  .ficha-tecnica__columnas {
    grid-template-columns: minmax(0, 1fr);
    row-gap: .65rem;
  }

  .ficha-tecnica__etiqueta { width: 42%; }
  .ficha-tecnica__tabla--medidas .ficha-tecnica__etiqueta { width: 58%; }
}

@media (max-width: 29rem) {
  .ficha-migas { margin-block: .4rem; }

  .ficha-especie__acciones {
    margin-block-start: .9rem;
  }

  .ficha-especie__whatsapp {
    align-items: baseline;
    gap: 0 .75rem;
  }
}
</style>
