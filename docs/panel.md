# Panel local

El panel está en `/admin`. El servidor de Nuxt maneja la sesión y comunica la web con NestJS. En desarrollo, Nuxt usa el puerto 3001 y NestJS usa el 3000.

1. Inicializa el backend y carga el contenido existente siguiendo su README.
2. Copia `.env.example` a `.env` si necesitas cambiar `NUXT_BACKEND_URL`.
3. Ejecuta `pnpm dev` y abre `http://localhost:3001/admin`.

Usa una cuenta creada con `npm run usuario:crear` en el backend. Editar guarda un borrador. Publicar actualiza lo que leen las páginas públicas. Para retirar un archivo de una publicación, quítalo en el editor, guarda y publica la edición.

La versión con panel se ejecuta con `pnpm build` y un servidor Node para el resultado de Nuxt. `pnpm generate` sigue generando el sitio estático original. Para copiar de nuevo los datos originales al archivo inicial del backend, usa `node scripts/exportar-contenido-inicial.mjs ruta/al/backend/data/contenido-inicial.json`.
