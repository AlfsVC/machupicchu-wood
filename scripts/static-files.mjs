import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { navigation, pagePaths, siteOrigin } from '../app/data/navigation.ts'

const output = '.output/public'
const species = JSON.parse(await readFile(new URL('../app/data/species.json', import.meta.url), 'utf8'))
const routes = pagePaths(species)

for (const route of routes) {
  await readFile(join(output, route, 'index.html'))
}

const sitemap = routes.map(route => `  <url><loc>${siteOrigin}${route}</loc></url>`).join('\n')
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`)

for (const page of navigation) {
  for (const alias of page.legacy) {
    const target = join(output, alias)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, `<!DOCTYPE html>
<html lang="es-PE"><head><meta charset="utf-8"><title>${page.label} | Machu Picchu Wood</title>
<link rel="canonical" href="${siteOrigin}${page.path}"><meta http-equiv="refresh" content="0; url=${page.path}">
</head><body><a href="${page.path}">Ir a ${page.label}</a></body></html>\n`)
  }
}
