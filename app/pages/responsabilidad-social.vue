<script setup lang="ts">
import { ArrowDown, Handshake, Route, UsersRound } from '@lucide/vue'
import responsibility from '~/data/responsibility.json'
import type { ActividadSocial, ArchivoContenido } from '~/types/gestion'
import { media } from '~/utils/media'

type Ambito = ActividadSocial['ambito']

const ambitos = [
  { id: 'carreteras', icono: Route },
  { id: 'socios', icono: Handshake },
  { id: 'espacios', icono: UsersRound },
] as const
const gestion = useRuntimeConfig().public.gestionContenido
const publicadas = await useContenidoPublicado<ActividadSocial[]>('actividades-sociales/publicados', [])
const videoActivo = ref('')

function archivosOriginales(ambito: Ambito): ArchivoContenido[] {
  const fotos = responsibility.images
    .filter(foto => foto.ambito === ambito)
    .map(({ src, alt }): ArchivoContenido => ({ tipo: 'imagen', nombre: alt, ruta: media(src).src }))
  const videos = responsibility.videos
    .filter(video => video.ambito === ambito)
    .map(({ src, titulo, poster }): ArchivoContenido => ({
      tipo: 'video',
      nombre: titulo,
      ruta: media(src).src,
      poster: media(poster).src,
    }))

  return [...fotos, ...videos]
}

function conPortadasOriginales(actividad: ActividadSocial): ActividadSocial {
  const archivos = actividad.archivos.map(archivo => {
    if (archivo.tipo !== 'video' || archivo.poster) return archivo

    const referencia = (archivo.ruta?.split('/').at(-1) || archivo.nombre)
      .trim().toLowerCase().replace(/\.(mp4|webm)$/u, '')
    const original = responsibility.videos.find(video =>
      video.ambito === actividad.ambito && video.archivo === referencia,
    )

    return original ? { ...archivo, poster: media(original.poster).src } : archivo
  })

  return { ...actividad, archivos }
}

const secciones = ambitos.flatMap(({ id, icono }) => {
  const original = responsibility.sections.find(seccion => seccion.ambito === id)
  if (!original) return []

  const actividades = gestion
    ? publicadas.filter(actividad => actividad.ambito === id).map(conPortadasOriginales)
    : [{
        slug: id,
        ambito: id,
        fecha: null,
        nombre: original.title,
        descripcion: original.body,
        archivos: archivosOriginales(id),
      }]

  return actividades.length ? [{ id, icono, titulo: original.title, actividades }] : []
})

usePageMeta('Responsabilidad social', responsibility.intro, '/responsabilidad-social/')
</script>

<template>
  <header class="rsc-hero">
    <div class="shell rsc-portada">
      <div class="rsc-portada__texto">
        <p class="kicker">Responsabilidad social corporativa</p>
        <h1>Comprometidos con nuestras comunidades</h1>
        <p>{{ responsibility.intro }}</p>
      </div>
      <figure class="rsc-hero__photo rsc-portada__foto">
        <img v-bind="media('nosotros/05_Fiesta_comunidad_mejorada_2x.jpg')" alt="Encuentro con las comunidades en la selva central" fetchpriority="high">
      </figure>
    </div>
  </header>

  <nav v-if="secciones.length" class="rsc-indice" aria-label="Ámbitos de cooperación">
    <ul class="shell">
      <li v-for="seccion in secciones" :key="seccion.id">
        <a :href="'#' + seccion.id">
          <component :is="seccion.icono" :size="19" aria-hidden="true" />
          <span>{{ seccion.titulo }}</span>
          <ArrowDown :size="15" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </nav>

  <section v-for="seccion in secciones" :id="seccion.id" :key="seccion.id"
    class="rsc-seccion" :class="{ 'rsc-seccion--espacios': seccion.id === 'espacios' }"
    :aria-label="seccion.titulo">
    <div class="shell rsc-seccion__interior">
      <h2 v-if="seccion.actividades.length > 1" class="rsc-seccion__titulo">{{ seccion.titulo }}</h2>
      <ActividadPublicada
        v-for="actividad in seccion.actividades"
        :key="actividad.slug"
        v-model:video-activo="videoActivo"
        :actividad="actividad"
        :titulo-seccion="seccion.actividades.length === 1 ? seccion.titulo : undefined"
        :alternada="seccion.id === 'espacios'"
      />
    </div>
  </section>
  <p v-if="!secciones.length" class="shell section-space">Las actividades publicadas aparecerán aquí.</p>
</template>

<style scoped>
.rsc-hero {
  background: var(--forest);
  color: var(--ivory);
}
.rsc-portada {
  display: grid;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 4.25rem);
  padding-block: clamp(1.8rem, 3.1vw, 3rem);
}
.rsc-portada__texto h1 {
  max-inline-size: 13ch;
  margin-block: .6rem 1rem;
  color: var(--ivory);
  font-size: clamp(2.75rem, 5.4vw, 5.55rem);
}
.rsc-portada__texto .kicker { color: var(--sand); }
.rsc-portada__texto > p:last-child { max-inline-size: 52ch; color: var(--ivory); }
.rsc-hero__photo.rsc-portada__foto {
  align-self: center;
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--editorial-rule);
  border-radius: var(--media-radius);
  background: var(--forest);
}
.rsc-portada__foto img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 0;
}
.rsc-indice {
  border-block-end: 1px solid var(--line);
  background: var(--surface-sand);
}
.rsc-indice ul {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin-block: 0;
  list-style: none;
}
.rsc-indice li + li { border-block-start: 1px solid var(--line); }
.rsc-indice a {
  display: grid;
  min-height: 3.25rem;
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  align-items: center;
  gap: .7rem;
  padding: .55rem .75rem;
  color: var(--forest);
  font-size: .9rem;
  font-weight: 730;
  text-decoration: none;
}
.rsc-indice a:hover, .rsc-indice a:focus-visible { background: var(--ivory); }
.rsc-indice a svg:first-child { color: var(--wood); }
.rsc-seccion { padding-block: clamp(1.9rem, 3.5vw, 3.2rem); }
.rsc-seccion + .rsc-seccion { border-block-start: 1px solid var(--line); }
.rsc-seccion--espacios { background: var(--surface-sage); }
.rsc-seccion__interior { display: grid; gap: clamp(1.4rem, 4vw, 3rem); }
.rsc-seccion__titulo { font-size: clamp(2.1rem, 3.4vw, 3.3rem); }

@media (min-width: 48rem) {
  .rsc-portada { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); }
  .rsc-indice ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rsc-indice li + li { border-block-start: 0; border-inline-start: 1px solid var(--line); }
  .rsc-indice a { padding-inline: clamp(.75rem, 1.8vw, 1.4rem); }
}
</style>
