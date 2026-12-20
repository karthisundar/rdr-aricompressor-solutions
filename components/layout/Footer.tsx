import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { RdrLogo } from "@/components/common/RdrLogo";
import { businessConfig } from "@/config/business";
import { productCategories } from "@/data/products";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Industries", href: "/industries/" },
  { label: "Services", href: "/services/" },
  { label: "Spare Parts", href: "/spare-parts/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact Us", href: "/contact/" },
];

const serviceLinks = [
  { label: "All Services", href: "/services/" },
  { label: "Compressor Installation", href: "/services/compressor-installation/" },
  { label: "Compressor Servicing", href: "/services/compressor-servicing/" },
  { label: "Preventive Maintenance", href: "/services/preventive-maintenance/" },
  { label: "Compressor Repair", href: "/services/compressor-repair/" },
  { label: "Compressor Rental", href: "/compressor-rental/" },
  { label: "Spare Parts Supply", href: "/spare-parts/" },
  { label: "FAQ", href: "/faq/" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#293746] bg-[#080B0F] text-[#A7B3C2]">
      <div className="container-wide grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link href="/" aria-label="RDR Air Solutions home">
            <RdrLogo variant="dark" showTagline />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-[#A7B3C2]">
            Industrial air compressors, piston and screw compressor servicing,
            preventive maintenance, air treatment equipment, and spare parts
            support serving Vanagaram, Chennai and nearby industrial belts.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#F28C28]/40 bg-[#F28C28]/10 px-3 py-2 text-xs font-semibold text-[#F5F7FA]">
            <Clock className="h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
            {businessConfig.serviceBadge}
          </div>
          <nav aria-label="Footer company links" className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {quickLinks.slice(0, 4).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-medium text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <nav aria-label="Footer product categories">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
            Products
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/products/fixed-speed-compressors/"
                className="text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
              >
                Fixed-Speed Compressors
              </Link>
            </li>
            <li>
              <Link
                href="/products/variable-speed-compressors/"
                className="text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
              >
                Variable-Speed Compressors
              </Link>
            </li>
            {productCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={
                    c.slug === "spare-parts"
                      ? "/spare-parts/"
                      : `/products/?category=${encodeURIComponent(c.name)}`
                  }
                  className="text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services and support">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
            Services &amp; Support
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]"
                aria-hidden
              />
              <span className="text-[#A7B3C2]">
                {businessConfig.address.street}, {businessConfig.address.city} –{" "}
                {businessConfig.address.postalCode},{" "}
                {businessConfig.address.state}
              </span>
            </li>
            {businessConfig.phoneNumbers.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  className="flex gap-3 text-[#F5F7FA]/90 transition-colors hover:text-[#F28C28]"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]"
                    aria-hidden
                  />
                  <span>{p.label}</span>
                </a>
              </li>
            ))}
            <li>
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="flex min-w-0 gap-3 text-[#A7B3C2] transition-colors hover:text-[#F28C28]"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3C82C5]"
                    aria-hidden
                  />
                  <span className="break-all">{businessConfig.email}</span>
                </a>
            </li>
            <li className="pt-1">
              <a
                href={whatsappUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#22C55E] px-4 py-2 text-xs font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Enquire on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#293746]/70">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-5 text-xs text-[#A7B3C2]/80 sm:flex-row">
          <p>© {new Date().getFullYear()} RDR Air Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/privacy-policy/"
              className="transition-colors hover:text-[#F28C28]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="transition-colors hover:text-[#F28C28]"
            >
              Terms &amp; Conditions
            </Link>
            <Link href="/faq/" className="transition-colors hover:text-[#F28C28]">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
