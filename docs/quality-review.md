# Control de calidad

## Revisión de los 27 avisos de portada

La numeración sigue el orden del registro `.taste-skill/gate.json` al cierre de la fase 2. La gravedad refleja el impacto observado para este proyecto. «Descartado» corresponde a la recomendación del verificador y conserva el resultado de la revisión.

| Nº | Observación | Gravedad y relevancia | Resolución |
|---:|---|---|---|
| 1 | Foto del hero pegada al borde inferior | Baja · composición aprobada | Descartada. La foto a sangre forma parte de la composición y deja libre el texto. |
| 2 | Tres tratamientos de botón en la primera pantalla | Baja · coherencia pertinente | Se unificó la duración de la interacción. Se conservan las variantes de contraste para cabecera clara y hero oscuro. |
| 3 | Cuatro tratamientos de botón en toda la portada | Baja · coherencia pertinente | Se conserva la jerarquía primaria y secundaria por superficie. Las diferencias de color registradas corresponden a esas variantes y el foco sigue visible. |
| 4 | Ausencia de un hecho en el primer bloque | Nula · falso positivo | Descartada. El titular identifica Mazamari, localidad publicada en el sitio original. |
| 5 | Movimiento con el desplazamiento | Nula · falso positivo | Descartada. Inicio hace una única transición al montar. La aplicación carece de un controlador de animación por scroll. |
| 6 | Dirección con número en datos estructurados | Nula · falso positivo | Descartada. «S/n» indica ausencia de número. La dirección coincide con la información corporativa publicada. |
| 7 | Número de WhatsApp principal supuestamente no verificado | Alta si fuera incorrecto · verificado | Descartada. El +51 998 412 111 es el número publicado y empleado por el CTA de cotización de productos. |
| 8 | Número alternativo de WhatsApp supuestamente no verificado | Alta si fuera incorrecto · verificado | Descartada. El +51 929 049 478 está publicado en Contacto y en el pie. |
| 9 | Entrada del hero sin los atributos del kit | Nula · implementación distinta | Descartada. GSAP anima la escala de la imagen y el ajuste de movimiento reducido cancela la entrada. |
| 10 | Falta un efecto visual de la biblioteca | Baja · recomendación genérica | Descartada. Se conserva la entrada breve y la fotografía documental como recurso expresivo. |
| 11 | Foto del hero a menos de 24 px del final de pantalla | Baja · composición aprobada | Descartada. La imagen llena su mitad del encuadre. |
| 12 | Pie más corto que una pantalla | Baja · recomendación genérica | Descartada. El pie compacto mantiene próximos dirección, correos y teléfonos. |
| 13 | Bloque de comunidades más corto que una pantalla | Baja · recomendación genérica | Descartada. La altura responde al texto y a su fotografía. |
| 14 | Pie y bloque anterior visibles a la vez | Baja · recomendación genérica | Descartada. El desplazamiento continuo permite descubrir los canales de contacto. |
| 15 | Bloque de comunidades y bloque previo visibles a la vez | Baja · recomendación genérica | Descartada. El flujo continuo facilita la lectura y conserva las alturas de contenido. |
| 16 | Dos encabezados en el pie | Baja · recomendación genérica | Descartada. «Correos electrónicos» y «WhatsApp» identifican grupos distintos de enlaces. |
| 17 | Encabezados de bloques consecutivos coinciden en pantalla | Baja · recomendación genérica | Descartada. La jerarquía y el cambio de fondo distinguen las regiones. |
| 18 | Hero llega a los bordes de la ventana | Baja · composición aprobada | Descartada. La superficie es de ancho completo y el texto conserva su margen. |
| 19 | Contenedor raíz de Nuxt fuera de selectores del kit | Nula · falso positivo | Descartada. El contenedor exterior aloja `header`, `main` y `footer` semánticos. |
| 20 | Bloque de productos usa `.shell` en vez de `.wrap` | Nula · regla del kit | Descartada. El bloque ya usa el contenedor compartido del proyecto. |
| 21 | WhatsApp aparece en la tercera columna del pie | Baja · composición aprobada | Descartada. Las columnas se apilan en pantallas estrechas. |
| 22 | Titular de comunidades se alinea en la segunda columna | Baja · composición aprobada | Descartada. El titular sigue la columna editorial junto a la foto. |
| 23 | Foto no coincide con los márgenes del contenedor | Baja · composición aprobada | Descartada. Es la mitad fotográfica a sangre del hero. |
| 24 | Lista de accesos ocupa una columna de anchura distinta | Baja · composición aprobada | Descartada. La lista y la foto forman una división asimétrica intencional. |
| 25 | Texto y foto de comunidades centrados verticalmente | Baja · composición aprobada | Descartada. El centrado mantiene el balance de un bloque corto junto a una imagen de mayor altura. |
| 26 | La sección siguiente aparecía 14 px antes del pliegue a 1024 px | Media · real | Corregida. La cabecera y el cálculo del hero comparten el mismo token, que cambia en el breakpoint. El modo apilado conserva su altura natural. |
| 27 | Falta una clase global `.wrap` | Nula · regla del kit | Descartada. `.shell` ya cumple esa función en la arquitectura aprobada. |

