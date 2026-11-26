<script setup lang="ts">
import { ArrowDown, ArrowUpRight, BookOpen, Factory, PackageCheck, Truck } from '@lucide/vue'
import { contact, quotationPath } from '~/data/contact'
import { home } from '~/data/home'
import { siteOrigin } from '~/data/navigation'
import { media } from '~/utils/media'
import species from '~/data/species.json'

const hero = media('operaciones/banner-forestal.png')
const community = media('rsc/encuentro-comunidades.jpeg')
const workshop = media('nosotros/equipo-capacitacion-forestal.jpg')
const offerIcons = [PackageCheck, Factory, Truck, BookOpen]
const specimens = ['anacaspi', 'moena-rosada', 'nogal'].flatMap((slug) => {
  const item = species.find(entry => entry.slug === slug)
  return item ? [{ ...item, photo: media('catalogo/' + item.imagen) }] : []
})
const page = ref<HTMLElement>()
let revert: (() => void) | undefined

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const cover = page.value?.querySelector<HTMLImageElement>('.hero__photo img')
  if (cover) await cover.decode().catch(() => undefined)
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
  if (!page.value) return
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  const scope = page.value
  if (!scope) return

  gsap.registerPlugin(ScrollTrigger)
  const motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    if (window.scrollY < 40 && performance.now() < 1800) {
      gsap.from('[data-hero-enter]', {
        y: 22, opacity: .78, duration: .68, stagger: .09,
        ease: 'power2.out', clearProps: 'transform,opacity',
      })
      gsap.from('.hero__photo img', { scale: 1.045, duration: 1.3, ease: 'power2.out', clearProps: 'transform' })
    }

    for (const image of scope.querySelectorAll('[data-photo-reveal]')) {
      gsap.fromTo(image, { clipPath: 'inset(0 0 13% 0)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: .85, ease: 'power3.out', clearProps: 'clipPath',
        scrollTrigger: { trigger: image, start: 'top 92%', once: true },
      })
    }
    for (const group of scope.querySelectorAll('[data-section-reveal]')) {
      gsap.from(group, {
        y: 16, opacity: .85, duration: .55, ease: 'power2.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: group, start: 'top 93%', once: true },
      })
    }
  }, scope)
  revert = () => motion.revert()
})
onBeforeUnmount(() => revert?.())

usePageMeta('Inicio', 'Productos y servicios de madera desde Mazamari, Satipo. Explora el catálogo forestal de Machu Picchu Wood Perú.', '/')
useHead({
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: contact.company,
      url: siteOrigin + '/',
      logo: siteOrigin + '/images/logo/logo-horizontal.png',
      email: contact.emails[0],
      telephone: contact.whatsapp[0].label,
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.address,
        addressLocality: 'Mazamari, Satipo',
        addressRegion: 'Junín',
        addressCountry: 'PE',
      },
    }),
  }],
})
</script>

