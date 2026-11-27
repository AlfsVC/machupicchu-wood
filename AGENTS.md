# Machu Picchu Wood Perú S.A.C.

Rediseño corporativo en español del sitio público de Machu Picchu Wood Perú S.A.C. El alcance es conservar la información, los activos autorizados y los recorridos comerciales actuales en una plataforma estática de mejor calidad visual, accesibilidad y rendimiento.

## Estado y autorización

- La fase 1 comprende auditoría, inventario, arquitectura, dirección artística, sistema de diseño y plan.
- La fase 2 está autorizada. Incluye la implementación del sitio estático y la verificación local de los flujos.
- La fase 3 conserva la dirección artística aprobada y limita los cambios a refinamiento y control de calidad. La publicación en producción requiere aprobación final.
- En la fase 4 se retiró la aprobación visual anterior. El rediseño en revisión comprende Inicio, cabecera, pie y componentes visuales globales. La extensión a las páginas internas y la publicación esperan aprobación explícita. [Revisión visual de fase 4](docs/phase-4-visual.md)
- El formulario conserva los ocho campos originales y valida en Vue y TypeScript. La consulta se prepara para el WhatsApp principal, +51 998 412 111, mediante `wa.me` y `encodeURIComponent`. El usuario revisa y confirma el envío dentro de WhatsApp.

## Gestión administrativa

La implementación local autorizada incorpora el panel privado en Nuxt y su conexión al backend NestJS de Machu Picchu Wood. El formulario guarda las solicitudes y ofrece WhatsApp como paso opcional en la versión con servidor. Se preserva el flujo original en la salida estática. El contenido gestionado se publica vía API, conservando componentes, activos y direcciones existentes. Consulta docs/panel.md para ejecutar esta modalidad.
## Stack y arquitectura

- Nuxt 4, Vue 3, TypeScript y Tailwind CSS 4 con el plugin de Vite. Gestionar dependencias con pnpm. Usar Lucide para iconos, GSAP para las animaciones justificadas y Playwright para QA funcional y visual.
- Generar HTML estático en `.output/public` con `pnpm generate`. El hosting sirve archivos estáticos sin Node.js en producción. Declarar explícitamente las rutas de las fichas y probar la salida directamente, incluyendo entradas profundas y 404.
- Seguir la estructura de Nuxt 4. Usar `app/pages`, `app/layouts`, `app/components`, `app/data` y `app/assets`. Mantener imágenes y documentos autorizados bajo `public`. Mantener las pruebas bajo `tests`.
- En la salida estática original, conservar el funcionamiento sin servidor. En la modalidad con panel usar los endpoints del backend NestJS y el servidor Nuxt para la sesión. Usar estado local de Vue para filtros, navegación y galerías. Evitar Pinia y dependencias de React, Next.js o shadcn/ui.

## Convenciones de código y contenido

- Separar datos, presentación y comportamiento. Tipar el contenido en TypeScript o JSON con tipos TypeScript. Usar Composition API y `<script setup lang="ts">` en componentes con lógica.
- Mantener identificadores y slugs estables, en minúsculas y separados por guiones. Centralizar datos de contacto, navegación y migración de rutas. Extraer componentes cuando exista repetición real.
- Usar los nombres y valores del catálogo original. Registrar la URL de procedencia, las secciones vacías y las discrepancias. No completar taxonomía, medidas, certificaciones, cifras ni testimonios mediante inferencias.
- Usar solo originales autorizados y sus derivados optimizados. Mantener los datos corporativos y los medios locales. Los enlaces existentes a Maps, WhatsApp y correo son salidas explícitas del usuario. El formulario usa WhatsApp exclusivamente y prescinde de PHP, servicios externos de formularios y WhatsApp Business API.
- Revisar [inventario](docs/content-inventory.md) y [arquitectura](docs/site-architecture.md) antes de cambiar alcance, enlaces o datos.

## Diseño y uso de skills

| Skill | Responsabilidad |
|---|---|
| `brand` | Preservar el logotipo, definir voz y ordenar la identidad. |
| `design-system` | Definir tokens, escalas, estados y componentes. |
| `ui-ux-pro-max` | Fundamentar navegación, accesibilidad y decisiones Vue/Nuxt. |
| `frontend-design` | Definir composiciones propias, jerarquía y tratamiento editorial. |
| `design-taste-frontend` | Dirigir las páginas públicas y ejecutar su revisión visual sobre el sitio servido cuando exista. |
| `banner-design` | Componer las portadas y sus recortes por dispositivo. |
| `ui-styling` | Aplicar Tailwind, diseño adaptable y patrones accesibles en Vue. |
| `design` | Coordinar el trabajo de identidad, diseño de interfaz y entrega. |

- La implementación tendrá una fuente de verdad de tokens en `app/assets/css/theme.css`. Adaptar a Vue las recomendaciones escritas para React. Usar el verificador de `design-taste-frontend` manualmente en Codex y conservar el criterio de marca aprobado.
- La dirección visual y los componentes parten de [dirección artística](docs/art-direction.md) y [sistema de diseño](docs/design-system.md). Priorizar fotografía documental, contraste, tipografía editorial y espacio. Evitar neón, decoración superflua, estética de dashboard y animación intrusiva.

## Criterios de calidad

- Comprobar a 1440, 1280, 768, 390 y 320 px en navegador, con capturas Playwright inspeccionadas y pruebas en desarrollo y en salida estática.
- Probar navegación por teclado, foco, nombres accesibles, formularios, diálogos y movimiento reducido. Revisar contraste, desbordamiento horizontal, textos alternativos y estados de búsqueda.
- Verificar las siete páginas, las once fichas, las cuatro familias de productos, sus filtros y galerías, las evidencias de RSC y los canales de contacto.
- Comprobar TypeScript, compilación, generación, consola, enlaces, redirecciones, sitemap, robots y metadatos. Interceptar `wa.me` en Playwright. Verificar el destinatario y los campos del mensaje decodificado sin enviar consultas reales.
- Seguir [plan de implementación](docs/implementation-plan.md) para los criterios de aceptación y la entrega.
- Registrar mediciones Lighthouse, decisiones sobre avisos de diseño y alcance de verificación en [control de calidad](docs/quality-review.md).