## Ajustes realizados fuera de la lista

- El menú móvil puede desplazarse en pantallas bajas. Escape devuelve el foco al disparador y el teclado conserva un destino visible al elegir una página o la sección de cotización.
- El panel de WhatsApp sigue a su disparador en el orden de tabulación. Se ajustaron los estados de foco y hover y los tamaños táctiles de contactos.
- El hero conserva sus encuadres y usa WebP más ligeros. La fotografía de comunidades selecciona una variante de 768 px cuando corresponde. El encabezado usa una copia de marca adaptada a su tamaño y la pestaña un favicon cuadrado obtenido del símbolo existente.
- El mapa conserva su enlace directo y reserva su espacio. Su iframe se inserta al aproximarse a la sección.
- Las rutas enlazadas se precargan al recibir foco o al pasar el cursor. La página deja de pedir automáticamente los recursos adicionales de todos los enlaces visibles del catálogo. [Precarga de NuxtLink](https://nuxt.com/docs/4.x/api/components/nuxt-link#custom-prefetch-triggers)

## Contenido cuya validación corresponde al cliente

- Cachimbo conserva el nombre comercial de la tarjeta y el distinto nombre de su ficha. Congona conserva la diferencia de autoría botánica y Tahuarí conserva el sinónimo de la ficha.
- Cumaru conserva la identificación «por confirmar». Nogal mantiene su nota sobre propiedades mecánicas aproximadas. Se respetan las secciones sin datos de las fichas originales.
- La leyenda de `transporte-rollizos.jpg` mantiene la denominación publicada, cuya correspondencia con el archivo quedó señalada en el inventario.
- Los productos de la URL histórica bajo `/pages/` requieren confirmación de vigencia. La versión estática incluye compatibilidad para el enlace antiguo y usa la oferta publicada actualmente.
- El inventario identifica dos imágenes irrecuperables y carece de documentos descargables o fichas en PDF enlazados por el sitio anterior. Las fichas publicadas son páginas HTML. [Inventario](content-inventory.md)

## Cotejo y verificación

- Se cotejaron las 11 fichas con el JavaScript original archivado y con el apéndice del inventario. Coinciden las 177 etiquetas y valores técnicos, además de los nombres, descripciones y fotografías asociados. El catálogo conserva el orden y los nombres de tarjeta publicados.
- Se compararon las 17 filas de medidas de las cuatro familias de productos con el código original. Se verificaron en el navegador sus unidades, diálogos y 11 imágenes de galería.
- Se cotejaron la historia, la política corporativa, misión, visión, servicios, responsabilidad social y contacto con la captura del sitio original. Los dos videos MP4 conservan sus hashes de origen. Los 45 activos recuperables están disponibles localmente y los derivados responsivos mantienen referencias válidas.
- Playwright cubre las 18 rutas a 1440, 1280, 768, 390 y 320 px. Comprueba hidratación, consola, imágenes y ausencia de desbordamiento horizontal. También verifica foco con teclado en menú y diálogos, filtros, 177 filas renderizadas con sus valores, enlaces internos y fragmentos, 18 canónicas, alias heredados, 404, sitemap, robots.txt y metadatos Open Graph.
- El formulario se verificó con datos ficticios, errores locales y navegación interceptada a `wa.me`. Se comprobó el texto decodificado, el número publicado y la empresa opcional. Hubo cero envíos reales.

Pasaron `pnpm typecheck`, `pnpm build`, `pnpm generate` y los 17 casos de Playwright. La exportación contiene 136 archivos y ocupa 10,55 MB, incluidos los dos videos. En el navegador se verificaron 18 páginas y cuatro estados interactivos con axe-core 4.14.1 sin infracciones automáticas en las reglas seleccionadas. [Datos de accesibilidad](../test-results/accessibility.json)

## Lighthouse

Medición de laboratorio con Lighthouse 13.6.0 y Chrome sobre la exportación local. Se usaron los perfiles móvil predeterminado y escritorio, con una ejecución por combinación. LCP es el tiempo hasta mostrar el elemento principal y TBT es el tiempo total de bloqueo. Las puntuaciones están sobre 100. [Metodología de Lighthouse](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

| Vista | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS | Transferencia |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Inicio | [Móvil](../test-results/lighthouse/inicio-mobile.report.html) | 95 | 100 | 100 | 100 | 1,03 s | 252 ms | 0 | 653 KiB |
| Inicio | [Escritorio](../test-results/lighthouse/inicio-desktop.report.html) | 99 | 100 | 100 | 100 | 1,04 s | 0 ms | 0,018 | 911 KiB |
| Catálogo | [Móvil](../test-results/lighthouse/catalogo-mobile.report.html) | 94 | 100 | 100 | 100 | 3,03 s | 14 ms | 0,039 | 556 KiB |
| Catálogo | [Escritorio](../test-results/lighthouse/catalogo-desktop.report.html) | 100 | 100 | 100 | 100 | 0,75 s | 0 ms | 0,001 | 609 KiB |
| Moena rosada | [Móvil](../test-results/lighthouse/ficha-mobile.report.html) | 94 | 100 | 100 | 100 | 3,14 s | 11 ms | 0 | 416 KiB |
| Moena rosada | [Escritorio](../test-results/lighthouse/ficha-desktop.report.html) | 100 | 100 | 100 | 100 | 0,72 s | 0 ms | 0,001 | 402 KiB |
| Contacto | [Móvil](../test-results/lighthouse/contacto-mobile.report.html) | 93 | 100 | 100 | 100 | 0,96 s | 316 ms | 0,010 | 363 KiB |
| Contacto | [Escritorio](../test-results/lighthouse/contacto-desktop.report.html) | 100 | 100 | 100 | 100 | 0,27 s | 0 ms | 0,004 | 349 KiB |

La portada pasó de 1.275 a 911 KiB en escritorio y de 888 a 653 KiB en móvil. En la pasada previa al cambio de prioridad de imagen, el LCP móvil del catálogo y de Moena rosada fue de 3,73 y 3,79 s, respectivamente. En la medición final quedaron en 3,03 y 3,14 s. La portada móvil redujo la transferencia y obtuvo 95 frente a 100 en la línea base, con mayor tiempo de bloqueo medido en la última pasada. El LCP móvil del catálogo y de la ficha y el bloqueo en Inicio y Contacto siguen siendo puntos de comprobación para el hosting. [Línea base móvil de Inicio](../test-results/lighthouse/baseline-home-mobile.json) · [Línea base de escritorio de Inicio](../test-results/lighthouse/baseline-home-desktop.json)

## Capturas

Se generaron 42 capturas. Hay una por cada ruta a 1440 y 390 px, más Inicio y Contacto a 1280, 768 y 320 px.

| Página | Escritorio | Móvil |
|---|---|---|
| Inicio | [1440 px](../test-results/site-responsive-routes-console-and-captures-at-1440px/inicio-1440.png) | [390 px](../test-results/site-responsive-routes-console-and-captures-at-390px/inicio-390.png) |
| Catálogo | [1440 px](../test-results/site-responsive-routes-console-and-captures-at-1440px/catalogo-1440.png) | [390 px](../test-results/site-responsive-routes-console-and-captures-at-390px/catalogo-390.png) |
| Ficha de Moena rosada | [1440 px](../test-results/site-responsive-routes-console-and-captures-at-1440px/catalogo-moena-rosada-1440.png) | [390 px](../test-results/site-responsive-routes-console-and-captures-at-390px/catalogo-moena-rosada-390.png) |
| Contacto | [1440 px](../test-results/site-responsive-routes-console-and-captures-at-1440px/contacto-1440.png) | [390 px](../test-results/site-responsive-routes-console-and-captures-at-390px/contacto-390.png) |

## Límites y publicación

- Lighthouse mide una copia local con Chrome. Las cabeceras del hosting, la compresión, el caché, las redirecciones 301 definitivas y las métricas de usuarios reales requieren una comprobación en el dominio publicado.
- Las comprobaciones automáticas y con teclado cubren las páginas y estados descritos. Queda pendiente una revisión con lector de pantalla. Se detectó audio en ambos videos y queda pendiente el cotejo auditivo para decidir y redactar subtítulos fieles.
- El mapa usa el enlace publicado en la página original. La prueba automatizada intercepta su proveedor y verifica el momento de carga y el destino. La disponibilidad del proveedor depende de la red del visitante.
- El paquete de entrega es `.output/public`. La publicación sigue pendiente de aprobación. [Instrucciones de despliegue](site-architecture.md#secuencia-para-el-despliegue-aprobado)

## Refinamiento integral de escritorio

Revisión del 26 de noviembre de 2026, hora de Lima. Se mantuvieron 18 rutas canónicas, los alias históricos, las cuatro familias, las once especies y las 177 filas técnicas. La revisión de regresión a 768, 390 y 320 px incluye navegación, foco, hidratación, ancho del documento e imágenes.

### Decisiones de revisión

- La portada mide 504 px de alto en las cinco ventanas de escritorio de 900 px. La cabecera ocupa 73 px y la banda de accesos, 107 px. Se limitó el titular a 74 px después de revisar su salto de línea a 1920 px. Se igualaron la alineación de los accesos y la altura de las tarjetas de producto.
- Se ampliaron las áreas de enlace del pie a un mínimo de 24 px en escritorio después de la primera pasada de accesibilidad. Se añadió un foco de dos tonos al control flotante para las superficies claras y oscuras. El cierre del diálogo se mantiene en la parte superior al desplazar sus medidas y acciones.
- El verificador `design-taste-frontend` ejecutado sobre la portada servida informó 41 fallos heurísticos y 18 avisos en la segunda pasada. Se conservan los accesos visibles en la primera pantalla, las alturas definidas por el contenido, el contenedor `.shell` y las leyendas documentales. Los avisos sobre los teléfonos y «S/n» corresponden a datos publicados. Los revelados de GSAP se ejecutan una vez y respetan movimiento reducido. El corte de la sección siguiente a 390 px queda para la fase móvil.
- La búsqueda de referencia de 21st solicitó autenticación. La implementación reutilizó el sistema y los componentes Vue del proyecto.
- Nuxt emitió el aviso histórico `NUXT_B2010` en su complemento generado `#build/components.plugin.mjs` y aplicó el fallback de metadatos en tiempo de ejecución. El mismo aviso quedó registrado en las compilaciones de fase 4.

### Capturas de escritorio

Las 110 capturas de escritorio cubren cinco anchos con 22 imágenes por ancho. Las páginas completas muestran cabecera, contenido y pie. Cada ancho incluye las siete páginas principales, las once fichas y los cuatro diálogos de producto. Las capturas de Contacto muestran el mapa real cargado. Los nombres de archivo de las fichas siguen el patrón `catalogo-<slug>.jpg`.

| Vista | Captura de referencia a 1440 px |
|---|---|
| Inicio | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/inicio.jpg) |
| Nosotros | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/nosotros.jpg) |
| Productos | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/productos.jpg) · [Diálogo de parihuelas](../artifacts/refinamiento-desktop/capturas/1440/modal-parihuelas.jpg) |
| Servicios | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/servicios.jpg) |
| Catálogo forestal | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/catalogo.jpg) · [Ficha de Moena rosada](../artifacts/refinamiento-desktop/capturas/1440/catalogo-moena-rosada.jpg) |
| Responsabilidad social | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/responsabilidad-social.jpg) |
| Contacto | [Página completa](../artifacts/refinamiento-desktop/capturas/1440/contacto.jpg) |

