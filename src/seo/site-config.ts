/**
 * SEO e dados estruturados — Fort Fitness Camaquã.
 * Defina `VITE_SITE_URL` no deploy (ex.: https://www.fortfitness.com.br) para canonical, Open Graph e imagens absolutas.
 */

export const BUSINESS = {
  name: "Fort Fitness Camaquã",
  shortName: "Fort Fitness",
  /** Resumo para meta description (≈150–160 caracteres) */
  tagline:
    "Academia em Camaquã (Bairro Pires): musculação, treino funcional, vestiário e horários estendidos. Evolua com a gente.",
  /** Descrição mais longa para fallback / compartilhamento */
  description:
    "Fort Fitness Camaquã — academia no Bairro Pires com musculação, treino funcional, avaliação física e equipe qualificada. Não é só estética: é autoestima e saúde. Vem treinar em Camaquã, RS.",
  streetAddress: "Rua Nero Veiga Pires - Viégas, 379",
  addressLocality: "Camaquã",
  addressRegion: "RS",
  addressCountry: "BR",
  neighborhood: "Bairro planejado Pires",
  latitude: -30.8674023,
  longitude: -51.8252522,
  googleMapsUrl: "https://maps.google.com/?q=Nero+Veiga+Pires+379+Camaquã+RS",
  /** Atualize com o Instagram real quando existir */
  instagramUrl: "" as string,
} as const;

const BUSINESS_KEYWORDS =
  "academia Camaquã, academia em Camaquã RS, musculação Camaquã, treino funcional Camaquã, ginásio Camaquã, Fort Fitness, Bairro Pires, academia perto de mim Camaquã";

const TITLE_HOME = `${BUSINESS.name} — Academia | Musculação e funcional em Camaquã, RS`;

export function getPublicOrigin(): string {
  const raw = import.meta.env.VITE_SITE_URL;
  if (typeof raw !== "string") return "";
  const t = raw.trim();
  if (!t) return "";
  try {
    return new URL(t).origin;
  } catch {
    return "";
  }
}

function absoluteUrl(origin: string, pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${path}`;
}

function exerciseGymNode(origin: string | undefined, heroImagePath: string, logoImagePath: string): Record<string, unknown> {
  const pageUrl = origin ? `${origin}/` : undefined;
  const images: string[] = [];
  if (origin) {
    images.push(absoluteUrl(origin, heroImagePath));
    images.push(absoluteUrl(origin, logoImagePath));
  }

  const sameAs: string[] = [];
  if (BUSINESS.instagramUrl) sameAs.push(BUSINESS.instagramUrl);

  return {
    "@type": "ExerciseGym",
    ...(pageUrl ? { "@id": `${pageUrl}#local`, url: pageUrl } : {}),
    name: BUSINESS.name,
    description: BUSINESS.description,
    ...(images.length ? { image: images } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.streetAddress}, ${BUSINESS.neighborhood}`,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: BUSINESS.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "06:30",
        closes: "13:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "14:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "12:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "13:00",
        closes: "16:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "Camaquã",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Rio Grande do Sul",
      },
    },
    priceRange: "$$",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Musculação" },
      { "@type": "LocationFeatureSpecification", name: "Treino funcional" },
      { "@type": "LocationFeatureSpecification", name: "Vestiário" },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi" },
    ],
  };
}

function webSiteNode(origin: string): Record<string, unknown> {
  const base = `${origin}/`;
  return {
    "@type": "WebSite",
    "@id": `${base}#website`,
    name: BUSINESS.name,
    url: base,
    description: BUSINESS.tagline,
    inLanguage: "pt-BR",
    publisher: { "@id": `${base}#local` },
  };
}

export function buildHomeStructuredData(heroImagePath: string, logoImagePath: string): Record<string, unknown> {
  const origin = getPublicOrigin();
  const graph: Array<Record<string, unknown>> = [exerciseGymNode(origin || undefined, heroImagePath, logoImagePath)];
  if (origin) graph.push(webSiteNode(origin));
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildHomeHeadMeta(heroImagePath: string, logoImagePath: string): Array<Record<string, unknown>> {
  const origin = getPublicOrigin();
  const canonical = origin ? `${origin}/` : undefined;
  const ogImage = origin ? absoluteUrl(origin, heroImagePath) : undefined;

  const meta: Array<Record<string, unknown>> = [
    { title: TITLE_HOME },
    { name: "description", content: BUSINESS.tagline },
    { name: "keywords", content: BUSINESS_KEYWORDS },
    { name: "author", content: BUSINESS.shortName },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    { name: "googlebot", content: "index, follow" },
    { name: "language", content: "Portuguese" },
    { name: "geo.region", content: "BR-RS" },
    { name: "geo.placename", content: "Camaquã" },
    { name: "geo.position", content: `${BUSINESS.latitude};${BUSINESS.longitude}` },
    { name: "ICBM", content: `${BUSINESS.latitude}, ${BUSINESS.longitude}` },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:site_name", content: BUSINESS.name },
    { property: "og:title", content: TITLE_HOME },
    { property: "og:description", content: BUSINESS.tagline },
    ...(canonical ? [{ property: "og:url", content: canonical }] : []),
    ...(ogImage ? [{ property: "og:image", content: ogImage }] : []),
    ...(ogImage ? [{ property: "og:image:alt", content: `Fachada e treino — ${BUSINESS.name}` }] : []),
    { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: TITLE_HOME },
    { name: "twitter:description", content: BUSINESS.tagline },
    ...(ogImage ? [{ name: "twitter:image", content: ogImage }] : []),
    { name: "theme-color", content: "#02e00d" },
    { name: "apple-mobile-web-app-title", content: BUSINESS.shortName },
    { "script:ld+json": buildHomeStructuredData(heroImagePath, logoImagePath) },
  ];

  return meta;
}

export function buildHomeHeadLinks(heroImagePath: string): Array<Record<string, string>> {
  const origin = getPublicOrigin();
  const links: Array<Record<string, string>> = [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600&display=swap",
    },
  ];
  if (origin) {
    links.push({ rel: "canonical", href: `${origin}/` });
    links.push({ rel: "alternate", hreflang: "pt-BR", href: `${origin}/` });
    links.push({ rel: "alternate", hreflang: "x-default", href: `${origin}/` });
    links.push({ rel: "preload", href: absoluteUrl(origin, heroImagePath), as: "image" });
  }
  return links;
}

export const ROOT_FALLBACK_TITLE = `${BUSINESS.shortName} — Academia em Camaquã, RS`;
export const ROOT_FALLBACK_DESCRIPTION = BUSINESS.tagline;