<template>
  <div ref="page" class="home">
    <section class="hero" aria-labelledby="home-title">
      <figure class="hero__photo">
        <picture>
          <source media="(max-width: 600px) and (orientation: portrait)" type="image/avif" srcset="/images/operaciones/banner-forestal-vertical.avif">
          <source media="(max-width: 600px) and (orientation: portrait)" srcset="/images/operaciones/banner-forestal-vertical.webp">
          <source media="(max-width: 880px)" type="image/avif" srcset="/images/operaciones/banner-forestal-800.avif">
          <source media="(max-width: 880px)" srcset="/images/operaciones/banner-forestal-800.webp">
          <source type="image/avif" srcset="/images/operaciones/banner-forestal.avif">
          <img v-bind="hero" fetchpriority="high" alt="Troncos de madera rolliza en una operación forestal">
        </picture>
      </figure>
      <div class="shell hero__inner">
        <div class="hero__copy">
          <p class="kicker" data-hero-enter>{{ home.category }}</p>
          <h1 id="home-title" data-hero-enter>{{ home.heading }} <em>{{ home.emphasis }}</em></h1>
          <p class="hero__lead" data-hero-enter>{{ home.intro }}</p>
          <div class="hero__actions" data-hero-enter>
            <NuxtLink to="/productos/" class="button button-light">Ver productos <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
            <NuxtLink :to="quotationPath" class="button button-outline">Solicitar cotización</NuxtLink>
          </div>
        </div>
        <div class="hero__index" data-hero-enter>
          <a href="#soluciones" class="hero__scroll"><ArrowDown :size="17" aria-hidden="true" /> Explorar</a>
          <p>{{ home.since }}</p>
          <p>{{ contact.location }}</p>
        </div>
      </div>
    </section>

    <section id="soluciones" class="home-offer__head" aria-labelledby="solutions-title">
      <div class="shell">
        <h2 id="solutions-title">Productos y servicios</h2>
        <ul class="home-links">
          <li v-for="(step, index) in home.links" :key="step.label">
            <NuxtLink :to="step.to">
              <component :is="offerIcons[index]" class="home-links__icon" :size="22" aria-hidden="true" />
              <div><strong>{{ step.label }}</strong><small>{{ step.description }}</small></div>
              <ArrowUpRight :size="16" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="home-offer section-space" aria-labelledby="home-company-title">
      <div class="shell">
        <div class="home-offer__body">
          <figure class="home-offer__photo photo-mat" data-photo-reveal>
            <img v-bind="workshop" alt="Equipo durante una actividad de capacitación forestal" loading="lazy">
            <figcaption>Capacitación del equipo en CITEforestal Pucallpa</figcaption>
          </figure>
          <div class="home-offer__copy" data-section-reveal>
            <h2 id="home-company-title">Operamos desde Mazamari, Satipo</h2>
            <p>{{ home.company }}</p>
            <NuxtLink class="text-link" to="/nosotros/">Conoce nuestra empresa <ArrowUpRight :size="17" aria-hidden="true" /></NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="home-material section-space" aria-labelledby="material-title">
      <div class="shell">
        <div class="home-material__head" data-section-reveal>
          <div><p class="kicker">Catálogo forestal</p><h2 id="material-title">Especies maderables</h2></div>
          <NuxtLink class="text-link" to="/catalogo/">Ver las {{ species.length }} especies <ArrowUpRight :size="17" aria-hidden="true" /></NuxtLink>
        </div>
        <ul class="home-material__grid">
          <li v-for="item in specimens" :key="item.slug">
            <NuxtLink :to="`/catalogo/${item.slug}/`" class="specimen">
              <div class="specimen__image" :data-species="item.slug">
                <img v-bind="item.photo" sizes="(max-width: 600px) 92vw, 31vw"
                  alt="" loading="lazy">
              </div>
              <div class="specimen__label">
                <span><span class="sr-only">Ver ficha de </span><strong>{{ item.nombre }}</strong><em>{{ item.cardScientific }}</em></span>
                <ArrowUpRight :size="19" aria-hidden="true" />
              </div>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="home-territory" aria-labelledby="territory-title">
      <figure class="home-territory__photo photo-mat" data-photo-reveal>
        <img v-bind="community" :srcset="`/images/rsc/encuentro-comunidades-768.webp 768w, ${community.src} 1280w`"
          sizes="(max-width: 768px) 100vw, 57vw" alt="Encuentro con representantes de comunidades nativas" loading="lazy">
      </figure>
      <div class="home-territory__copy" data-section-reveal>
        <p class="kicker">Responsabilidad social</p>
        <h2 id="territory-title">{{ home.responsibility.heading }}</h2>
        <p>{{ home.responsibility.body }}</p>
        <NuxtLink class="button button-outline" to="/responsabilidad-social/">Conoce nuestro compromiso social <ArrowUpRight :size="17" aria-hidden="true" /></NuxtLink>
      </div>
    </section>
  </div>
</template>
