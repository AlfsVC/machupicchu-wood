<script setup lang="ts">
import { ArrowDown, ArrowUp, UploadCloud } from '@lucide/vue'
import PanelConfirmacion from './PanelConfirmacion.vue'
import type { ActividadSocial, ArchivoContenido, Contenido, DatoEspecie, Especie, Producto, RegistroContenido, Respuesta, TipoContenido, TipoMedio } from '~/types/gestion'
import { direccionContenido, etiquetaPersonalizada } from '~/utils/gestion'
import MedioVista from './MedioVista.vue'
import MedidasProducto from './MedidasProducto.vue'
import CategoriaProductoCampo from './CategoriaProductoCampo.vue'

const props = defineProps<{ tipo: TipoContenido; registro?: RegistroContenido }>()
const emit = defineEmits<{ guardar: [contenido: Contenido]; cerrar: [] }>()
const producto = reactive({
  categoria: 'dimensionada', etiqueta: '', nombreListado: '', nota: '',
  terminosBusqueda: [], cabecerasMedidas: [], medidas: [],
  ...(props.tipo === 'productos' ? props.registro as Producto | undefined : {}),
} as Producto)
if (props.tipo === 'productos' && props.registro) producto.etiqueta = etiquetaPersonalizada(producto)
const especie = reactive({
  cientifico: '', comercial: '', caracteristicas: [], fisicas: [], mecanicas: [], trabajo: [], usos: [],
  ...(props.tipo === 'especies' ? props.registro as Especie | undefined : {}),
} as Especie)
const actividad = reactive({
  ambito: 'carreteras', fecha: null,
  ...(props.tipo === 'actividades-sociales' ? props.registro as ActividadSocial | undefined : {}),
} as ActividadSocial)
const archivos = ref<ArchivoContenido[]>(JSON.parse(JSON.stringify(props.registro?.archivos ?? [])))
const base = reactive({ nombre: props.registro?.nombre ?? '', slug: props.registro?.slug ?? '', descripcion: props.registro?.descripcion ?? '' })
const terminos = ref(producto.terminosBusqueda.join(', '))
const columnas = ref([...producto.cabecerasMedidas])
const medidas = ref(producto.medidas.map(fila => fila.valores.map(String)))
const portada = computed(() => archivos.value.find(archivo => archivo.tipo === 'imagen'))
const campoNombre = {
  productos: { titulo: 'Nombre del producto', ejemplo: 'Ej. Tablas de madera', descripcion: 'Explica para qué sirve y qué opciones ofrece.' },
  especies: { titulo: 'Nombre común', ejemplo: 'Ej. Anacaspi', descripcion: 'Describe la especie o su madera en unas pocas líneas.' },
  'actividades-sociales': { titulo: 'Título de la actividad', ejemplo: 'Ej. Jornada de limpieza comunitaria', descripcion: 'Cuenta qué hicieron, dónde y quiénes participaron.' },
}[props.tipo]
const direccionManual = ref(Boolean(props.registro))
const avisoMedios = ref('')
const errorMedidas = ref('')
const erroresCampos = reactive({ nombre: '', descripcion: '' })
const subiendo = ref(false)
const retirando = ref(false)
const arrastrando = ref(false)
const transferencia = ref<{ nombre: string; numero: number; total: number; porcentaje: number | null }>()
const confirmacion = ref<InstanceType<typeof PanelConfirmacion>>()
const formatos = computed(() => props.tipo === 'actividades-sociales'
  ? ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']
  : ['image/jpeg', 'image/png', 'image/webp'])
