# Dirección artística

## Propuesta

Crear un sitio editorial de materiales y operaciones forestales, anclado en Mazamari, Satipo. La presencia de la madera se construye con vetas, escala y luz de las fotografías del cliente. La presencia del Perú se expresa con el territorio, los nombres de especies y la colaboración documentada con comunidades de la selva central y amazónica.

El logotipo recuperado es un PNG horizontal de 740 × 317 px. Su símbolo combina un contorno verde de copa y un tronco marrón con el nombre en tonos cálidos. La paleta del brief conserva esa relación e introduce una base marfil. Se mantiene el logotipo original a color sobre una superficie clara y con aire alrededor. La paleta para interfaz es preliminar y su función cromática se define en el [sistema de diseño](design-system.md).

Cormorant Garamond aporta la voz editorial en títulos grandes, con peso suficiente para móviles. Manrope da continuidad a navegación, datos, formularios y tablas. El texto comercial se mantiene concreto y verificable, con nombres de productos, servicios y lugares. La trayectoria desde 2010 funciona como dato de contexto. Las afirmaciones de sostenibilidad y colaboración se vinculan a las evidencias existentes en RSC.

## Referencias de composición

- **Dinesen.** Usar la relación entre una imagen dominante, una declaración breve y espacio generoso. Distinguir la vista material de la vista de contexto. [Dinesen](https://www.dinesen.com/en)
- **Kebony.** Dar acceso directo a la información técnica desde el catálogo y distinguir visualmente material, propiedades y usos. [Kebony](https://www.kebony.com/)
- **mafi.** Tomar como referencia el relato de material y proceso a través de imágenes amplias, textos breves y un ritmo que alterna distancia y detalle. [mafi](https://mafi.com/en)

Estas referencias orientan el tratamiento visual. La fotografía, el logotipo, el contenido y la estructura comercial pertenecen al material autorizado de Machu Picchu Wood.

## Portada y ritmo por sección

| Vista | Composición propuesta |
|---|---|
| Inicio | Cabecera clara con logotipo y acción de cotización. Portada asimétrica con bloque editorial sobre verde bosque y fotografía de troncos en su entorno forestal. «Ver productos» como acción principal y «Solicitar cotización» como secundaria. La foto de partida es el banner forestal actual, con recortes distintos para escritorio y móvil. |
| Inicio, después de la portada | Accesos a productos, aserrío, transporte y catálogo como lista editorial con divisores. Bloque de bosques y comunidades con una fotografía real y un enlace textual hacia Responsabilidad social. |
| Nosotros | Introducción con espacio para lectura, imagen de sitio u operación, historia accesible con galería, misión y visión en dos bloques tipográficos y cierre con la fotografía de capacitación. |
| Productos | Presentación breve, línea de filtros adaptable y galería de cuatro productos. Fondos neutros que permitan leer el perfil de cada pieza. En los detalles, ordenar la galería, medidas, modelos y acción de consulta según la tarea. |
| Servicios | Dos bloques amplios de contenido y una tira documental de operaciones. Usar pie de foto claro, sujeto a la confirmación de la discrepancia anotada en el inventario. |
| Catálogo | Buscador visible antes de las muestras. Grilla de vetas con proporciones coherentes. Nombres científicos en cursiva y enlace a ficha con área interactiva amplia. |
| Ficha técnica | Veta en gran formato, identidad de la especie, descripción y secciones de datos sobrias. El diseño concede espacio a las unidades y los textos largos. |
| Responsabilidad social | Tres capítulos con títulos propios. La evidencia fotográfica y los videos ocupan el ancho que merezcan. La galería expandida conserva las fotos y el segundo video del original. |
| Contacto | Datos y consulta en dos zonas claramente identificadas. En móvil, el formulario va primero y los canales directos y el mapa le siguen. |

## Fotografía, movimiento y adaptación

- Validar autorización de imágenes de personas y comunidades. Mantener un registro de origen y de recortes. Los archivos recuperados son candidatos de migración.
- Para el hero, revisar el sujeto principal en 1440 y 1280, orientar el recorte para 768 y usar una fotografía apilada bajo el texto en 390 y 320. Servir una variante de imagen por tamaño con dimensiones intrínsecas. Mantener el contraste del texto mediante su fondo de color sólido.
- Usar recortes que preserven contextos de trabajo y muestras representativas. Las vistas de veta requieren tratamiento de color conservador. Evitar fondos brillantes, collage de stock y filtros que alteren la apariencia técnica.
- Usar GSAP para una entrada breve del hero y una transición editorial puntual, aplicada al elemento visual con el contenido visible desde el primer render. Con movimiento reducido, renderizar el estado final y omitir la animación. Mantener microinteracciones sencillas en CSS.
- Usar como prueba creativa el acceso a tareas reales desde la primera pantalla y comparar los cinco anchos con el mismo contenido. Ejecutar el verificador de `design-taste-frontend` sobre el sitio Nuxt servido, con revisión manual de las páginas técnicas y reglas pertinentes al tipo de página.

## Aplicación de las skills

`brand` fundamenta la conservación del logo y la voz. `design` coordina identidad, diseño y entrega. `frontend-design` y `design-taste-frontend` orientan composición, ritmo y revisión visual. `banner-design` ayuda a definir recortes, zonas de lectura y acción del hero. `design-system` y `ui-styling` traducen la propuesta a tokens, estados y componentes Vue. De la búsqueda en `ui-ux-pro-max` se adoptan los estados accesibles, el contraste y la derivación de filtros con `computed`. La paleta sugerida por esa búsqueda queda subordinada a la identidad verificada y al brief.

## Refinamiento integral de escritorio

La portada reúne el mensaje, la cotización y los accesos a productos, aserrío, transporte y catálogo cerca del comienzo. La cabecera clara permanece visible al desplazarse. El hero separa la lectura sobre verde bosque de la fotografía de troncos, que conserva su luz y color documental. Una banda arena agrupa las cuatro tareas y da paso a la presentación de la empresa y a la fotografía de transporte.

En Nosotros, el paisaje de operación acompaña a la introducción y el bloque en bosque distingue historia, misión y visión. Servicios alterna dos franjas de trabajo con fotos de madera aserrada y camiones. Los listados comerciales usan una cuadrícula de cuatro columnas y Manrope para el nombre de cada producto o especie. Las fichas combinan muestra, descripción y grupos técnicos de lectura compacta. Responsabilidad social abre con la fotografía de un encuentro comunitario y usa una banda de accesos internos para localizar las tres áreas. En Contacto, los datos y el mapa comparten una columna frente a la cotización.

La portada conserva una entrada breve y revelados puntuales con GSAP. Se retiró el parallax de comunidades. Los filtros y los enlaces comunican los cambios con estados visibles y el diálogo de productos se abre con una transición breve. Se respeta la preferencia de movimiento reducido.
