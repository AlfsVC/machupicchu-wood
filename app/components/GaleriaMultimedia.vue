<script setup lang="ts">
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from '@lucide/vue'
import type { ArchivoContenido } from '~/types/gestion'
import { rutaArchivo } from '~/utils/gestion'

type ArchivoGaleria = ArchivoContenido

const props = defineProps<{ archivos: ArchivoGaleria[]; titulo: string }>()
const videoActivo = defineModel<string>('videoActivo', { default: '' })
const lista = useInteractive()
const instancia = useId()
const tituloVisor = instancia + '-visor'

const medios = computed(() => props.archivos.flatMap(archivo => {
  const ruta = rutaArchivo(archivo)
  return ruta ? [{ ...archivo, ruta }] : []
}).map((archivo, indice) => ({ ...archivo, indice })))
const fotos = computed(() => medios.value.filter(archivo => archivo.tipo === 'imagen'))
const indiceActual = ref(0)
const seleccionado = computed(() => medios.value[indiceActual.value] ?? medios.value[0])
const reproduciendo = computed(() => videoActivo.value === instancia && seleccionado.value?.tipo === 'video')
const reproductor = ref<HTMLVideoElement>()
const miniaturas = ref<HTMLElement>()

const visor = ref<HTMLDialogElement>()
const indiceFoto = ref(0)
const fotoActual = computed(() => fotos.value[indiceFoto.value])
let disparadorVisor: HTMLButtonElement | null = null

function nombreArchivo(archivo: ArchivoGaleria) {
  return archivo.nombre.trim() || (archivo.tipo === 'imagen' ? 'Foto de ' : 'Video de ') + props.titulo
}

function detenerReproduccion() {
  reproductor.value?.pause()
  if (videoActivo.value) videoActivo.value = ''
}

watch(reproduciendo, activo => {
  if (!activo) reproductor.value?.pause()
}, { flush: 'sync' })

onBeforeUnmount(() => {
  if (videoActivo.value === instancia) detenerReproduccion()
})

function seleccionar(indice: number) {
  if (!medios.value[indice]) return
  detenerReproduccion()
  indiceActual.value = indice
}

function mover(paso: -1 | 1) {
  const cantidad = medios.value.length
  if (cantidad < 2) return
  seleccionar(((seleccionado.value?.indice ?? 0) + paso + cantidad) % cantidad)
}

async function moverMiniatura(paso: -1 | 1) {
  mover(paso)
  await nextTick()
  miniaturas.value?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')?.focus({ preventScroll: true })
}

watch(() => seleccionado.value?.indice, () => {
  const contenedor = miniaturas.value
  const activa = contenedor?.querySelector('button[aria-pressed="true"]')
  if (!contenedor || !activa) return

  const vista = contenedor.getBoundingClientRect()
  const rectangulo = activa.getBoundingClientRect()
  if (rectangulo.left < vista.left) contenedor.scrollLeft += rectangulo.left - vista.left - 4
  else if (rectangulo.right > vista.right) contenedor.scrollLeft += rectangulo.right - vista.right + 4
  if (rectangulo.top < vista.top) contenedor.scrollTop += rectangulo.top - vista.top - 4
  else if (rectangulo.bottom > vista.bottom) contenedor.scrollTop += rectangulo.bottom - vista.bottom + 4
}, { flush: 'post' })

async function reproducir() {
  if (seleccionado.value?.tipo !== 'video') return
  videoActivo.value = instancia
  await nextTick()

  const video = reproductor.value
  if (!reproduciendo.value || !video) return
  video.focus({ preventScroll: true })
  void video.play().catch(() => {})
}

async function ampliar(event: MouseEvent) {
  if (seleccionado.value?.tipo !== 'imagen') return
  detenerReproduccion()
  disparadorVisor = event.currentTarget as HTMLButtonElement
  indiceFoto.value = fotos.value.findIndex(foto => foto.indice === seleccionado.value?.indice)
  await nextTick()
  visor.value?.showModal()
}

function moverFoto(paso: -1 | 1) {
  const cantidad = fotos.value.length
  if (cantidad > 1) indiceFoto.value = (indiceFoto.value + paso + cantidad) % cantidad
}

function cerrarVisor() {
  disparadorVisor?.focus({ preventScroll: true })
  disparadorVisor = null
}
</script>

