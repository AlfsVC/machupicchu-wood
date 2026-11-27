<script setup lang="ts">
import { Plus, X } from '@lucide/vue'

const columnas = defineModel<string[]>('columnas', { required: true })
const filas = defineModel<string[][]>('filas', { required: true })

function agregarColumna() {
  columnas.value = [...columnas.value, '']
  filas.value = filas.value.map(fila => [...fila, ''])
}

function quitarColumna(index: number) {
  columnas.value = columnas.value.filter((_, posicion) => posicion !== index)
  filas.value = columnas.value.length ? filas.value.map(fila => fila.filter((_, posicion) => posicion !== index)) : []
}

function usarColumnasSugeridas() {
  columnas.value = ['Espesor (pulg.)', 'Ancho (pulg.)', 'Largo (pies)']
  agregarFila()
}

function agregarFila() {
  filas.value = [...filas.value, columnas.value.map(() => '')]
}

function quitarFila(index: number) {
  filas.value = filas.value.filter((_, posicion) => posicion !== index)
}
</script>

<template>
  <section class="editor-section" aria-labelledby="editor-medidas">
    <div class="editor-section-head">
      <h2 id="editor-medidas">Medidas del producto <span class="editor-optional">Opcional</span></h2>
      <p class="editor-help">Nombra las columnas con su unidad, como «Ancho (cm)». Cada fila es una medida disponible.</p>
    </div>
    <div v-if="!columnas.length" class="editor-actions">
      <button class="button button-outline" type="button" @click="usarColumnasSugeridas">Usar espesor, ancho y largo</button>
      <button class="button button-outline" type="button" @click="agregarColumna"><Plus :size="16" aria-hidden="true" /> Agregar columna</button>
    </div>
    <template v-else>
      <div class="editor-dimensions editor-dimensions--columns">
        <div v-for="(columna, index) in columnas" :key="index" class="editor-dimension">
          <label :for="'editor-columna-' + index">Columna {{ index + 1 }}</label>
          <div class="editor-input-action">
            <input :id="'editor-columna-' + index" v-model="columnas[index]" maxlength="80" placeholder="Ej. Ancho (cm)">
            <button class="editor-icon" type="button" :aria-label="`Quitar columna ${index + 1}`" @click="quitarColumna(index)"><X :size="17" aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <fieldset v-for="(fila, index) in filas" :key="index" class="editor-measure-row">
        <legend>Fila {{ index + 1 }}</legend>
        <div class="editor-dimensions">
          <label v-for="(columna, posicion) in columnas" :key="posicion">
            <span aria-hidden="true">{{ columna.trim() || ('Columna ' + (posicion + 1)) }}</span>
            <input v-model="fila[posicion]" inputmode="decimal" :aria-label="`Fila ${index + 1}, ${columna.trim() || ('columna ' + (posicion + 1))}`" placeholder="Ej. 42">
          </label>
        </div>
        <button class="button button-outline" type="button" :aria-label="`Quitar fila ${index + 1}`" @click="quitarFila(index)">Quitar fila</button>
      </fieldset>
      <div class="editor-actions">
        <button class="button button-outline" type="button" :disabled="columnas.length >= 8" @click="agregarColumna"><Plus :size="16" aria-hidden="true" /> Agregar columna</button>
        <button class="button button-outline" type="button" :disabled="filas.length >= 100" @click="agregarFila"><Plus :size="16" aria-hidden="true" /> Agregar fila</button>
      </div>
    </template>
  </section>
</template>
