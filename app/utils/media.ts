import assets from '~/data/assets.json'

type SiteAsset = { src: string; width?: number; height?: number; srcset?: string }
const assetMap: Record<string, SiteAsset> = assets

export function media(key: string) {
  const asset = assetMap[key]
  if (!asset) throw new Error(`Recurso desconocido: ${key}`)
  return asset
}

export function searchable(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}
