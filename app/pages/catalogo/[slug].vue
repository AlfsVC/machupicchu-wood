<script setup lang="ts">
import { ArrowDown, ChevronDown, ChevronRight } from '@lucide/vue'
import species from '~/data/species.json'
import { contact, whatsappUrl } from '~/data/contact'
import { media } from '~/utils/media'
import { siteOrigin } from '~/data/navigation'

definePageMeta({ key: route => String(route.params.slug) })
const route = useRoute()
const router = useRouter()
const item = species.find(entry => entry.slug === route.params.slug)
if (!item) throw createError({ statusCode: 404, statusMessage: 'Especie no encontrada', fatal: true })
const path = `/catalogo/${item.slug}/`
const image = media('catalogo/' + item.imagen)
const sections = [
  { title: 'Características de la madera', rows: item.caracteristicas },
  { title: 'Propiedades físicas', rows: item.fisicas },
  { title: 'Propiedades mecánicas', rows: item.mecanicas },
  { title: 'Trabajabilidad', rows: item.trabajo },
  { title: 'Usos y aplicaciones', rows: item.usos },
].filter(section => section.rows.length)
const message = `Hola, estoy interesado en la madera ${item.nombre} de su catálogo web. Quisiera consultar disponibilidad, medidas y cotización.`

function returnToCatalogue(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const previousPath = window.history.state?.back?.split(/[?#]/, 1)[0]
  if (previousPath !== '/catalogo/' && previousPath !== '/catalogo') return
  event.preventDefault()
  router.back()
}

usePageMeta(`${item.nombre} · Ficha técnica`, item.descripcion, path, image.src)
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
  <nav class="shell breadcrumbs" aria-label="Ruta de navegación">
    <NuxtLink to="/" class="text-link">Inicio</NuxtLink><ChevronRight :size="14" aria-hidden="true" />
    <NuxtLink to="/catalogo/" class="text-link" @click.capture="returnToCatalogue">Catálogo forestal</NuxtLink><ChevronRight :size="14" aria-hidden="true" />
    <span aria-current="page">{{ item.nombre }}</span>
  </nav>
  <section class="shell species-layout" aria-labelledby="species-title">
    <div class="species-profile">
      <header class="page-intro species-intro">
        <p class="kicker">Ficha técnica</p>
        <h1 id="species-title">{{ item.nombre }}</h1>
        <p class="species-taxonomy"><strong>Nombre científico</strong><em>{{ item.cientifico }}</em></p>
      </header>
      <figure class="species-sample">
        <img v-bind="image" :alt="`Detalle de la veta de ${item.nombre}`"
          sizes="(max-width: 768px) 85vw, (max-width: 1087px) 36vw, 420px" fetchpriority="high">
      </figure>
      <p class="species-description">{{ item.descripcion }}</p>
      <a class="text-link species-jump" href="#consulta-especie">Consultar disponibilidad <ArrowDown :size="16" aria-hidden="true" /></a>
    </div>
    <section class="species-properties" aria-labelledby="species-properties-title">
      <h2 id="species-properties-title">Datos técnicos</h2>
      <details v-for="(section, index) in sections" :key="section.title" class="technical-details" :open="index === 0">
        <summary><span>{{ section.title }}</span><ChevronDown :size="19" aria-hidden="true" /></summary>
        <div class="table-scroll">
          <table class="technical-table" :aria-label="section.title">
            <thead><tr><th scope="col">Dato técnico</th><th scope="col">Valor</th></tr></thead>
            <tbody><tr v-for="(row, idx) in section.rows" :key="idx"><th scope="row">{{ row[0] }}</th><td>{{ row[1] }}</td></tr></tbody>
          </table>
        </div>
      </details>
      <section id="consulta-especie" class="species-enquiry" aria-labelledby="species-enquiry-title">
        <h3 id="species-enquiry-title">Consulta por {{ item.nombre }}</h3>
        <p class="mt-2">Consulta disponibilidad, medidas y precios por WhatsApp.</p>
        <div class="actions">
          <a v-for="entry in contact.whatsapp" :key="entry.number" class="button button-primary" :href="whatsappUrl(entry.number, message)">
            <WhatsAppIcon class="whatsapp-small" />{{ entry.label }}
          </a>
        </div>
      </section>
    </section>
  </section>
</template>
