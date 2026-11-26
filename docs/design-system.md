# Sistema de diseño

## Fuente de verdad

Implementar los tokens en `app/assets/css/theme.css` una vez aprobada la fase de construcción. Declarar valores primitivos y roles semánticos como propiedades CSS y exponer los roles necesarios a Tailwind CSS 4 con `@theme inline`. Los componentes consumirán esos roles en utilidades o CSS. Definir tokens de componente solo para variantes o estados con uso real. Este documento especifica criterios de partida. La implementación CSS será la fuente de valores operativos. [Variables de tema de Tailwind CSS](https://tailwindcss.com/docs/theme) · [Integración con Nuxt](https://tailwindcss.com/docs/installation/framework-guides/nuxt)

## Color

| Primitivo | Valor | Roles |
|---|---|---|
| Verde bosque | `#192D25` | Primario, fondos oscuros, texto de marca y foco sobre marfil. |
| Marrón madera | `#79553A` | Enlaces subrayados sobre marfil, bordes activos y acentos cálidos. |
| Arena natural | `#BBA17C` | Superficie de acento, texto auxiliar sobre bosque y foco en fondos oscuros. |
| Marfil | `#F5F2EB` | Lienzo, texto inverso y superficie del logotipo. |
| Carbón | `#20221F` | Texto, valores de tablas y etiquetas en superficies claras. |

Contrastes calculados para colores sólidos. Carbón/marfil 14,34:1, bosque/marfil 13,01:1, marrón/marfil 5,92:1, arena/bosque 5,89:1 y carbón/arena 6,49:1. Arena/marfil da 2,21:1 y se reserva a decoración sin significado. Para estados de error probar un rojo oscuro en contexto y acompañarlo con mensaje. Verificar contraste sobre fotografías en ambos recortes y contraste de foco con las superficies adyacentes. Los mínimos de referencia son 4,5:1 para texto normal, 3:1 para texto grande y 3:1 para límites y estados necesarios de interfaz. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Tipografía, espaciado y rejilla

| Rol | Propuesta |
|---|---|
| Portada | Cormorant Garamond 600, escala fluida 38–80 px, interlínea 1–1,07. Separar en líneas naturales. |
| H1 interior y H2 | Cormorant Garamond 600, 32–56 px, interlínea 1,1. |
| H3 y etiquetas de componente | Manrope 650–700, 18–24 px, interlínea 1,3. |
| Cuerpo | Manrope 400–500, 16–18 px, interlínea 1,55–1,65 y ancho de lectura hasta 68 caracteres. |
| Navegación, tablas y pie | Manrope 500–700, 14–16 px. Cifras tabulares donde la fuente lo permita y ajuste de líneas en etiquetas técnicas. Entradas de formulario de al menos 16 px. |

Servir fuentes locales WOFF2 con licencia verificada y `font-display: swap`. Cargar únicamente las variantes utilizadas. Escala base de espaciado en px de referencia: 4, 8, 12, 16, 24, 32, 48, 64 y 96. Usar márgenes laterales de 16–24 en móvil, 24–40 en tablet y 48–64 en escritorio. Ancho máximo visual de 1320 px. Prever 4/8/12 columnas para móvil, tablet y escritorio según composición. Radios 0, 4 u 8 px según el componente. Usar líneas y cambios de superficie para marcar límites.

## Componentes y estados

| Componente | Reglas y estados |
|---|---|
| Cabecera y menú móvil | Navegación semántica, enlace de salto, `aria-current` y botón con `aria-expanded` y `aria-controls`. Abrir, cerrar, activar una ruta y devolver foco cuando proceda. |
| Botón y enlace | Primario, secundario y textual. Estados base, hover, foco visible, activo y deshabilitado donde corresponda. Objetivo táctil de 44 × 44 px para controles principales. Iconos decorativos ocultos a tecnologías de asistencia. |
| Búsqueda y filtros | Etiqueta visible o accesible, campo de búsqueda, filtros con estado seleccionado anunciado y estado vacío. Resumen de resultados con anuncio discreto. Permitir envolver filtros en pantallas estrechas. |
| Producto y especie | Foto con dimensión reservada, nombre, datos esenciales y una acción descriptiva. Las tarjetas de especie enlazan a la ficha real desde el HTML. |
| Diálogo y miniaturas | Título asociado, botón de cierre, Escape y devolución de foco. Estado actual accesible en miniatura. Foto principal con texto alternativo correspondiente al modelo mostrado. |
| Ficha técnica | `details`/`summary` y tablas con encabezados semánticos. Agrupar por secciones originales y envolver textos y unidades sin abreviaturas nuevas. Mostrar solo secciones con datos de origen. |
| Formulario | Etiquetas persistentes, ayuda, marca de obligatoriedad, errores asociados por campo y foco o resumen de error cuando corresponda. Indicar el canal antes de la salida y evitar mensajes de entrega sin confirmación. |
| Atención comercial y pie | Enlaces de WhatsApp y correo con nombres claros. Evitar que el panel tape el contenido o acciones al estar cerrado. Distribuir el pie en bloques apilables a 768 px y por debajo para resolver el desbordamiento actual. |

El token `--feedback-duration` fija la respuesta de botones y enlaces de navegación en 180 ms. El foco visible sigue disponible en teclado y el movimiento reducido desactiva las transiciones. La entrada editorial de Inicio dura hasta 650 ms en GSAP. El token `--header-height` vincula la cabecera y el área del hero en las vistas divididas. Comprobar la apariencia e interacciones a 1440, 1280, 768, 390 y 320 px.

## Valores aplicados en el refinamiento de escritorio

Las reglas de composición en `app/assets/css/desktop.css` se aplican desde 68 rem. Los valores comparten la fuente de verdad en `app/assets/css/theme.css`. La rejilla mantiene un máximo de 1320 px. La cabecera sticky reserva 72 px más su borde y los fragmentos compensan su altura.

| Rol | Valor de escritorio |
|---|---|
| Hero Inicio | Cormorant Garamond, 64–74 px. Texto marfil sobre bosque y CTA principal en arena. |
| H1 interior | Cormorant Garamond, 48–61,6 px. |
| H2 de sección | Cormorant Garamond, 32–44 px. |
| Títulos de tarjetas y nombres de categorías | Manrope, 22–26 px. Etiquetas técnicas, formulario y pie usan su escala funcional. |
| Cuerpo y navegación | Cuerpo de 16 px, introducción del hero de 16,8 px y navegación de 14,4 px. |
| Espaciado y rejilla | Secciones de 44–72 px, separaciones de 24–52 px y tarjetas en cuatro columnas. |
| Superficies de apoyo | Arena clara `#E8DECE` en filtros, navegación interna y tablas. Salvia `#E9EEE7` en servicios, cooperación y fabricación a medida. |
| Acciones de WhatsApp | Icono de WhatsApp para cotización y contacto. El botón flotante en verde `#216548` abre los dos enlaces corporativos. |
| Diálogo de producto | Cabecera de cierre sticky, galería y datos en dos columnas, miniatura activa con borde y relleno. El contenido puede desplazarse dentro del diálogo. |