const error = ref('')
const guardando = ref(false)
const editandoCategoria = ref(false)
const estadoPublicacion = computed(() => {
  if (props.registro?.archivado) return 'Archivado'
  if (!props.registro?.visible) return 'Borrador'
  return props.registro.tieneCambios ? 'Cambios en borrador' : 'Publicado'
})
const identificadorFijo = computed(() => Boolean(props.registro?.visible || props.registro?.archivado))
const nuevos = new Set<string>()
const secciones = [
  { key: 'caracteristicas', label: 'Características', ejemplo: 'Ej. Color del duramen', valor: 'Ej. Marrón rojizo' },
  { key: 'fisicas', label: 'Propiedades físicas', ejemplo: 'Ej. Densidad básica', valor: 'Escribe el valor con su unidad' },
  { key: 'mecanicas', label: 'Propiedades mecánicas', ejemplo: 'Ej. Dureza', valor: 'Escribe el valor con su unidad' },
  { key: 'trabajo', label: 'Trabajabilidad', ejemplo: 'Ej. Secado', valor: 'Describe el comportamiento' },
  { key: 'usos', label: 'Usos y aplicaciones', ejemplo: 'Ej. Carpintería', valor: 'Describe la aplicación' },
] as const

for (const seccion of secciones) {
  especie[seccion.key] = especie[seccion.key].map(fila => ({ ...fila }))
}

function alRenombrar() {
  if (!direccionManual.value) base.slug = direccionContenido(base.nombre).slice(0, 100).replace(/-$/u, '')
}

function cargarArchivo(archivo: File) {
  return new Promise<Respuesta<{ id: string; tipo: TipoMedio }>>((resolve, reject) => {
    const body = new FormData()
    body.append('archivo', archivo)
    const xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/web/medios')
    xhr.responseType = 'json'
    xhr.upload.onprogress = (event) => {
      if (transferencia.value && event.lengthComputable) {
        transferencia.value.porcentaje = Math.floor(event.loaded / event.total * 100)
      }
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response?.data?.id) resolve(xhr.response)
      else reject(new Error(xhr.response?.data?.message ?? 'El servidor rechazó el archivo. Revisa su formato y tamaño.'))
    }
    xhr.onerror = () => reject(new Error('Se perdió la conexión. Intenta subir el archivo otra vez.'))
    xhr.send(body)
  })
}

async function subir(entradas: FileList | null) {
  if (!entradas?.length || subiendo.value || retirando.value || guardando.value) return
  avisoMedios.value = ''
  const seleccion = Array.from(entradas)
  if (seleccion.length + archivos.value.length > 24) {
    avisoMedios.value = 'Puedes adjuntar hasta 24 archivos por ficha.'
    return
  }
  for (const archivo of seleccion) {
    if (!formatos.value.includes(archivo.type)) {
      avisoMedios.value = '«' + archivo.name + '» tiene un formato no admitido. Revisa los formatos indicados.'
      return
    }
    const limite = archivo.type.startsWith('video/') ? 30 : 8
    if (archivo.size === 0 || archivo.size > limite * 1024 * 1024) {
      avisoMedios.value = '«' + archivo.name + '» está vacío o supera el límite de ' + limite + ' MB.'
      return
    }
  }
  subiendo.value = true
  try {
    for (const [indice, archivo] of seleccion.entries()) {
      transferencia.value = { nombre: archivo.name, numero: indice + 1, total: seleccion.length, porcentaje: null }
      const { data } = await cargarArchivo(archivo)
      nuevos.add(data.id)
      archivos.value.push({ tipo: data.tipo, nombre: archivo.name.replace(/\.[^.]+$/u, '').slice(0, 180) || archivo.name, medioId: data.id })
    }
  } catch (cause) {
    avisoMedios.value = cause instanceof Error ? cause.message : 'No se pudo subir el archivo.'
  } finally {
    subiendo.value = false
    transferencia.value = undefined
  }
}

function seleccionarArchivos(event: Event) {
  const input = event.target as HTMLInputElement
  void subir(input.files)
  input.value = ''
}

function soltar(event: DragEvent) {
  arrastrando.value = false
  void subir(event.dataTransfer?.files ?? null)
}

const estadoActual = () => JSON.stringify({ base, archivos: archivos.value, columnas: columnas.value, medidas: medidas.value,
  terminos: terminos.value, producto, especie, actividad })
