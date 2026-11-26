<script setup lang="ts">
import { ArrowUpRight, Factory, Truck } from '@lucide/vue'
import services from '~/data/services.json'
import { quotationLocation } from '~/data/contact'
import { media } from '~/utils/media'

const serviceMedia = [
  { id: 'aserrio', icon: Factory, src: 'operaciones/transporte-madera-aserrada.jpg', alt: 'Camión con carga de madera aserrada' },
  { id: 'transporte', icon: Truck, src: 'operaciones/carga-rollizos.jpg', alt: 'Camión con carga de madera rolliza en el patio de operaciones' },
] as const
const offerings = services.items.map(service => ({ ...service, media: serviceMedia.find(entry => entry.id === service.id) }))
const operations: { src: string; alt: string; caption: string; desktopOnly?: boolean }[] = [
  ...services.images.filter(image => !serviceMedia.some(feature => feature.src === image.src))
    .map(image => ({ ...image, caption: 'Transporte de madera aserrada' })),
  { src: 'nosotros/03_Camion_Volvo_mejorada_2x.jpg', alt: 'Camión Volvo con carga de madera rolliza', caption: 'Transporte de madera rolliza' },
  { src: 'operaciones/trabajo-forestal-1.jpg', alt: 'Trabajador y maquinaria sobre troncos junto al río', caption: 'Trabajo de campo con madera rolliza', desktopOnly: true },
]

usePageMeta('Servicios', services.intro, '/servicios/')
</script>

<template>
  <header class="shell page-intro"><p class="kicker">Nuestros servicios</p><h1>Procesamiento y transporte de madera</h1><p>{{ services.intro }}</p></header>
  <section class="shell services-list" aria-label="Servicios de Machu Picchu Wood">
    <article v-for="service in offerings" :id="service.id" :key="service.id" class="service-feature" :class="{ 'service-feature--reverse': service.id === 'transporte' }">
      <div class="service-feature__copy">
        <component v-if="service.media" :is="service.media.icon" :size="27" aria-hidden="true" />
        <h2>{{ service.title }}</h2>
        <p>{{ service.body }}</p>
        <NuxtLink class="button button-primary" :to="{ ...quotationLocation, query: { servicio: service.id } }">Solicitar cotización <ArrowUpRight :size="17" aria-hidden="true" /></NuxtLink>
      </div>
      <figure v-if="service.media" class="service-feature__media photo-mat">
        <img v-bind="media(service.media.src)" :alt="service.media.alt" loading="lazy">
      </figure>
    </article>
  </section>
  <section class="surface-band section-space services-operations">
    <div class="shell">
      <div class="section-head"><div><h2>Operaciones forestales</h2><p class="mt-3">Imágenes de transporte de madera rolliza y aserrada.</p></div></div>
      <div class="figure-grid">
        <figure v-for="image in operations" :key="image.src" :class="{ 'service-fieldwork hidden': image.desktopOnly }">
          <img v-bind="media(image.src)" :alt="image.alt" loading="lazy">
          <figcaption>{{ image.caption }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
