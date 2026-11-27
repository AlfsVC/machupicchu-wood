<script setup lang="ts">
import { ArrowDown, ChevronLeft, ChevronRight, Compass, Flag, Maximize2, X } from '@lucide/vue'
import company from '~/data/company.json'
import { media } from '~/utils/media'

const historia = company.historyImages.map(imagen => ({ ...imagen, recurso: media(imagen.src) }))
const [fotoPrincipal, ...fotosSecundarias] = historia
const fechaInicio = 'agosto de 2010'
const [antesDeFecha, despuesDeFecha] = company.historyFull[0]!.split(fechaInicio)
const listo = useInteractive()
const visor = ref<HTMLDialogElement>()
const indice = ref(-1)
const fotoActiva = computed(() => historia[indice.value])
let disparador: HTMLButtonElement | undefined

function ampliar(posicion: number, evento: MouseEvent) {
  if (!(evento.currentTarget instanceof HTMLButtonElement) || visor.value?.open) return
  disparador = evento.currentTarget
  indice.value = posicion
  visor.value?.showModal()
}

function moverFoto(paso: -1 | 1) {
  indice.value = (indice.value + paso + historia.length) % historia.length
}

function cerrarVisor() {
  if (visor.value?.open) return
  disparador?.focus({ preventScroll: true })
  disparador = undefined
  indice.value = -1
}

usePageMeta('Nosotros', 'Conoce la historia, misión, visión y experiencia forestal de Machu Picchu Wood Perú desde 2010.', '/nosotros/')
</script>

<template>
  <section class="shell nosotros-intro" aria-labelledby="empresa-titulo">
    <header class="nosotros-intro__encabezado">
      <h1 id="empresa-titulo">Nuestra empresa</h1>
      <p class="nosotros-razon-social">Machu Picchu Wood Perú S.A.C.</p>
    </header>
    <figure class="nosotros-foto nosotros-intro__foto">
      <img v-bind="media('nosotros/banner-nosotros.png')" alt="Embarcación con troncos y maquinaria en una operación forestal" fetchpriority="high">
    </figure>
    <div class="nosotros-intro__texto">
      <div class="nosotros-prosa">
        <p v-for="parrafo in company.intro" :key="parrafo">{{ parrafo }}</p>
      </div>
      <a class="text-link nosotros-salto" href="#nuestra-historia">
        Conocer nuestra historia <ArrowDown :size="17" aria-hidden="true" />
      </a>
    </div>
  </section>

  <section class="shell nosotros-historia" aria-labelledby="nuestra-historia">
    <h2 id="nuestra-historia" tabindex="-1">Nuestra historia</h2>
    <div class="nosotros-historia__relato">
      <figure v-if="fotoPrincipal" class="nosotros-foto">
        <button class="nosotros-ampliar" type="button" :aria-label="'Ampliar foto: ' + fotoPrincipal.alt" :disabled="!listo" @click="ampliar(0, $event)">
          <img v-bind="fotoPrincipal.recurso" :alt="fotoPrincipal.alt" loading="lazy" decoding="async">
          <span class="nosotros-zoom" aria-hidden="true"><Maximize2 :size="17" /></span>
        </button>
      </figure>
      <div class="nosotros-prosa">
        <p>{{ antesDeFecha }}<time datetime="2010-08">{{ fechaInicio }}</time>{{ despuesDeFecha }}</p>
        <p v-for="parrafo in company.historyFull.slice(1)" :key="parrafo">{{ parrafo }}</p>
      </div>
    </div>
    <ul class="nosotros-galeria" aria-label="Más fotografías de nuestra historia">
      <li v-for="(foto, posicion) in fotosSecundarias" :key="foto.src">
        <button class="nosotros-ampliar" type="button" :aria-label="'Ampliar foto: ' + foto.alt" :disabled="!listo" @click="ampliar(posicion + 1, $event)">
          <img v-bind="foto.recurso" :alt="foto.alt" loading="lazy" decoding="async">
          <span class="nosotros-zoom" aria-hidden="true"><Maximize2 :size="17" /></span>
        </button>
      </li>
    </ul>
  </section>

  <section class="nosotros-proposito" aria-label="Misión y visión">
    <div class="shell nosotros-proposito__interior">
      <article aria-labelledby="mision-titulo">
        <div class="nosotros-proposito__titulo"><Flag :size="23" aria-hidden="true" /><h2 id="mision-titulo">Misión</h2></div>
        <p>{{ company.mission }}</p>
      </article>
      <article aria-labelledby="vision-titulo">
        <div class="nosotros-proposito__titulo"><Compass :size="23" aria-hidden="true" /><h2 id="vision-titulo">Visión</h2></div>
        <p>{{ company.vision }}</p>
      </article>
    </div>
  </section>

  <section class="shell nosotros-equipo" aria-labelledby="equipo-titulo">
    <div class="nosotros-prosa">
      <h2 id="equipo-titulo">Capacitación y trabajo en equipo</h2>
      <p>{{ company.training }}</p>
    </div>
    <figure class="nosotros-foto">
      <img v-bind="media('nosotros/equipo-capacitacion-forestal.jpg')" alt="Equipo durante una actividad de capacitación forestal" loading="lazy" decoding="async">
    </figure>
  </section>

  <dialog ref="visor" class="nosotros-visor" aria-labelledby="nosotros-visor-titulo" @close="cerrarVisor"
    @keydown.left.prevent="moverFoto(-1)" @keydown.right.prevent="moverFoto(1)" @click.self="visor?.close()">
    <header class="nosotros-visor__cabecera">
      <h2 id="nosotros-visor-titulo">Fotografías de nuestra historia</h2>
      <button class="nosotros-visor__control" type="button" aria-label="Cerrar visor" autofocus @click="visor?.close()"><X :size="21" aria-hidden="true" /></button>
    </header>
    <div class="nosotros-visor__imagen">
      <img v-if="fotoActiva" :key="fotoActiva.src" v-bind="fotoActiva.recurso" :alt="fotoActiva.alt">
    </div>
    <div class="nosotros-visor__pie">
      <button class="nosotros-visor__control" type="button" aria-label="Foto anterior" @click="moverFoto(-1)"><ChevronLeft :size="23" aria-hidden="true" /></button>
      <p v-if="fotoActiva" role="status" aria-atomic="true">{{ indice + 1 }} de {{ historia.length }} <span>{{ fotoActiva.alt }}</span></p>
      <button class="nosotros-visor__control" type="button" aria-label="Foto siguiente" @click="moverFoto(1)"><ChevronRight :size="23" aria-hidden="true" /></button>
    </div>
  </dialog>
