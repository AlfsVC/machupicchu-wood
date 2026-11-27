<script setup lang="ts">
import { ArrowRight, ChevronDown, ChevronRight } from '@lucide/vue'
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
const cotizar = '/contacto/?especie=' + encodeURIComponent(item.nombre) + '#cotizacion'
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
      { title: 'Trabajabilidad', rows: item.trabajo, initiallyOpen: false },
      { title: 'Usos y aplicaciones', rows: item.usos, initiallyOpen: false },
    ],
  },
].map(column => ({ ...column, groups: column.groups.filter(group => group.rows.length) }))
  .filter(column => column.groups.length)
const message = `Hola, estoy interesado en la madera ${item.nombre} de su catálogo web. Quisiera consultar disponibilidad, medidas y cotización.`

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
        <h1 id="species-title">{{ item.nombre }}</h1>
        <p v-if="item.cientifico" class="ficha-especie__taxonomia">
          <span class="sr-only">Nombre científico: </span><em>{{ item.cientifico }}</em>
        </p>
      </header>

      <figure v-if="image" class="ficha-especie__muestra">
        <img
          v-bind="image"
          :alt="`Detalle de la veta de ${item.nombre}`"
          sizes="(max-width: 52rem) 90vw, (max-width: 91rem) 46vw, 40rem"
          fetchpriority="high"
        >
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
            <table :aria-label="group.title">
              <thead class="sr-only"><tr><th scope="col">Dato técnico</th><th scope="col">Valor</th></tr></thead>
              <tbody>
                <tr v-for="(row, index) in group.rows" :key="index">
                  <th scope="row">{{ row[0] }}</th>
                  <td>{{ row[1] }}</td>
                </tr>
              </tbody>
            </table>
          </details>
        </div>
      </div>
    </section>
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
  padding-block: clamp(.7rem, 1.6vw, 1.4rem) clamp(1.45rem, 3.2vw, 2.8rem);
}

.ficha-especie__portada--sin-foto {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "identidad" "consulta";
}

.ficha-especie__identidad {
  grid-area: identidad;
  min-inline-size: 0;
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
  display: flex;
  justify-content: flex-end;
  align-self: center;
  min-inline-size: 0;
  margin: 0;
}

.ficha-especie__muestra img {
  display: block;
  inline-size: auto;
  max-inline-size: min(100%, 40rem);
  block-size: auto;
  border-radius: .25rem;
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
  padding-block-start: clamp(1.2rem, 2.4vw, 2rem);
}

.ficha-tecnica h2 {
  margin-block-end: .8rem;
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
  min-inline-size: 0;
}

.ficha-tecnica details {
  border-block-start: 1px solid var(--line);
}

.ficha-tecnica details:last-child {
  border-block-end: 1px solid var(--line);
}

.ficha-tecnica summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  min-block-size: 2.75rem;
  padding-block: .65rem;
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
  margin-block-end: .9rem;
  border-collapse: collapse;
  table-layout: fixed;
  font: 500 .89rem/1.5 var(--font-sans);
  font-variant-numeric: tabular-nums;
  text-align: start;
}

.ficha-tecnica tbody tr + tr {
  border-block-start: 1px solid var(--line);
}

.ficha-tecnica :is(th, td) {
  padding-block: .47rem;
  vertical-align: top;
  overflow-wrap: anywhere;
}

.ficha-tecnica th {
  inline-size: 46%;
  padding-inline-end: .8rem;
  text-align: start;
  color: var(--forest);
  font-weight: 700;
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
    justify-content: flex-start;
  }

  .ficha-tecnica__columnas {
    grid-template-columns: minmax(0, 1fr);
  }

  .ficha-tecnica__columna:not(:last-child) details:last-child {
    border-block-end: 0;
  }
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
