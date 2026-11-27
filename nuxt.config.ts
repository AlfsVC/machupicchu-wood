import tailwindcss from '@tailwindcss/vite'
import species from './app/data/species.json' with { type: 'json' }
import { pagePaths } from './app/data/navigation.ts'

const sitioEstatico = process.argv.includes('generate')

export default defineNuxtConfig({
  devServer: { port: 3001 },
  runtimeConfig: { backendUrl: 'http://127.0.0.1:3000/api', public: { gestionContenido: !sitioEstatico } },
  compatibilityDate: '2026-11-25',
  devtools: { enabled: false },
  experimental: { defaults: { nuxtLink: { prefetchOn: { visibility: false, interaction: true } } } },
  css: ['~/assets/css/theme.css'],
  vite: { plugins: [tailwindcss()] },
  routeRules: sitioEstatico ? { '/admin': { prerender: false } } : {},
  nitro: sitioEstatico ? { prerender: { routes: pagePaths(species), crawlLinks: false, failOnError: true } } : {},
  app: {
    head: {
      htmlAttrs: { lang: 'es-PE' },
      link: [{ rel: 'icon', type: 'image/png', sizes: '64x64', href: '/images/logo/favicon-64.png' }],
    },
  },
})
