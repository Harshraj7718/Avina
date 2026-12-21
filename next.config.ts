import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "fwyqdxqjfcxcpbijqpxu.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
    formats: ["image/avif", "image/webp"],
    // Optimised images are cached in the browser / CDN for 31 days instead of 4 hours
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  // Long-lived caching for the site's own media (renamed whenever a file changes)
  async headers() {
    const media = "public, max-age=2592000, stale-while-revalidate=604800"
    return ["/hero", "/products", "/process", "/videos", "/brand"].map((dir) => ({
      source: `${dir}/:path*`,
      headers: [{ key: "Cache-Control", value: media }],
    }))
  },
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  compress: true,
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["lucide-react", "motion", "gsap"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
