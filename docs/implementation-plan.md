# Plan de implementación

## Punto de partida

La fase 1 deja registrados siete destinos principales, once fichas existentes, cuatro familias de productos, dos servicios y los canales comerciales. Los documentos de referencia son el [inventario](content-inventory.md), la [arquitectura](site-architecture.md), la [dirección artística](art-direction.md) y el [sistema de diseño](design-system.md). El presupuesto de referencia del brief es S/ 3.700. La ventana prevista es de 7 a 15 días hábiles, sujeta a aprobación y disponibilidad de insumos.

## Decisiones y dependencias

| Decisión | Propuesta y efecto |
|---|---|
| Aprobación de fase 2 | Confirmada. Construcción y verificación local del sitio estático. |
| Canal para el formulario | Confirmado. Conservar los ocho campos, validar en Vue y TypeScript y abrir el mensaje estructurado en el WhatsApp oficial +51 998 412 111. El usuario confirma el envío en WhatsApp. Probar con navegación interceptada a `wa.me`. |
| Activos | Confirmar el permiso de reutilización del logo, fotos y videos. Solicitar archivos originales si hay mayor calidad disponible, especialmente para parihuelas y la portada. Usar una alternativa autorizada para recursos irrecuperables si sus contenidos siguen vigentes. |
| Contenido con dudas | Confirmar taxonomía marcada como incierta, diferencias entre tarjeta y ficha, el pie de foto de Servicios y la vigencia de productos de la antigua ruta bajo `/pages/`. Los datos publicados se conservan con sus matices hasta que exista corrección autorizada. |
| Hosting y SEO | Confirmar origen canónico, acceso al hosting, manejo de directorios y 404 y disponibilidad de 301. Usar el mapa de redirección de la arquitectura y añadir URL históricas verificadas en Search Console o registros si se dispone de acceso. |

## Secuencia propuesta después de la aprobación

| Tramo | Días hábiles orientativos | Entrega |
|---|---:|---|
| Base Nuxt y migración de contenido | 1–2 | Inicializar con pnpm, fijar dependencias y configurar TypeScript, Tailwind 4 y SSG. Estructurar datos con trazabilidad. Recuperar y optimizar activos autorizados. Comparar los cuatro productos, once especies y 177 filas con el inventario. |
| Núcleo visual y páginas corporativas | 2–4 | Implementar tokens, cabecera, pie, navegación móvil y hero. Construir Inicio, Nosotros, Servicios y Responsabilidad social, con historia, galerías y videos. Validar visualmente en el servidor de desarrollo. |
| Catálogos y canal comercial | 2–4 | Implementar filtros, búsqueda, galerías y medidas de Productos, buscador de especies, once fichas estáticas y enlaces contextuales. Construir Contacto, mapa, panel flotante y canal de cotización aprobado. |
| SEO, accesibilidad, regresión y entrega estática | 2–5 | Añadir metadatos, sitemap, robots y compatibilidad de rutas. Ejecutar pruebas funcionales y visuales, corregir defectos y revisar la compilación estática desde un servidor de archivos. Preparar instrucciones de publicación. |

Las etapas suman entre 7 y 15 días hábiles. La confirmación final de los activos y el acceso al hosting condicionan la publicación.

## Matriz de calidad y aceptación

