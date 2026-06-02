/**
 * Configuração central do site — fonte única para SEO, metadata, robots e sitemap.
 *
 * O domínio de produção pode ser sobrescrito por variável de ambiente
 * (NEXT_PUBLIC_SITE_URL) sem mexer no código. Se nada for definido, usamos
 * o domínio institucional padrão.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nacionalsoftware.com.br"
).replace(/\/$/, "");

export const SITE = {
  name: "Nacional Software House",
  shortName: "Nacional Software",
  url: SITE_URL,
  locale: "pt_BR",
  description:
    "Software house brasileira inspirada na precisão de Ayrton Senna. Sistemas críticos sob medida para logística, jurídico e saúde — decididos rápido, executados sem enrolação.",
  tagline: "Software para quem anda.",
  email: "contato@nacionalsoftware.com.br",
  city: "Curitiba",
  region: "PR",
  country: "BR",
  twitterHandle: "@nacionalsoftware",
} as const;

/** Caminho absoluto a partir do domínio (para canonical / og / sitemap). */
export const absoluteUrl = (path = "") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