Recorrido de Inicio por ancho: [1280](../artifacts/refinamiento-desktop/capturas/1280/inicio.jpg) · [1366](../artifacts/refinamiento-desktop/capturas/1366/inicio.jpg) · [1440](../artifacts/refinamiento-desktop/capturas/1440/inicio.jpg) · [1600](../artifacts/refinamiento-desktop/capturas/1600/inicio.jpg) · [1920](../artifacts/refinamiento-desktop/capturas/1920/inicio.jpg).

### Pruebas técnicas y de accesibilidad

- Pasaron `pnpm typecheck`, `pnpm build` y `pnpm generate`. La exportación en `.output/public` contiene 144 archivos y ocupa aproximadamente 10,81 MiB.
- Playwright pasó 22 casos en desarrollo y 24 sobre la salida estática. Los dos casos exclusivos de estático comprueban alias, sitemap, robots.txt, 404, canónicas, Open Graph, enlaces y activos exportados. Se verificaron 17 filas de medidas de producto, 11 fotografías de galería, 177 filas técnicas y reproducción de los dos MP4.
- La revisión de consola de las 18 rutas en los ocho anchos terminó sin errores de página o hidratación. Las capturas desktop se hicieron en Chrome con movimiento reducido. A 1280 × 540 px, el modal de listones admitió desplazamiento interno y conservó visible el cierre al llevar el foco a la consulta. Escape devolvió el foco al producto.
- Axe-core 4.14.1 registró cero infracciones automáticas en 23 comprobaciones a 1440 px, correspondientes a las 18 rutas, dos diálogos, panel de WhatsApp, errores de cotización y galería social. El resultado incluye las comprobaciones manuales sugeridas para video. [Resultados de axe-core](../artifacts/refinamiento-desktop/accesibilidad.json)
- La suite aisló el iframe de Maps y comprobó su destino. Una revisión adicional en Chrome cargó el mapa real y verificó el marcador del aserradero. El formulario preparó un mensaje de ocho campos para el +51 998 412 111 con WhatsApp interceptado. Hubo cero envíos reales.

