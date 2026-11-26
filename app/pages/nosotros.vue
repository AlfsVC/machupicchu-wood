<script setup lang="ts">
import { ArrowUpRight, BookOpen, Compass, Flag, X } from '@lucide/vue'
import company from '~/data/company.json'
import { media } from '~/utils/media'

const historyDialog = ref<HTMLDialogElement>()
const historyButton = ref<HTMLButtonElement>()
const ready = useInteractive()
usePageMeta('Nosotros', 'Conoce la historia, misión, visión y experiencia forestal de Machu Picchu Wood Perú desde 2010.', '/nosotros/')
</script>

<template>
  <section class="shell editorial-split company-intro pb-14">
    <div>
      <header class="page-intro"><p class="kicker">Desde agosto de 2010</p><h1>Nuestra empresa</h1><p>Machu Picchu Wood Perú S.A.C.</p></header>
      <div class="prose-flow">
        <p v-for="paragraph in company.intro" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
    <figure class="photo-mat">
      <img v-bind="media('nosotros/banner-nosotros.png')" alt="Embarcación con troncos y maquinaria en una operación forestal">
    </figure>
  </section>

  <section class="surface-band section-space company-purpose">
    <div class="shell company-purpose__grid">
      <article class="company-history">
        <BookOpen class="company-history__icon hidden" :size="25" aria-hidden="true" />
        <h2>Historia</h2>
        <p>{{ company.history }}</p>
        <button ref="historyButton" class="text-link" type="button" :disabled="!ready" @click="historyDialog?.showModal()">
          Conocer nuestra historia <ArrowUpRight :size="17" aria-hidden="true" />
        </button>
      </article>
      <article><Flag :size="25" aria-hidden="true" /><h2>Misión</h2><p>{{ company.mission }}</p></article>
      <article><Compass :size="25" aria-hidden="true" /><h2>Visión</h2><p>{{ company.vision }}</p></article>
    </div>
  </section>
  <section class="shell section-space editorial-split company-training">
    <div><h2>Capacitación y trabajo en equipo</h2><p>{{ company.training }}</p></div>
    <figure class="photo-mat">
      <img v-bind="media('nosotros/equipo-capacitacion-forestal.jpg')" alt="Equipo durante una actividad de capacitación forestal" loading="lazy">
    </figure>
  </section>

  <dialog ref="historyDialog" class="dialog history-dialog" aria-labelledby="history-title" @close="historyButton?.focus()">
    <div class="dialog-heading"><h2 id="history-title">Nuestra historia</h2>
      <button type="button" class="icon-button" aria-label="Cerrar historia" @click="historyDialog?.close()"><X aria-hidden="true" /></button>
    </div>
    <div class="history-dialog__body" role="region" aria-label="Relato y fotografías de nuestra historia" tabindex="0">
      <div class="prose-flow mb-5"><p v-for="paragraph in company.historyFull" :key="paragraph">{{ paragraph }}</p></div>
      <div class="figure-grid">
        <figure v-for="image in company.historyImages" :key="image.src">
          <img v-bind="media(image.src)" :alt="image.alt" loading="lazy">
        </figure>
      </div>
    </div>
  </dialog>
</template>
