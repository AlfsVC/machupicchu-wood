import { contact } from '~/data/contact'
import { siteOrigin } from '~/data/navigation'

export function usePageMeta(label: string, description: string, path: string, image = '/images/operaciones/banner-forestal.webp') {
  const title = path === '/' ? contact.company : `${label} | Machu Picchu Wood`
  const url = siteOrigin + path
  useSeoMeta({
    title, description, ogTitle: title, ogDescription: description, ogUrl: url,
    ogImage: siteOrigin + image, ogType: 'website', ogLocale: 'es_PE',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