## Pulido comercial de escritorio

- La portada nombra la madera dimensionada, el aserrío y el transporte. La cabecera aumenta la presencia del logotipo y distingue la sección activa con color y subrayado.
- La búsqueda y el conteo se agrupan con los filtros de Productos. En el catálogo aumenta el ancho del buscador y se ajusta el encuadre de las muestras de moena amarilla y nogal. La primera fila de ambos listados cabe completa a 1366 × 768.
- Los detalles de producto aceptan una medida referencial opcional y añaden espacio para cantidad y destino al mensaje de cotización. El recorrido de regreso desde una ficha recupera la búsqueda y el desplazamiento al usar el enlace de la ruta de navegación.
- Se incorpora una fotografía de trabajo de campo del archivo existente. Para ilustrar el aserrío queda pendiente contar con una fotografía autorizada de la maquinaria en operación. Las comprobaciones de cotización inspeccionan el mensaje sin enviarlo.

## Tratamiento fotográfico de escritorio

- La portada queda enmarcada dentro de la banda verde. Las fotografías institucionales y de campo se separan del borde con márgenes, un fondo de apoyo y esquinas suaves. En Nosotros y Servicios, las fotografías principales conservan la proporción del archivo de origen.
- La toma amplia del camión en el patio abre la sección de transporte y la imagen del Volvo permanece en la galería. La galería reserva un espacio más estrecho a la primera foto, que es vertical, y más ancho a las panorámicas.
- Las tarjetas y galerías de Productos muestran las piezas completas en un espacio claro. Las muestras del catálogo conservan sus recortes comparables y las fichas muestran la imagen de la madera con margen en color arena.
- Las fotos sociales conservan el encuadre de las personas. Los videos mantienen sus controles, y las fotografías de evidencia mantienen los datos que forman parte de la imagen original.

