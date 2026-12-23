import type { MetadataRoute } from "next"
import { SITE_URL } from "@/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/menus", "/locations", "/reservations", "/about"].map((p) => ({ url: `${SITE_URL}${p}` }))
}
