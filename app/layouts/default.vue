<script setup lang="ts">
import { ArrowUpRight, Menu, X, MapPin } from '@lucide/vue'
import { contact, quotationPath, whatsappUrl } from '~/data/contact'
import { navigation } from '~/data/navigation'

const route = useRoute()
const ready = useInteractive()
const menu = ref(false)
const panel = ref(false)
const menuToggle = ref<HTMLButtonElement>()
const panelToggle = ref<HTMLButtonElement>()
const logo = {
  src: '/images/logo/logo-horizontal-420.webp',
  srcset: '/images/logo/logo-horizontal-192.webp 192w, /images/logo/logo-horizontal-320.webp 320w, /images/logo/logo-horizontal-420.webp 420w',
  sizes: '(min-width: 68rem) 168px, 136px',
  width: 420,
  height: 180,
}
const contactPage = computed(() => route.path.startsWith('/contacto'))
const currentPath = computed(() => route.path.replace(/\/$/, '') + '/')
const isCurrentSection = (path: string) => path === '/' ? currentPath.value === '/' : currentPath.value.startsWith(path)
const generalMessage = 'Hola, deseo solicitar una cotización de sus productos de madera.'

useHead({
  noscript: [{
    innerHTML: '<style>@media(width < 68rem){html{scroll-padding-top:1rem}.menu-toggle{display:none}.site-frame .site-header{position:relative}.site-header__row{align-items:flex-start;flex-direction:column;gap:0}.site-nav{display:flex;position:static;flex-wrap:wrap;gap:.45rem;width:100%;max-height:none;padding:0 0 1rem;border:0}.site-nav > a:not(.site-quote){border:0}}</style>',
  }],
})

watch(() => route.fullPath, async () => {
  const moveFocus = menu.value && document.activeElement?.closest('#site-nav')
  menu.value = false
  panel.value = false
  if (!moveFocus) return
  await nextTick()
  const target = route.hash === '#cotizacion' ? 'cotizacion' : 'main-content'
  document.getElementById(target)?.focus({ preventScroll: true })
})

function toggleMenu() {
  menu.value = !menu.value
  if (menu.value) panel.value = false
}

function toggleCommercialPanel() {
  panel.value = !panel.value
  if (panel.value) menu.value = false
}

function closeCurrentLink(event: MouseEvent) {
  const link = event.currentTarget
  if (!menu.value || !(link instanceof HTMLAnchorElement) || link.href !== window.location.href) return
  menu.value = false
  menuToggle.value?.focus()
}

function escapePanels() {
  if (panel.value) {
    panel.value = false
    panelToggle.value?.focus()
  } else if (menu.value) {
    menu.value = false
    menuToggle.value?.focus()
  }
}
</script>

<template>
  <div class="site-frame" :class="{ 'site-frame--home': route.path === '/' }" @keydown.esc="escapePanels">
    <a class="skip-link" href="#main-content">Saltar al contenido</a>
    <header class="site-header">
      <div class="shell site-header__row">
        <NuxtLink to="/" class="brandmark" aria-label="Machu Picchu Wood, Inicio">
          <img v-bind="logo" alt="Machu Picchu Wood Perú S.A.C.">
        </NuxtLink>
        <button ref="menuToggle" class="menu-toggle icon-button" type="button" aria-controls="site-nav"
          :aria-expanded="menu" :aria-label="menu ? 'Cerrar menú' : 'Abrir menú'" :disabled="!ready" @click="toggleMenu">
          <X v-if="menu" aria-hidden="true" /><Menu v-else aria-hidden="true" />
        </button>
        <nav id="site-nav" class="site-nav" :class="{ 'is-open': menu }" aria-label="Navegación principal">
          <NuxtLink v-for="item in navigation" :key="item.path" :to="item.path"
            :class="{ 'is-current': isCurrentSection(item.path) }"
            :aria-current="currentPath === item.path ? 'page' : isCurrentSection(item.path) ? 'location' : undefined"
            @click="closeCurrentLink">{{ item.label }}</NuxtLink>
          <NuxtLink :to="quotationPath" aria-current-value="false" class="button button-primary site-quote" @click="closeCurrentLink">
            Cotizar <ArrowUpRight class="site-quote__icon hidden" :size="16" aria-hidden="true" />
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main id="main-content" tabindex="-1"><slot /></main>

    <div v-if="!contactPage" class="commercial-widget">
      <button ref="panelToggle" class="icon-button commercial-toggle" type="button" :aria-expanded="panel"
        aria-controls="commercial-panel" :aria-label="panel ? 'Cerrar atención comercial por WhatsApp' : 'Abrir atención comercial por WhatsApp'" :disabled="!ready"
        @click="toggleCommercialPanel">
        <X v-if="panel" :size="22" aria-hidden="true" /><WhatsAppIcon v-else />
        <span class="commercial-toggle__label">WhatsApp</span>
      </button>
      <aside v-show="panel" id="commercial-panel" class="commercial-panel" aria-label="Atención comercial">
        <strong>Atención comercial</strong>
        <p>Consulta por nuestros productos y servicios.</p>
        <a v-for="item in contact.whatsapp" :key="item.number" :href="whatsappUrl(item.number, generalMessage)">
          WhatsApp {{ item.label }}
        </a>
      </aside>
    </div>

    <footer class="site-footer">
      <div v-if="!contactPage" class="shell footer-invitation">
        <h2>Hablemos de tu proyecto</h2>
        <NuxtLink :to="quotationPath" class="button button-light">Solicitar cotización <ArrowUpRight :size="17" aria-hidden="true" /></NuxtLink>
      </div>
      <div class="shell footer-grid">
        <div>
          <NuxtLink to="/" class="footer-brand">{{ contact.company }}</NuxtLink>
          <p>{{ contact.location }}</p>
          <a :href="contact.map" class="address-link"><MapPin :size="16" aria-hidden="true" />{{ contact.address }}</a>
        </div>
        <div>
          <h2>Correos electrónicos</h2>
          <a v-for="email in contact.emails" :key="email" :href="`mailto:${email}`">{{ email }}</a>
        </div>
        <div>
          <h2>WhatsApp</h2>
          <a v-for="item in contact.whatsapp" :key="item.number" :href="whatsappUrl(item.number)">{{ item.label }}</a>
        </div>
        <nav class="footer-nav" aria-label="Navegación del pie">
          <h2>Explorar el sitio</h2>
          <NuxtLink v-for="item in navigation" :key="item.path" :to="item.path">{{ item.label }}</NuxtLink>
        </nav>
      </div>
      <div class="shell footer-bottom">© 2026 {{ contact.company }}</div>
    </footer>

  </div>
</template>