const estadoInicial = estadoActual()
const tieneEdiciones = computed(() => estadoActual() !== estadoInicial)

function advertirSalida(event: BeforeUnloadEvent) {
  if (!tieneEdiciones.value && !subiendo.value) return
  event.preventDefault()
  event.returnValue = ''
}

onMounted(() => window.addEventListener('beforeunload', advertirSalida))
onBeforeUnmount(() => window.removeEventListener('beforeunload', advertirSalida))

async function quitar(index: number) {
  const archivo = archivos.value[index]
  if (!archivo || retirando.value) return
  if (!await confirmacion.value?.pedir({
    titulo: 'Quitar archivo',
    mensaje: '¿Quitar «' + archivo.nombre + '» de este borrador?',
    accion: 'Quitar archivo',
  })) return
  avisoMedios.value = ''
  if (archivo.medioId && nuevos.has(archivo.medioId)) {
    retirando.value = true
    try {
      await $fetch(`/api/web/medios/${archivo.medioId}`, { method: 'DELETE' })
      nuevos.delete(archivo.medioId)
    } catch {
      avisoMedios.value = 'No se pudo quitar el archivo. Intenta de nuevo.'
      return
    } finally {
      retirando.value = false
    }
  }
  archivos.value.splice(index, 1)
}

function mover(index: number, distancia: number) {
  const destino = index + distancia
  const origen = archivos.value[index]
  if (!origen || destino < 0 || destino >= archivos.value.length) return
  archivos.value.splice(index, 1)
  archivos.value.splice(destino, 0, origen)
}

function usarComoPortada(index: number) {
  mover(index, -index)
}

async function cerrar() {
  if (retirando.value || subiendo.value || guardando.value) return
  if (tieneEdiciones.value && !await confirmacion.value?.pedir({
    titulo: 'Descartar cambios',
    mensaje: 'Se perderán los cambios sin guardar de este borrador.',
    accion: 'Descartar cambios',
  })) return
  retirando.value = true
  error.value = ''
  try {
    await Promise.all([...nuevos].map(async id => {
      await $fetch(`/api/web/medios/${id}`, { method: 'DELETE' })
      nuevos.delete(id)
      archivos.value = archivos.value.filter(archivo => archivo.medioId !== id)
    }))
  } catch {
    error.value = 'No se pudieron retirar todas las cargas. Intenta de nuevo.'
    return
  } finally {
    retirando.value = false
  }
  emit('cerrar')
}

