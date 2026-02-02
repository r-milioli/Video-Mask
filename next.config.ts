import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  // Configurar para confiar em proxies (Traefik)
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