## Revisión de fichas y consistencia de escritorio

- Las fichas de especies reúnen nombre, taxonomía, muestra de veta panorámica y descripción en un solo panel. La información técnica tiene un encabezado visible, tablas con más ancho para los valores y un acceso directo a la consulta por WhatsApp.
- Las tarjetas de catálogo separan etiquetas y valores. Las listas de productos y especies y el diálogo de producto comparten el tratamiento de esquinas. La foto del equipo capacitado en Pucallpa sustituye la repetición de la foto de aserrío en Inicio.
- Los bloques institucionales alinean sus títulos, la galería de Servicios alinea las tarjetas y los accesos de Responsabilidad Social adoptan el tratamiento de las otras secciones. En Contacto se destaca WhatsApp y se omite la invitación redundante del pie.

## Detalle de productos

- El encabezado y la franja de cotización permanecen visibles. La galería, la descripción y las medidas se desplazan en el área central, que admite navegación por teclado.
- La galería mantiene la pieza completa, su selección visible y la leyenda de cada modelo de parihuela. Las tablas conservan medidas y unidades y alinean los valores al centro.
- La regresión cubre ventanas de poca altura y pantallas estrechas. Comprueba la visibilidad de los controles, el desplazamiento con el teclado y la devolución del foco al cerrar.

