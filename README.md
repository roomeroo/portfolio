# Portfolio Adrián Romero

Portfolio personal hecho con [Astro](https://astro.build) y [Tailwind CSS 4](https://tailwindcss.com).

## Requisitos

- Node.js >= 22.12.0

## Comandos

| Comando           | Acción                                          |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Instala las dependencias                        |
| `npm run start`   | Arranca el servidor de desarrollo               |
| `npm run check`   | Comprueba tipos y errores con `astro check`     |
| `npm run build`   | Genera el sitio estático en `./dist/`           |
| `npm run preview` | Sirve el build en local antes de desplegar      |
| `npm run favicons`| Regenera los favicons de `public/` desde el logo |

## Estructura

```text
src/
├── components/   Componentes Astro (About, Marquee, StatusPanel, Cursor)
├── data/         Contenido en TypeScript (about, items del marquee)
├── assets/       Foto y logo original (logo-ar.png, origen de los favicons)
├── layouts/      BaseLayout: <head>, metadatos y <body>
├── pages/        Rutas (index.astro, 404.astro)
├── scripts/      JS del cliente (cursor personalizado, scramble del nombre)
└── styles/       global.css: tema de Tailwind, fuentes y cursor
scripts/          generate-favicons.mjs (crea los favicons con sharp)
public/           Favicons generados y _headers (cabeceras de Cloudflare Pages)
```

## Despliegue

El sitio se despliega en [Cloudflare Pages](https://pages.cloudflare.com) (plan gratuito) mediante la integración con Git. No hay secretos, tokens ni `.env`: Cloudflare lee el repositorio a través de su GitHub App y construye el sitio en su infraestructura.

| Entorno    | URL                                              | Origen                          |
| :--------- | :----------------------------------------------- | :------------------------------ |
| Producción | https://adrian-romero.pages.dev                  | Cada push a `main`              |
| Preview    | `https://<rama>.adrian-romero.pages.dev`         | Cada push a cualquier otra rama |

Configuración del proyecto en Pages:

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Versión de Node: la fija `.node-version` (22)

Las cabeceras de seguridad y la caché de los assets con hash (`/_astro/*`) se definen en `public/_headers`. Las rutas que no existen sirven `404.html` con estado 404.

Si un build falla, producción sigue sirviendo el último despliegue correcto.

### Volver a una versión anterior (rollback)

1. Cloudflare dashboard → **Workers & Pages** → `adrian-romero` → **Deployments**.
2. Busca el despliegue de producción al que quieres volver.
3. Menú `⋯` → **Rollback to this deployment**.
