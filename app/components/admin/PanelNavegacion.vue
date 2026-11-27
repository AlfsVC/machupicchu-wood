<script setup lang="ts">
import { ClipboardList, Images, Package, Trees } from '@lucide/vue'
import type { TipoContenido } from '~/types/gestion'

type Seccion = 'cotizaciones' | TipoContenido

defineProps<{ activa: Seccion; nuevas: number; compacto?: boolean; bloqueado: boolean }>()
defineEmits<{ seleccionar: [seccion: Seccion] }>()

const secciones = [
  { id: 'cotizaciones', titulo: 'Cotizaciones', icono: ClipboardList },
  { id: 'productos', titulo: 'Productos', icono: Package },
  { id: 'especies', titulo: 'Catálogo forestal', icono: Trees },
  { id: 'actividades-sociales', titulo: 'Responsabilidad social', icono: Images },
] as const
</script>

<template>
  <nav class="admin-nav" aria-label="Secciones del panel">
    <button v-for="item in secciones" :key="item.id" type="button"
      :aria-current="activa === item.id ? 'page' : undefined" :aria-label="item.titulo"
      :title="compacto ? item.titulo : undefined" :disabled="bloqueado"
      @click="$emit('seleccionar', item.id)">
      <component :is="item.icono" :size="19" aria-hidden="true" />
      <span class="admin-nav-text">{{ item.titulo }}</span>
      <span v-if="item.id === 'cotizaciones' && nuevas" class="admin-count" aria-hidden="true">{{ nuevas }}</span>
    </button>
  </nav>
</template>
