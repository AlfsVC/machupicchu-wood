<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
useHead({ title: 'Página no disponible | Machu Picchu Wood', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <NuxtLayout>
    <section class="shell page-intro">
      <p class="kicker">{{ error.statusCode }}</p>
      <h1>{{ error.statusCode === 404 ? 'Página no encontrada' : 'Página no disponible' }}</h1>
      <p>Consulta las páginas disponibles desde el inicio o explora el catálogo forestal.</p>
      <div class="actions">
        <a href="/" class="button button-primary">Volver al inicio</a>
        <a href="/catalogo/" class="button button-outline">Ver catálogo forestal</a>
      </div>
    </section>
  </NuxtLayout>
</template>
