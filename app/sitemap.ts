import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { team } from "@/content/sections";

/**
 * sitemap.xml — gerado a partir das rotas reais do app.
 * Os perfis do time são derivados do conteúdo, então novos membros entram
 * no sitemap automaticamente.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/cases"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/logistica"), changeFrequency: "monthly", priority: 0.8 },
  ];

  const teamRoutes: MetadataRoute.Sitemap = team.members.map((m) => ({
    url: absoluteUrl(`/time/${m.slug}`),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...teamRoutes].map((entry) => ({
    ...entry,
    lastModified,
  }));
}
