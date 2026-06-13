export type Lang = "es" | "en";

export const DEFAULT_LANG: Lang = "es";

export const ui = {
  es: {
    nav: {
      work: "Proyectos",
      about: "Sobre mí",
      contact: "Contacto",
      cta: "Trabajemos juntos",
    },
    hero: {
      eyebrow: "Diseño de marca · Branding & Packaging",
      line1: "Ideas que",
      line2: "se vuelven",
      line3: "marca",
      sub: "Soy Jani — diseñadora gráfica. Construyo identidades visuales con carácter para marcas que quieren destacar: branding, packaging y dirección de arte.",
      scroll: "Ver proyectos",
    },
    work: {
      eyebrow: "Proyectos seleccionados",
      title: "Trabajo",
      seeAll: "Cada proyecto, una marca",
      viewProject: "Ver proyecto",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Diseño marcas con personalidad",
      body: "Trabajo con emprendedores y negocios que están empezando o reinventándose. Mi enfoque combina estrategia, identidad visual y un cuidado obsesivo por el detalle — desde el logo hasta el último empaque. El resultado: marcas coherentes, memorables y listas para vender.",
      servicesTitle: "Lo que hago",
      services: [
        "Identidad de marca",
        "Naming & verbal",
        "Packaging & etiquetas",
        "Dirección de arte",
        "Mockups & 3D",
        "Material para redes",
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Cuéntame tu proyecto",
      body: "¿Tienes una idea o una marca que necesita identidad? Escríbeme y la hacemos realidad.",
      email: "Enviar email",
      whatsapp: "Escríbeme por WhatsApp",
      instagram: "Instagram",
    },
    project: {
      backToWork: "Volver a proyectos",
      year: "Año",
      services: "Servicios",
      category: "Categoría",
      gallery: "Galería",
      next: "Siguiente proyecto",
      prev: "Proyecto anterior",
      cta: "¿Quieres algo así para tu marca?",
      ctaBtn: "Trabajemos juntos",
    },
    footer: {
      tagline: "Diseño gráfico & branding",
      made: "Hecho con cariño por Jani",
      backTop: "Volver arriba",
    },
    langName: "ES",
    other: "EN",
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      contact: "Contact",
      cta: "Let's work together",
    },
    hero: {
      eyebrow: "Brand design · Branding & Packaging",
      line1: "Ideas that",
      line2: "become",
      line3: "brands",
      sub: "I'm Jani — a graphic designer. I build visual identities with character for brands that want to stand out: branding, packaging and art direction.",
      scroll: "See work",
    },
    work: {
      eyebrow: "Selected work",
      title: "Work",
      seeAll: "Every project, a brand",
      viewProject: "View project",
    },
    about: {
      eyebrow: "About",
      title: "I design brands with personality",
      body: "I work with founders and businesses that are starting out or reinventing themselves. My approach blends strategy, visual identity and an obsessive eye for detail — from the logo to the last piece of packaging. The result: brands that are coherent, memorable and ready to sell.",
      servicesTitle: "What I do",
      services: [
        "Brand identity",
        "Naming & verbal",
        "Packaging & labels",
        "Art direction",
        "Mockups & 3D",
        "Social content",
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Tell me about your project",
      body: "Got an idea or a brand that needs an identity? Drop me a line and let's make it real.",
      email: "Send email",
      whatsapp: "Message me on WhatsApp",
      instagram: "Instagram",
    },
    project: {
      backToWork: "Back to work",
      year: "Year",
      services: "Services",
      category: "Category",
      gallery: "Gallery",
      next: "Next project",
      prev: "Previous project",
      cta: "Want something like this for your brand?",
      ctaBtn: "Let's work together",
    },
    footer: {
      tagline: "Graphic design & branding",
      made: "Made with care by Jani",
      backTop: "Back to top",
    },
    langName: "EN",
    other: "ES",
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

/* ---------- URL helpers ---------- */
// ES is the default locale (no prefix); EN lives under /en.
// BASE is the deploy sub-path (e.g. "/portafolio" on GitHub Pages, "" locally).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function homeUrl(lang: Lang): string {
  return lang === "en" ? `${BASE}/en/` : `${BASE}/`;
}

export function projectUrl(lang: Lang, slug: string): string {
  return lang === "en"
    ? `${BASE}/en/work/${slug}/`
    : `${BASE}/proyectos/${slug}/`;
}

export function contactUrl(lang: Lang): string {
  return `${homeUrl(lang)}#contacto`;
}

// Given the current language, return the URL of the equivalent page in the
// other language. `kind` describes the current page type.
export function altLangUrl(
  lang: Lang,
  kind: "home" | "project",
  slug?: string
): string {
  const other: Lang = lang === "en" ? "es" : "en";
  if (kind === "project" && slug) return projectUrl(other, slug);
  return homeUrl(other);
}
