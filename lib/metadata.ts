import type { Metadata } from "next";
import { seoConfig } from "@/config/seo";

export type PageSeoInput = {
  title?: string;
  description?: string;
  keywords?: string[];
  path: string;
  ogImage?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  keywords,
  path,
  ogImage,
  noIndex,
}: PageSeoInput): Metadata {
  const canonical = `${seoConfig.baseUrl}${path.endsWith("/") && path !== "/" ? path : path === "/" ? "/" : `${path}/`}`;
  const fullTitle = title
    ? `${title}`
    : seoConfig.defaultTitle;
  const desc = description ?? seoConfig.defaultDescription;
  const image = ogImage ?? seoConfig.defaultOgImage;

  return {
    title: fullTitle,
    description: desc,
    keywords: keywords ?? seoConfig.defaultKeywords,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: seoConfig.siteName,
      type: "website",
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: seoConfig.company }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [image],
    },
  };
}
