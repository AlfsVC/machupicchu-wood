# Fase 4 · Revisión visual de Inicio

## Comparación previa

Se capturaron la web pública y la exportación de fase 3 en Chrome a 1440, 768 y 390 px antes de editar archivos de aplicación. La versión pública aprovecha la fotografía como superficie principal y reúne los accesos a productos, servicios y catálogo cerca del primer tramo de lectura. El año de inicio ayuda a vincular la imagen con la empresa. En la captura a 768 px, el documento público tenía 814 px de ancho sobre una ventana de 768 px. [Sitio original](https://machupicchuwood.com.pe/)

En la fase 3, el hero dividía el texto y la fotografía con un corte vertical fijo. En tablet y móvil, el bloque de texto quedaba encima de una franja fotográfica. Ese tratamiento daba buena legibilidad, pero reducía el papel visual de la foto y demoraba la llegada a los accesos. Después del hero, la lista funcional y el bloque de comunidades tenían un ritmo parecido. La fase 4 reintroduce una portada fotográfica, usa texturas reales como enlaces al catálogo y reserva una composición amplia para comunidades. Como referencias se usaron la escala de las superficies y muestras de Dinesen y el relato de material y proceso de mafi. [Dinesen](https://www.dinesen.com/en) · [mafi](https://mafi.com/en)

## Propuesta implementada

- **Portada.** Foto del trabajo forestal a ancho completo con máscara de contraste, logotipo recuperado en cabecera integrada y dos acciones existentes. El encuadre vertical móvil se deriva del mismo original. La barra inferior conecta con los servicios y sitúa la operación en Mazamari, Satipo.
- **Productos, servicios y especies.** Accesos con jerarquía tipográfica junto a una foto de transporte. Las muestras de Anacaspi, Moena rosada y Nogal proceden de sus fichas y enlazan a esas rutas existentes.
- **Comunidades y pie.** La foto documental ocupa una superficie propia. El pie separa visualmente la entrada a cotización de la dirección, correos y teléfonos originales.
- **Interacción.** GSAP aplica la entrada escalonada de la portada, revelados puntuales y parallax sutil en la fotografía de comunidades en escritorio. Un contexto de página libera tweens y ScrollTrigger al desmontar. El contenido se renderiza desde el HTML y permanece visible con movimiento reducido. Los estados de menú, buscador, botones y fotos se apoyan en los tokens compartidos.

Los criterios de las skills se reflejan en el encuadre y las zonas de contraste de banner-design, la fotografía e identidad de brand y design, la edición de portada de frontend-design y design-taste-frontend, los tokens de design-system y los estados de foco, diseño adaptable y controles de ui-ux-pro-max y ui-styling. La guía 21st UI Build sirvió de referencia para reutilizar componentes. El CLI de 21st no estaba instalado en el entorno.

## Imágenes y originales

Las imágenes nuevas de entrega son derivados responsivos de activos publicados por Machu Picchu Wood. El hero dispone de tres variantes AVIF con respaldo WebP. El encuadre vertical mide 720 × 950 px y pasa de 180 KiB en WebP a 98 KiB en AVIF. La imagen se solicita con prioridad alta. El código de animación espera su decodificación y omite la entrada si la carga llega tarde o el usuario ya se desplazó. Las muestras conservan sus correspondencias con las fichas.

El [inventario](content-inventory.md) registra tamaños originales. Para futuras composiciones a gran formato conviene solicitar el banner forestal original de cámara, cuya copia pública mide 1672 × 941 px, y las fotografías de parihuelas de 284 × 246 px o inferiores, especialmente si se quieren usar a ancho grande en productos. Las galerías internas conservan su tratamiento mientras se revisa esta propuesta.

## Respaldo y aprobación

El respaldo incluye el código, la documentación, el registro de diseño anterior y la exportación estática anterior. El archivo ZIP del respaldo se conserva localmente.

La revisión visual comprende Inicio, cabecera, pie y componentes compartidos. Las páginas internas conservan sus composiciones. La extensión del nuevo diseño a esas páginas y la publicación quedan pendientes de aprobación.

## Capturas comparativas

Cada comparativa muestra la primera pantalla con el mismo ancho y altura. Las capturas completas permiten revisar la composición hasta el pie.

| Dispositivo | Comparativa | Original completo | Fase 3 completa | Fase 4 completa |
|---|---|---|---|---|
| Escritorio · 1440 px | [Comparar](../artifacts/phase-4/comparativa-1440.png) | [Original](../artifacts/phase-4/original-1440.png) | [Antes](../artifacts/phase-4/antes-1440.png) | [Después](../artifacts/phase-4/despues-1440.png) |
| Tablet · 768 px | [Comparar](../artifacts/phase-4/comparativa-768.png) | [Original](../artifacts/phase-4/original-768.png) | [Antes](../artifacts/phase-4/antes-768.png) | [Después](../artifacts/phase-4/despues-768.png) |
| Móvil · 390 px | [Comparar](../artifacts/phase-4/comparativa-390.png) | [Original](../artifacts/phase-4/original-390.png) | [Antes](../artifacts/phase-4/antes-390.png) | [Después](../artifacts/phase-4/despues-390.png) |

También se inspeccionaron **1920, 1280, 1024, 430, 360 y 320 px**. En la revisión se alinearon las alturas de las muestras en pantallas anchas y se separó la ubicación del acceso flotante. En móvil se conserva el recorte vertical, con las acciones agrupadas y los accesos posteriores en columna. Las muestras mantienen su color durante las interacciones.

## Validación

- Pasaron TypeScript, la compilación, la generación estática y las **18 pruebas de Playwright**. Se verificaron las 18 rutas, el menú, los filtros, los cuatro detalles de producto, las once fichas, las 177 filas técnicas, las URL antiguas y el SEO.
- La suite probó Inicio con movimiento activo, cambió a movimiento reducido y comprobó que se retiraran las transformaciones y máscaras antes de acceder a una ficha. Las nueve capturas de Inicio conservaron el ancho de la ventana.
- En la revisión de accesibilidad, los enlaces de muestras se ajustaron para incluir en el nombre accesible su nombre común y científico visibles. La revisión final con axe-core pasó las 22 comprobaciones de rutas y estados interactivos. El contraste sobre la fotografía se inspeccionó visualmente. [Resultados de axe-core](../artifacts/phase-4/accessibility.json)
- La cotización se comprobó con el enlace a WhatsApp interceptado. Hubo cero envíos reales.

| Lighthouse de Inicio | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP |
|---|---:|---:|---:|---:|---:|
| [Escritorio](../artifacts/phase-4/lighthouse-inicio-desktop.report.html) | 100 | 100 | 100 | 100 | 0,30 s |
| [Móvil](../artifacts/phase-4/lighthouse-inicio-mobile.report.html) | 83 | 100 | 100 | 100 | 4,36 s |

Lighthouse 13.6.0 se ejecutó con Chrome sobre el sitio servido localmente. El LCP móvil simulado sigue siendo un punto de revisión para la publicación, aunque la variante AVIF redujo la transferencia de la imagen principal. Las mediciones de laboratorio dependen del perfil y de las condiciones de ejecución.

Este documento conserva la comparación histórica de Inicio. La revisión de escritorio de las siete páginas y sus fichas se registra en [control de calidad](quality-review.md#refinamiento-integral-de-escritorio).
