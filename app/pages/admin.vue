<script setup lang="ts">
import '~/assets/css/admin.css'
import { Check, ChevronRight, ClipboardList, Image as ImageIcon, LogOut, Menu, Package, PanelLeft, Plus, Search, UserRound, X } from '@lucide/vue'
import ContenidoEditor from '~/components/admin/ContenidoEditor.vue'
import type { CotizacionPanel, EstadoCotizacion, Paginacion, RegistroContenido, Respuesta, TipoContenido } from '~/types/gestion'
import MedioVista from '~/components/admin/MedioVista.vue'
import PanelNavegacion from '~/components/admin/PanelNavegacion.vue'
import PanelConfirmacion from '~/components/admin/PanelConfirmacion.vue'
import { searchable } from '~/utils/media'
import { titulosContenido } from '~/utils/gestion'

definePageMeta({ layout: false })
useHead({ title: 'Panel · Machu Picchu Wood', meta: [{ name: 'robots', content: 'noindex,nofollow' }] })
if (!useRuntimeConfig().public.gestionContenido) throw createError({ statusCode: 404, statusMessage: 'Página no encontrada' })

type Seccion = 'cotizaciones' | TipoContenido
const estados: Record<EstadoCotizacion, string> = { nueva: 'Nueva', revisada: 'Revisada', contactada: 'Contactada' }
const intereses: Record<string, string> = { productos: 'Productos de madera', servicios: 'Servicios', otros: 'Consulta general' }
const fecha = new Intl.DateTimeFormat('es-PE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Lima' })
const sesionActiva = ref(false)
const usuario = ref('')
const compacto = ref(false)
const menu = ref<HTMLDialogElement>()
const detalle = ref<HTMLDialogElement>()
const encabezado = ref<HTMLElement>()
const confirmacion = ref<InstanceType<typeof PanelConfirmacion>>()
const busqueda = ref('')
const estadoContenido = ref('')
const etiquetasContenido = ['Publicado', 'Cambios en borrador', 'Borrador', 'Archivado']
const iniciando = ref(true)
const credenciales = reactive({ correo: '', clave: '' })
const seccion = ref<Seccion>('cotizaciones')
const estado = ref<EstadoCotizacion | ''>('')
const nuevas = ref(0)
const pagina = ref(1)
const totalPaginas = ref(0)
const cotizaciones = ref<CotizacionPanel[]>([])
const contenidos = ref<RegistroContenido[]>([])
const cotizacion = ref<CotizacionPanel>()
const editar = ref<RegistroContenido>()
const editor = ref(false)
const trabajando = ref(false)
const cargando = ref(false)
const error = ref('')
const aviso = ref('')
let consulta = 0
const tipoContenido = computed(() => seccion.value === 'cotizaciones' ? undefined : seccion.value)
const titulo = computed(() => tipoContenido.value ? titulosContenido[tipoContenido.value] : 'Cotizaciones')
const guiaContenido: Record<TipoContenido, { descripcion: string; crear: string; vacio: string }> = {
  productos: {
    descripcion: 'Administra las medidas y las fotos de los productos que ofreces.',
    crear: 'Nuevo producto',
    vacio: 'Todavía no hay productos. Crea uno para agregar su descripción, fotos y medidas.',
  },
  especies: {
    descripcion: 'Organiza las fichas de especies con sus nombres, características, propiedades y usos.',
    crear: 'Nueva ficha forestal',
    vacio: 'Todavía no hay fichas forestales. Crea la primera para agregar una especie al catálogo.',
  },
  'actividades-sociales': {
    descripcion: 'Publica actividades y muestra lo que hicieron con fotos y videos.',
    crear: 'Nueva actividad',
    vacio: 'Todavía no hay actividades. Crea una para contar lo que hicieron y subir fotos o videos.',
  },
}
const guia = computed(() => tipoContenido.value ? guiaContenido[tipoContenido.value] : undefined)
const criterio = computed(() => searchable(busqueda.value))
const cotizacionesVisibles = computed(() => cotizaciones.value.filter(item =>
  searchable([item.nombre, item.email, item.empresa, item.referencia, intereses[item.interes]].join(' ')).includes(criterio.value)))
