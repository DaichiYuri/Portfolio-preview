import type { Metadata } from "next";
import { SITE_URL, profile } from "@content/profile";
import { IS_CANONICAL_DEPLOY } from "./paths";

export const absUrl = (path = "/") => `${SITE_URL}${path}`;

/** Per-page metadata with canonical URL and Open Graph image. */
export function pageMeta({ title, description, path, image = "/og/default.jpg", type = "website" }: {
  title: string; description: string; path: string; image?: string; type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absUrl(path) },
    openGraph: { title, description, url: absUrl(path), siteName: `${profile.name} · The Sky Atlas`, type, images: [{ url: absUrl(image), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [absUrl(image)] },
    robots: IS_CANONICAL_DEPLOY ? undefined : { index: false, follow: false },
  };
}
