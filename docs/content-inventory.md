# Inventario del sitio existente

Auditoría del 25 de noviembre de 2026, hora de Lima. Origen público en [machupicchuwood.com.pe](https://machupicchuwood.com.pe/). Se recorrieron los enlaces internos públicos y se inspeccionaron el HTML, las referencias de CSS, las galerías y los datos que el JavaScript inserta en la página. Se revisaron también variantes de host, recursos de descubrimiento y rutas históricas encontradas. Sin sitemap ni acceso al inventario interno del hosting, la cobertura corresponde a lo publicado y localizable por estos medios.

## Páginas públicas y contenido

| URL original | Inventario de contenido y acciones |
|---|---|
| [Inicio](https://machupicchuwood.com.pe/) y [alias index.html](https://machupicchuwood.com.pe/index.html) | Ambas sirven la misma portada. Propuesta de madera responsable, trayectoria desde 2010, compromiso ambiental y con comunidades, soluciones de madera. Dos CTA a productos y cotización, accesos a productos, aserrío, transporte y catálogo. Cierre sobre conservación y desarrollo comunitario, con enlace a RSC. |
| [Nosotros](https://machupicchuwood.com.pe/nosotros.html) | Presentación de la empresa y su enfoque de extracción forestal. Política integrada de calidad, seguridad, salud ocupacional y ambiente. Inicio de actividades en agosto de 2010. Cooperación con comunidades nativas de la selva central y amazónica, especialmente asháninkas. Historia ampliada en diálogo con cinco fotos, que menciona infraestructura, comunicaciones, acceso a salud, buenas prácticas forestales y conservación. Misión sobre productos y servicios, responsabilidad social y uso racional de los recursos. Visión de liderazgo exportador y proyección internacional. Experiencia, capacitación, trabajo en equipo y seguridad. |
| [Productos](https://machupicchuwood.com.pe/productos.html) | Tablas y listones en el grupo publicado como «Especies maderables», parihuelas y jabas en «Otros productos». Búsqueda y cinco estados de filtro, incluido «Todos». Cuatro diálogos con medidas, galerías y consulta contextual por WhatsApp. Panel de fabricación a medida y cuatro mensajes comerciales sobre calidad, variedad, atención y envíos según proyecto. |
| [Servicios](https://machupicchuwood.com.pe/servicios.html) | Aserrío a medida y conforme a especificaciones, con procedencia de títulos habilitantes según el sitio. Transporte de madera rolliza según la operación. Ambas fichas enlazan a Contacto. Galería de tres imágenes de transporte y operaciones. El archivo `transporte-rollizos.jpg` lleva el pie «Transporte de madera aserrada». Validar la leyenda con el cliente. |
| [Catálogo forestal](https://machupicchuwood.com.pe/catalogo.html) | Once muestras con nombre común, científico e internacional. Buscador local, estado vacío y fichas en diálogo cargadas desde [main.js](https://machupicchuwood.com.pe/js/main.js). Cada ficha ofrece consulta contextual en dos WhatsApp. |
| [Responsabilidad social](https://machupicchuwood.com.pe/responsabilidad.html) | Cooperación con comunidades nativas. Tres ámbitos publicados: habilitación de carreteras, socios estratégicos y espacios recreativos. La primera actividad presenta evidencia fotográfica y un video, más una sección ampliable con cuatro fotos y un segundo video. Las otras dos contienen textos e imágenes. |
| [Contacto](https://machupicchuwood.com.pe/contacto.html) | Teléfonos y WhatsApp, correos, horarios, mapa embebido y enlace a ubicación. Formulario con validación HTML que hace POST a `/enviar-cotizacion.php`. Dos accesos directos a WhatsApp. |

La cabecera ofrece las siete secciones y «Cotizar», cuyo destino actual es Contacto. El logo enlaza a Inicio. El pie repite razón social, localidad, dirección, correos y WhatsApp. JavaScript añade un panel flotante de atención comercial con mensaje precargado y dos destinos WhatsApp en las páginas excepto Contacto.

El refinamiento de escritorio verificó que el enlace corto que figuraba en la implementación local resolvía a una ubicación distinta. El enlace directo se recuperó de Contacto con el identificador de lugar `ChIJz4d5cgCVC5ER2EhnuyUKdhc`. Coincide con la ficha del aserradero en Mazamari que abre el pie original. El iframe local resuelve la misma ubicación por nombre. [Contacto original](https://machupicchuwood.com.pe/contacto.html) · [Ubicación publicada](https://www.google.com/maps/search/?api=1&query=Aserradero%20machupicchu&query_place_id=ChIJz4d5cgCVC5ER2EhnuyUKdhc)

### Familia de productos

Las medidas son referenciales y se reproducen desde los detalles visibles al abrir cada producto. Los datos provienen de la [página de productos](https://machupicchuwood.com.pe/productos.html) y su [JavaScript](https://machupicchuwood.com.pe/js/main.js).

| ID de origen | Contenido | Medidas y galería |
|---|---|---|
| `parihuelas` | Parihuelas para almacenamiento, manipulación y transporte. Fabricación según especificaciones. | Ancho × largo en metros: 1 × 1,2 · 0,9 × 1,3 · 1,2 × 1,8 · 1,1 × 1,3. Cinco modelos en orden: cuatro entradas, dos entradas, traslapada, reforzada y una cara. Conservar las notas sobre versatilidad, costo y material que acompañan los modelos donde aparecen. |
| `jabas` | Cajones y jabas para frutas y otros productos agrícolas, con mención de naranja, rocoto y piña. Fabricación según medidas solicitadas. | Largo × ancho × alto: 42 × 26 × 33 cm. Tres imágenes. |
| `tablas` | Tablas para distintas aplicaciones. Consulta de medidas, especie y cantidad. | Espesor y ancho en pulgadas, largo en pies: 1 × 8 × 10 · 1 × 10 × 10 · 1 × 12 × 10. Dos imágenes. |
| `listones` | Listones para distintas aplicaciones. Consulta de medidas, especie y cantidad. | Mismas unidades de tablas: 1 × 2 × 10 · 1 × 3 × 10 · 1 × 4 × 10 · 2 × 2 × 10 · 2 × 3 × 10 · 2 × 4 × 10 · 3 × 3 × 10 · 3 × 4 × 10 · 4 × 4 × 10. Una imagen. |

La búsqueda combina texto normalizado con la categoría activa. Los grupos desaparecen al quedar vacíos. Actualmente el caso sin coincidencias deja el listado vacío. Los detalles tienen una galería con miniaturas seleccionables donde hay varias fotos y un enlace al WhatsApp comercial principal con el nombre del producto.

## Catálogo y fichas técnicas

El listado conserva el orden publicado. Las fichas actuales carecen de una URL individual. Todas se abren desde [catalogo.html](https://machupicchuwood.com.pe/catalogo.html) mediante una clave en [main.js](https://machupicchuwood.com.pe/js/main.js). Las secciones están en este orden: características, propiedades físicas, propiedades mecánicas, trabajabilidad y usos. Los números de la última columna cuentan filas de cada sección en ese orden. Un cero identifica una sección vacía en origen.

| Nombre común | Científico publicado | Comercial internacional | Clave original → slug | Filas |
|---|---|---|---|---|
| Anacaspi | *Apuleia leiocarpa* | Grapia | `anacaspi` | 1 / 5 / 7 / 0 / 0 |
| Cachimbo | *Cariniana domestica* | Cachimbo / Cariniana | `cachimbo` | 1 / 0 / 0 / 0 / 0 |
| Catahua | *Hura crepitans L.* | Assacú | `catahua` | 5 / 5 / 7 / 4 / 1 |
| Congona | *Brosimum alicastrum Swartz* | Sande blanco | `congona` | 1 / 5 / 7 / 9 / 0 |
| Cumala (Kumala) | *Virola sebifera Aubl.* | Virola | `cumala` | 6 / 5 / 7 / 0 / 1 |
| Cumaru | *Dipteryx odorata / Dipteryx micrantha (por confirmar)* | Brazilian Teak | `cumaru` | 1 / 5 / 7 / 0 / 1 |
| Moena amarilla | *Aniba amazonica Meisn.* | Aniba spp. | `moena amarilla` → `moena-amarilla` | 4 / 4 / 7 / 0 / 1 |
| Moena rosada | *Ocotea bofo Kunth* | Laurel / Lauro | `moena rosada` → `moena-rosada` | 6 / 6 / 10 / 5 / 4 |
| Nogal | *Juglans neotropica Diels* | Tropical walnut | `nogal` | 1 / 0 / 5 / 0 / 0 |
| Requia | *Guarea guidonia* | Trompillo | `requia` | 1 / 5 / 7 / 0 / 0 |
| Tahuarí | *Tabebuia serratifolia* | Ipé | `tahuari` | 6 / 5 / 6 / 3 / 0 |

Cada ficha contiene una descripción y una foto de muestra. El apéndice registra las 177 filas de datos para cotejo. Conservar calificativos como «por confirmar», los decimales, símbolos, condiciones de humedad y unidades originales. Las tablas vacías de Cachimbo y las propiedades físicas ausentes en Nogal se conservan como ausencia de datos.

### Contenido descriptivo de las fichas

| Especie | Resumen de la descripción publicada |
|---|---|
| Anacaspi | Morfología del árbol: altura de 30 m o más, tronco, aletas basales, copa y corteza en placas. |
| Cachimbo | La ficha corresponde a *Cariniana domestica* y excluye las características atribuidas a Cachimbo blanco (*Cariniana decandra*). |
| Catahua | Madera liviana, de crema a marrón amarillento pálido, descrita para carpintería y embalaje. |
| Congona | Madera clara con datos de propiedades y trabajabilidad. |
| Cumala | Madera clara de grano recto y textura media, con usos en carpintería ligera, empaque y revestimientos. |
| Cumaru | Madera dura y pesada, descrita por su durabilidad, resistencia a humedad y usos de alta resistencia. |
| Moena amarilla | Color amarillo dorado en seco, franjas claras y oscuras, grano entrecruzado y vetas en bandas. |
| Moena rosada | Tono blanquecino, grano derecho, textura media y veta ligeramente jaspeada. |
| Nogal | Nogal andino. Los datos mecánicos proceden de una tabla comparativa y son aproximados, pendientes de validación con ficha primaria. La descripción diferencia la especie de *Juglans nigra*. |
| Requia | Árbol de hasta 25 m y 90 cm de diámetro, con tronco recto, aletas pequeñas y corteza áspera gris parda. |
| Tahuarí | Madera densa, duramen de marrón amarillento a oliva oscuro, veta entrecruzada y alta durabilidad descrita. |

La tarjeta de Cachimbo muestra «Cachimbo / Cariniana» y su ficha dice «Jaquetiba». La tarjeta de Congona incluye «Swartz» y la ficha omite esa autoría. La ficha de Tahuarí añade el sinónimo *Handroanthus serratifolius*. Registrar ambos valores donde se muestran y solicitar confirmación antes de unificarlos. [Tarjetas originales](https://machupicchuwood.com.pe/catalogo.html) · [Fichas originales](https://machupicchuwood.com.pe/js/main.js)

El buscador compara subcadenas entre los nombres común, científico y comercial sin distinguir acentos ni mayúsculas. Se comprobaron `ipe`, `dIpTeRyX ` y una búsqueda sin coincidencias. La ficha agrega una consulta precargada que nombra la especie y solicita disponibilidad, medidas y cotización. No se descubrieron PDF ni otras descargas enlazadas. Las fichas son HTML generado por JavaScript.

## Contacto y cotización

- Razón social publicada: Machu Picchu Wood Perú S.A.C. Localidad: Mazamari, Satipo, Junín, Perú. Dirección: Car. Principal Nro. S/n C.P. Capirushari (Km 20 Cruce con Carretera Pau). [Mapa del pie](https://maps.app.goo.gl/c3Ybqyf18s5xY6Xf6)
- Horarios: lunes a viernes de 7:00 a. m. a 5:30 p. m. y sábados de 7:00 a. m. a 12:00 p. m. [Contacto](https://machupicchuwood.com.pe/contacto.html)
- Correos publicados: [Ventas](mailto:ventas@machupicchuwood.com.pe), [Logística](mailto:logistica@machupicchuwood.com.pe) y [correo Gmail publicado](mailto:zenaida1210@gmail.com).
- Números publicados: [+51 998 412 111](https://wa.me/51998412111) y [+51 929 049 478](https://wa.me/51929049478). El panel flotante y las fichas ofrecen ambos. Los detalles de producto y el panel de fabricación a medida usan el primero. No se identificaron perfiles sociales enlazados aparte de WhatsApp como canal de mensajería.
- La página de Contacto incrusta el mapa de Aserradero Machupicchu. [Mapa original embebido](<https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.311876054604!2d-74.54652992538179!3d-11.311899728653101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910b9500727978cf%3A0x17760a25b76748d8!2sAserradero%20machupicchu!5e0!3m2!1ses-419!2spe!4v1792416342089!5m2!1ses-419!2spe>) · [Enlace directo a la ubicación](https://www.google.com/maps/search/?api=1&query=Aserradero%20machupicchu&query_place_id=ChIJz4d5cgCVC5ER2EhnuyUKdhc)
- Formulario: `pais` (máx. 100 caracteres), `region` (máx. 150), `nombre`, `empresa` opcional, `email`, `telefono`, `interes` y `mensaje`. Las opciones de interés son Productos de madera, Servicios y Otros / Consulta general, con valores `productos`, `servicios` y `otros`. El navegador bloquea el envío vacío. [Formulario original](https://machupicchuwood.com.pe/contacto.html)
- El [endpoint antiguo de cotización](https://machupicchuwood.com.pe/enviar-cotizacion.php) devuelve 405 a GET y OPTIONS. No se envió un POST comercial. La fase 2 sustituye ese destino por el WhatsApp corporativo principal, conforme a la [arquitectura](site-architecture.md#consulta-comercial).

## Hallazgos de diseño, accesibilidad y rendimiento

| Área | Observación y consecuencia para la migración |
|---|---|
| Composición | La captura muestra una portada fotográfica con panel superpuesto y accesos en cajas. Las páginas interiores usan fondos verdes pálidos y recintos repetidos. La dirección propuesta conserva la imagen real y aumenta la diferenciación entre contenido editorial, datos y acciones. |
| Móvil y tablet | En Chrome se comprobó el menú móvil y se recorrieron las siete páginas a 1440, 1280, 768, 390 y 320 px. A 768 px el documento alcanza 801 px y el diagnóstico de Inicio identifica al bloque de dirección del pie como elemento desbordado. En Productos la fila de categorías es desplazable en móvil, lo que reduce la visibilidad de todas las opciones. |
| Accesibilidad | El HTML ya incluye idioma, encabezado principal, etiquetas de formulario y textos alternativos. Los diálogos actuales carecen de asociación explícita con su título. Las fichas y los detalles devolvieron el foco a sus botones cuando se abrieron desde esos controles enfocados. El enlace de Inicio a RSC usa solo una flecha como nombre. Los filtros de producto marcan el estado con CSS sin anunciarlo con `aria-pressed`. La búsqueda no usa una región de anuncio para el estado vacío. Los videos carecen de pista de subtítulos declarada. El CSS no contiene una regla de movimiento reducido. |
| Funcionalidad | Se probó la apertura y cierre del menú, el panel flotante con dos destinos y cierre con Escape, el diálogo de historia con cinco fotos, filtro compuesto y cuatro detalles de producto con sus medidas, búsqueda y apertura de las once fichas con dos enlaces comerciales cada una, despliegue RSC y validación vacía del formulario. No se completó una auditoría asistida por lector de pantalla ni se reprodujeron íntegramente los videos. |
| Peso y dependencias | Inicio transfirió ≈4,2 MB en recursos de mismo origen en una carga de Chrome sin caché previa, dominados por `banner-forestal.png` de 3.969.784 B. La portada de Nosotros pesa 2.988.506 B y tres imágenes de su historia superan 1 MB cada una. Todos los HTML usan el CSS y el JS compartidos, más un CDN externo de Lucide. Estas cifras identifican activos pesados. No representan Core Web Vitals. |
| SEO y compatibilidad | Hay títulos HTML por página. No se hallaron metadescripciones, Open Graph, canónicas ni enlaces HTML a fichas individuales. `/robots.txt`, `/sitemap.xml`, `/sitemap_index.xml` y `/favicon.ico` devuelven 404. HTTP y el host con `www` sirvieron copias de la portada sin redirección. |

## Recursos no recuperados y contenido histórico

- [home_04.jpg](https://machupicchuwood.com.pe/assets/referencias/home_04.jpg) devuelve 404. El CSS aún la referencia. Chrome comprobó que el fondo efectivo de Inicio es [banner-forestal.png](https://machupicchuwood.com.pe/assets/operaciones/banner-forestal.png).
- [fondo-madera.jpg](https://machupicchuwood.com.pe/assets/contacto/fondo-madera.jpg) devolvió HTTP 200 con cero bytes. Está en una regla de Contacto. Registrar la ausencia y pedir original si el cliente quiere recuperarlo.
- [Productos bajo /pages/](https://machupicchuwood.com.pe/pages/productos.html) figura en resultados indexados y devuelve 404 desde el origen. El extracto histórico menciona pisos, tablillas y puertas, además de parihuelas. Registrar la URL para redirección y tratar esas líneas como históricas hasta que el cliente confirme vigencia. También devolvieron 404 `/pages/` y las variantes `/pages/{index,nosotros,servicios,catalogo,responsabilidad,contacto}.html` probadas como candidatas. No se comprobó que estas últimas hubieran existido.
- La procedencia y el permiso de reutilización de fotos y videos se confirmarán antes de incorporarlos a la aplicación. No se identificaron versiones vectoriales del logo ni documentos descargables en el recorrido público.

## Activos visuales y audiovisuales

El manifiesto incluye 47 referencias a archivos distintos, con 43 imágenes válidas, dos videos disponibles y dos recursos sin contenido recuperable. Usa las rutas exactas del dominio de origen. Incluye miniaturas de producto, posters y fondos CSS.

| URL original | Uso o referencia | HTTP | Dimensiones | Bytes |
|---|---|---|---|---:|
| [/assets/catalogo/anacaspi-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/anacaspi-material.jpg) | Catálogo | 200 | 780 × 350 | 63.519 |
| [/assets/catalogo/cachimbo-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/cachimbo-material.jpg) | Catálogo | 200 | 780 × 350 | 58.878 |
| [/assets/catalogo/catahua-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/catahua-material.jpg) | Catálogo | 200 | 780 × 350 | 25.441 |
| [/assets/catalogo/congona-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/congona-material.jpg) | Catálogo | 200 | 780 × 350 | 21.944 |
| [/assets/catalogo/cumala-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/cumala-material.jpg) | Catálogo | 200 | 780 × 350 | 65.224 |
| [/assets/catalogo/cumaru-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/cumaru-material.jpg) | Catálogo | 200 | 780 × 350 | 58.026 |
| [/assets/catalogo/moena-amarilla-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/moena-amarilla-material.jpg) | Catálogo | 200 | 780 × 350 | 25.804 |
| [/assets/catalogo/moena-rosada-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/moena-rosada-material.jpg) | Catálogo | 200 | 1320 × 760 | 286.897 |
| [/assets/catalogo/nogal-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/nogal-material.jpg) | Catálogo | 200 | 780 × 350 | 35.879 |
| [/assets/catalogo/requia-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/requia-material.jpg) | Catálogo | 200 | 780 × 350 | 59.063 |
| [/assets/catalogo/tahuari-material.jpg](https://machupicchuwood.com.pe/assets/catalogo/tahuari-material.jpg) | Catálogo | 200 | 1200 × 900 | 134.013 |
| [/assets/contacto/fondo-madera.jpg](https://machupicchuwood.com.pe/assets/contacto/fondo-madera.jpg) | CSS compartido · Regla de Contacto · cuerpo vacío | 200 | — | 0 |
| [/assets/logo/logo-horizontal.png](https://machupicchuwood.com.pe/assets/logo/logo-horizontal.png) | Catálogo · Contacto · Inicio · Nosotros · Productos · RSC · Servicios | 200 | 740 × 317 | 124.177 |
| [/assets/nosotros/02_Camion_troncos_mejorada_2x.jpg](https://machupicchuwood.com.pe/assets/nosotros/02_Camion_troncos_mejorada_2x.jpg) | Nosotros | 200 | 3200 × 1800 | 1.303.702 |
| [/assets/nosotros/03_Camion_Volvo_mejorada_2x.jpg](https://machupicchuwood.com.pe/assets/nosotros/03_Camion_Volvo_mejorada_2x.jpg) | Nosotros | 200 | 3200 × 1800 | 1.995.074 |
| [/assets/nosotros/05_Fiesta_comunidad_mejorada_2x.jpg](https://machupicchuwood.com.pe/assets/nosotros/05_Fiesta_comunidad_mejorada_2x.jpg) | Nosotros | 200 | 2896 × 2172 | 2.680.229 |
| [/assets/nosotros/banner-nosotros.png](https://machupicchuwood.com.pe/assets/nosotros/banner-nosotros.png) | CSS compartido · Portada de Nosotros | 200 | 1821 × 864 | 2.988.506 |
| [/assets/nosotros/comunidad-reunion.jpg](https://machupicchuwood.com.pe/assets/nosotros/comunidad-reunion.jpg) | Nosotros · RSC | 200 | 567 × 262 | 58.459 |
| [/assets/nosotros/equipo-capacitacion-forestal.jpg](https://machupicchuwood.com.pe/assets/nosotros/equipo-capacitacion-forestal.jpg) | Nosotros | 200 | 1299 × 731 | 302.341 |
| [/assets/operaciones/banner-forestal.png](https://machupicchuwood.com.pe/assets/operaciones/banner-forestal.png) | CSS compartido · Fondo de Inicio comprobado | 200 | 1672 × 941 | 3.969.784 |
| [/assets/operaciones/carga-rollizos.jpg](https://machupicchuwood.com.pe/assets/operaciones/carga-rollizos.jpg) | Servicios | 200 | 2048 × 1152 | 454.443 |
| [/assets/operaciones/trabajo-forestal-1.jpg](https://machupicchuwood.com.pe/assets/operaciones/trabajo-forestal-1.jpg) | CSS compartido | 200 | 554 × 415 | 36.848 |
| [/assets/operaciones/transporte-madera-aserrada.jpg](https://machupicchuwood.com.pe/assets/operaciones/transporte-madera-aserrada.jpg) | Servicios | 200 | 2048 × 1152 | 511.525 |
| [/assets/operaciones/transporte-rollizos.jpg](https://machupicchuwood.com.pe/assets/operaciones/transporte-rollizos.jpg) | Servicios | 200 | 1540 × 2048 | 655.556 |
| [/assets/productos/jaba1.png](https://machupicchuwood.com.pe/assets/productos/jaba1.png) | Imagen de listado y galería de Productos | 200 | 632 × 505 | 453.898 |
| [/assets/productos/jaba2.jpg](https://machupicchuwood.com.pe/assets/productos/jaba2.jpg) | Galería de Productos | 200 | 666 × 444 | 37.496 |
| [/assets/productos/jaba3.png](https://machupicchuwood.com.pe/assets/productos/jaba3.png) | Galería de Productos | 200 | 699 × 466 | 486.830 |
| [/assets/productos/liston.png](https://machupicchuwood.com.pe/assets/productos/liston.png) | Imagen de listado y galería de Productos | 200 | 750 × 465 | 571.545 |
| [/assets/productos/parihuela-1.jpg](https://machupicchuwood.com.pe/assets/productos/parihuela-1.jpg) | Imagen de listado y galería de Productos | 200 | 284 × 246 | 14.236 |
| [/assets/productos/parihuela-2.jpg](https://machupicchuwood.com.pe/assets/productos/parihuela-2.jpg) | Galería de Productos | 200 | 284 × 246 | 8.785 |
| [/assets/productos/parihuela-3.jpg](https://machupicchuwood.com.pe/assets/productos/parihuela-3.jpg) | Galería de Productos | 200 | 284 × 246 | 9.681 |
| [/assets/productos/parihuela-4.jpg](https://machupicchuwood.com.pe/assets/productos/parihuela-4.jpg) | Galería de Productos | 200 | 284 × 246 | 16.779 |
| [/assets/productos/parihuela-5.jpg](https://machupicchuwood.com.pe/assets/productos/parihuela-5.jpg) | Galería de Productos | 200 | 272 × 208 | 19.869 |
| [/assets/productos/tabla1.png](https://machupicchuwood.com.pe/assets/productos/tabla1.png) | Imagen de listado y galería de Productos | 200 | 438 × 346 | 159.417 |
| [/assets/productos/tabla2.jpg](https://machupicchuwood.com.pe/assets/productos/tabla2.jpg) | Galería de Productos | 200 | 348 × 349 | 20.799 |
| [/assets/referencias/home_04.jpg](https://machupicchuwood.com.pe/assets/referencias/home_04.jpg) | CSS compartido · Referencia antigua | 404 | — | — |
| [/assets/rsc/carreteras/ruta_1.jpeg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_1.jpeg) | RSC | 200 | 1600 × 900 | 264.156 |
| [/assets/rsc/carreteras/ruta_1_portada.jpg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_1_portada.jpg) | Poster · RSC | 200 | 960 × 536 | 135.054 |
| [/assets/rsc/carreteras/ruta_1_resumen.mp4](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_1_resumen.mp4) | RSC | 200 | — | 2.257.281 |
| [/assets/rsc/carreteras/ruta_2.jpeg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_2.jpeg) | RSC | 200 | 1600 × 900 | 270.780 |
| [/assets/rsc/carreteras/ruta_2_portada.jpg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_2_portada.jpg) | Poster · RSC | 200 | 960 × 536 | 105.873 |
| [/assets/rsc/carreteras/ruta_2_resumen.mp4](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_2_resumen.mp4) | RSC | 200 | — | 3.164.987 |
| [/assets/rsc/carreteras/ruta_3.jpeg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_3.jpeg) | RSC | 200 | 1600 × 900 | 306.876 |
| [/assets/rsc/carreteras/ruta_4.jpeg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_4.jpeg) | RSC | 200 | 1600 × 900 | 253.314 |
| [/assets/rsc/carreteras/ruta_5.jpeg](https://machupicchuwood.com.pe/assets/rsc/carreteras/ruta_5.jpeg) | RSC | 200 | 1600 × 900 | 349.378 |
| [/assets/rsc/encuentro-comunidades.jpeg](https://machupicchuwood.com.pe/assets/rsc/encuentro-comunidades.jpeg) | Nosotros · RSC | 200 | 1600 × 1200 | 302.599 |
| [/assets/rsc/fondo-hojas.png](https://machupicchuwood.com.pe/assets/rsc/fondo-hojas.png) | CSS compartido · Fondo de RSC | 200 | 2126 × 740 | 1.512.717 |

## Apéndice técnico

Filas extraídas del objeto de fichas, en el orden de cada grupo. Los encabezados y las unidades permiten verificar la migración. La descripción de cada ficha se encuentra en su campo descripcion de la fuente. [Datos de origen](https://machupicchuwood.com.pe/js/main.js)

### Anacaspi

Nombre científico de la ficha: *Apuleia leiocarpa*. Muestra: anacaspi-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Grapia |
| Propiedades físicas | Densidad básica | 0.70 g/cm³ |
| Propiedades físicas | Contracción tangencial | 6.40 % |
| Propiedades físicas | Contracción radial | 4.20 % |
| Propiedades físicas | Contracción volumétrica | 10.60 % |
| Propiedades físicas | Relación T/R | 1.52 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 110,500 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 856.00 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 452.60 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 84.70 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 114.50 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 717.70 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 4.08 kg-m |

### Cachimbo

Nombre científico de la ficha: *Cariniana domestica*. Muestra: cachimbo-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Jaquetiba |

### Catahua

Nombre científico de la ficha: *Hura crepitans L.*. Muestra: catahua-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Assacú |
| Características | Color | Duramen crema a marrón amarillento pálido; albura blanco amarillenta |
| Características | Grano | Generalmente entrecruzado; puede ser recto |
| Características | Textura | Fina |
| Características | Veteado | Poco marcado |
| Propiedades físicas | Densidad básica | 0.41 g/cm³ |
| Propiedades físicas | Contracción tangencial | 5.81 % |
| Propiedades físicas | Contracción radial | 3.43 % |
| Propiedades físicas | Contracción volumétrica | 9.00 % |
| Propiedades físicas | Relación T/R | 1.69 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 68,000 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 401 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 126 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 28 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 51 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 236 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 2 kg-m |
| Trabajabilidad | Aserrío | Fácil |
| Trabajabilidad | Trabajabilidad | Buena en condición seca |
| Trabajabilidad | Secado | Moderadamente difícil al aire |
| Trabajabilidad | Preservación | Buena impregnabilidad |
| Usos y aplicaciones | Aplicaciones | Cajonería, revestimientos, chapas, embalajes, mueblería y triplay |

### Congona

Nombre científico de la ficha: *Brosimum alicastrum*. Muestra: congona-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Sande blanco |
| Propiedades físicas | Densidad básica | 0,59 g/cm³ |
| Propiedades físicas | Contracción tangencial | 7,58 % |
| Propiedades físicas | Contracción radial | 4,96 % |
| Propiedades físicas | Contracción volumétrica | 12,10 % |
| Propiedades físicas | Relación T/R | 1,50 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 131 000 km/cm3 |
| Propiedades mecánicas | Módulo de rotura en flexión | 735 km/cm3 |
| Propiedades mecánicas | Compresión paralela (RM) | 342 km/cm3 |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 66 km/cm3 |
| Propiedades mecánicas | Corte paralelo a las fibras | 84 km/cm3 |
| Propiedades mecánicas | Dureza en los lados | 468 km/cm3 |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 3,90 km/cm3 |
| Trabajabilidad | Cepillado | Fácil a moderado |
| Trabajabilidad | Lijado | Fácil a moderado |
| Trabajabilidad | Torneado | Fácil a moderado |
| Trabajabilidad | Moldurado | Fácil a moderado |
| Trabajabilidad | Acabado | Fácil a moderado |
| Trabajabilidad | Encolado | Fácil |
| Trabajabilidad | Secado | Fácil |
| Trabajabilidad | Aserrado | Moderado |
| Trabajabilidad | Durabilidad natural | Moderado |

### Cumala (Kumala)

Nombre científico de la ficha: *Virola sebifera Aubl.*. Muestra: cumala-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Virola |
| Características | Color | Albura beige pálido; duramen amarillo pálido |
| Características | Olor | No distintivo |
| Características | Lustre o brillo | Moderado |
| Características | Grano | Recto |
| Características | Textura | Media |
| Propiedades físicas | Densidad básica | 0.45 g/cm³ |
| Propiedades físicas | Contracción tangencial | 9.87 % |
| Propiedades físicas | Contracción radial | 4.45 % |
| Propiedades físicas | Contracción volumétrica | 13.40 % |
| Propiedades físicas | Relación T/R | 2.40 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 106,000 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 447 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 185 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 37 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 52 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 212 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 0.90 kg-m |
| Usos y aplicaciones | Aplicaciones | Cajas, formaletas, guacales, láminas, chapas para interiores y palos de escoba |

### Cumaru

Nombre científico de la ficha: *Dipteryx odorata / Dipteryx micrantha (por confirmar)*. Muestra: cumaru-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Brazilian Teak |
| Propiedades físicas | Densidad básica | 0.87 g/cm³ |
| Propiedades físicas | Contracción tangencial | 9.10 % |
| Propiedades físicas | Contracción radial | 5.50 % |
| Propiedades físicas | Contracción volumétrica | 15.00 % |
| Propiedades físicas | Relación T/R | 1.70 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 153,000 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 1,286.00 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 672.00 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 150.00 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 145.00 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 1,353.00 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 6.20 kg-m |
| Usos y aplicaciones | Aplicaciones | Parquet, vigas, puntales, mangos de herramientas, postes y chapas decorativas |

### Moena amarilla

Nombre científico de la ficha: *Aniba amazonica Meisn.*. Muestra: moena-amarilla-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Aniba spp. |
| Características | Color | Amarillo dorado |
| Características | Grano | Entrecruzado |
| Características | Veteado | Bandas alternas visibles en los cortes de la madera |
| Propiedades físicas | Densidad básica | 0.56 g/cm³ |
| Propiedades físicas | Contracción tangencial | 9 % |
| Propiedades físicas | Contracción radial | 4.3 % |
| Propiedades físicas | Relación T/R | 2.10 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 130,000 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 699 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 278 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 37 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 87 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 430 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 2.0 kg-m |
| Usos y aplicaciones | Aplicaciones | Carpintería, pisos machihembrados, estructuras de vivienda, chapas decorativas y parihuelas |

### Moena rosada

Nombre científico de la ficha: *Ocotea bofo Kunth*. Muestra: moena-rosada-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Laurel / Lauro |
| Características | Color | Albura y duramen poco diferenciados, de tonalidad blanquecina |
| Características | Grano | Derecho |
| Características | Textura | Media |
| Características | Veteado | Ligeramente jaspeado |
| Características | Brillo | Sin brillo apreciable |
| Propiedades físicas | Densidad básica | 0,41 g/cm³ |
| Propiedades físicas | Densidad verde | 0,58 g/cm³ |
| Propiedades físicas | Densidad anhidra | 0,46 g/cm³ |
| Propiedades físicas | Contracción radial | 3,60 % |
| Propiedades físicas | Contracción tangencial | 7,11 % |
| Propiedades físicas | Contracción volumétrica | 10,15 % |
| Propiedades mecánicas | Módulo de elasticidad en flexión (condición verde) | 101.500 kgf/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión (condición verde) | 514 kgf/cm² |
| Propiedades mecánicas | Límite proporcional en flexión | 243,8 kgf/cm² |
| Propiedades mecánicas | Resistencia máxima a compresión paralela | 266 kgf/cm² |
| Propiedades mecánicas | Límite proporcional a compresión paralela | 175,2 kgf/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 29,8 kgf/cm² |
| Propiedades mecánicas | Cizallamiento paralelo al grano | 68,1 kgf/cm² |
| Propiedades mecánicas | Dureza en los lados | 280,1 kgf |
| Propiedades mecánicas | Dureza en los extremos | 265,2 kgf |
| Propiedades mecánicas | Tenacidad | 1,39 kgf·m |
| Trabajabilidad | Cepillado | Bueno |
| Trabajabilidad | Moldurado longitudinal | Bueno |
| Trabajabilidad | Taladrado | Bueno |
| Trabajabilidad | Torneado | Bueno |
| Trabajabilidad | Lijado | Bueno |
| Usos y aplicaciones | Carpintería | Puertas, ventanas, marcos y zócalos |
| Usos y aplicaciones | Mobiliario | Muebles de línea recta y mobiliario general |
| Usos y aplicaciones | Revestimientos | Machihembrados, mamparas y tabiquería |
| Usos y aplicaciones | Otras aplicaciones | Juguetería, embarcaciones y láminas no decorativas |

### Nogal

Nombre científico de la ficha: *Juglans neotropica Diels*. Muestra: nogal-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Tropical walnut |
| Propiedades mecánicas | Resistencia a flexión estática | ≈ 86 MPa |
| Propiedades mecánicas | Módulo de elasticidad (MOE) | ≈ 9 400 MPa |
| Propiedades mecánicas | Compresión paralela a las fibras | ≈ 43 MPa |
| Propiedades mecánicas | Dureza Janka (lado/tangencial) | ≈ 4 200 N |
| Propiedades mecánicas | Cizallamiento / cortante | ≈ 9,5 MPa |

### Requia

Nombre científico de la ficha: *Guarea guidonia*. Muestra: requia-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Trompillo |
| Propiedades físicas | Densidad básica | 0.60 g/cm³ |
| Propiedades físicas | Contracción tangencial | 10.14 % |
| Propiedades físicas | Contracción radial | 5.59 % |
| Propiedades físicas | Contracción volumétrica | 14.90 % |
| Propiedades físicas | Relación T/R | 1.81 |
| Propiedades mecánicas | Módulo de elasticidad en flexión | 154,000 kg/cm² |
| Propiedades mecánicas | Módulo de rotura en flexión | 750.00 kg/cm² |
| Propiedades mecánicas | Compresión paralela (RM) | 384.00 kg/cm² |
| Propiedades mecánicas | Compresión perpendicular (ELP) | 67.00 kg/cm² |
| Propiedades mecánicas | Corte paralelo a las fibras | 93.00 kg/cm² |
| Propiedades mecánicas | Dureza en los lados | 579.00 kg/cm² |
| Propiedades mecánicas | Tenacidad (resistencia al choque) | 3.60 kg-m |

### Tahuarí

Nombre científico de la ficha: *Tabebuia serratifolia (sin. Handroanthus serratifolius)*. Muestra: tahuari-material.jpg.

| Grupo | Campo | Valor publicado |
|---|---|---|
| Características | Nombre comercial internacional | Ipé |
| Características | Color del duramen | Marrón amarillento a marrón oliva oscuro |
| Características | Textura | Fina a media |
| Características | Grano | Frecuentemente entrecruzado |
| Características | Brillo | Moderado |
| Características | Durabilidad natural | Alta resistencia a hongos e insectos |
| Propiedades físicas | Densidad básica | 0,95 g/cm³ |
| Propiedades físicas | Densidad al 12 % de humedad | 1,12 g/cm³ |
| Propiedades físicas | Contracción tangencial total | 8,4 % |
| Propiedades físicas | Contracción radial total | 6,6 % |
| Propiedades físicas | Relación T/R | 1,3 |
| Propiedades mecánicas | Módulo de rotura en flexión (12 % de humedad) | 1 984 kgf/cm² |
| Propiedades mecánicas | Módulo de elasticidad en flexión (12 % de humedad) | 215 600 kgf/cm² |
| Propiedades mecánicas | Compresión paralela (12 % de humedad) | 933 kgf/cm² |
| Propiedades mecánicas | Compresión perpendicular (12 % de humedad) | 205 kgf/cm² |
| Propiedades mecánicas | Cizallamiento radial (12 % de humedad) | 157 kgf/cm² |
| Propiedades mecánicas | Dureza Janka lateral (12 % de humedad) | 1 664 kgf |
| Trabajabilidad | Aserrado | Moderadamente difícil |
| Trabajabilidad | Secado al aire | Moderadamente difícil; puede presentar deformaciones |
| Trabajabilidad | Impregnación | Muy difícil |
