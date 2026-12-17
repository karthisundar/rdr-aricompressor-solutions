"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Wind } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { businessConfig } from "@/config/business";
import { products } from "@/data/products";
import { services } from "@/data/services";

type DropdownItem = { label: string; href: string };

function ProductNavItems(): DropdownItem[] {
  return products.map((p) => ({
    label: p.name,
    href: `/products/${p.slug}/`,
  }));
}

function ServiceNavItems(): DropdownItem[] {
  return [
    { label: "All Services", href: "/services/" },
    ...services
      .filter((s) => s.slug !== "compressor-rental" && s.slug !== "spare-parts-supply")
      .map((s) => ({ label: s.name, href: `/services/${s.slug}/` })),
    { label: "Compressor Rental", href: "/compressor-rental/" },
    { label: "Spare Parts", href: "/spare-parts/" },
  ];
}

const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Products", href: "/products/", items: ProductNavItems },
  { label: "Services", href: "/services/", items: ServiceNavItems },
  { label: "Industries", href: "/industries/" },
  { label: "Contact", href: "/contact/" },
] as const;

type NavEntry = {
  label: string;
  href: string;
  items?: () => DropdownItem[];
};

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const navEntries: NavEntry[] = mainNav.map((entry) => ({
    label: entry.label,
    href: entry.href,
    items: "items" in entry ? (entry.items as () => DropdownItem[]) : undefined,
  }));

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border bg-surface transition-shadow ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="RDR Air Solutions home">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-white lg:h-11 lg:w-11">
            <Wind className="h-6 w-6" aria-hidden />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-heading lg:text-xl">
              RDR <span className="text-brand">Air Solutions</span>
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted2">
              Compressed Air Experts
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navEntries.map((entry) => {
              const hasDrop = !!entry.items;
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
                      className={`rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        isActive ? "text-brand" : "text-ink"
                      }`}
                      aria-haspopup={hasDrop ? "true" : undefined}
                      aria-expanded={hasDrop ? openDropdown === entry.label : undefined}
                    >
                      {entry.label}
                    </Link>
                    {hasDrop && (
                      <button
                        type="button"
                        aria-label={`Toggle ${entry.label} menu`}
                        aria-expanded={openDropdown === entry.label}
                        className="-ml-1 rounded-md p-1 text-muted2 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        onClick={() =>
                          setOpenDropdown(openDropdown === entry.label ? null : entry.label)
                        }
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${openDropdown === entry.label ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                    )}
                  </div>
                  {hasDrop && openDropdown === entry.label && (
                    <div className="absolute left-0 top-full z-50 w-64 pt-2">
                      <div className="overflow-hidden rounded-lg border border-border bg-popover py-2 shadow-lg">
                        {entry.items!().map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-ink transition-colors hover:bg-lightbg hover:text-brand focus-visible:outline-none focus-visible:bg-lightbg"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <a
            href={businessConfig.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {businessConfig.phone}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-heading transition-colors hover:bg-lightbg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-border bg-surface transition-[max-height] duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "max-h-[80vh] overflow-y-auto shadow-lg" : "max-h-0 border-t-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="container-wide py-4">
          <ul className="space-y-1">
            {navEntries.map((entry) => (
              <li key={entry.label}>
                {entry.items ? (
                  <MobileDropdown label={entry.label} href={entry.href} items={entry.items()} />
                ) : (
                  <Link
                    href={entry.href}
                    className="block rounded-md px-3 py-2.5 text-base font-medium text-ink hover:bg-lightbg hover:text-brand"
                  >
                    {entry.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <a
            href={businessConfig.phoneHref}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {businessConfig.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

function MobileDropdown({
  label,
  href,
  items,
}: {
  label: string;
  href: string;
  items: DropdownItem[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between rounded-md px-3 py-2.5">
        <Link href={href} className="text-base font-medium text-ink hover:text-brand">
          {label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Toggle ${label} submenu`}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-1 text-muted2 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      </div>
      {open && (
        <ul className="ml-4 space-y-1 border-l border-border pl-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-muted2 hover:bg-lightbg hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
