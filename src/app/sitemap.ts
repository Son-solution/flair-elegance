import type { MetadataRoute } from "next";
import { legalNav, mainNav, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...mainNav.flatMap((n) => [n.href, ...(n.children?.map((c) => c.href) ?? [])]), ...legalNav.map((n) => n.href)];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