const contenidosVisibles = computed(() => contenidos.value.filter(item =>
  (!estadoContenido.value || etiqueta(item) === estadoContenido.value) &&
  searchable([item.nombre, item.slug, 'cientifico' in item ? item.cientifico : ''].join(' ')).includes(criterio.value)))

function etiqueta(item: RegistroContenido) {
  if (item.archivado) return 'Archivado'
  if (!item.visible) return 'Borrador'
  return item.tieneCambios ? 'Cambios en borrador' : 'Publicado'
}

function portada(item: RegistroContenido) {
  return item.archivos.find(archivo => archivo.tipo === 'imagen')
}

async function enfocarTitulo() {
  await nextTick()
  encabezado.value?.focus()
  window.scrollTo(0, 0)
}

async function cerrarCotizacion() {
  if (detalle.value?.open) return
  const id = cotizacion.value?.id
  cotizacion.value = undefined
  if (!id) return
  await nextTick()
  const boton = document.getElementById('admin-quote-' + id)
  if (boton) boton.focus()
  else encabezado.value?.focus()
}

async function abrirCotizacion(item: CotizacionPanel) {
  cotizacion.value = item
  error.value = ''
  aviso.value = ''
  await nextTick()
  detalle.value?.showModal()
}

function mensajeError(cause: unknown, alternativa: string) {
  const fallo = cause as { statusCode?: number; data?: { message?: string } }
  if (fallo.statusCode === 401 && sesionActiva.value) {
    sesionActiva.value = false
    cotizaciones.value = []
    contenidos.value = []
    cotizacion.value = undefined
    editor.value = false
    return 'Tu sesión venció. Vuelve a ingresar.'
  }
  return fallo.data?.message || alternativa
}

async function actualizarNuevas() {
  const resultado = await $fetch<Respuesta<{ nuevas: number }>>('/api/web/cotizacion/nuevas')
  nuevas.value = resultado.data.nuevas
}

async function refrescar() {
  const id = ++consulta
  cargando.value = true
  error.value = ''
  try {
    const filtro = { page: pagina.value, limit: 12 }
    if (seccion.value === 'cotizaciones') {
      const { data } = await $fetch<Respuesta<Paginacion<CotizacionPanel>>>('/api/web/cotizacion', {
        query: { ...filtro, estado: estado.value || undefined },
      })
      if (id !== consulta) return
      cotizaciones.value = data.items
      totalPaginas.value = data.meta.totalPages
    } else {
      const { data } = await $fetch<Respuesta<Paginacion<RegistroContenido>>>(`/api/web/${seccion.value}`, { query: filtro })
      if (id !== consulta) return
      contenidos.value = data.items
      totalPaginas.value = data.meta.totalPages
    }
  } catch (cause) {
    if (id === consulta) error.value = mensajeError(cause, 'No se pudo cargar la sección.')
  } finally {
    if (id === consulta) cargando.value = false
  }
}

async function iniciar() {
  try {
    await actualizarNuevas()
    sesionActiva.value = true
    await refrescar()
  } catch (cause) {
    if ((cause as { statusCode?: number }).statusCode !== 401) {
      error.value = 'No pudimos conectar con el servicio del panel.'
    }
  } finally {
    iniciando.value = false
  }
}

onMounted(iniciar)

async function entrar() {
  if (trabajando.value) return
  trabajando.value = true
  error.value = ''
  try {
    const { data } = await $fetch<Respuesta<{ nombre: string }>>('/api/web/sesion', { method: 'POST', body: credenciales })
    usuario.value = data.nombre
    credenciales.clave = ''
    await iniciar()
  } catch (cause) {
    error.value = mensajeError(cause, 'No se pudo ingresar. Revisa tu correo y contraseña.')
  } finally {
    trabajando.value = false
  }
}

async function salir() {
  try {
    await $fetch('/api/web/sesion', { method: 'DELETE' })
    usuario.value = ''
    sesionActiva.value = false
    cotizaciones.value = []
    contenidos.value = []
    cotizacion.value = undefined
    editor.value = false
    aviso.value = ''
  } catch (cause) {
    error.value = mensajeError(cause, 'No se pudo cerrar la sesión.')
  }
}

