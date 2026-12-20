export const siteConfig = {
  name: "RDR Air Solutions",
  legalName: "RDR Air Solutions",
  url: "https://rdrairsolutions.com",
  ogImage: "/images/hero/complete-system-installation.jpeg",
  logo: "/images/logo/rdr-logo.svg",
  description:
    "RDR Air Solutions provides industrial air compressor sales, 24/7 piston and screw compressor service, maintenance, air dryers, filters, receiver tanks, and genuine spare parts in Vanagaram, Chennai.",
  defaultTitle: "RDR Air Solutions | Industrial Air Compressors & 24/7 Service in Chennai",
  defaultDescription:
    "Industrial air compressor solutions, 24/7 piston and screw compressor service support, maintenance, repairs, air treatment equipment, and spare parts in Vanagaram, Chennai - 600 095.",
  defaultKeywords: [
    "Air Compressor Supplier Chennai",
    "Industrial Air Compressors Chennai",
    "Piston Air Compressor Service Chennai",
    "Screw Air Compressor Service Chennai",
    "Air Compressor Repair Chennai",
    "Compressor Spare Parts Chennai",
    "24/7 Air Compressor Service Chennai",
    "Vanagaram air compressor",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Products", href: "/products/" },
    { label: "Industries", href: "/industries/" },
    { label: "Services", href: "/services/" },
    { label: "Spare Parts", href: "/spare-parts/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  cta: {
    primary: "Get a Quote",
    secondary: "Enquire on WhatsApp",
    tertiary: "Explore Our Products",
  },
} as const;

export type NavItem = { label: string; href: string };
