import type { MetadataRoute } from "next";
import { getPosts, getProjects, getStories } from "@/lib/content";
import { absUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/resume/", "/about/", "/projects/", "/pins/", "/pulps/", "/blog/"];
  return [
    ...pages.map((p) => ({ url: absUrl(p), priority: p === "/" || p === "/resume/" ? 1 : 0.7 })),
    ...getProjects().map((p) => ({ url: absUrl(`/projects/${p.slug}/`), priority: 0.6 })),
    ...getPosts().map((p) => ({ url: absUrl(`/blog/${p.slug}/`), priority: 0.5 })),
    ...getStories().map((s) => ({ url: absUrl(`/pulps/${s.slug}/`), priority: 0.5 })),
  ];
}
