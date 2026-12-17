export const siteConfig = {
  name: "RDR Air Solutions",
  legalName: "RDR Air Solutions",
  url: "https://rdrairsolutions.com",
  ogImage: "/images/og-image.jpg",
  logo: "/images/logo.png",
  description:
    "RDR Air Solutions provides complete industrial compressed air solutions in Chennai — air compressor sales, servicing, maintenance, rental and spare parts support.",
  defaultTitle: "RDR Air Solutions | Industrial Air Compressors & Services in Chennai",
  defaultDescription:
    "Industrial air compressor sales, servicing, maintenance, rental and spare parts in Chennai. RDR Air Solutions keeps your compressed air systems running reliably.",
  defaultKeywords: [
    "air compressor Chennai",
    "industrial air compressors",
    "air compressor service Chennai",
    "compressor rental Chennai",
    "air compressor spare parts",
    "screw air compressor",
    "reciprocating air compressor",
    "compressed air solutions",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Products", href: "/products/" },
    { label: "Services", href: "/services/" },
    { label: "Industries", href: "/industries/" },
    { label: "Contact", href: "/contact/" },
  ],
  cta: {
    primary: "Request a Quote",
    secondary: "Call Our Experts",
    tertiary: "Explore Our Services",
  },
} as const;

export type NavItem = { label: string; href: string };