async function seleccionar(id: Seccion) {
  menu.value?.close()
  busqueda.value = ''
  estadoContenido.value = ''
  if (seccion.value !== id) {
    contenidos.value = []
    cotizaciones.value = []
    totalPaginas.value = 0
  }
  seccion.value = id
  pagina.value = 1
  cotizacion.value = undefined
  aviso.value = ''
  void enfocarTitulo()
  await refrescar()
  await actualizarNuevas().catch(() => {})
}

async function cambiarEstado(nuevo: 'revisada' | 'contactada') {
  if (!cotizacion.value) return
  trabajando.value = true
  error.value = ''
  try {
    const id = cotizacion.value.id
    const { data } = await $fetch<Respuesta<CotizacionPanel>>(`/api/web/cotizacion/${id}`, {
      method: 'PATCH',
      body: { estado: nuevo },
    })
    if (cotizacion.value?.id === id) cotizacion.value = data
    aviso.value = nuevo === 'revisada' ? 'Cotización marcada como revisada.' : 'Cotización marcada como contactada.'
    await Promise.all([refrescar(), actualizarNuevas()])
  } catch (cause) {
    error.value = mensajeError(cause, 'No se pudo cambiar el estado.')
  } finally {
    trabajando.value = false
  }
}

async function cambiarPagina(nuevaPagina: number) {
  pagina.value = nuevaPagina
  await refrescar()
}

function abrirEditor(registro?: RegistroContenido) {
  editar.value = registro
  editor.value = true
  aviso.value = ''
  error.value = ''
  void enfocarTitulo()
}

function cerrarEditor() {
  editor.value = false
  void enfocarTitulo()
}

async function guardado() {
  cerrarEditor()
  aviso.value = 'Borrador guardado. Pulsa Publicar en la lista para mostrarlo en la web.'
  await cambiarPagina(1)
}

async function publicar(registro: RegistroContenido) {
  trabajando.value = true
  error.value = ''
  try {
    await $fetch(`/api/web/${seccion.value}/${registro.id}/publicar`, { method: 'POST' })
    aviso.value = 'Publicado en la web.'
    await refrescar()
  } catch (cause) {
    error.value = mensajeError(cause, 'No se pudo publicar.')
  } finally {
    trabajando.value = false
  }
}

async function archivar(registro: RegistroContenido) {
  const mensaje = registro.visible
    ? `¿Retirar «${registro.nombre}» de la web? Podrás volver a publicarlo desde el panel.`
    : `¿Archivar «${registro.nombre}»? Podrás encontrarlo en esta lista.`
  const accion = registro.visible ? 'Retirar de la web' : 'Archivar'
  if (!await confirmacion.value?.pedir({ titulo: accion, mensaje, accion })) return
  trabajando.value = true
  error.value = ''
  try {
    await $fetch(`/api/web/${seccion.value}/${registro.id}`, { method: 'DELETE' })
    aviso.value = registro.visible ? 'Contenido retirado de la web.' : 'Contenido archivado.'
    await refrescar()
  } catch (cause) {
    error.value = mensajeError(cause, 'No se pudo archivar.')
  } finally {
    trabajando.value = false
  }
}
</script>