</template>

<style scoped>
.nosotros-intro,
.nosotros-equipo,
.nosotros-historia__relato {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.35rem, 4vw, 4rem);
}

.nosotros-intro {
  grid-template-areas: "titulo" "foto" "texto";
  row-gap: 1rem;
  padding-block: clamp(1.65rem, 3.2vw, 3rem);
}
.nosotros-intro__encabezado { grid-area: titulo; }
.nosotros-intro__texto { grid-area: texto; }
.nosotros-intro__foto { grid-area: foto; }
.nosotros-intro h1 { font-size: clamp(2.7rem, 5vw, 4.15rem); }
.nosotros-razon-social { margin-block-start: .5rem; color: var(--forest); font-weight: 720; }

.nosotros-prosa {
  display: grid;
  gap: .85rem;
  max-inline-size: 58ch;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.nosotros-salto {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  min-block-size: 2.75rem;
  margin-block-start: .5rem;
}

.nosotros-foto,
.nosotros-ampliar { min-inline-size: 0; }
.nosotros-foto img {
  display: block;
  inline-size: 100%;
  block-size: auto;
  border-radius: 5px;
}

.nosotros-historia {
  padding-block: clamp(1.8rem, 3.7vw, 3.4rem);
  border-block-start: 1px solid var(--line);
}

.nosotros-historia h2,
.nosotros-equipo h2 { font-size: clamp(2.25rem, 3.8vw, 3.3rem); }
.nosotros-historia h2 { margin-block-end: clamp(.9rem, 2vw, 1.4rem); }
.nosotros-historia time { color: var(--wood); font-weight: 800; }
.nosotros-historia__relato { align-items: center; }

.nosotros-ampliar {
  position: relative;
  display: block;
  inline-size: 100%;
  overflow: clip;
  border-radius: 5px;
  background: var(--surface-sand);
  cursor: zoom-in;
}

.nosotros-ampliar:disabled { cursor: default; }
.nosotros-ampliar:disabled .nosotros-zoom { visibility: hidden; }
.nosotros-zoom {
  position: absolute;
  inset: auto .5rem .5rem auto;
  display: grid;
  place-items: center;
  inline-size: 2.25rem;
  block-size: 2.25rem;
  border: 1px solid var(--sand);
  border-radius: 50%;
  color: var(--paper);
  background: var(--forest);
}

.nosotros-ampliar:hover:not(:disabled) .nosotros-zoom { color: var(--forest); background: var(--paper); }

.nosotros-galeria {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(.5rem, 1.5vw, 1.1rem);
  margin-block-start: clamp(1.2rem, 2.6vw, 2rem);
}

.nosotros-galeria .nosotros-ampliar { aspect-ratio: 16 / 9; }
.nosotros-galeria img { display: block; width: 100%; height: 100%; object-fit: contain; }
.nosotros-galeria .nosotros-zoom { inset: auto .32rem .32rem auto; inline-size: 1.8rem; block-size: 1.8rem; }
.nosotros-galeria .nosotros-zoom svg { inline-size: .85rem; }

.nosotros-proposito {
  padding-block: clamp(1.8rem, 4vw, 3rem);
  color: var(--ivory);
  background: var(--forest);
}

.nosotros-proposito__interior {
  display: grid;
  gap: clamp(1.2rem, 3vw, 3.1rem);
}

.nosotros-proposito article + article {
  padding-block-start: 1.25rem;
  border-block-start: 1px solid var(--editorial-rule);
}

.nosotros-proposito__titulo {
  display: flex;
  align-items: center;
  gap: .7rem;
  margin-block-end: .65rem;
}

.nosotros-proposito__titulo svg { color: var(--sand); }
.nosotros-proposito h2 { color: inherit; font-size: clamp(1.9rem, 2.7vw, 2.6rem); }
.nosotros-proposito p { max-inline-size: 60ch; line-height: 1.67; }
.nosotros-equipo { padding-block: clamp(1.8rem, 4vw, 3.6rem); }

.nosotros-visor {
  position: fixed;
  inset: 0;
  inline-size: min(calc(100% - 1.5rem), 62rem);
  max-block-size: calc(100dvh - 1.5rem);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 1px solid var(--editorial-rule);
  border-radius: 9px;
  color: var(--ivory);
  background: var(--forest);
}

.nosotros-visor::backdrop { background: rgb(15 28 22 / .78); }
.nosotros-visor :focus-visible { outline-color: var(--sand); }
.nosotros-visor__cabecera,
.nosotros-visor__pie {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .55rem;
  padding: .55rem clamp(.55rem, 2vw, 1rem);
}

.nosotros-visor__cabecera h2 {
  color: inherit;
  font: 770 clamp(.95rem, 2vw, 1.2rem)/1.3 var(--font-sans);
}

.nosotros-visor__control {
  display: grid;
  flex: 0 0 2.75rem;
  place-items: center;
  inline-size: 2.75rem;
  block-size: 2.75rem;
  border: 1px solid var(--editorial-rule);
  border-radius: 5px;
}

.nosotros-visor__control:hover { color: var(--forest); background: var(--sand); }
.nosotros-visor__imagen { display: grid; place-items: center; background: #101d17; }
.nosotros-visor__imagen img {
  inline-size: auto;
  max-inline-size: 100%;
  block-size: auto;
  max-block-size: calc(100dvh - 11rem);
  object-fit: contain;
}

.nosotros-visor__pie p { font-size: .83rem; text-align: center; }
.nosotros-visor__pie span { display: block; color: var(--paper); font-weight: 650; }

@media (min-width: 50rem) {
  .nosotros-intro {
    grid-template-columns: minmax(0, .88fr) minmax(0, 1.12fr);
    grid-template-areas: "titulo foto" "texto foto";
    grid-template-rows: auto 1fr;
  }
  .nosotros-historia__relato { grid-template-columns: minmax(0, 1.03fr) minmax(0, .97fr); }
  .nosotros-equipo { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); }
  .nosotros-galeria { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .nosotros-proposito__interior { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nosotros-proposito article + article {
    padding-block-start: 0;
    padding-inline-start: clamp(1.6rem, 4vw, 3.7rem);
    border-block-start: 0;
    border-inline-start: 1px solid var(--editorial-rule);
  }
}
</style>
