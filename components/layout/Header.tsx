"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import { RdrLogo } from "@/components/common/RdrLogo";
import { businessConfig } from "@/config/business";
import { productCategories } from "@/data/products";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

type DropdownItem = { label: string; href: string; desc?: string };

const productMenuItems: DropdownItem[] = [
  {
    label: "Fixed-Speed Compressors",
    href: "/products/fixed-speed-compressors/",
    desc: "Steady, continuous-duty rotary screw air compressors",
  },
  {
    label: "Variable-Speed Compressors",
    href: "/products/variable-speed-compressors/",
    desc: "Adaptive output screw compressors including SL 30 7V",
  },
  ...productCategories.map((c) => ({
    label: c.name,
    href:
      c.slug === "spare-parts"
        ? "/spare-parts/"
        : `/products/?category=${encodeURIComponent(c.name)}`,
    desc: c.shortDescription,
  })),
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Products", href: "/products/", dropdown: productMenuItems },
  { label: "Industries", href: "/industries/" },
  { label: "Services", href: "/services/" },
  { label: "Spare Parts", href: "/spare-parts/" },
  { label: "Contact", href: "/contact/" },
];

// Temporary visibility filter — set back to `navItems` to restore all menu items
const VISIBLE_NAV_LABELS: Record<string, string> = {
  Home: "Home",
  "About Us": "About",
  Contact: "Contact Us",
};