| Área | Prueba verificable |
|---|---|
| Contenido | Comparar página a página con el inventario. Verificar los cuatro cuadros de medidas y el orden de sus miniaturas, más las once descripciones, las once fotografías de especie y las 177 filas con etiquetas, unidades y valores. Mantener las notas de procedencia y de datos pendientes. |
| Navegación | Recorrer menú, logo, CTA, pie, retorno a catálogo y enlaces desde las fichas. Probar apertura directa y recarga de cada ficha. Comprobar que el menú móvil abre y cierra con teclado sin ocultar el foco. |
| Búsqueda | En el catálogo, probar nombre común, científico, comercial, acentos, caja, espacios, consulta vacía y sin coincidencias. En Productos, probar cada categoría, el cruce entre texto y categoría y el estado sin resultados. |
| Galerías y diálogos | Abrir historia, cambiar miniaturas de las cuatro familias, comprobar dimensiones, Escape, cierre y devolución de foco. Abrir la galería RSC y revisar ambas reproducciones y posters. Decidir subtítulos o alternativa según el contenido de audio. |
| Contacto | Verificar correos, horarios, mapa y los dos números. Comparar los mensajes precargados de producto y especie. Probar los ocho campos, obligatoriedad, formatos y codificación de acentos, saltos de línea y símbolos. Interceptar el enlace de WhatsApp y comprobar que el destinatario es `51998412111`. La confirmación del envío corresponde al usuario dentro de WhatsApp. |
| Diseño adaptable | Probar todas las vistas principales y una ficha corta y otra extensa a 1440, 1280, 768, 390 y 320 px. Capturar con Playwright y revisar composición, jerarquía, recorte, legibilidad, estados interactivos y ausencia de desplazamiento horizontal. Revisar las demás fichas con recorrido automatizado y comprobar texto y unidades extensas. [Comparación visual con Playwright](https://playwright.dev/docs/test-snapshots) |
| Accesibilidad | Comprobar estructura, nombres, etiquetas, estados, enlace de salto, teclado, foco, contraste, zoom y movimiento reducido. Usar comprobaciones automatizadas como apoyo a una revisión manual. [Pruebas de accesibilidad con Playwright](https://playwright.dev/docs/accessibility-testing) |
| Rendimiento | Medir en caché fría con la misma configuración para comparar con la línea base. Optimizar y dimensionar el hero, cargar diferido el contenido bajo el pliegue y evitar descargar videos antes de que se soliciten. Revisar formato, tamaños, fuentes y regresiones de carga y desplazamiento. |
| SEO y entrega | Ejecutar `pnpm typecheck`, `pnpm build`, `pnpm generate` y la suite Playwright cuando estén configurados. Verificar las 18 canónicas, su HTML, sitemap, robots, Open Graph, redirecciones y 404 desde un servidor de archivos. Revisar errores de consola e hidratación y comprobar que las páginas funcionan sin acceso al sitio anterior. |

## Cierre de cada página

Ejecutar el servidor, inspeccionar la vista y capturar los anchos aplicables. Corregir hallazgos y repetir la revisión visual. Ejecutar el verificador de `design-taste-frontend` por CLI sobre las vistas editoriales servidas. Registrar las excepciones justificadas cuando una heurística de landing page no aplique a un formulario o una ficha técnica. Al finalizar, repetir las pruebas contra `.output/public` y distinguir las verificaciones locales de las dependientes del hosting definitivo.

La fase 2 comprende desarrollo, pruebas locales y generación del sitio. La publicación depende del alojamiento definitivo.

La fase 3 mantiene la dirección artística aprobada. Los resultados de revisión, validación de contenido y Lighthouse se registran en [control de calidad](quality-review.md). La entrega permanece local hasta la aprobación de publicación.

## Registro de revisión visual

El verificador de `design-taste-frontend` cerró sus tres rondas con `GATE: OPEN 27` en la portada. Se corrigieron hallazgos sobre el enfoque del buscador, los tamaños táctiles del pie, la resolución de la fotografía principal y la ausencia de imagen en Productos y servicios. Entre los hallazgos abiertos figuran alturas de sección prescritas por la plantilla, el encuadre del hero, el número de tratamientos de botones y las alertas de ejemplo sobre dos teléfonos y una dirección comprobados en el sitio corporativo. La entrada visual se implementó en GSAP en el componente de Inicio y respeta el movimiento reducido.

La exportación estática pasó las 13 pruebas de Playwright. La suite verifica el renderizado y la hidratación en cinco anchos, el estado de los controles, la disponibilidad de imágenes, la búsqueda, las galerías y las 18 páginas canónicas. Las 45 capturas se guardan en `test-results/`. La cotización se probó con datos sintéticos y la navegación a WhatsApp interceptada.

## Refinamiento integral de escritorio

La revisión solicitada abarca las siete páginas, las once fichas, los diálogos y los componentes compartidos. Revisar los cinco anchos de 1280, 1366, 1440, 1600 y 1920 px en Chrome. Los anchos de 768, 390 y 320 px se mantienen como controles de regresión. Para capturar las 18 rutas y los cuatro diálogos en los cinco anchos de escritorio, ejecutar Playwright con `DESKTOP_CAPTURE=1` sobre la exportación estática. Consultar los resultados y pendientes en [control de calidad](quality-review.md#refinamiento-integral-de-escritorio).
