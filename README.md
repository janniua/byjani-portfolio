# by: JANI — Portafolio

Sitio de portafolio de **Jani Urrea** — diseño gráfico, branding y packaging.
Construido con [Astro](https://astro.build), bilingüe (ES/EN), con páginas de
case study por proyecto. Estética editorial inspirada en Motto.

## Desarrollo local

> Requiere Node.js 18+ (este proyecto se instaló con Node 22).

```bash
npm install        # instala dependencias (una sola vez)
npm run dev        # servidor local en http://localhost:4321
npm run build      # genera el sitio en dist/
npm run preview    # previsualiza el build de producción
```

## Estructura

```
src/
  assets/projects/<slug>/   imágenes por proyecto (hero.* + g01.*, g02.* ...)
  assets/brand/             logos by:JANI (variantes de color)
  components/               Nav, Hero, WorkGrid, About, Contact, Footer, ProjectPage
  data/projects.ts          contenido editable de cada proyecto (ES/EN)
  data/site.ts              email, WhatsApp e Instagram
  i18n/ui.ts                textos de interfaz (ES/EN) + helpers de URL
  pages/                    index (ES), en/index (EN), [slug] case studies
```

## Cómo editar el contenido

- **Textos de proyectos** (nombre, año, servicios, descripción): `src/data/projects.ts`
- **Datos de contacto** (email, WhatsApp, Instagram): `src/data/site.ts`
- **Textos de la interfaz** (menú, botones, secciones): `src/i18n/ui.ts`
- **Imágenes**: agrega/reemplaza en `src/assets/projects/<slug>/`
  (`hero.*` es la portada; `g01.*`, `g02.*`… la galería en orden).

## Publicar en GitHub Pages

El repositorio ya incluye un workflow (`.github/workflows/deploy.yml`) que
construye y publica el sitio automáticamente en cada `push` a `main`.
`base` y `site` se ajustan solos al nombre del repositorio.

Pasos (una sola vez):

1. Crea un repositorio en GitHub y haz `push` de este proyecto a la rama `main`.
2. En GitHub → **Settings → Pages → Build and deployment → Source**, elige
   **GitHub Actions**.
3. Cada `push` a `main` actualizará el sitio. La URL aparece en
   **Settings → Pages**.

El número de WhatsApp no se muestra como texto en ninguna parte: vive solo
dentro del enlace `wa.me`.
