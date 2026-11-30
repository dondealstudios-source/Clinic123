import type { Metadata } from "next";
import { BRAND } from "./site-info";
import { siteUrl } from "./site-url";

export async function publicPageMetadata(path: string, title: string, description: string): Promise<Metadata> {
  const base = await siteUrl();
  const url = new URL(path, base);
  const image = new URL("/hero-illustration.png", base);
  const socialTitle = `${title} | ${BRAND.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: BRAND.name, locale: "en_IN", title: socialTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
