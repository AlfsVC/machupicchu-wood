<script setup lang="ts">
import { ArrowDown, Handshake, Route, UsersRound } from '@lucide/vue'
import responsibility from '~/data/responsibility.json'
import { media } from '~/utils/media'

const [roads, partners, recreation] = responsibility.sections
const [road, ...other] = responsibility.images
const additional = other.slice(0, 4)
const communityImages = other.slice(4)
const videos = [1, 2].map(index => ({
  poster: media(`rsc/carreteras/ruta_${index}_portada.jpg`).src,
  src: media(`rsc/carreteras/ruta_${index}_resumen.mp4`).src,
}))
usePageMeta('Responsabilidad social', responsibility.intro, '/responsabilidad-social/')
</script>

<template>
  <header class="rsc-hero">
    <div class="shell rsc-hero__inner">
      <div class="page-intro"><p class="kicker">Responsabilidad social corporativa</p><h1>Comprometidos con nuestras comunidades</h1><p>{{ responsibility.intro }}</p></div>
      <figure class="rsc-hero__photo photo-mat">
        <img v-bind="media('nosotros/05_Fiesta_comunidad_mejorada_2x.jpg')" alt="Actividad de encuentro con las comunidades en la selva central">
      </figure>
    </div>
  </header>
  <section class="surface-band rsc-nav">
    <div class="shell">
      <h2 id="cooperation-title">Ámbitos de cooperación</h2>
      <nav class="actions" aria-labelledby="cooperation-title">
        <a class="button button-outline" href="#carreteras"><Route :size="19" aria-hidden="true" /> Habilitación de carreteras <ArrowDown class="rsc-nav__arrow" :size="16" aria-hidden="true" /></a>
        <a class="button button-outline" href="#socios"><Handshake :size="19" aria-hidden="true" /> Socios estratégicos <ArrowDown class="rsc-nav__arrow" :size="16" aria-hidden="true" /></a>
        <a class="button button-outline" href="#espacios"><UsersRound :size="19" aria-hidden="true" /> Espacios recreativos <ArrowDown class="rsc-nav__arrow" :size="16" aria-hidden="true" /></a>
      </nav>
    </div>
  </section>
  <section v-if="roads && road" id="carreteras" class="shell section-space rsc-roads">
    <div class="section-head"><div><Route :size="26" aria-hidden="true" /><h2>{{ roads.title }}</h2><p class="mt-4 max-w-3xl">{{ roads.body }}</p></div></div>
    <div class="evidence-grid mb-5">
      <img v-bind="media(road.src)" :alt="road.alt" loading="lazy">
      <video v-if="videos[0]" :poster="videos[0].poster" :src="videos[0].src" aria-label="Video de habilitación de carreteras" controls muted playsinline preload="none" @ended="($event.target as HTMLVideoElement).load()" />
    </div>
    <details class="technical-details rsc-gallery">
      <summary>Ver más fotografías y videos</summary>
      <div class="evidence-grid">
        <img v-for="image in additional" :key="image.src" v-bind="media(image.src)" :alt="image.alt" loading="lazy">
        <video v-if="videos[1]" :poster="videos[1].poster" :src="videos[1].src" aria-label="Segundo video de habilitación de carreteras" controls muted playsinline preload="none" @ended="($event.target as HTMLVideoElement).load()" />
      </div>
    </details>
  </section>
  <section class="surface-band section-space rsc-community">
    <div class="shell rsc-community__grid">
      <article v-if="partners && communityImages[0]" id="socios" class="editorial-split">
        <figure class="photo-mat">
          <img v-bind="media(communityImages[0].src)" :alt="communityImages[0].alt" loading="lazy">
        </figure>
        <div><Handshake :size="26" aria-hidden="true" /><h2>{{ partners.title }}</h2><p>{{ partners.body }}</p></div>
      </article>
      <article v-if="recreation && communityImages[1]" id="espacios" class="editorial-split">
        <div><UsersRound :size="26" aria-hidden="true" /><h2>{{ recreation.title }}</h2><p>{{ recreation.body }}</p></div>
        <figure class="photo-mat">
          <img v-bind="media(communityImages[1].src)" :alt="communityImages[1].alt" loading="lazy">
        </figure>
      </article>
    </div>
  </section>
</template>
