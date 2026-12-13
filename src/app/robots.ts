import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/seo";
import { IS_CANONICAL_DEPLOY } from "@/lib/paths";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Note: GitHub Pages serves this at /Portfolio/robots.txt, which crawlers don't read for the
  // github.io origin. Per-page robots meta + sitemap submission in Search Console do the real work.
  return IS_CANONICAL_DEPLOY
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: absUrl("/sitemap.xml") }
    : { rules: { userAgent: "*", disallow: "/" } };
}
