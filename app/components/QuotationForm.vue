<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import { contact } from '~/data/contact'
import { fields, interests, quotationUrl, validateQuotation } from '~/utils/quotation'
import type { Quotation, QuotationField } from '~/utils/quotation'

const props = defineProps<{ service?: string }>()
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
  const interest = service ? 'servicios' : ''
  const request = service ? `Servicio solicitado: ${service}.\n` : ''
  if (!input.interes || input.interes === suggestedInterest) input.interes = interest
  if (!input.mensaje || input.mensaje === suggestedRequest) input.mensaje = request
  suggestedInterest = interest
  suggestedRequest = request
}

onMounted(() => prefillService(props.service))
watch(() => props.service, prefillService)

const inputs = [
  { name: 'pais', label: 'País', placeholder: 'Ej. Perú', type: 'text', autocomplete: 'country-name', max: 100 },
  { name: 'region', label: 'Estado / Región / Departamento', placeholder: 'Ej. Junín', type: 'text', autocomplete: 'address-level1', max: 150 },
  { name: 'nombre', label: 'Nombre completo', placeholder: 'Tu nombre', type: 'text', autocomplete: 'name' },
  { name: 'empresa', label: 'Empresa', placeholder: 'Nombre de tu empresa', type: 'text', autocomplete: 'organization' },
  { name: 'email', label: 'Correo electrónico', placeholder: 'correo@empresa.com', type: 'email', autocomplete: 'email' },
  { name: 'telefono', label: 'Teléfono', placeholder: '+51 999 999 999', type: 'tel', autocomplete: 'tel' },
] as const satisfies ReadonlyArray<{
  name: QuotationField; label: string; placeholder: string; type: string; autocomplete: string; max?: number
}>

async function submit() {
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
  window.location.assign(quotationUrl(input))
}
</script>

<template>
  <section id="cotizacion" class="quotation-card" aria-labelledby="quotation-title" tabindex="-1">
    <h2 id="quotation-title">Solicita una cotización</h2>
    <p class="muted">Completa tus datos y cuéntanos qué necesitas.</p>
    <form ref="form" class="quotation-form" novalidate @submit.prevent="submit">
      <p v-if="fieldErrors.length" class="form-summary" role="alert">Revisa los campos marcados antes de continuar.</p>
      <fieldset class="form-grid" :disabled="!ready" aria-label="Datos de la cotización">
        <div v-for="field in inputs" :key="field.name" class="form-field">
          <label :for="`cot-${field.name}`">
            {{ field.label }} <span v-if="field.name === 'empresa'" class="optional">(opcional)</span><span v-else aria-hidden="true">*</span>
          </label>
          <input :id="`cot-${field.name}`" v-model="input[field.name]" :name="field.name" :type="field.type"
            :autocomplete="field.autocomplete" :placeholder="field.placeholder" :maxlength="'max' in field ? field.max : undefined"
            :required="field.name !== 'empresa'" :aria-invalid="errors[field.name] ? 'true' : undefined"
            :aria-describedby="errors[field.name] ? `error-${field.name}` : undefined">
          <p v-if="errors[field.name]" :id="`error-${field.name}`" class="field-error">{{ errors[field.name] }}</p>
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
          <label for="cot-mensaje">Cuéntanos sobre tu requerimiento <span aria-hidden="true">*</span></label>
          <textarea id="cot-mensaje" v-model="input.mensaje" name="mensaje" rows="4" required
            placeholder="Describe el producto, las cantidades o los detalles de tu proyecto…"
            :aria-invalid="errors.mensaje ? 'true' : undefined" :aria-describedby="errors.mensaje ? 'error-mensaje' : undefined" />
          <p v-if="errors.mensaje" id="error-mensaje" class="field-error">{{ errors.mensaje }}</p>
        </div>
      </fieldset>
      <div class="quotation-actions">
        <button class="button button-primary" type="submit" :disabled="!ready" aria-describedby="quotation-note">
          <WhatsAppIcon class="whatsapp-small" /> Continuar en WhatsApp
        </button>
        <p id="quotation-note">Revisa y confirma el envío en WhatsApp al {{ contact.whatsapp[0].label }}.</p>
      </div>
    </form>
    <noscript>Activa JavaScript para preparar la cotización o usa los enlaces directos de WhatsApp.</noscript>
  </section>
</template>
