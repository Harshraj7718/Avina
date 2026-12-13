import type { MetadataRoute } from "next"
import { footerColumns, legalLinks, siteConfig } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/"])
  for (const col of footerColumns) for (const l of col.links) paths.add(l.href.split("#")[0])
  for (const l of legalLinks) paths.add(l.href.split("#")[0])
  paths.delete("/account/login")

  return [...paths].map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: path.startsWith("/collections") || path.startsWith("/category") ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/collections") || path.startsWith("/category") ? 0.8 : 0.5,
  }))
}
