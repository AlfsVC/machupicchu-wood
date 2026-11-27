<script setup lang="ts">
import { TriangleAlert } from '@lucide/vue'

const dialogo = ref<HTMLDialogElement>()
const titulo = ref('')
const mensaje = ref('')
const accion = ref('')
let resolver: ((confirmado: boolean) => void) | undefined

async function pedir(opciones: { titulo: string; mensaje: string; accion: string }) {
  if (resolver) return false
  titulo.value = opciones.titulo
  mensaje.value = opciones.mensaje
  accion.value = opciones.accion
  await nextTick()
  const elemento = dialogo.value
  if (!elemento || resolver) return false
  elemento.returnValue = ''
  elemento.showModal()
  return new Promise<boolean>(resolve => { resolver = resolve })
}

function cerrar() {
  const completar = resolver
  resolver = undefined
  completar?.(dialogo.value?.returnValue === 'confirmar')
}

onBeforeUnmount(() => resolver?.(false))
defineExpose({ pedir })
</script>

<template>
  <dialog ref="dialogo" class="admin-dialog admin-confirm" :aria-label="titulo" @close="cerrar">
    <form method="dialog">
      <div class="admin-confirm-icon"><TriangleAlert :size="21" aria-hidden="true" /></div>
      <h2>{{ titulo }}</h2>
      <p>{{ mensaje }}</p>
      <div class="admin-actions">
        <button class="button button-outline" value="cancelar" autofocus>Cancelar</button>
        <button class="button admin-button-danger" value="confirmar">{{ accion }}</button>
      </div>
    </form>
  </dialog>
</template>
