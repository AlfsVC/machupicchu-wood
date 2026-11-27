<script setup lang="ts">
import type { ActividadSocial } from '~/types/gestion'
import { rutaArchivo } from '~/utils/gestion'

const props = defineProps<{
  actividad: ActividadSocial
  tituloSeccion?: string
  alternada?: boolean
}>()
const videoActivo = defineModel<string>('videoActivo', { required: true })
const disponibles = computed(() => props.actividad.archivos.filter(archivo => rutaArchivo(archivo)))
const unica = computed(() => disponibles.value.length === 1 && disponibles.value[0]?.tipo === 'imagen'
  ? disponibles.value[0]
  : undefined)
const titulo = computed(() => props.tituloSeccion || props.actividad.nombre)
const fecha = computed(() => props.actividad.fecha
  ? new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(props.actividad.fecha))
  : '')
</script>

<template>
  <article class="rsc-actividad"
    :class="{ 'rsc-actividad--foto': unica, 'rsc-actividad--multimedia': disponibles.length > 1, 'rsc-actividad--alternada': unica && alternada }">
    <div class="rsc-actividad__texto">
      <div class="rsc-actividad__encabezado">
        <time v-if="fecha && actividad.fecha" :datetime="actividad.fecha">{{ fecha }}</time>
        <component :is="tituloSeccion ? 'h2' : 'h3'">{{ titulo }}</component>
        <p v-if="tituloSeccion && actividad.nombre !== tituloSeccion" class="rsc-actividad__nombre">{{ actividad.nombre }}</p>
      </div>
      <p class="rsc-actividad__descripcion">{{ actividad.descripcion }}</p>
    </div>

    <GaleriaMultimedia v-if="disponibles.length" v-model:video-activo="videoActivo"
      :titulo="titulo" :archivos="disponibles"
      :class="unica ? 'rsc-actividad__foto' : 'rsc-actividad__galeria'" />
  </article>
</template>

<style scoped>
.rsc-actividad {
  display: grid;
  min-width: 0;
  gap: clamp(1.1rem, 2.4vw, 2rem);
}
.rsc-actividad__texto {
  align-self: center;
  max-inline-size: 69ch;
  min-width: 0;
  overflow-wrap: anywhere;
}
.rsc-actividad__texto time {
  display: block;
  margin-bottom: .44rem;
  color: var(--muted);
  font-size: .81rem;
}
.rsc-actividad__texto :is(h2, h3) {
  margin: 0 0 .75rem;
  color: var(--forest);
  font: 630 clamp(2.3rem, 4.4vw, 4rem)/1.035 var(--font-display);
  letter-spacing: -.035em;
  text-wrap: balance;
}
.rsc-actividad__nombre {
  margin-bottom: .45rem;
  color: var(--wood);
  font-weight: 740;
  font-size: .89rem;
}
.rsc-actividad__descripcion {
  color: var(--coal);
  font-size: clamp(.96rem, 1.3vw, 1.05rem);
  line-height: 1.7;
  white-space: pre-line;
}
.rsc-actividad__foto {
  width: 100%;
  margin: 0;
  min-width: 0;
  overflow: hidden;
  border-radius: var(--media-radius);
  background: var(--surface-sand);
}
.rsc-actividad__foto :deep(.galeria-multimedia__escena) { aspect-ratio: 5 / 3; }
.rsc-actividad__foto :deep(.galeria-multimedia__accion img) { object-fit: cover; }
.rsc-actividad__galeria { min-width: 0; }

@media (min-width: 56rem) {
  .rsc-actividad--foto {
    grid-template-columns: minmax(0, .89fr) minmax(0, 1.11fr);
    align-items: center;
    gap: clamp(2rem, 6vw, 5rem);
  }
  .rsc-actividad--alternada { grid-template-columns: minmax(0, 1.11fr) minmax(0, .89fr); }
  .rsc-actividad--alternada .rsc-actividad__foto { grid-column: 1; grid-row: 1; }
  .rsc-actividad--alternada .rsc-actividad__texto { grid-column: 2; grid-row: 1; }
}
@media (min-width: 64rem) {
  .rsc-actividad--multimedia .rsc-actividad__texto {
    display: grid;
    grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
    align-items: end;
    gap: clamp(1.6rem, 4vw, 4rem);
    max-inline-size: none;
  }
  .rsc-actividad--multimedia .rsc-actividad__nombre { margin-bottom: 0; }
}
</style>
