import type { MetadataRoute } from "next"
import { SITE_URL } from "@/site"

/** Crawling allowed so engines can read the noindex tag (sample business). */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE_URL}/sitemap.xml` }
}
