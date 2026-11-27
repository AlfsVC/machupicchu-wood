import { createError, deleteCookie, getCookie, getRequestHeader, getRequestURL, getRouterParam, proxyRequest, readBody, setCookie } from 'h3'

const cookie = 'wood_panel'
const contenidos = /^(?:productos|especies|actividades-sociales)(?:\/publicados(?:\/[a-z0-9-]+)?|\/[a-f0-9-]{36}(?:\/publicar)?)?$/i
const categoriasProducto = /^categorias-producto(?:\/[a-z0-9-]{1,30})?$/i
const medios = /^medios(?:\/[a-f0-9-]{36}(?:\/vista)?)?$/i
const cotizacion = /^cotizacion(?:\/(?:nuevas|[a-f0-9-]{36}))?$/i

export default defineEventHandler(async (event) => {
  const ruta = getRouterParam(event, 'ruta') ?? ''
  const method = event.method
  const url = getRequestURL(event)
  const backend = useRuntimeConfig(event).backendUrl.replace(/\/+$/, '')
  const seguro = url.protocol === 'https:'
  const origen = getRequestHeader(event, 'origin')

  if (method !== 'GET' && method !== 'HEAD' && origen !== url.origin) {
    throw createError({ statusCode: 403, statusMessage: 'Origen no permitido' })
  }

  if (ruta === 'sesion' && method === 'POST') {
    const body = await readBody<{ correo: string; clave: string }>(event)
    const result = await $fetch<{ data: { access_token: string; nombre_completo: string } }>(backend + '/login', {
      method: 'POST',
      body: { correo: body.correo, clave: body.clave },
    }).catch((error: { statusCode?: number }) => {
      if (error.statusCode === 401 || error.statusCode === 400) {
        throw createError({ statusCode: 401, statusMessage: 'Credenciales incorrectas' })
      }
      throw createError({ statusCode: 502, statusMessage: 'El servicio de acceso no está disponible' })
    })
    setCookie(event, cookie, result.data.access_token, { httpOnly: true, secure: seguro, sameSite: 'strict', path: '/api/web', maxAge: 172800 })
    return { data: { nombre: result.data.nombre_completo } }
  }

  if (ruta === 'sesion' && method === 'DELETE') {
    deleteCookie(event, cookie, { httpOnly: true, secure: seguro, sameSite: 'strict', path: '/api/web' })
    return { data: null }
  }

  if (![contenidos, categoriasProducto, medios, cotizacion].some(regla => regla.test(ruta))) {
    throw createError({ statusCode: 404, statusMessage: 'Ruta no encontrada' })
  }

  const token = getCookie(event, cookie)
  const target = backend + '/' + ruta + url.search
  return proxyRequest(event, target, {
    headers: {
      authorization: token ? `Bearer ${token}` : '',
      cookie: '',
    },
  })
})
