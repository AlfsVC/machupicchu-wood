<script setup lang="ts">
import { Check, ChevronDown } from '@lucide/vue'
import { contact } from '~/data/contact'
import { fields, interests, quotationUrl, validateQuotation } from '~/utils/quotation'
import type { Quotation, QuotationField } from '~/utils/quotation'

const props = defineProps<{ service?: string; referencia?: string; detalle?: string }>()
const gestion = useRuntimeConfig().public.gestionContenido
const enviando = ref(false)
const envioError = ref('')
const recibida = ref(false)
const confirmacion = ref<HTMLElement>()
let envioId = ''
let datosEnvio = ''
const form = ref<HTMLFormElement>()
const ready = useInteractive()
const input = reactive<Quotation>({
  pais: '', region: '', nombre: '', empresa: '', email: '', telefono: '', interes: '', mensaje: '',
})
const submitted = ref(false)
const errors = computed(() => submitted.value ? validateQuotation(input) : {})
const fieldErrors = computed(() => fields.filter(key => Boolean(errors.value[key])))
let suggestedInterest = ''
let suggestedRequest = ''

function prefillService(service?: string) {
  const interest = service ? 'servicios' : props.referencia ? 'productos' : ''
  const request = service ? `Servicio solicitado: ${service}.\n` : props.referencia ? `Consulta por ${props.referencia}.\n${props.detalle ?? ''}` : ''
  if (!input.interes || input.interes === suggestedInterest) input.interes = interest
  if (!input.mensaje || input.mensaje === suggestedRequest) input.mensaje = request
  suggestedInterest = interest
  suggestedRequest = request
}

onMounted(() => prefillService(props.service))
watch(() => [props.service, props.referencia, props.detalle], () => prefillService(props.service))

const inputs = [
  { name: 'pais', label: 'País', placeholder: 'Ej. Perú', type: 'text', autocomplete: 'country-name', max: 100 },
  { name: 'region', label: 'Región, estado o departamento', placeholder: 'Ej. Junín', type: 'text', autocomplete: 'address-level1', max: 150 },
  { name: 'nombre', label: 'Nombre completo', placeholder: 'Nombres y apellidos', type: 'text', autocomplete: 'name', max: 150 },
  { name: 'empresa', label: 'Empresa', placeholder: 'Nombre de tu empresa', type: 'text', autocomplete: 'organization', max: 150 },
  { name: 'email', label: 'Correo electrónico', placeholder: 'nombre@ejemplo.com', type: 'email', autocomplete: 'email', max: 254 },
  { name: 'telefono', label: 'Teléfono', placeholder: '+51 999 999 999', type: 'tel', autocomplete: 'tel', max: 40, ayuda: 'Si escribes desde otro país, incluye el código internacional.' },
] as const satisfies ReadonlyArray<{
  name: QuotationField; label: string; placeholder: string; type: string; autocomplete: string; max: number; ayuda?: string
}>

