<script setup lang="ts">
import { ArrowRight, Search } from '@lucide/vue'
import fichasIniciales from '~/data/species.json'
import type { Especie } from '~/types/gestion'
import { rutaArchivo } from '~/utils/gestion'
import { media, searchable } from '~/utils/media'

const publicado = await useContenidoPublicado<Especie[]>('especies/publicados', [])
const species = useRuntimeConfig().public.gestionContenido
  ? publicado.map(item => ({
    slug: item.slug, nombre: item.nombre, cardScientific: item.cientifico, commercial: item.comercial,
    imagen: item.archivos[0] ? { src: rutaArchivo(item.archivos[0]) } : undefined,
  }))
  : fichasIniciales.map(item => ({ ...item, imagen: media('catalogo/' + item.imagen) }))

const query = useState('catalogue-query', () => '')
const ready = useInteractive()
const matches = computed(() => {
  const needle = searchable(query.value)
  return species.filter(item => searchable([item.nombre, item.cardScientific, item.commercial].join(' ')).includes(needle))
})
usePageMeta('Catálogo forestal', 'Explora especies maderables y consulta sus características, propiedades y fichas técnicas.', '/catalogo/')
</script>

<template>
  <header class="shell page-intro listing-intro">
    <p class="kicker">Catálogo forestal</p><h1>Especies maderables</h1>
    <p>Explora las especies de nuestro catálogo y consulta sus características y propiedades.</p>
  </header>
  <section class="shell listing-section pb-16" aria-label="Especies maderables">
    <div class="listing-toolbar catalogue-toolbar">
      <label class="search-field">
        <Search :size="19" aria-hidden="true" /><span class="sr-only">Buscar especie maderable</span>
        <input v-model="query" type="search" placeholder="Buscar especie…" :disabled="!ready">
      </label>
      <p class="listing-status muted" role="status">{{ matches.length ? `${matches.length} ${matches.length === 1 ? 'especie' : 'especies'}` : 'No encontramos especies con ese nombre.' }}</p>
    </div>
    <div class="cards-grid catalogue-grid">
      <article v-for="(item, index) in matches" :key="item.slug" :id="`especie-${item.slug}`" class="collection-card">
        <div class="catalogue-sample">
          <img v-bind="item.imagen" :alt="`Muestra de madera de ${item.nombre}`"
            sizes="(max-width: 510px) 92vw, (max-width: 780px) 45vw, (max-width: 1048px) 30vw, (max-width: 1440px) 23vw, 312px"
            :loading="index === 0 ? 'eager' : 'lazy'" :fetchpriority="index === 0 ? 'high' : undefined">
        </div>
        <div class="collection-card__content">
          <h2>{{ item.nombre }}</h2>
          <dl>
            <div><dt>Nombre científico</dt><dd><em>{{ item.cardScientific }}</em></dd></div>
            <div><dt>Nombre comercial internacional</dt><dd>{{ item.commercial }}</dd></div>
          </dl>
          <NuxtLink class="text-link collection-action" :aria-label="`Ver ficha técnica de ${item.nombre}`" :to="`/catalogo/${item.slug}/`">Ver ficha técnica <ArrowRight :size="17" aria-hidden="true" /></NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>
