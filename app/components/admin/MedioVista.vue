<script setup lang="ts">
import { Play } from '@lucide/vue'
import type { ArchivoContenido } from '~/types/gestion'

const props = defineProps<{ archivo: ArchivoContenido; decorativo?: boolean }>()
const src = ref('')
const fallo = ref(false)
const cargando = ref(false)
const cancelacion = new AbortController()
let blobUrl = ''

async function cargar() {
  if (!props.archivo.medioId || blobUrl || cargando.value) return
  fallo.value = false
  cargando.value = true
  try {
    const blob = await $fetch<Blob>(`/api/web/medios/${props.archivo.medioId}/vista`, {
      responseType: 'blob',
      signal: cancelacion.signal,
    })
    if (cancelacion.signal.aborted) return
    blobUrl = URL.createObjectURL(blob)
    src.value = blobUrl
  } catch {
    if (!cancelacion.signal.aborted) fallo.value = true
  } finally {
    cargando.value = false
  }
}

onMounted(() => {
  src.value = props.archivo.ruta ?? ''
  if (props.archivo.tipo === 'imagen') void cargar()
})

onBeforeUnmount(() => {
  cancelacion.abort()
  if (blobUrl) URL.revokeObjectURL(blobUrl)
})
</script>

<template>
  <p v-if="fallo" class="editor-help" role="status">Vista previa no disponible.</p>
  <img v-else-if="src && archivo.tipo === 'imagen'" :src="src" :alt="decorativo ? '' : archivo.nombre" loading="lazy" @error="fallo = true">
  <video v-else-if="src" :src="src" :poster="archivo.poster" :aria-label="archivo.nombre" controls playsinline :preload="archivo.medioId ? 'metadata' : 'none'" @error="fallo = true" />
  <div v-else-if="archivo.tipo === 'video'" class="editor-video-cover">
    <img v-if="archivo.poster" :src="archivo.poster" alt="" loading="lazy">
    <button class="button button-outline" type="button" :disabled="cargando" @click="cargar">
      <Play :size="16" aria-hidden="true" /> {{ cargando ? 'Cargando video…' : 'Ver video' }}
    </button>
  </div>
  <p v-else-if="cargando" class="editor-help" role="status">Cargando foto…</p>
</template>