<template>
  <section v-if="seleccionado" class="galeria-multimedia" :aria-label="(medios.length === 1 && seleccionado.tipo === 'imagen' ? 'Foto de ' : 'Galería de ') + titulo">
    <div class="galeria-multimedia__marco" :class="{ 'galeria-multimedia__marco--unico': medios.length === 1 }">
      <div class="galeria-multimedia__escena" :class="{ 'galeria-multimedia__escena--video': seleccionado.tipo === 'video' }">
        <button v-if="seleccionado.tipo === 'imagen'" class="galeria-multimedia__accion galeria-multimedia__ampliar" type="button"
          aria-label="Ampliar foto" :disabled="!lista" @click="ampliar">
          <img :src="seleccionado.ruta" :alt="nombreArchivo(seleccionado)" loading="lazy" decoding="async">
          <span class="galeria-multimedia__zoom" aria-hidden="true"><Maximize2 :size="18" /></span>
        </button>
        <video v-else-if="reproduciendo" ref="reproductor" class="galeria-multimedia__reproductor"
          :src="seleccionado.ruta" :poster="seleccionado.poster" :aria-label="nombreArchivo(seleccionado)"
          controls playsinline preload="metadata" tabindex="0" />
        <button v-else class="galeria-multimedia__accion galeria-multimedia__reproducir" type="button" :disabled="!lista" @click="reproducir">
          <img v-if="seleccionado.poster" :src="seleccionado.poster" alt="" loading="lazy" decoding="async">
          <span class="galeria-multimedia__play"><Play :size="19" fill="currentColor" aria-hidden="true" /> Reproducir video</span>
        </button>
      </div>

      <div v-if="medios.length > 1" class="galeria-multimedia__lateral">
        <ul ref="miniaturas" class="galeria-multimedia__pista" :aria-label="'Archivos de ' + titulo"
          @keydown.left.prevent="moverMiniatura(-1)" @keydown.right.prevent="moverMiniatura(1)"
          @keydown.up.prevent="moverMiniatura(-1)" @keydown.down.prevent="moverMiniatura(1)">
          <li v-for="archivo in medios" :key="`${archivo.indice}-${archivo.ruta}`">
            <button class="galeria-multimedia__miniatura" type="button" :data-tipo="archivo.tipo" :disabled="!lista"
              :aria-pressed="archivo.indice === seleccionado.indice" :tabindex="archivo.indice === seleccionado.indice ? 0 : -1"
              :aria-label="`Seleccionar ${archivo.tipo === 'imagen' ? 'foto' : 'video'} ${archivo.indice + 1}: ${nombreArchivo(archivo)}`"
              @click="seleccionar(archivo.indice)">
              <img v-if="archivo.tipo === 'imagen' || archivo.poster"
                :src="archivo.tipo === 'imagen' ? archivo.ruta : archivo.poster" alt="" loading="lazy" decoding="async">
              <span v-if="archivo.tipo === 'video'" class="galeria-multimedia__indicador-video">
                <Play :size="13" fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>

    <div v-if="medios.length > 1" class="galeria-multimedia__barra">
      <p class="galeria-multimedia__posicion" aria-live="polite" aria-atomic="true">
        {{ seleccionado.tipo === 'imagen' ? 'Foto' : 'Video' }} {{ seleccionado.indice + 1 }} de {{ medios.length }}
      </p>
      <div class="galeria-multimedia__controles" role="group" aria-label="Cambiar archivo">
        <button class="icon-button" type="button" aria-label="Archivo anterior" :disabled="!lista" @click="mover(-1)">
          <ChevronLeft :size="21" aria-hidden="true" />
        </button>
        <button class="icon-button" type="button" aria-label="Archivo siguiente" :disabled="!lista" @click="mover(1)">
          <ChevronRight :size="21" aria-hidden="true" />
        </button>
      </div>
    </div>

    <dialog ref="visor" class="galeria-multimedia__visor" :aria-labelledby="tituloVisor"
      @close="cerrarVisor" @click.self="visor?.close()" @keydown.left.prevent="moverFoto(-1)" @keydown.right.prevent="moverFoto(1)">
      <div v-if="fotoActual">
        <header class="galeria-multimedia__visor-barra">
          <h2 :id="tituloVisor" class="sr-only">Fotos de {{ titulo }}</h2>
          <p class="galeria-multimedia__posicion" aria-live="polite" aria-atomic="true">
            Foto {{ indiceFoto + 1 }} de {{ fotos.length }}
          </p>
          <div class="galeria-multimedia__controles">
            <template v-if="fotos.length > 1">
              <button class="icon-button" type="button" aria-label="Foto anterior" @click="moverFoto(-1)">
                <ChevronLeft :size="21" aria-hidden="true" />
              </button>
              <button class="icon-button" type="button" aria-label="Foto siguiente" @click="moverFoto(1)">
                <ChevronRight :size="21" aria-hidden="true" />
              </button>
            </template>
            <button class="icon-button" type="button" aria-label="Cerrar galería" autofocus @click="visor?.close()">
              <X :size="21" aria-hidden="true" />
            </button>
          </div>
        </header>
        <img class="galeria-multimedia__visor-foto" :src="fotoActual.ruta" :alt="nombreArchivo(fotoActual)">
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.galeria-multimedia { min-width: 0; }
.galeria-multimedia__marco {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 1fr);
  gap: clamp(.55rem, 1.25vw, 1rem);
}
.galeria-multimedia__marco--unico { grid-template-columns: minmax(0, 1fr); }
.galeria-multimedia__escena {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--surface-sage);
  border: 1px solid var(--line);
  border-radius: var(--media-radius);
}
.galeria-multimedia__escena--video { background: var(--forest); }
.galeria-multimedia__accion,
.galeria-multimedia__reproductor,
.galeria-multimedia__accion img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.galeria-multimedia__accion:focus-visible,
.galeria-multimedia__reproductor:focus-visible {
  z-index: 1;
  outline-color: var(--sand);
  outline-offset: -4px;
}
.galeria-multimedia__play,
.galeria-multimedia__zoom,
.galeria-multimedia__indicador-video {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .55rem;
  color: var(--paper);
  background: var(--forest);
  border: 1px solid var(--sand);
}
.galeria-multimedia__play {
  inset: 50% auto auto 50%;
  max-width: calc(100% - 1rem);
  min-height: 2.75rem;
  padding: .45rem .85rem;
  border-radius: 999px;
  font-size: .9rem;
  font-weight: 750;
  line-height: 1.25;
  transform: translate(-50%, -50%);
}
.galeria-multimedia__reproducir:hover .galeria-multimedia__play {
  color: var(--forest);
  background: var(--sand);
}
.galeria-multimedia__zoom {
  inset: auto .65rem .65rem auto;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 50%;
}
.galeria-multimedia__lateral { position: relative; min-width: 0; min-height: 0; }
.galeria-multimedia__pista {
  position: absolute;
  inset: 0;
  display: grid;
  align-content: start;
  gap: .55rem;
  min-width: 0;
  margin: 0;
  padding: .23rem;
  list-style: none;
  overflow: hidden auto;
  scrollbar-width: thin;
}
.galeria-multimedia__miniatura {
  position: relative;
  display: block;
  width: 100%;
  min-height: 2.75rem;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--forest);
  border: 1px solid var(--line);
  border-radius: var(--media-inner-radius);
}
.galeria-multimedia__miniatura img { width: 100%; height: 100%; object-fit: cover; }
.galeria-multimedia__miniatura[aria-pressed=true] { outline: 2px solid var(--wood); outline-offset: 1px; }
.galeria-multimedia__miniatura:focus-visible { outline: 2px solid var(--wood); outline-offset: 3px; }
.galeria-multimedia__indicador-video {
  inset: auto .35rem .35rem auto;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
}
.galeria-multimedia__miniatura:not(:has(img)) .galeria-multimedia__indicador-video {
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
}
.galeria-multimedia__barra,
.galeria-multimedia__visor-barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: .5rem;
}
.galeria-multimedia__barra { padding-block-start: .55rem; }
.galeria-multimedia__posicion {
  margin: 0;
  color: var(--muted);
  font-size: .86rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.galeria-multimedia__controles { display: flex; gap: .35rem; }
.galeria-multimedia__controles .icon-button { width: 2.75rem; height: 2.75rem; }
.galeria-multimedia__visor {
  position: fixed;
  inset: 0;
  width: fit-content;
  min-width: min(18rem, calc(100% - 1.5rem));
  max-width: min(66rem, calc(100% - 1.5rem));
  max-height: calc(100dvh - 1.5rem);
  margin: auto;
  padding: 0;
  color: var(--forest);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--media-radius);
  overflow: auto;
  overscroll-behavior: contain;
}
.galeria-multimedia__visor::backdrop { background: rgb(8 18 14 / 83%); }
.galeria-multimedia__visor-barra { position: sticky; top: 0; z-index: 1; padding: .55rem .75rem; background: var(--paper); }
.galeria-multimedia__visor-foto {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: max(6rem, calc(100dvh - 7rem));
  margin-inline: auto;
  object-fit: contain;
}
@media (max-width: 48rem) {
  .galeria-multimedia__marco { grid-template-columns: minmax(0, 1fr); }
  .galeria-multimedia__pista {
    position: relative;
    display: flex;
    padding: .28rem .3rem .4rem;
    overflow: auto hidden;
    overscroll-behavior-inline: contain;
    scroll-snap-type: x proximity;
  }
  .galeria-multimedia__pista li { flex: 0 0 clamp(5rem, 22vw, 8rem); scroll-snap-align: start; }
}
</style>
