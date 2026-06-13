import type { ImageMetadata } from "astro";

// Carga perezosa pero estática de todas las imágenes de proyectos. Astro las
// optimiza en build (responsive + formato moderno).
const heroGlob = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/projects/*/hero.{png,jpg,jpeg}",
  { eager: true }
);
const galleryGlob = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/projects/*/g*.{png,jpg,jpeg}",
  { eager: true }
);

function slugFromPath(path: string): string {
  const m = path.match(/projects\/([^/]+)\//);
  return m ? m[1] : "";
}

export function getHero(slug: string): ImageMetadata | undefined {
  for (const [path, mod] of Object.entries(heroGlob)) {
    if (slugFromPath(path) === slug) return mod.default;
  }
  return undefined;
}

export function getGallery(slug: string): ImageMetadata[] {
  return Object.entries(galleryGlob)
    .filter(([path]) => slugFromPath(path) === slug)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}
