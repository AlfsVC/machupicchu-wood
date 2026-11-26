# Arquitectura de información y despliegue

Fase 2 autorizada · Cotización por WhatsApp

## Navegación y rutas

El menú principal conserva Inicio, Nosotros, Productos, Servicios, Catálogo forestal, Responsabilidad social y Contacto. «Cotizar» es la acción comercial persistente y lleva a la consulta de Contacto. En móvil, el menú conserva el mismo orden y se abre por un botón con estado expandido. El pie reúne dirección, horario en Contacto, correos y ambos WhatsApp.

| Ruta heredada | Ruta canónica propuesta | Contenido y flujos |
|---|---|---|
| `/`, `/index.html` | `/` | Portada, enlaces a productos, servicios, catálogo, RSC y cotización. |
| `/nosotros.html` | `/nosotros/` | Empresa, historia y galería histórica, misión, visión, capacitación. |
| `/productos.html` | `/productos/` | Búsqueda, categorías, cuatro detalles con dimensiones, fotos y consulta. |
| `/servicios.html` | `/servicios/` | Aserrío, transporte y operaciones. Ambos servicios enlazan a la consulta. |
| `/catalogo.html` | `/catalogo/` | Once especies, búsqueda por tres nombres, estado vacío y enlaces HTML a las fichas. |
| Ficha abierta en `/catalogo.html` | `/catalogo/[slug]/` | Foto, descripción, nombres, propiedades originales y dos enlaces de WhatsApp por especie. |
| `/responsabilidad.html` | `/responsabilidad-social/` | Carreteras, socios estratégicos y espacios recreativos. Galería ampliable y videos. |
| `/contacto.html` | `/contacto/` | Datos de contacto, mapa y formulario que prepara una consulta para WhatsApp en `#cotizacion`. |

