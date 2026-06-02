import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fixa a raiz do workspace: há mais de um package-lock na árvore de pastas
  // (um na home do usuário), e sem isso o Next 16 escolhe a raiz errada.
  turbopack: {
    root: __dirname,
  },

  // Entrega imagens em formatos modernos (AVIF/WebP) quando o navegador suporta.
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Permite acessar os recursos de dev (/_next/*) a partir de túneis
  // (Cloudflare quick tunnel etc.) sem o bloqueio cross-origin do Next 16.
  allowedDevOrigins: ["*.trycloudflare.com", "*.ngrok-free.app", "*.loca.lt"],
};

export default nextConfig;
