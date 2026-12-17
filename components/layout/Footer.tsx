import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { businessConfig } from "@/config/business";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import { Wind } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Services", href: "/services/" },
  { label: "Compressor Rental", href: "/compressor-rental/" },
  { label: "Spare Parts", href: "/spare-parts/" },
  { label: "Industries We Serve", href: "/industries/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white/70">
      <div className="container-wide grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="RDR Air Solutions home">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-white">
              <Wind className="h-6 w-6" aria-hidden />
            </span>
            <span className="font-display text-lg font-bold text-white">
              RDR <span className="text-brand-light">Air Solutions</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Complete compressed air solutions for industrial and commercial
            needs — sales, service, maintenance, rental and spare parts support
            in Chennai and across Tamil Nadu.
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer products and services">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Products &amp; Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {products.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}/`} className="transition-colors hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
            {services.slice(0, 3).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="transition-colors hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden />
              <span>
                {businessConfig.address.street}, {businessConfig.address.city} –{" "}
                {businessConfig.address.postalCode}, {businessConfig.address.state},{" "}
                {businessConfig.address.country}
              </span>
            </li>
            <li>
              <a href={businessConfig.phoneHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden />
                {businessConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${businessConfig.email}`}
                className="flex gap-3 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden />
                {businessConfig.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 transition-colors hover:text-white"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden />
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} RDR Air Solutions. All rights reserved.</p>
          <p>
            Serving {businessConfig.address.city} &amp; Tamil Nadu |{" "}
            <Link href="/privacy-policy/" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
