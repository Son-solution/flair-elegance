import type { NextConfig } from "next";
import { site } from "./src/lib/site";

/**
 * STATIC_EXPORT=1 produces a fully static preview build in `out/`
 * (used for visual review). The default build targets Vercel.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const, trailingSlash: true } : {}),
  images: {
    // Images are pre-optimised (WebP, monochrome) in /public/images.
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  // Client preview: every response carries a noindex header (headers() is not
  // available in static export, where the meta robots tag covers it).
  ...(site.previewMode && !isStaticExport
    ? {
        async headers() {
          return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }];
        },
      }
    : {}),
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