<template>
  <div class="admin-shell">
    <main v-if="iniciando" class="admin-session-loading" aria-busy="true"><p role="status">Comprobando sesión…</p></main>
    <main v-else-if="!sesionActiva" class="admin-access">
      <div class="admin-access-image" aria-hidden="true">
        <img src="/images/catalogo/moena-rosada-material.webp" alt="" width="1280" height="740">
      </div>
      <div class="admin-access-body">
        <div class="admin-login">
          <NuxtLink to="/" class="admin-login-brand" aria-label="Machu Picchu Wood, sitio público">
            <img src="/images/logo/logo-horizontal-192.webp" alt="Machu Picchu Wood" width="192" height="82">
          </NuxtLink>
          <h1>Ingresar al panel</h1>
          <p class="admin-intro">Usa tu cuenta de administración.</p>
          <form @submit.prevent="entrar">
            <label>Correo <input v-model="credenciales.correo" type="email" autocomplete="username" required></label>
            <label>Contraseña <input v-model="credenciales.clave" type="password" autocomplete="current-password" required></label>
            <p v-if="error" class="field-error" role="alert">{{ error }}</p>
            <button class="button button-primary" type="submit" :disabled="trabajando">{{ trabajando ? 'Ingresando…' : 'Ingresar' }}</button>
          </form>
        </div>
      </div>
    </main>

    <div v-else class="admin-layout" :class="{ 'admin-layout-compact': compacto }">
      <aside class="admin-sidebar" aria-label="Navegación de escritorio">
        <NuxtLink to="/" class="admin-brand" aria-label="Machu Picchu Wood, sitio público">
          <img src="/images/logo/logo-horizontal-192.webp" width="192" height="82" alt="">
          <span>Administración</span>
        </NuxtLink>
        <PanelNavegacion :activa="seccion" :nuevas="nuevas" :compacto="compacto" :bloqueado="editor || trabajando" @seleccionar="seleccionar" />
        <button class="admin-collapse" type="button" :aria-expanded="!compacto" :aria-label="compacto ? 'Expandir menú' : 'Colapsar menú'" @click="compacto = !compacto">
          <PanelLeft :size="19" aria-hidden="true" /><span class="admin-nav-text">{{ compacto ? 'Expandir menú' : 'Colapsar menú' }}</span>
        </button>
      </aside>
      <div class="admin-workspace">
        <header class="admin-top">
          <div class="admin-top-leading">
            <button class="editor-icon admin-mobile-menu" type="button" aria-label="Abrir menú" @click="menu?.showModal()"><Menu :size="21" aria-hidden="true" /></button>
            <nav class="admin-breadcrumb" aria-label="Ubicación en el panel">
              <ol><li>Panel</li><li><ChevronRight :size="14" aria-hidden="true" /><span :aria-current="editor ? undefined : 'page'">{{ titulo }}</span></li>
                <li v-if="editor"><ChevronRight :size="14" aria-hidden="true" /><span aria-current="page">{{ editar ? 'Editar' : 'Nuevo' }}</span></li></ol>
            </nav>
          </div>
          <div class="admin-account">
            <span class="admin-avatar" aria-hidden="true"><UserRound :size="16" /></span>
            <span class="admin-account-name">{{ usuario || 'Sesión activa' }}</span>
            <button class="editor-icon" type="button" aria-label="Cerrar sesión" title="Cerrar sesión" :disabled="editor || trabajando" @click="salir"><LogOut :size="17" aria-hidden="true" /></button>
          </div>
        </header>

        <main class="admin-main">
          <div class="admin-heading">
            <div>
              <h1 ref="encabezado" tabindex="-1">{{ editor ? editar ? 'Editar ' + editar.nombre : guia?.crear : titulo }}</h1>
              <p v-if="!editor" class="admin-intro">{{ guia?.descripcion ?? 'Revisa las solicitudes de clientes y registra su seguimiento.' }}</p>
            </div>
            <button v-if="guia && !editor" class="button button-primary" type="button" :disabled="trabajando" @click="abrirEditor()"><Plus :size="17" aria-hidden="true" /> {{ guia.crear }}</button>
          </div>
          <p v-if="error && !cotizacion" class="field-error" role="alert">{{ error }}</p>
          <p v-if="aviso" class="admin-notice" role="status"><Check :size="18" aria-hidden="true" /> {{ aviso }}</p>

          <ContenidoEditor v-if="editor && tipoContenido" :key="editar?.id ?? tipoContenido"
            :tipo="tipoContenido" :registro="editar" @guardar="guardado" @cerrar="cerrarEditor" />

          <section v-else class="admin-list" :aria-label="titulo" :aria-busy="cargando">
            <div class="admin-toolbar">
              <label class="admin-search"><span class="sr-only">Buscar en esta página</span>
                <Search :size="17" aria-hidden="true" /><input v-model="busqueda" type="search" placeholder="Buscar en esta página">
              </label>
              <label class="admin-filter"><span class="sr-only">Filtrar por estado</span>
                <select v-if="!tipoContenido" v-model="estado" @change="cambiarPagina(1)">
                  <option value="">Todos los estados</option>
                  <option v-for="(label, key) in estados" :key="key" :value="key">{{ label }}</option>
                </select>
                <select v-else v-model="estadoContenido">
                  <option value="">Todos los estados</option>
                  <option v-for="label in etiquetasContenido" :key="label">{{ label }}</option>
                </select>
              </label>
              <span v-if="!tipoContenido" class="admin-toolbar-meta">{{ nuevas }} {{ nuevas === 1 ? 'solicitud nueva' : 'solicitudes nuevas' }}</span>
            </div>

            <p v-if="cargando" class="admin-empty" role="status">Cargando {{ titulo.toLocaleLowerCase('es-PE') }}…</p>
            <template v-else-if="!error">
              <table v-if="!tipoContenido && cotizacionesVisibles.length" class="admin-table">
                <thead><tr><th scope="col">Cliente</th><th scope="col">Estado</th><th scope="col">Recibida</th></tr></thead>
                <tbody>
                  <tr v-for="item in cotizacionesVisibles" :key="item.id">
                    <th scope="row" class="admin-cell-name">
                      <button type="button" class="admin-record-name" :id="'admin-quote-' + item.id" @click="abrirCotizacion(item)">
                        {{ item.nombre }}<ChevronRight :size="15" aria-hidden="true" />
                      </button>
                      <small>{{ item.referencia || intereses[item.interes] || item.interes }}</small>
                    </th>
                    <td><span class="admin-label" :data-estado="estados[item.estado]">{{ estados[item.estado] }}</span></td>
                    <td class="admin-cell-date"><time :datetime="item.createdAt">{{ fecha.format(new Date(item.createdAt)) }}</time></td>
                  </tr>
                </tbody>
              </table>
              <table v-else-if="tipoContenido && contenidosVisibles.length" class="admin-table">
                <thead><tr><th scope="col">Nombre</th><th scope="col">Estado</th><th scope="col" class="admin-cell-actions">Acciones</th></tr></thead>
                <tbody>
                  <tr v-for="item in contenidosVisibles" :key="item.id">
                    <th scope="row" class="admin-cell-name">
                      <div class="admin-record-identity">
                        <div class="admin-row-image">
                          <MedioVista v-if="portada(item)" :archivo="portada(item)!" decorativo />
                          <ImageIcon v-else :size="19" aria-hidden="true" />
                        </div>
                        <div><strong>{{ item.nombre }}</strong><small v-if="tipoContenido !== 'productos'">{{ item.slug }}</small></div>
                      </div>
                    </th>
                    <td><span class="admin-label" :data-estado="etiqueta(item)">{{ etiqueta(item) }}</span></td>
                    <td class="admin-cell-actions">
                      <div class="admin-actions">
                        <button class="button button-outline" type="button" :disabled="trabajando" @click="abrirEditor(item)">Editar</button>
                        <button v-if="!item.visible || item.tieneCambios" class="button button-primary" type="button" :disabled="trabajando" @click="publicar(item)">{{ item.visible ? 'Publicar cambios' : 'Publicar' }}</button>
                        <button v-if="!item.archivado" class="button admin-button-quiet" type="button" :disabled="trabajando" @click="archivar(item)">{{ item.visible ? 'Retirar de la web' : 'Archivar' }}</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-else class="admin-empty">
                <component :is="tipoContenido ? Package : ClipboardList" :size="23" aria-hidden="true" />
                <h2>{{ busqueda || estado || estadoContenido ? 'Sin resultados' : 'Aún no hay registros' }}</h2>
                <p>{{ busqueda || estado || estadoContenido ? 'Prueba con otra búsqueda o ajusta el filtro.' : guia?.vacio ?? 'Las solicitudes del formulario aparecerán aquí.' }}</p>
              </div>
            </template>
            <div v-else class="admin-empty"><button class="button button-outline" type="button" @click="refrescar">Volver a intentar</button></div>

            <nav v-if="totalPaginas > 1" aria-label="Paginación" class="admin-pagination">
              <span>Página {{ pagina }} de {{ totalPaginas }}</span>
              <div class="admin-actions">
                <button class="button button-outline" type="button" :disabled="pagina <= 1 || cargando" @click="cambiarPagina(pagina - 1)">Anterior</button>
                <button class="button button-outline" type="button" :disabled="pagina >= totalPaginas || cargando" @click="cambiarPagina(pagina + 1)">Siguiente</button>
              </div>
            </nav>
          </section>
        </main>
      </div>

      <dialog ref="menu" class="admin-drawer" aria-label="Menú de administración">
        <div class="admin-drawer-title">
          <img src="/images/logo/logo-horizontal-192.webp" width="192" height="82" alt="Machu Picchu Wood">
          <form method="dialog"><button class="editor-icon" aria-label="Cerrar menú" autofocus><X :size="19" aria-hidden="true" /></button></form>
        </div>
        <PanelNavegacion :activa="seccion" :nuevas="nuevas" :bloqueado="editor || trabajando" @seleccionar="seleccionar" />
      </dialog>

      <dialog ref="detalle" class="admin-dialog admin-quote-dialog" aria-labelledby="admin-quote-title" @close="cerrarCotizacion">
        <template v-if="cotizacion">
          <header class="admin-dialog-heading">
            <div><h2 id="admin-quote-title">{{ cotizacion.nombre }}</h2>
              <span class="admin-label" :data-estado="estados[cotizacion.estado]">{{ estados[cotizacion.estado] }}</span></div>
            <form method="dialog"><button class="editor-icon" aria-label="Cerrar detalle" autofocus><X :size="19" aria-hidden="true" /></button></form>
          </header>
          <div class="admin-dialog-body">
            <dl class="admin-detail-grid">
              <div><dt>Recibida</dt><dd>{{ fecha.format(new Date(cotizacion.createdAt)) }}</dd></div>
              <div><dt>Correo</dt><dd><a :href="'mailto:' + cotizacion.email">{{ cotizacion.email }}</a></dd></div>
              <div><dt>Teléfono</dt><dd><a :href="'tel:' + cotizacion.telefono">{{ cotizacion.telefono }}</a></dd></div>
              <div><dt>Ubicación</dt><dd>{{ cotizacion.region }}, {{ cotizacion.pais }}</dd></div>
              <div v-if="cotizacion.empresa"><dt>Empresa</dt><dd>{{ cotizacion.empresa }}</dd></div>
              <div><dt>Interés</dt><dd>{{ intereses[cotizacion.interes] ?? cotizacion.interes }}</dd></div>
              <div v-if="cotizacion.referencia"><dt>Referencia</dt><dd>{{ cotizacion.referencia }}</dd></div>
              <div v-if="cotizacion.revisadaAt"><dt>Revisada el</dt><dd>{{ fecha.format(new Date(cotizacion.revisadaAt)) }}</dd></div>
              <div v-if="cotizacion.contactadaAt"><dt>Contactada el</dt><dd>{{ fecha.format(new Date(cotizacion.contactadaAt)) }}</dd></div>
            </dl>
            <h3>Qué solicita</h3>
            <p class="admin-message">{{ cotizacion.mensaje }}</p>
            <p v-if="error" class="field-error" role="alert">{{ error }}</p>
            <p v-if="aviso" class="admin-notice" role="status">{{ aviso }}</p>
          </div>
          <footer v-if="cotizacion.estado !== 'contactada'" class="admin-dialog-footer admin-actions">
            <button v-if="cotizacion.estado === 'nueva'" class="button button-outline" type="button" :disabled="trabajando" @click="cambiarEstado('revisada')">Marcar como revisada</button>
            <button class="button button-primary" type="button" :disabled="trabajando" @click="cambiarEstado('contactada')">Marcar como contactada</button>
          </footer>
        </template>
      </dialog>
      <PanelConfirmacion ref="confirmacion" />
    </div>
  </div>
</template>
