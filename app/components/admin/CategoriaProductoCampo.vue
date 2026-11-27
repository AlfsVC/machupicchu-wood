<script setup lang="ts">
import { Pencil, Plus } from '@lucide/vue'
import type { CategoriaProducto, Respuesta } from '~/types/gestion'

const clave = defineModel<string>({ required: true })
const editando = defineModel<boolean>('editando', { required: true })
const categorias = ref<CategoriaProducto[]>([])
const cargando = ref(true)
const disponible = ref(false)
const guardando = ref(false)
const modo = ref<'nueva' | 'renombrar'>('nueva')
const nombre = ref('')
const error = ref('')
const aviso = ref('')
const campoNombre = ref<HTMLInputElement>()
const categoriaActual = computed(() => categorias.value.find(categoria => categoria.clave === clave.value))

async function cargarCategorias() {
  cargando.value = true
  error.value = ''
  try {
    const { data } = await $fetch<Respuesta<CategoriaProducto[]>>('/api/web/categorias-producto')
    categorias.value = data
    disponible.value = true
    if (!clave.value) clave.value = data[0]?.clave ?? ''
  } catch {
    disponible.value = false
    error.value = 'No se pudieron cargar las categorías.'
  } finally {
    cargando.value = false
  }
}

onMounted(cargarCategorias)

async function abrir(accion: typeof modo.value) {
  modo.value = accion
  nombre.value = accion === 'renombrar' ? categoriaActual.value?.nombre ?? '' : ''
  error.value = ''
  aviso.value = ''
  editando.value = true
  await nextTick()
  campoNombre.value?.focus()
}

function cerrar() {
  editando.value = false
  error.value = ''
}

async function guardar() {
  if (guardando.value || !editando.value) return
  const titulo = nombre.value.trim()
  error.value = ''
  if (!titulo) {
    error.value = 'Escribe el nombre de la categoría.'
    campoNombre.value?.focus()
    return
  }

  const categoria = modo.value === 'renombrar' ? categoriaActual.value : undefined
  if (modo.value === 'renombrar' && !categoria) return
  guardando.value = true
  try {
    const destino = categoria ? '/' + encodeURIComponent(categoria.clave) : ''
    const { data } = await $fetch<Respuesta<CategoriaProducto>>('/api/web/categorias-producto' + destino, {
      method: categoria ? 'PATCH' : 'POST',
      body: { nombre: titulo },
    })
    categorias.value = categoria
      ? categorias.value.map(elemento => elemento.clave === data.clave ? data : elemento)
      : [...categorias.value, data]
    clave.value = data.clave
    cerrar()
    aviso.value = categoria ? 'Categoría renombrada.' : 'Categoría creada y seleccionada.'
  } catch (cause) {
    const fallo = cause as { statusCode?: number; data?: { message?: string } }
    error.value = fallo.statusCode === 409
      ? 'Ya existe una categoría con ese nombre.'
      : fallo.data?.message || 'No se pudo guardar la categoría. Intenta de nuevo.'
  } finally {
    guardando.value = false
  }
}
</script>

<template>
  <div class="editor-field categoria-campo">
    <label for="editor-categoria">Categoría</label>
    <select id="editor-categoria" v-model="clave" :disabled="cargando || editando" aria-describedby="editor-categoria-ayuda">
      <option v-if="!categoriaActual" :value="clave">{{ cargando ? 'Cargando categorías…' : 'Categoría actual' }}</option>
      <option v-for="categoria in categorias" :key="categoria.clave" :value="categoria.clave">{{ categoria.nombre }}</option>
    </select>
    <p id="editor-categoria-ayuda" class="editor-help">Elige la sección donde aparecerá el producto en la web.</p>

    <div v-if="disponible && !editando" class="editor-actions categoria-acciones">
      <button class="button button-outline" type="button" @click="abrir('nueva')"><Plus :size="16" aria-hidden="true" /> Nueva categoría</button>
      <button class="button button-outline" type="button" :disabled="!categoriaActual" @click="abrir('renombrar')"><Pencil :size="15" aria-hidden="true" /> Renombrar categoría</button>
    </div>
    <div v-if="editando" class="categoria-edicion">
      <div class="editor-field">
        <label for="editor-categoria-nombre">Nombre de la categoría</label>
        <input id="editor-categoria-nombre" ref="campoNombre" v-model="nombre" maxlength="80" placeholder="Ej. Madera para construcción" :disabled="guardando"
          :aria-invalid="error ? 'true' : undefined" aria-describedby="editor-categoria-edicion-ayuda" @keydown.enter.prevent="guardar">
        <p id="editor-categoria-edicion-ayuda" class="editor-help">{{ modo === 'renombrar'
          ? 'El nuevo nombre aparecerá en la web para todos los productos de esta categoría.'
          : 'Podrás elegir esta categoría también en otros productos.' }}</p>
      </div>
      <div class="editor-actions">
        <button class="button button-primary" type="button" :disabled="guardando" @click="guardar">{{ guardando ? 'Guardando…' : 'Guardar categoría' }}</button>
        <button class="button button-outline" type="button" :disabled="guardando" @click="cerrar">Cancelar categoría</button>
      </div>
    </div>
    <p v-if="error" class="editor-error" role="alert">{{ error }}</p>
    <button v-if="error && !disponible" class="button button-outline categoria-reintento" type="button" @click="cargarCategorias">Recargar categorías</button>
    <p v-if="aviso" class="editor-help" role="status">{{ aviso }}</p>
  </div>
</template>

<style scoped>
.categoria-acciones { margin-top: .2rem; }
.categoria-edicion {
  display: grid;
  gap: .75rem;
  margin-top: .25rem;
  padding: .85rem;
  border: 1px solid var(--admin-border);
  border-radius: var(--admin-radius);
  background: var(--admin-bg);
}
.categoria-reintento { justify-self: start; }
</style>
