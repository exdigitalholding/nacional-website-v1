import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite acessar os recursos de dev (/_next/*) a partir de túneis
  // (Cloudflare quick tunnel etc.) sem o bloqueio cross-origin do Next 16.
  allowedDevOrigins: ["*.trycloudflare.com", "*.ngrok-free.app", "*.loca.lt"],
};

export default nextConfig;
