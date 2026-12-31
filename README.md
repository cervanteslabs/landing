# CervantesLabs

Landing estática en Astro. Requiere Node 22.23.4 o posterior y npm.

```sh
npm ci
npm run dev
```

Para generar la página estática en castellano, ejecuta `npm run build`. El directorio publicable es `dist/`. Para revisarlo, usa `npm run preview`.

- Carta en `src/pages/index.astro`. Metadatos y enlaces en `src/content.ts`.
- Paleta y tipografías en `src/styles/site.css`. Las fuentes se sirven localmente.
- Ilustración generada en `src/assets/mancha.png`. Astro crea tres tamaños de imagen en WebP y una vista previa para redes sociales.
- La página no necesita claves, acceso al bot ni servicios de backend.

Para desplegar en Cloudflare con el perfil de CervantesLabs, ejecuta `npm run build && npx wrangler@4 deploy --profile cervanteslabs`.

La URL principal es [cervanteslabs.com](https://cervanteslabs.com/). El Worker redirige la portada HTTP y la dirección de workers.dev a HTTPS en el dominio principal. Los archivos estáticos se sirven desde Cloudflare. Si añades páginas públicas, incluye sus URL canónicas en `public/sitemap.xml`.
