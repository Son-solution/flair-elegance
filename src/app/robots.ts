import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Preview: crawling stays allowed on purpose so crawlers can actually read the
  // "noindex" signals (meta robots + X-Robots-Tag header). A robots.txt block alone
  // would hide those signals and linked URLs could still be indexed. No sitemap.
  return site.previewMode
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