async function submit() {
  if (enviando.value) return
  submitted.value = true
  const firstError = fieldErrors.value[0]
  if (firstError) {
    await nextTick()
    const field = form.value?.elements.namedItem(firstError)
    if (field instanceof HTMLElement) {
      field.focus({ preventScroll: true })
      field.closest('.form-field')?.scrollIntoView({ block: 'center' })
    }
    return
  }
  if (!gestion) {
    window.location.assign(quotationUrl(input))
    return
  }

  const solicitud = { ...input, referencia: (props.referencia || props.service)?.slice(0, 180) }
  const datos = JSON.stringify(solicitud)
  if (!envioId || datosEnvio !== datos) {
    envioId = globalThis.crypto.randomUUID()
    datosEnvio = datos
  }

  enviando.value = true
  envioError.value = ''
  try {
    await $fetch('/api/web/cotizacion', { method: 'POST', body: { ...solicitud, envioId } })
    recibida.value = true
    await nextTick()
    confirmacion.value?.focus()
  } catch {
    envioError.value = 'No pudimos confirmar el envío. Tus datos siguen en el formulario. Pulsa Enviar solicitud para reintentar.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section id="cotizacion" class="quotation-card" aria-labelledby="quotation-title" tabindex="-1">
    <h2 id="quotation-title">Solicita una cotización</h2>
    <p v-if="!recibida" class="muted">Los campos con asterisco son obligatorios.</p>
    <div v-if="recibida" class="quote-success">
      <Check :size="22" aria-hidden="true" />
      <div>
        <h3 ref="confirmacion" tabindex="-1">Recibimos tu solicitud.</h3>
        <p>El equipo te responderá usando el correo o el teléfono que registraste.</p>
        <a class="button button-outline" :href="quotationUrl(input)" target="_blank" rel="noopener noreferrer">Continuar en WhatsApp</a>
      </div>
    </div>
    <form v-else ref="form" class="quotation-form" novalidate @submit.prevent="submit">
      <p v-if="fieldErrors.length" class="form-summary" role="alert">Revisa los campos marcados antes de continuar.</p>
      <fieldset class="form-grid" :disabled="!ready || enviando" aria-label="Datos de la cotización">
        <div v-for="field in inputs" :key="field.name" class="form-field">
          <label :for="`cot-${field.name}`">
            {{ field.label }} <span v-if="field.name === 'empresa'" class="optional">(opcional)</span><span v-else aria-hidden="true">*</span>
          </label>
          <input :id="`cot-${field.name}`" v-model="input[field.name]" :name="field.name" :type="field.type"
            :autocomplete="field.autocomplete" :placeholder="field.placeholder" :maxlength="field.max"
            :required="field.name !== 'empresa'" :aria-invalid="errors[field.name] ? 'true' : undefined"
            :aria-describedby="errors[field.name] ? `error-${field.name}` : ('ayuda' in field ? `ayuda-${field.name}` : undefined)">
          <p v-if="errors[field.name]" :id="`error-${field.name}`" class="field-error">{{ errors[field.name] }}</p>
          <p v-else-if="'ayuda' in field" :id="`ayuda-${field.name}`" class="quote-field-help">{{ field.ayuda }}</p>
        </div>
        <div class="form-field full-field">
          <label for="cot-interes">Producto o servicio de interés <span aria-hidden="true">*</span></label>
          <div class="select-wrap">
            <select id="cot-interes" v-model="input.interes" name="interes" required
              :aria-invalid="errors.interes ? 'true' : undefined" :aria-describedby="errors.interes ? 'error-interes' : undefined">
              <option value="" disabled>Selecciona una opción</option>
              <option v-for="(name, key) in interests" :key="key" :value="key">{{ name }}</option>
            </select>
            <ChevronDown :size="16" aria-hidden="true" />
          </div>
          <p v-if="errors.interes" id="error-interes" class="field-error">{{ errors.interes }}</p>
        </div>
        <div class="form-field full-field">
          <label for="cot-mensaje">¿Qué necesitas cotizar? <span aria-hidden="true">*</span></label>
          <p id="ayuda-mensaje" class="quote-field-help quote-field-help--before">Incluye las cantidades, medidas o el lugar de entrega si ya los tienes.</p>
          <textarea id="cot-mensaje" v-model="input.mensaje" name="mensaje" rows="4" maxlength="4000" required
            placeholder="Ej. Necesito 20 tablas de 1 pulg. × 8 pulg. para entrega en Satipo."
            :aria-invalid="errors.mensaje ? 'true' : undefined" :aria-describedby="errors.mensaje ? 'ayuda-mensaje error-mensaje' : 'ayuda-mensaje'" />
          <p v-if="errors.mensaje" id="error-mensaje" class="field-error">{{ errors.mensaje }}</p>
        </div>
      </fieldset>
      <p v-if="envioError" class="form-summary" role="alert">{{ envioError }}</p>
      <div class="quotation-actions">
        <button class="button button-primary" type="submit" :disabled="!ready || enviando" aria-describedby="quotation-note">
          <WhatsAppIcon v-if="!gestion" class="whatsapp-small" /> {{ gestion ? (enviando ? 'Enviando…' : 'Enviar solicitud') : 'Continuar en WhatsApp' }}
        </button>
        <p id="quotation-note">{{ gestion ? 'Usaremos estos datos para responder a tu solicitud.' : `Revisa y confirma el envío en WhatsApp al ${contact.whatsapp[0].label}.` }}</p>
      </div>
    </form>
    <noscript>Activa JavaScript para preparar la cotización o usa los enlaces directos de WhatsApp.</noscript>
  </section>
</template>

<style scoped>
.quote-field-help { margin-top: .3rem; color: var(--muted); font-size: .84rem; line-height: 1.45; }
.quote-field-help--before { margin: 0 0 .4rem; }
.quote-success {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: .65rem;
  margin-top: 1.15rem;
  padding: .9rem 1rem;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--surface-sage);
  color: var(--forest);
}
.quote-success svg { margin-top: .15rem; }
.quote-success h3 { margin: 0 0 .3rem; }
.quote-success .button { margin-top: .85rem; }
</style>
