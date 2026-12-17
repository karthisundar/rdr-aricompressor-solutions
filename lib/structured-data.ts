import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";

type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: siteConfig.url + siteConfig.logo,
    email: businessConfig.email,
    telephone: businessConfig.phone,
    address: postalAddress(),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: businessConfig.phone,
      contactType: "sales and service",
      areaServed: "IN",
      availableLanguage: ["en", "ta"],
    },
  };
}

export function localBusinessSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    image: siteConfig.url + siteConfig.ogImage,
    url: siteConfig.url,
    email: businessConfig.email,
    telephone: businessConfig.phone,
    priceRange: "$$",
    address: postalAddress(),
    areaServed: businessConfig.servingAreas.map((a) => ({
      "@type": "Place",
      name: a,
    })),
    description: siteConfig.description,
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };
}

export function breadcrumbSchema(
  items: { name: string; href: string }[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function serviceSchema(service: {
  name: string;
  description: string;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${siteConfig.url}${service.path}`,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: businessConfig.phone,
      address: postalAddress(),
    },
    areaServed: "Chennai, Tamil Nadu, India",
  };
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: businessConfig.address.street,
    addressLocality: businessConfig.address.city,
    addressRegion: businessConfig.address.state,
    postalCode: businessConfig.address.postalCode,
    addressCountry: businessConfig.address.countryCode,
  };
}