## Familias del listado de productos

- Madera dimensionada y Embalaje de madera tienen paneles separados. Se distinguen mediante los encabezados, los iconos, las superficies salvia y arena y una separación mayor entre paneles.
- En pantallas estrechas los paneles se apilan. La búsqueda y los filtros conservan su lógica. Cuando solo hay una coincidencia en escritorio, su tarjeta ocupa un panel compacto.

## Navegación, cotización y primera pantalla móvil

- Se reserva el formato de las fotos de Servicios antes de cargar para que los saltos desde Inicio queden por debajo de la cabecera fija.
- El detalle de Parihuelas ofrece una elección explícita de modelo y la añade al mensaje de WhatsApp junto con la medida elegida. Los accesos de Aserrío y Transporte sugieren el servicio correspondiente en el formulario, con campos editables.
- La búsqueda de Productos reconoce los alias de Parihuelas y permite restablecer el texto y los filtros cuando no hay resultados.
- En pantallas pequeñas se compacta el encabezado de Productos, se muestra la foto de Responsabilidad Social y el logo de Inicio se integra con el menú en una franja marfil.

### Lighthouse de escritorio

Lighthouse 13.6.0 sobre la exportación servida localmente en Chrome. Una ejecución por página con el perfil de escritorio. Los valores de CLS se redondean a tres decimales.

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| [Inicio](../artifacts/refinamiento-desktop/lighthouse/inicio.report.html) | 98 | 100 | 100 | 100 | 1,09 s | 0,006 |
| [Catálogo](../artifacts/refinamiento-desktop/lighthouse/catalogo.report.html) | 100 | 100 | 100 | 100 | 0,74 s | 0,001 |
| [Contacto](../artifacts/refinamiento-desktop/lighthouse/contacto.report.html) | 100 | 100 | 100 | 100 | 0,30 s | 0,001 |

