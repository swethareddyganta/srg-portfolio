import type { MetadataRoute } from "next"
import { IS_DEV_SITE } from "@/components/dev-badge"

const SITE_URL = "https://www.swethareddyganta.com"

export default function robots(): MetadataRoute.Robots {
  // The dev deployment is for review only: keep every crawler out and publish no sitemap.
  if (IS_DEV_SITE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] }
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