async function guardar() {
  if (editandoCategoria.value || guardando.value || subiendo.value || retirando.value) return
  error.value = ''
  errorMedidas.value = ''
  const nombre = base.nombre.trim()
  const descripcion = base.descripcion.trim()
  const slug = base.slug.trim() || direccionContenido(nombre).slice(0, 100).replace(/-$/u, '')
  if (!nombre || !descripcion) {
    erroresCampos.nombre = nombre ? '' : 'Escribe un nombre.'
    erroresCampos.descripcion = descripcion ? '' : 'Escribe una descripción.'
    document.getElementById(!nombre ? 'editor-nombre' : 'editor-descripcion')?.focus()
    return
  }
  if (!slug) {
    error.value = 'Completa el identificador en Opciones de la ficha. Usa letras, números y guiones.'
    const direccion = document.getElementById('editor-direccion')
    const opciones = direccion?.closest('details')
    if (opciones) opciones.open = true
    direccion?.focus()
    return
  }
  const contenido: Contenido = {
    nombre,
    slug,
    descripcion,
    archivos: archivos.value,
  }
  let body: Contenido | Producto | Especie | ActividadSocial
  if (props.tipo === 'productos') {
    const cabecerasMedidas = columnas.value.map(entrada => entrada.trim())
    const filas = medidas.value.filter(fila => fila.some(valor => valor.trim()))
    const valores = filas.map(fila => ({ valores: fila.map(valor => Number(valor.trim().replace(',', '.'))) }))
    if (cabecerasMedidas.some(entrada => !entrada)) {
      errorMedidas.value = 'Escribe el nombre de cada columna o quita las que no vas a usar.'
    } else if (valores.some(fila => fila.valores.some(valor => !Number.isFinite(valor) || valor <= 0))) {
      errorMedidas.value = 'Completa cada fila con un número mayor que cero en todas las columnas.'
    }
    if (errorMedidas.value) {
      await nextTick()
      document.getElementById('editor-error-medidas')?.focus()
      return
    }
    body = {
      ...contenido, categoria: producto.categoria, etiqueta: producto.etiqueta.trim(),
      nombreListado: producto.nombreListado.trim(), nota: producto.nota.trim(),
      terminosBusqueda: terminos.value.split(',').map(entrada => entrada.trim()).filter(Boolean),
      cabecerasMedidas, medidas: valores,
    }
  } else if (props.tipo === 'especies') {
    const datos = (filas: DatoEspecie[]) => filas.filter(fila => fila.etiqueta.trim() || fila.valor.trim())
    body = {
      ...contenido, cientifico: especie.cientifico.trim(), comercial: especie.comercial.trim(),
      caracteristicas: datos(especie.caracteristicas), fisicas: datos(especie.fisicas),
      mecanicas: datos(especie.mecanicas), trabajo: datos(especie.trabajo), usos: datos(especie.usos),
    }
  } else {
    body = { ...contenido, ambito: actividad.ambito, fecha: actividad.fecha || null }
  }

  guardando.value = true
  try {
    await $fetch(`/api/web/${props.tipo}${props.registro ? '/' + props.registro.id : ''}`, {
      method: props.registro ? 'PATCH' : 'POST',
      body,
    })
    nuevos.clear()
    emit('guardar', body)
  } catch (cause) {
    const respuesta = cause as { data?: { error?: { details?: string[] }; message?: string } }
    error.value = respuesta.data?.error?.details?.join(' ') || respuesta.data?.message || 'No se pudo guardar el borrador.'
  } finally {
    guardando.value = false
  }
}
</script>

