import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * robots.txt — gerado dinamicamente.
 *
 * Liberamos todo o site para os buscadores tradicionais E para os principais
 * crawlers de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended etc.).
 * Para um site institucional, ser citado por assistentes de IA é desejável,
 * então permitimos explicitamente em vez de bloquear.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Buscadores + crawlers de IA: acesso total ao conteúdo público.
        userAgent: "*",
        allow: "/",
        // Rotas internas/artefatos que não devem ser indexados.
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl(),
  };
}