Las once rutas de detalle se derivan de los slugs del [inventario](content-inventory.md#catálogo-y-fichas-técnicas). Cada ficha incorpora una ruta de regreso al Catálogo y un breadcrumb. Si el usuario llega desde una lista filtrada, el regreso recupera la consulta dentro de esa navegación. Las fichas retienen los grupos técnicos desplegables. Historia y detalles de productos conservan su acceso y contenido dentro de sus páginas, con diálogos nativos accesibles. El panel de atención comercial sigue disponible en las secciones públicas, salvo en Contacto.

## Datos locales

| Módulo propuesto | Contrato |
|---|---|
| `app/data/home.ts` | Mensajes corporativos de portada y accesos editoriales. |
| `app/data/company.json` | Presentación, política, historia desde agosto de 2010, misión, visión y experiencia. La razón social se centraliza en `contact.ts`. |
| `app/data/products.ts` | ID, categoría, descripción, medidas referenciales con encabezados y unidades, modelos, imágenes ordenadas y mensaje comercial. |
| `app/data/services.json` | Nombre, descripción y galería de operaciones. El destino de cotización se centraliza en `contact.ts`. |
| `app/data/species.json` | Slug, nombres de tarjeta y de ficha, descripción, imagen de origen y grupos de filas en orden. Las filas conservan etiqueta, valor textual, unidades y notas de validación. |
| `app/data/responsibility.json` | Tres ámbitos y evidencia fotográfica. Los posters y videos se resuelven mediante el manifiesto de activos. |
| `app/data/contact.ts` | Dirección, ubicación, horarios, correos, teléfonos y destinos Maps y WhatsApp. |
| `app/data/navigation.ts` y `app/data/assets.json` | Menú, destinos canónicos, alias heredados y catálogo de activos con ruta de origen, salida local y dimensiones. Los textos alternativos acompañan al uso de cada imagen. |

Las páginas se ubican en `app/pages/`, incluida `app/pages/catalogo/[slug].vue`. La capa compartida contiene la cabecera, el pie y el panel de atención. `QuotationForm.vue` controla la interacción. `app/utils/quotation.ts` define los datos, la validación y el mensaje. Los filtros se derivan con `computed`. El filtro del catálogo normaliza acentos, caja y espacios iniciales o finales, comparando contra los nombres común, científico e internacional. La lista y sus enlaces se generan completos en HTML. El filtro interactivo se activa al hidratar.

## Generación, rutas antiguas y SEO

- Generar con `pnpm generate` y desplegar el contenido de `.output/public`. Añadir las siete rutas principales y las once fichas a la lista de prerender desde los datos locales. Tratar como fallo cualquier ficha sin HTML de salida o con 404 al entrar directamente. [Prerender de Nuxt 4](https://nuxt.com/docs/4.x/getting-started/prerendering)
- Preferir redirecciones HTTP permanentes 301 en el hosting para las URL `.html` antiguas. Si el Apache definitivo admite `.htaccess` con `mod_alias` o `mod_rewrite`, usar reglas exactas probadas en el alojamiento. Si el proveedor solo sirve archivos, generar páginas de compatibilidad `.html` con `meta refresh` de cero segundos, canonical y enlace visible. La raíz sirve la portada. Probar `/index.html` sin crear un bucle de redirección hacia el índice de directorio. [Redirecciones y búsqueda](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- Se detectó una URL de productos bajo `/pages/` todavía indexada y con 404 en el origen. Prever una redirección individual de `/pages/productos.html` a `/productos/`. Los demás candidatos bajo `/pages/` se agregarán al mapa si el cliente o Search Console confirman que son rutas históricas. Los destinos desconocidos conservan HTTP 404.
- Unificar la variante de host y HTTPS en el alojamiento. Usar por defecto `https://machupicchuwood.com.pe` como origen canónico sujeto a confirmación del hosting. Crear títulos, descripciones, canónicas absolutas y Open Graph por ruta. Crear sitemap de canónicas y robots.txt en la salida estática. Agregar datos estructurados de organización y breadcrumbs con información pública comprobada.
- Servir los activos locales con caché apropiada. Separar el caché de HTML del caché de archivos versionados. Evitar un fallback indiscriminado a portada para rutas inexistentes. Verificar el índice de directorio de cada ficha y el documento 404 en el hosting definitivo.

## Consulta comercial

El destino confirmado para el formulario es **+51 998 412 111**, número publicado en Contacto y empleado por el sitio corporativo en el enlace de cotización de productos. El **+51 929 049 478** se conserva como contacto directo alternativo. [Contacto corporativo](https://machupicchuwood.com.pe/contacto.html) · [Cotización de productos](https://machupicchuwood.com.pe/productos.html)

El formulario conserva país, estado/región/departamento, nombre completo, empresa opcional, correo, teléfono, interés y requerimiento. Vue y TypeScript validan localmente los datos y muestran errores asociados a cada campo. Al continuar, el navegador abre `https://wa.me/51998412111?text=…` con un mensaje estructurado codificado una sola vez mediante `encodeURIComponent`. El usuario confirma el envío dentro de WhatsApp. La aplicación prescinde de PHP, almacenamiento de datos, backend, servicios externos de formularios y WhatsApp Business API.

Playwright intercepta el destino, comprueba la URL y decodifica el mensaje con valores sintéticos. La verificación no inicia una conversación ni envía solicitudes. El mapa embebido reserva el espacio y se carga dentro de los 160 px anteriores a su entrada en el área visible. El enlace directo también está disponible desde el HTML generado.

En escritorio, la columna de contacto agrupa ambos números de WhatsApp, correo, horario y mapa. El formulario comparte la misma pantalla y mantiene su entrada por `#cotizacion`. El enlace visible del pie y de Contacto usa el identificador del aserradero que publica la web original. El iframe conserva la ubicación verificada de Aserradero Machupicchu en Mazamari.

## Desarrollo y publicación estática

Con Node 24 y pnpm, usar `pnpm install --frozen-lockfile` y `pnpm dev` para el desarrollo local. Ejecutar `pnpm typecheck`, `pnpm build`, `pnpm test` y `pnpm generate` desde la raíz. Playwright usa Chrome instalado en el equipo. Para ejecutar también la prueba de compatibilidad estática, servir `.output/public` localmente y establecer `PLAYWRIGHT_BASE_URL` a ese servidor y `STATIC_SITE_TEST=1` antes de ejecutar `pnpm test`.

Publicar únicamente los archivos contenidos en `.output/public`. El alojamiento debe servir `index.html` en rutas de directorio y usar `404.html` con estado HTTP 404 para páginas inexistentes. Los alias HTML de compatibilidad, el sitemap y robots.txt se escriben durante `pnpm generate`. Configurar las redirecciones HTTP permanentes en el alojamiento si admite reglas y verificar su comportamiento antes de sustituir el sitio corporativo.

### Secuencia para el despliegue aprobado

1. Ejecutar `pnpm install --frozen-lockfile` y `pnpm generate` desde la raíz. Subir el contenido de `.output/public` a la raíz del dominio, preservando `_nuxt/`, `images/`, `media/`, `licenses/` y los subdirectorios con sus archivos `index.html`.
2. Activar HTTPS, índices de directorio y documento de error 404 con su código de estado. Evitar redirigir todas las rutas desconocidas a la portada. Si el hosting lo permite, configurar 301 exactos desde los alias del mapa de rutas. Las páginas HTML de compatibilidad ofrecen una alternativa estática.
3. Activar Brotli o gzip para HTML, CSS, JavaScript, JSON y XML. Usar caché larga e `immutable` para archivos con hash bajo `_nuxt/`. Configurar revalidación para los HTML, manifiestos y recursos con nombres estables. Confirmar los tipos MIME, incluidos WebP, WOFF2 y MP4, y peticiones por rango para video.
4. Probar las 18 URL del sitemap, la URL histórica de Productos, una ficha con acceso directo, la 404, el formulario con destino interceptado y las políticas de caché y compresión. Revisar Lighthouse en el dominio publicado con sus cabeceras reales.