<template>
  <form class="admin-editor guided-editor" @submit.prevent="guardar">
    <fieldset :disabled="subiendo || guardando || retirando" class="editor-root">
      <legend class="sr-only">{{ registro ? 'Editar borrador' : 'Crear borrador' }}</legend>
      <div class="editor-columns">
        <div class="editor-main">
          <section class="editor-section" aria-labelledby="editor-principal">
            <div class="editor-section-head">
              <h2 id="editor-principal">Información principal</h2>
            </div>
            <div class="admin-fields">
              <div class="editor-field admin-wide">
                <label for="editor-nombre">{{ campoNombre.titulo }} <span class="editor-required" aria-hidden="true">*</span></label>
                <input id="editor-nombre" v-model="base.nombre" maxlength="180" :placeholder="campoNombre.ejemplo" required
                  :aria-invalid="erroresCampos.nombre ? 'true' : undefined" :aria-describedby="erroresCampos.nombre ? 'editor-error-nombre' : undefined"
                  @invalid="erroresCampos.nombre = 'Escribe un nombre.'" @input="erroresCampos.nombre = ''; alRenombrar()">
                <p v-if="erroresCampos.nombre" id="editor-error-nombre" class="editor-error" role="alert">{{ erroresCampos.nombre }}</p>
              </div>
              <div class="editor-field admin-wide">
                <label for="editor-descripcion">Descripción <span class="editor-required" aria-hidden="true">*</span></label>
                <textarea id="editor-descripcion" v-model="base.descripcion" required rows="4" maxlength="6000"
                  :aria-invalid="erroresCampos.descripcion ? 'true' : undefined"
                  :aria-describedby="erroresCampos.descripcion ? 'editor-error-descripcion' : 'editor-descripcion-ayuda'"
                  @invalid="erroresCampos.descripcion = 'Escribe una descripción.'" @input="erroresCampos.descripcion = ''" />
                <p v-if="erroresCampos.descripcion" id="editor-error-descripcion" class="editor-error" role="alert">{{ erroresCampos.descripcion }}</p>
                <p id="editor-descripcion-ayuda" class="editor-help">{{ campoNombre.descripcion }}</p>
              </div>
              <template v-if="tipo === 'especies'">
                <label>Nombre científico <span class="editor-optional">Si lo conoces</span><input v-model="especie.cientifico" maxlength="180" placeholder="Ej. Apuleia leiocarpa"></label>
                <label>Nombre comercial internacional <span class="editor-optional">Opcional</span><input v-model="especie.comercial" maxlength="180" placeholder="Ej. Grapia"></label>
              </template>
            </div>
          </section>

          <template v-if="tipo === 'productos'">
            <MedidasProducto v-model:columnas="columnas" v-model:filas="medidas" />
            <p v-if="errorMedidas" id="editor-error-medidas" tabindex="-1" class="editor-error" role="alert">{{ errorMedidas }}</p>
          </template>
          <section v-else-if="tipo === 'especies'" class="editor-section" aria-labelledby="editor-tecnica">
            <div class="editor-section-head">
              <h2 id="editor-tecnica">Datos técnicos <span class="editor-optional">Opcional</span></h2>
              <p class="editor-help">Abre una sección y agrega los datos que tengas. Incluye la unidad cuando corresponda.</p>
            </div>
            <details v-for="seccion in secciones" :key="seccion.key" class="editor-details">
              <summary>{{ seccion.label }} <span v-if="especie[seccion.key].length" class="editor-optional">{{ especie[seccion.key].length }} datos</span></summary>
              <div class="editor-details-body">
                <div v-for="(fila, index) in especie[seccion.key]" :key="index" class="admin-field-row">
                  <label>Nombre del dato <input v-model="fila.etiqueta" maxlength="200" :placeholder="seccion.ejemplo"></label>
                  <label>Valor o descripción <textarea v-model="fila.valor" rows="2" maxlength="2500" :placeholder="seccion.valor" /></label>
                  <button class="button button-outline" type="button" @click="especie[seccion.key].splice(index, 1)">Quitar dato</button>
                </div>
                <button class="button button-outline" type="button" :disabled="especie[seccion.key].length >= 80" @click="especie[seccion.key].push({ etiqueta: '', valor: '' })">Agregar dato</button>
              </div>
            </details>
          </section>

          <section class="editor-section" aria-labelledby="editor-archivos">
            <div class="editor-section-head">
              <h2 id="editor-archivos">{{ tipo === 'actividades-sociales' ? 'Fotos y videos' : 'Fotos de la ficha' }}</h2>
              <p class="editor-help" v-if="tipo === 'actividades-sociales'">La foto de portada es obligatoria para publicar. Las fotos adicionales y los videos opcionales aparecen juntos en la galería.</p>
              <p class="editor-help" v-else>Agrega al menos una foto para publicar. La primera foto será la portada.</p>
            </div>
            <div class="editor-upload" :class="{ 'editor-upload-active': arrastrando }"
              @dragover.prevent="arrastrando = true" @dragleave.self="arrastrando = false" @drop.prevent="soltar">
              <UploadCloud :size="24" aria-hidden="true" />
              <label class="editor-file-label" for="editor-subida">
                <span>Arrastra archivos aquí o selecciona desde tu equipo</span>
                <span class="editor-file-action">Seleccionar archivos</span>
                <input id="editor-subida" class="sr-only" type="file" multiple :accept="formatos.join(',')" aria-describedby="editor-formatos" @change="seleccionarArchivos">
              </label>
              <p id="editor-formatos" class="editor-help">JPG, PNG o WebP hasta 8 MB.<template v-if="tipo === 'actividades-sociales'"> MP4 o WebM hasta 30 MB.</template> Máximo 24 archivos.</p>
              <div v-if="transferencia" class="editor-progress">
                <p role="status">{{ transferencia.porcentaje === 100 ? 'Procesando' : 'Subiendo' }} {{ transferencia.numero }} de {{ transferencia.total }} · {{ transferencia.nombre }}</p>
                <progress :value="transferencia.porcentaje ?? undefined" max="100" aria-label="Progreso de subida"></progress>
              </div>
              <p v-if="avisoMedios" class="editor-error" role="alert">{{ avisoMedios }}</p>
            </div>
            <ol v-if="archivos.length" class="admin-media">
              <li v-for="(archivo, index) in archivos" :key="archivo.medioId ?? archivo.ruta" class="admin-media-item">
                <div class="editor-thumbnail">
                  <MedioVista :archivo="archivo" />
                </div>
                <div class="editor-media-body">
                  <span class="editor-media-label">{{ archivo === portada ? 'Portada' : archivo.tipo === 'imagen' ? 'Foto' : 'Video' }}</span>
                  <div class="editor-field">
                    <label :for="'editor-archivo-' + index">{{ archivo.tipo === 'imagen' ? 'Descripción de la foto' : 'Título del video' }}</label>
                    <input :id="'editor-archivo-' + index" v-model="archivo.nombre" maxlength="180" required :placeholder="archivo.tipo === 'video' ? 'Ej. Jornada de limpieza' : tipo === 'actividades-sociales' ? 'Ej. Participantes de la jornada' : 'Ej. Foto del producto o de la especie'" aria-describedby="editor-medio-ayuda">
                  </div>
                  <label v-if="tipo === 'productos'">Modelo <span class="editor-optional">Opcional</span><input v-model="archivo.modelo" maxlength="120" placeholder="Ej. Cuatro entradas"></label>
                  <div class="editor-actions">
                    <button v-if="archivo.tipo === 'imagen' && archivo !== portada" class="button button-outline" type="button" @click="usarComoPortada(index)">Usar como portada</button>
                    <button class="editor-icon" type="button" :disabled="index === 0" :aria-label="'Subir archivo ' + (index + 1) + ' en la lista'" @click="mover(index, -1)"><ArrowUp :size="16" aria-hidden="true" /></button>
                    <button class="editor-icon" type="button" :disabled="index === archivos.length - 1" :aria-label="'Bajar archivo ' + (index + 1) + ' en la lista'" @click="mover(index, 1)"><ArrowDown :size="16" aria-hidden="true" /></button>
                    <button class="button button-outline editor-remove" type="button" @click="quitar(index)">Quitar</button>
                  </div>
                </div>
              </li>
            </ol>
            <p v-if="archivos.length" id="editor-medio-ayuda" class="editor-help editor-media-help">
              <template v-if="tipo === 'actividades-sociales'">Describe la foto para quienes usan lectores de pantalla. Usa un título claro para identificar cada video en la galería.</template>
              <template v-else>Describe qué se ve en la foto.</template>
            </p>
          </section>

        </div>
        <aside class="editor-side" aria-label="Configuración del borrador">
          <section class="editor-settings">
            <h2>Publicación</h2>
            <span class="admin-label" :data-estado="estadoPublicacion">{{ estadoPublicacion }}</span>
            <p class="editor-help">Guarda el borrador y publícalo desde el listado.</p>
          </section>
          <section v-if="tipo !== 'especies'" class="editor-settings">
            <h2>Organización</h2>
            <CategoriaProductoCampo v-if="tipo === 'productos'" v-model="producto.categoria" v-model:editando="editandoCategoria" />
            <div v-if="tipo === 'actividades-sociales'" class="editor-field">
              <label for="editor-ambito">Tema de la actividad</label>
              <select id="editor-ambito" v-model="actividad.ambito" aria-describedby="editor-ambito-ayuda">
                <option value="carreteras">Habilitación de carreteras</option>
                <option value="socios">Socios estratégicos</option>
                <option value="espacios">Espacios recreativos</option>
              </select>
              <p id="editor-ambito-ayuda" class="editor-help">Elige en qué sección de Responsabilidad social se mostrará.</p>
            </div>
            <div v-if="tipo === 'actividades-sociales'" class="editor-field">
              <label for="editor-fecha">Fecha de la actividad <span class="editor-optional">Opcional</span></label>
              <input id="editor-fecha" v-model="actividad.fecha" type="date" aria-describedby="editor-fecha-ayuda">
              <p id="editor-fecha-ayuda" class="editor-help">Usa la fecha en que se realizó la actividad.</p>
            </div>
          </section>
          <details class="editor-details editor-options">
            <summary>Opciones de la ficha <span class="editor-optional">Opcional</span></summary>
            <div class="editor-details-body editor-option-fields">
              <div v-if="tipo !== 'productos' || !identificadorFijo" class="editor-field">
                <label for="editor-direccion">
                  {{ tipo === 'especies' ? 'Dirección web' : 'Identificador interno' }}
                  <span v-if="identificadorFijo" class="editor-optional">Fijo desde la publicación</span>
                </label>
                <input id="editor-direccion" v-model="base.slug" pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="100" :readonly="identificadorFijo" aria-describedby="editor-direccion-ayuda" @input="direccionManual = true">
                <p id="editor-direccion-ayuda" class="editor-help">
                  <template v-if="tipo === 'especies'">Identifica el enlace de la ficha. Queda fijo al publicar para conservar ese enlace.</template>
                  <template v-else>Identifica este registro. Se genera con el nombre y queda fijo al publicar. El título visible se edita arriba.</template>
                </p>
              </div>
              <template v-if="tipo === 'productos'">
                <label>Etiqueta del filtro <input v-model="producto.etiqueta" maxlength="120" :placeholder="base.nombre.trim() || 'Nombre del producto'"><span class="editor-help">Déjala vacía para que el filtro use siempre el nombre actual. Escribe otro texto si prefieres una etiqueta corta, como «Tablas».</span></label>
                <label>Nombre en el listado <input v-model="producto.nombreListado" maxlength="180" placeholder="Ej. Tablas para construcción"><span class="editor-help">Cambia solo el título de la tarjeta. El detalle conserva el nombre del producto.</span></label>
                <label>Otras palabras de búsqueda <input v-model="terminos" placeholder="Ej. pallets, palés"><span class="editor-help">Agrega sinónimos para encontrar el producto. Sepáralos con comas.</span></label>
                <label class="admin-wide">Nota <textarea v-model="producto.nota" rows="2" maxlength="600" placeholder="Ej. Consulta por otras medidas." /><span class="editor-help">Se muestra en el detalle del producto junto a sus medidas.</span></label>
              </template>
            </div>
          </details>

          <details class="editor-details admin-preview">
            <summary>Vista previa <span class="editor-optional">Portada y texto</span></summary>
            <div class="editor-details-body">
              <article class="editor-preview-card">
                <div v-if="portada" class="editor-thumbnail">
                  <MedioVista :key="portada.medioId ?? portada.ruta" :archivo="portada" />
                </div>
                <div class="editor-preview-text">
                  <h3>{{ (tipo === 'productos' && producto.nombreListado.trim()) || base.nombre || campoNombre.titulo }}</h3>
                  <p>{{ base.descripcion }}</p>
                </div>
              </article>
            </div>
          </details>

        </aside>
      </div>
      <footer class="editor-footer">
        <p v-if="error" class="editor-error" role="alert">{{ error }}</p>
        <div class="editor-actions">
          <button class="button button-outline" type="button" @click="cerrar">Cancelar</button>
          <button class="button button-primary" type="submit" :disabled="editandoCategoria">{{ guardando ? 'Guardando…' : 'Guardar borrador' }}</button>
        </div>
      </footer>
    </fieldset>
  </form>
  <PanelConfirmacion ref="confirmacion" />
</template>