const visibleNavItems = navItems
  .filter((item) => item.label in VISIBLE_NAV_LABELS)
  .map((item) => ({ ...item, displayLabel: VISIBLE_NAV_LABELS[item.label] }));

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#293746] bg-[#111820]/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-xl shadow-black/40" : ""
      }`}
    >
      {/* Top Utility Bar — visible at xl (1280px+) so 1024px never crowds */}
      <div className="hidden border-b border-[#293746]/80 bg-[#0B0F14] text-[#A7B3C2] lg:block">
        <div className="container-wide flex h-9 items-center justify-between gap-4 text-xs">
          <div className="flex min-w-0 items-center gap-4">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#F5F7FA]">
              <Clock className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden />
              {businessConfig.serviceBadge}
            </span>
            <span className="hidden items-center gap-1.5 xl:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#3C82C5]" aria-hidden />
              {businessConfig.address.shortLocation}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3 xl:gap-4">
            {businessConfig.phoneNumbers.map((p) => (
              <a
                key={p.label}
                href={p.href}
                className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#F5F7FA]/85 transition-colors hover:text-[#F28C28]"
              >
                <Phone className="h-3 w-3 text-[#F28C28]" aria-hidden />
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-wide flex h-[64px] items-center justify-between gap-2 sm:h-[70px] sm:gap-4 xl:h-[76px]">
        <Link
          href="/"
          className="min-w-0 shrink rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          aria-label="RDR Air Solutions home"
        >
          <RdrLogo variant="dark" />
        </Link>

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {visibleNavItems.map((entry) => {
              const hasDrop = Boolean(entry.dropdown);
              const isActive =
                entry.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(entry.href.replace(/\/$/, ""));

              return (
                <li
                  key={entry.label}
                  className="relative"
                  onMouseEnter={() => hasDrop && setOpenDropdown(entry.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">
                    <Link
                      href={entry.href}
                      className={`rounded-md px-3 py-2 text-[14.5px] font-semibold transition-colors hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] ${
                        isActive ? "text-[#F28C28]" : "text-[#F5F7FA]"
                      }`}
                      aria-haspopup={hasDrop ? "true" : undefined}
                      aria-expanded={hasDrop ? openDropdown === entry.label : undefined}
                    >
                      {entry.displayLabel}
                    </Link>
                    {hasDrop && (
                      <button
                        type="button"
                        aria-label={`Toggle ${entry.label} menu`}
                        aria-expanded={openDropdown === entry.label}
                        className="-ml-1.5 rounded-md p-1 text-[#A7B3C2] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === entry.label ? null : entry.label
                          )
                        }
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            openDropdown === entry.label ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                    )}
                  </div>

                  {/* Dark Industrial Mega Dropdown */}
                  {hasDrop && openDropdown === entry.label && (
                    <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-2">
                      <div className="overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] p-4 shadow-2xl shadow-black/60">
                        <div className="mb-3 flex items-center justify-between border-b border-[#293746] pb-2.5">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#A7B3C2]">
                            Compressed Air Products
                          </span>
                          <Link
                            href="/products/"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#F28C28] hover:underline"
                            onClick={() => setOpenDropdown(null)}
                          >
                            View All Products
                            <ArrowRight className="h-3 w-3" aria-hidden />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {entry.dropdown!.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="group rounded-lg px-3 py-2.5 transition-colors hover:bg-[#1C2733] focus-visible:bg-[#1C2733] focus-visible:outline-none"
                              onClick={() => setOpenDropdown(null)}
                            >
                              <span className="block text-sm font-semibold text-[#F5F7FA] group-hover:text-[#F28C28]">
                                {item.label}
                              </span>
                              {item.desc && (
                                <span className="mt-0.5 line-clamp-1 block text-xs text-[#A7B3C2]">
                                  {item.desc}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
          <a
            href={whatsappUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E] transition-colors hover:bg-[#22C55E] hover:text-[#0B0F14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
          </a>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#F28C28] px-5 py-2.5 text-sm font-bold text-[#0B0F14] shadow-sm transition-colors hover:bg-[#FFA448] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111820]"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <a
            href={businessConfig.phoneHref}
            aria-label={`Call ${businessConfig.phone}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#293746] bg-[#151E28] text-[#F28C28] hover:bg-[#F28C28] hover:text-[#0B0F14]"
          >
            <Phone className="h-5 w-5" aria-hidden />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#293746] bg-[#151E28] text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-t border-[#293746] bg-[#111820] transition-[max-height] duration-300 ease-in-out xl:hidden ${
          mobileOpen ? "max-h-[85vh] overflow-y-auto shadow-2xl" : "max-h-0 border-t-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="container-wide py-4">
          <ul className="space-y-1">
            {visibleNavItems.map((entry) => (
              <li key={entry.label}>
                {entry.dropdown ? (
                  <div>
                    <div className="flex items-center justify-between rounded-md px-3 py-2.5">
                      <Link
                        href={entry.href}
                        className="text-base font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
                      >
                        {entry.displayLabel}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileProductsOpen}
                        aria-label="Toggle Products submenu"
                        onClick={() => setMobileProductsOpen((v) => !v)}
                        className="rounded-md p-1.5 text-[#A7B3C2] hover:bg-[#1C2733] hover:text-[#F28C28]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                    </div>
                    {mobileProductsOpen && (
                      <ul className="ml-4 space-y-1 border-l-2 border-[#F28C28]/40 pl-3">
                        {entry.dropdown.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              className="block rounded-md px-3 py-2 text-sm font-medium text-[#A7B3C2] hover:bg-[#1C2733] hover:text-[#F28C28]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={entry.href}
                    className="block rounded-md px-3 py-2.5 text-base font-semibold text-[#F5F7FA] hover:bg-[#1C2733] hover:text-[#F28C28]"
                  >
                    {entry.displayLabel}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2.5 border-t border-[#293746] pt-4">
            <a
              href={whatsappUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#22C55E] px-5 py-3 text-sm font-bold text-[#0B0F14]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Enquire on WhatsApp
            </a>
            <Link
              href="/contact/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-5 py-3 text-sm font-bold text-[#0B0F14]"
            >
              Get a Quote
            </Link>
            <div className="grid grid-cols-1 gap-1 pt-2 text-center text-xs text-[#A7B3C2]">
              <p className="font-semibold text-[#F5F7FA]">
                {businessConfig.serviceBadge}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1">
                {businessConfig.phoneNumbers.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    className="font-medium text-[#F28C28] hover:underline"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
