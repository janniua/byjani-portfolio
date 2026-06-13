// Datos de contacto y marca. Edita aquí tus enlaces.

export const SITE = {
  name: "by: JANI",
  author: "Jani Urrea",
  email: "janiurrea@gmail.com",
  // El número NO se muestra como texto en ninguna parte: solo vive dentro del
  // enlace wa.me. México (+52) 667 200 7873.
  whatsapp: "https://wa.me/526672007873",
  instagram: [
    { handle: "@denzo.studio", url: "https://instagram.com/denzo.studio" },
    { handle: "@uhuhjani.creative", url: "https://instagram.com/uhuhjani.creative" },
  ],
  description: {
    es: "Portafolio de Jani Urrea — diseño gráfico, branding y packaging para marcas con carácter.",
    en: "Portfolio of Jani Urrea — graphic design, branding and packaging for brands with character.",
  },
} as const;

export const mailto = `mailto:${SITE.email}`;
