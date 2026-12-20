import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0 },
    { path: "about/", priority: 0.8 },
    { path: "products/", priority: 0.9 },
    { path: "products/fixed-speed-compressors/", priority: 0.9 },
    { path: "products/variable-speed-compressors/", priority: 0.9 },
    { path: "services/", priority: 0.9 },
    { path: "compressor-rental/", priority: 0.8 },
    { path: "spare-parts/", priority: 0.8 },
    { path: "industries/", priority: 0.8 },
    { path: "contact/", priority: 0.9 },
    { path: "faq/", priority: 0.7 },
    { path: "privacy-policy/", priority: 0.3 },
    { path: "terms-and-conditions/", priority: 0.3 },
  ].map((page) => ({
    url: `${base}/${page.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: page.priority,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...productPages, ...servicePages];
}
