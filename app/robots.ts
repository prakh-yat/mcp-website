import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { NOINDEX } from "@/lib/site";
export const dynamic = "force-static";
// Crawling stays allowed while NOINDEX is on: a crawler has to fetch a page to see its noindex.
export default function robots(): MetadataRoute.Robots {
  return NOINDEX ? { rules: [{ userAgent: "*", allow: "/" }] } : { rules: [{ userAgent: "*", allow: "/" }], sitemap: abs("/sitemap.xml") };
}