### Validaciones pendientes del cliente

- Confirmar la identificación de Cumaru y los datos mecánicos aproximados de Nogal. Verificar las diferencias publicadas de Cachimbo, Congona y Tahuarí. Se conservan las secciones con ausencia de datos. [Inventario de especies](content-inventory.md#catálogo-y-fichas-técnicas)
- Confirmar la leyenda publicada para `transporte-rollizos.jpg` y la vigencia de los productos de la antigua oferta bajo `/pages/`. Los originales de mayor resolución de la portada y las parihuelas facilitarían futuros encuadres. [Inventario](content-inventory.md)
- Cotejar el audio de los dos videos para preparar subtítulos fieles cuando corresponda. La revisión con lector de pantalla y las redirecciones 301 del alojamiento se comprueban en sus respectivos entornos.

### Revisión responsive de móvil y tablet

- En la exportación anterior, Inicio a 440 × 956 px ya medía 440 px de ancho en Chrome, tanto en la ventana estándar como con emulación táctil. El titular sobresalía de su propia caja unos 15 px. La revisión hace flexible esa caja y reserva el recorte para la fotografía. El texto y los botones quedan dentro del área disponible y los botones se apilan cuando falta espacio. A la altura reducida que produce el zoom al 200 % desde 1280 × 900, la cotización pasa a quedar visible en la primera pantalla.
- La cabecera fija reserva espacio para los destinos de Aserrío y Transporte. Se mantienen los grupos de Productos, las medidas y el mensaje de WhatsApp. En los diálogos bajos se desplazan los detalles y los controles comerciales siguen a mano.
- El Catálogo adapta sus columnas al ancho y las tablas de las once fichas contienen cualquier desplazamiento en su propio marco. La cobertura de Playwright abre todas las tablas en cada tamaño de la matriz. Responsabilidad Social conserva la foto documental cerca del título y los dos videos con controles nativos. En Contacto se desplazan juntos el campo inválido, su etiqueta y su mensaje, y el mapa queda después del formulario en móvil y tablet vertical.
- Las pruebas de navegación, teclado, accesibilidad de los controles y exportación interceptan WhatsApp. Las comparaciones de escritorio se realizan a 1440 × 900 px con la misma versión de Chrome. Las mediciones Lighthouse de escritorio de la sección anterior corresponden a su fase de revisión.
- A 211 × 507 px se reprodujo el desborde de la cabecera y de las etiquetas en Productos. El logo puede ceder espacio al menú, los filtros bajan de fila según su ancho y los títulos ajustan su tamaño. En ventanas muy estrechas, WhatsApp se muestra debajo del contenido para dejar libres los controles del sitio. Se amplió la matriz con 192, 211 y 256 px.

### Archivos modificados

| Área | Archivos |
|---|---|
| Páginas | `app/pages/index.vue`, `nosotros.vue`, `productos.vue`, `servicios.vue`, `catalogo/index.vue`, `catalogo/[slug].vue`, `responsabilidad-social.vue`, `contacto.vue` |
| Componentes globales | `app/layouts/default.vue`, `app/components/QuotationForm.vue`, `app/components/WhatsAppIcon.vue` |
| Estilos | `app/assets/css/theme.css`, `editorial.css`, `desktop.css` |
| Datos | `app/data/home.ts`, `app/data/contact.ts` |
| Pruebas | `tests/site.spec.ts` |
| Documentación | `docs/art-direction.md`, `design-system.md`, `content-inventory.md`, `site-architecture.md`, `implementation-plan.md`, `phase-4-visual.md`, `quality-review.md` |
