"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  primaryCta: { label: string; href: string };
  secondaryCta:
    | { type: "link"; label: string; href: string }
    | { type: "whatsapp"; label: string; message: string };
}

const SLIDES: HeroSlide[] = [
  {
    id: "brand-intro",
    eyebrow: businessConfig.serviceBadge,
    headline: "BUILT FOR INDUSTRIES THAT",
    accentWord: "KEEP MOVING.",
    subtitle: "Reliable Air Compressor Solutions for Real Industrial Work.",
    description:
      "RDR Air Solutions delivers dependable industrial air compressors, air treatment systems, genuine spare parts, and 24/7 piston and screw compressor service support in Vanagaram, Chennai.",
    image: "/images/hero/complete-system-installation.jpeg",
    imageAlt:
      "Complete industrial air compressor installation with screw compressor, vertical receiver tank, and refrigerated air dryer",
    imageFit: "cover",
    primaryCta: { label: "Explore Products", href: "/products/" },
    secondaryCta: {
      type: "whatsapp",
      label: "Enquire on WhatsApp",
      message: whatsappMessages.general,
    },
  },
  {
    id: "products-intro",
    eyebrow: "Fixed-Speed & Variable-Speed Solutions",
    headline: "RELIABLE AIR.",
    accentWord: "POWERFUL PERFORMANCE.",
    subtitle: "Air Compressor Solutions Built Around Your Industrial Needs.",
    description:
      "Explore tank-mounted and base-mounted rotary screw compressors, reciprocating piston compressors, refrigerated air dryers, inline filters, and vertical air receiver tanks.",
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt:
      "SL 7 tank-mounted rotary screw air compressor with integrated refrigerated air dryer",
    imageFit: "contain",
    primaryCta: { label: "Explore Products", href: "/products/" },
    secondaryCta: {
      type: "link",
      label: "Request a Quote",
      href: "/contact/",
    },
  },
  {
    id: "service-intro",
    eyebrow: "24/7 Piston & Screw Service Support",
    headline: "KEEP YOUR INDUSTRY",
    accentWord: "RUNNING.",
    subtitle: "Dependable Compressor Service, Maintenance & Spare Parts.",
    description:
      "Rapid breakdown assistance, preventive maintenance, compressor repair, technical diagnostics, and spare parts support from our local Chennai service team.",
    image: "/images/services/airend-assembly-inspection.jpeg",
    imageAlt:
      "Rotary screw compressor airend and solenoid valve assembly during maintenance inspection",
    imageFit: "cover",
    primaryCta: { label: "Explore Services", href: "/services/" },
    secondaryCta: {
      type: "link",
      label: "Contact Us",
      href: "/contact/",
    },
  },
];

const AUTO_INTERVAL_MS = 6500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = useCallback((index: number) => {
    setActiveIndex(((index % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prevIdx) => (prevIdx + 1) % SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50) prev();
    else if (delta < -50) next();
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  };

  const slide = SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured highlights slider"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden border-b border-[#293746] bg-[#0B0F14] text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F28C28]"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #293746 1px, transparent 1px), linear-gradient(to bottom, #293746 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="container-wide relative grid min-h-[500px] items-center gap-8 py-12 sm:min-h-[540px] sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Content Column */}
        <div key={slide.id} className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#F28C28]/40 bg-[#F28C28]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F28C28] sm:text-xs">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{slide.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-balance font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[52px]">
            {slide.headline}{" "}
            <span className="text-[#F28C28]">{slide.accentWord}</span>
          </h1>

          <p className="mt-3 text-base font-semibold text-[#3C82C5] sm:text-lg">
            {slide.subtitle}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
            {slide.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={slide.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-7 py-3.5 text-sm font-bold text-[#0B0F14] shadow-lg transition-colors hover:bg-[#FFA448] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            >
              {slide.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            {slide.secondaryCta.type === "whatsapp" ? (
              <a
                href={whatsappUrl(slide.secondaryCta.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#22C55E]/50 bg-[#22C55E]/15 px-6 py-3.5 text-sm font-bold text-[#22C55E] transition-colors hover:bg-[#22C55E] hover:text-[#0B0F14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {slide.secondaryCta.label}
              </a>
            ) : (
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#293746] bg-[#151E28] px-6 py-3.5 text-sm font-bold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {slide.secondaryCta.label}
              </Link>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#293746] pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA] sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
              <span>Piston &amp; Screw</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA] sm:text-sm">
              <Clock className="h-4 w-4 shrink-0 text-[#3C82C5]" aria-hidden />
              <span>24/7 Service</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FA] sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
              <span>Vanagaram, Chennai</span>
            </div>
          </div>
        </div>

        {/* Right Image Column — all 3 images mounted for zero-flash smooth cross-fade */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] p-3 shadow-2xl shadow-black/50 sm:p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#111820]">
              {SLIDES.map((s, idx) => {
                const active = idx === activeIndex;
                const sContain = s.imageFit === "contain";
                return (
                  <div
                    key={s.id}
                    aria-hidden={!active}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      active ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
                    } ${sContain ? "bg-[#F5F7FA] p-3 sm:p-5" : "bg-[#111820]"}`}
                  >
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={sContain ? "object-contain" : "object-cover"}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls: Prev | 3 Pagination Dots | Next */}
      <div className="container-wide relative flex items-center justify-between gap-4 pb-6 sm:pb-8">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${idx + 1}: ${s.headline} ${s.accentWord}`}
                onClick={() => goTo(idx)}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] ${
                  active
                    ? "w-8 bg-[#F28C28]"
                    : "w-2.5 bg-[#293746] hover:bg-[#A7B3C2]"
                }`}
              />
            );
          })}
          <span className="ml-2 text-xs font-semibold text-[#A7B3C2]">
            {activeIndex + 1} / {SLIDES.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#293746] bg-[#151E28] text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#293746] bg-[#151E28] text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
