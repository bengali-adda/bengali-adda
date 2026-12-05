import type { Metadata } from "next";
import { site } from "@/content/site";

// Builds a page's metadata with matching Open Graph and Twitter card tags.
// A page's `openGraph` replaces the layout's whole object, so every page
// goes through this helper to keep the shared fields (site name, image) in place.
export function pageMetadata({
  title,
  description = site.description,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} · ${site.nameBn} | ${site.org}`;
  const image = { url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: `${site.name} · ${site.org}` };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      alternateLocale: ["bn_IN"],
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
