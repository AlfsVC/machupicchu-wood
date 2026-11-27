<script setup lang="ts">
import { ArrowUpRight, CalendarClock, Mail, MapPin } from '@lucide/vue'
import { contact, whatsappUrl } from '~/data/contact'
import services from '~/data/services.json'

const route = useRoute()
const referencia = computed(() => [route.query.producto, route.query.especie].find(entrada => typeof entrada === 'string') as string | undefined)
const detalle = computed(() => typeof route.query.detalle === 'string' ? route.query.detalle.slice(0, 500) : undefined)
const quotationService = computed(() => services.items.find(service => service.id === route.query.servicio)?.title)
const mapSlot = ref<HTMLElement>()
const showMap = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!mapSlot.value) return
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    showMap.value = true
    observer?.disconnect()
  }, { rootMargin: '160px' })
  observer.observe(mapSlot.value)
})
onBeforeUnmount(() => observer?.disconnect())

usePageMeta('Contacto', 'Consulta por productos y servicios de madera de Machu Picchu Wood Perú. Cotización vía WhatsApp.', '/contacto/')
</script>

<template>
  <div class="contact-page">
    <header class="page-intro shell">
      <p class="kicker">Contacto</p>
      <h1>Hablemos de tu proyecto</h1>
      <p>Cuéntanos qué producto o servicio de madera necesitas.</p>
    </header>
    <div class="shell contact-grid">
      <QuotationForm :service="quotationService" :referencia="referencia" :detalle="detalle" />
      <aside class="contact-info" aria-labelledby="contact-title">
        <h2 id="contact-title">Contacto directo</h2>
        <div class="contact-detail contact-detail--whatsapp">
          <WhatsAppIcon class="whatsapp-small" />
          <div><h3>WhatsApp</h3><a v-for="item in contact.whatsapp" :key="item.number" :href="whatsappUrl(item.number)">{{ item.label }}</a></div>
        </div>
        <div class="contact-detail">
          <MapPin :size="19" aria-hidden="true" />
          <div><h3>Ubicación</h3><p>{{ contact.location }}</p><p>{{ contact.address }}</p></div>
        </div>
        <div class="contact-detail">
          <Mail :size="19" aria-hidden="true" />
          <div><h3>Correos electrónicos</h3><a v-for="email in contact.emails" :key="email" :href="`mailto:${email}`">{{ email }}</a></div>
        </div>
        <div class="contact-detail">
          <CalendarClock :size="19" aria-hidden="true" />
          <div><h3>Horario de atención</h3><p v-for="slot in contact.hours" :key="slot">{{ slot }}</p></div>
        </div>
        <section class="map-section" aria-labelledby="map-title">
          <h2 id="map-title">Ubicación del aserradero</h2>
          <a class="text-link" :href="contact.map">Ver ubicación en Google Maps <ArrowUpRight :size="17" aria-hidden="true" /></a>
          <div ref="mapSlot" class="map-slot">
            <iframe v-if="showMap" :src="contact.mapEmbed" title="Ubicación de Aserradero Machupicchu"
              referrerpolicy="no-referrer-when-downgrade" allowfullscreen />
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
