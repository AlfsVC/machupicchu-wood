import type { Respuesta } from '~/types/gestion'

export async function useContenidoPublicado<T>(ruta: string, inicial: T) {
  if (!useRuntimeConfig().public.gestionContenido) return inicial
  const { data, error } = await useFetch<Respuesta<T>>('/api/web/' + ruta)
  if (error.value) {
    if (error.value.statusCode === 404) throw createError({ statusCode: 404, statusMessage: 'Contenido no encontrado', fatal: true })
    throw createError({ statusCode: 503, statusMessage: 'El contenido no está disponible por el momento', fatal: true })
  }
  return data.value?.data ?? inicial
}
