import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  output: 'standalone',
  /* config options here */
  async rewrites() {
    // Proxy API calls to backend during development to avoid CORS issues.
    return [
      {
        source: '/api/:path*',
        destination: process.env.NEXT_PUBLIC_API_BASE ? `${process.env.NEXT_PUBLIC_API_BASE.replace(/\/$/, '')}/api/:path*` : 'http://localhost:7001/api/:path*'
      }
    ];
  }
};

export default nextConfig;
