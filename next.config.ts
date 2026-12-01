import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  experimental: {
    // A standalone 404 page: the site has two root layouts (ru and kk).
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.tildacdn.pro",
      },
      {
        protocol: "https",
        hostname: "erp.cosdox.com",
      },
      {
        protocol: "https",
        hostname: "www.cosdox.co.kr",
      },
    ],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "cosdox.skin",
          },
        ],
        destination: "https://cosdox.com.kz/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.cosdox.skin",
          },
        ],
        destination: "https://cosdox.com.kz/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
