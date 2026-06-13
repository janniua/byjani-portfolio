import type { Lang } from "../i18n/ui";

export interface Project {
  slug: string;
  name: string;
  year: string;
  /** color de acento para hover/detalles (de la paleta de cada marca) */
  accent: string;
  category: Record<Lang, string>;
  tagline: Record<Lang, string>;
  services: Record<Lang, string[]>;
  summary: Record<Lang, string[]>; // párrafos
}

// El orden define el grid y la numeración 01–08.
export const projects: Project[] = [
  {
    slug: "muxum",
    name: "Muxum",
    year: "2024",
    accent: "#c8d400",
    category: { es: "Branding & Packaging", en: "Branding & Packaging" },
    tagline: {
      es: "Bienestar funcional, sin ruido.",
      en: "Functional wellness, no noise.",
    },
    services: {
      es: ["Identidad de marca", "Naming", "Packaging", "Dirección de arte"],
      en: ["Brand identity", "Naming", "Packaging", "Art direction"],
    },
    summary: {
      es: [
        "Muxum es una línea de suplementos funcionales a base de hongos —reishi, cordyceps, melena de león— pensada para una nueva generación que cuida su bienestar sin complicarse.",
        "Construí una identidad limpia y contemporánea: un wordmark con un guiño humano escondido en la tipografía, un verde lima inconfundible y un sistema de packaging que distingue cada fórmula entre goteros y cápsulas. El resultado es una marca que se siente moderna, confiable y fácil de reconocer en anaquel.",
      ],
      en: [
        "Muxum is a line of functional mushroom supplements —reishi, cordyceps, lion's mane— made for a new generation that takes care of their wellbeing without the fuss.",
        "I built a clean, contemporary identity: a wordmark with a human wink hidden in the type, an unmistakable lime green and a packaging system that separates every formula across droppers and capsules. The result is a brand that feels modern, trustworthy and easy to spot on shelf.",
      ],
    },
  },
  {
    slug: "cafe-jaguar",
    name: "Café Jaguar",
    year: "2023",
    accent: "#1f5d4c",
    category: { es: "Branding & Packaging", en: "Branding & Packaging" },
    tagline: {
      es: "Café de origen, espíritu salvaje.",
      en: "Single-origin coffee, wild spirit.",
    },
    services: {
      es: ["Identidad de marca", "Ilustración", "Packaging", "Dirección de arte"],
      en: ["Brand identity", "Illustration", "Packaging", "Art direction"],
    },
    summary: {
      es: [
        "Café Jaguar es café de especialidad de cosecha de selva. La marca rinde homenaje a su origen con un jaguar geométrico construido a partir de granos y manchas, símbolo de fuerza y naturaleza.",
        "El sistema combina un verde profundo con un naranja terroso para un empaque que se siente premium y honesto a la vez. La identidad se aplica de bolsas de grano a molido, manteniendo siempre el carácter del animal como héroe.",
      ],
      en: [
        "Café Jaguar is specialty coffee harvested from the rainforest. The brand honours its origin with a geometric jaguar built from beans and spots — a symbol of strength and nature.",
        "The system pairs a deep green with an earthy orange for packaging that feels premium and honest at once. The identity scales from whole-bean to ground bags, always keeping the animal as the hero.",
      ],
    },
  },
  {
    slug: "bam",
    name: "BAM",
    year: "2023",
    accent: "#b7c34a",
    category: { es: "Branding & Identidad", en: "Branding & Identity" },
    tagline: {
      es: "De los granos, a los momentos.",
      en: "From beans, to moments.",
    },
    services: {
      es: ["Identidad de marca", "Señalética", "Material impreso", "Merch"],
      en: ["Brand identity", "Signage", "Print", "Merch"],
    },
    summary: {
      es: [
        "BAM —Beans and More— es una cafetería de barrio que quería sentirse cercana sin perder estilo. La marca nace de esa idea: el café como excusa para los momentos.",
        "Diseñé una identidad cálida y flexible que vive en vasos, carteles, ventanas, playeras y gorras. Un sistema sencillo de aplicar para un equipo pequeño, pero con suficiente personalidad para volverse reconocible en la calle.",
      ],
      en: [
        "BAM —Beans and More— is a neighbourhood coffee shop that wanted to feel close without losing style. The brand grows from that idea: coffee as an excuse for moments.",
        "I designed a warm, flexible identity that lives across cups, posters, windows, tees and caps. A system that's simple for a small team to apply, yet has enough personality to become recognisable on the street.",
      ],
    },
  },
  {
    slug: "moujo",
    name: "Moujo",
    year: "2024",
    accent: "#e4322b",
    category: { es: "Branding & Dirección de arte", en: "Branding & Art Direction" },
    tagline: {
      es: "Juego, color y carácter.",
      en: "Play, color and character.",
    },
    services: {
      es: ["Identidad de marca", "Personaje", "Merch & apparel", "Espacio"],
      en: ["Brand identity", "Character", "Merch & apparel", "Space"],
    },
    summary: {
      es: [
        "Moujo es una marca lúdica construida alrededor de un personaje: un pequeño bufón que cambia de color y de humor. Una identidad pensada para no tomarse demasiado en serio.",
        "Desarrollé un sistema maximalista de colores primarios que salta de totebags, hoodies y pines a un espacio físico vibrante. Cada aplicación es una excusa para jugar, manteniendo siempre reconocible al personaje.",
      ],
      en: [
        "Moujo is a playful brand built around a character: a little jester that shifts color and mood. An identity designed not to take itself too seriously.",
        "I developed a maximalist primary-color system that jumps from totebags, hoodies and pins to a vibrant physical space. Every application is an excuse to play, while keeping the character instantly recognisable.",
      ],
    },
  },
  {
    slug: "la-corner",
    name: "La Corner",
    year: "2023",
    accent: "#0fb39a",
    category: { es: "Branding & Packaging", en: "Branding & Packaging" },
    tagline: {
      es: "Antojo mexicano, con picante.",
      en: "Mexican street snacks, with heat.",
    },
    services: {
      es: ["Identidad de marca", "Ilustración", "Packaging", "Señalética"],
      en: ["Brand identity", "Illustration", "Packaging", "Signage"],
    },
    summary: {
      es: [
        "La Corner lleva el antojito mexicano —esquites, elotes y tostiesquites— a la calle con orgullo y picante. «From Mexico, with Heat» resume su actitud.",
        "Creé una mascota de elote llena de carácter y un sistema de color turquesa, amarillo y rojo que grita sabor. La identidad viste desde el carrito y el menú hasta las playeras del equipo, lista para crecer como franquicia.",
      ],
      en: [
        "La Corner brings Mexican street snacks —esquites, elotes and tostiesquites— to the corner with pride and heat. \"From Mexico, with Heat\" sums up its attitude.",
        "I created a characterful corn mascot and a turquoise, yellow and red system that screams flavour. The identity dresses everything from the cart and menu to the team's tees — ready to scale as a franchise.",
      ],
    },
  },
  {
    slug: "boba",
    name: "Boba",
    year: "2024",
    accent: "#7b4bd0",
    category: { es: "Branding & Packaging", en: "Branding & Packaging" },
    tagline: {
      es: "Bubble tea con actitud.",
      en: "Bubble tea with attitude.",
    },
    services: {
      es: ["Identidad de marca", "Packaging"],
      en: ["Brand identity", "Packaging"],
    },
    summary: {
      es: [
        "Una propuesta de marca para una tienda de bubble tea joven y desenfadada, donde el packaging es parte de la experiencia.",
        "El diseño de las bolsas convierte algo tan simple como llevarte la bebida en un objeto que dan ganas de fotografiar y compartir.",
      ],
      en: [
        "A brand proposal for a young, easygoing bubble tea shop, where packaging is part of the experience.",
        "The bag design turns something as simple as a takeaway into an object you actually want to photograph and share.",
      ],
    },
  },
  {
    slug: "fantasma-lab",
    name: "Fantasma Lab",
    year: "2024",
    accent: "#1b5cff",
    category: { es: "Branding & Identidad", en: "Branding & Identity" },
    tagline: {
      es: "Ideas que aparecen de la nada.",
      en: "Ideas out of thin air.",
    },
    services: {
      es: ["Identidad de marca", "Personaje", "Papelería"],
      en: ["Brand identity", "Character", "Stationery"],
    },
    summary: {
      es: [
        "Fantasma Lab es un estudio creativo con una mascota encantadora: «Ghosty», un fantasma curioso que da cara a la marca.",
        "Diseñé una identidad limpia y un poco juguetona, que equilibra lo profesional con lo simpático. Se aplica en papelería, tarjetas y soportes digitales manteniendo siempre ese aire de laboratorio de ideas.",
      ],
      en: [
        "Fantasma Lab is a creative studio with a charming mascot: \"Ghosty\", a curious little ghost that becomes the face of the brand.",
        "I designed a clean, slightly playful identity that balances professional with friendly. It applies across stationery, cards and digital, always keeping that idea-lab feeling.",
      ],
    },
  },
  {
    slug: "unfinishd",
    name: "Unfinishd",
    year: "2023",
    accent: "#121212",
    category: { es: "Branding & Identidad", en: "Branding & Identity" },
    tagline: {
      es: "Nunca terminado, siempre en proceso.",
      en: "Never finished, always in process.",
    },
    services: {
      es: ["Identidad de marca", "Apparel", "Etiquetas"],
      en: ["Brand identity", "Apparel", "Labels"],
    },
    summary: {
      es: [
        "Unfinishd es una marca de streetwear cuya filosofía es el proceso: lo imperfecto, lo que sigue evolucionando.",
        "El logotipo y las etiquetas traducen esa idea en un sistema crudo y honesto, pensado para prendas que se sienten auténticas y atemporales.",
      ],
      en: [
        "Unfinishd is a streetwear brand whose philosophy is the process itself: the imperfect, the still-evolving.",
        "The logotype and tags translate that idea into a raw, honest system, made for garments that feel authentic and timeless.",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
