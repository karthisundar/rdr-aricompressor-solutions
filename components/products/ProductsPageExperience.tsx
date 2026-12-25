"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Wind,
  Zap,
  Gauge,
  CheckCircle2,
  Headphones,
  Phone,
  Mail,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { BrochureDownloadModal } from "@/components/products/BrochureDownloadModal";
import { businessConfig } from "@/config/business";

const CONCRETE_BG =
  "linear-gradient(128deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0.05) 65%, rgba(0,0,0,0.22) 100%), radial-gradient(circle at 75% 15%, #9ca0a4 0%, #6b6f73 50%, #4b4e52 100%)";

const SPOTLIGHT_SLIDES = [
  {
    id: "fixed-speed",
    title: "Fixed-Speed Screw Compressors: Dependable Air for Steady Demand",
    description:
      "Built for steady, continuous airflow requirements with straightforward installation, lockable service doors, and easy routine maintenance.",
    href: "/products/fixed-speed-compressors/",
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt: "Tank-mounted fixed-speed screw air compressor with integrated dryer",
  },
  {
    id: "variable-speed",
    title: "Variable-Speed Screw Compressors: Adaptive Air for Shifting Loads",
    description:
      "Verified SL 30 7V configuration (30 kW, 5.07 m³/min, 7 bar.g) engineered to pair smoothly with vertical receiver tanks and air dryers.",
    href: "/products/variable-speed-compressors/",
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "Industrial base-mounted rotary screw air compressor",
  },
  {
    id: "air-treatment",
    title: "Air Treatment & Storage: Clean, Dry, Stable Plant Air",
    description:
      "Complete downstream protection combining refrigerated air dryers, inline filtration housings, and vertical air receiver tanks.",
    href: "/products/refrigerated-compressed-air-dryer/",
    image: "/images/air-dryers/refrigerated-air-dryer.jpeg",
    imageAlt: "Industrial refrigerated compressed air dryer",
  },
];

type RangeFilter = "All Products" | "Air Compressors" | "Air Treatment";

const RANGE_ITEMS = [
  {
    id: "fixed-speed",
    group: "Air Compressors" as const,
    title: "Fixed-Speed Screw Compressors",
    description:
      "Continuous-duty screw compressors built for steady industrial air supply and simple maintenance.",
    bullets: [
      "Tank-mounted & base-mounted options",
      "Digital controller & emergency stop",
      "Backed by 24/7 local service support",
    ],
    image: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
    imageAlt: "Fixed-speed tank-mounted screw compressor",
    href: "/products/fixed-speed-compressors/",
    fit: "contain" as const,
  },
  {
    id: "variable-speed",
    group: "Air Compressors" as const,
    title: "Variable-Speed Screw Compressors",
    description:
      "Designed for industrial plants where compressed air demand varies across shifts and machines.",
    bullets: [
      "Verified SL 30 7V: 30 kW, 7 bar.g",
      "5.07 m³/min rated air capacity",
      "Complete plant room integration",
    ],
    image: "/images/screw-compressors/sl-22-base-mounted.jpeg",
    imageAlt: "Base-mounted industrial screw compressor",
    href: "/products/variable-speed-compressors/",
    fit: "contain" as const,
  },
  {
    id: "piston",
    group: "Air Compressors" as const,
    title: "Piston Air Compressors",
    description:
      "Dependable reciprocating piston compressors suited for workshops, garages, and intermittent high-pressure duties.",
    bullets: [
      "Horizontal tank-mounted design",
      "DOL starter & pressure switch included",
      "24/7 piston service support in Chennai",
    ],
    image: "/images/piston-compressors/piston-air-compressor.jpeg",
    imageAlt: "Horizontal reciprocating piston air compressor",
    href: "/products/piston-air-compressors/",
    fit: "cover" as const,
  },
  {
    id: "dryers",
    group: "Air Treatment" as const,
    title: "Refrigerated Air Dryers",
    description:
      "Enclosed vertical-cabinet air dryers that remove moisture and protect downstream tools and lines.",
    bullets: [
      "Compact vertical cabinet footprint",
      "Digital monitoring & safety switch",
      "Accessible condensate drain valve",
    ],
    image: "/images/air-dryers/refrigerated-air-dryer.jpeg",
    imageAlt: "Refrigerated compressed air dryer",
    href: "/products/refrigerated-compressed-air-dryer/",
    fit: "contain" as const,
  },
  {
    id: "filters",
    group: "Air Treatment" as const,
    title: "Downstream Inline Air Filters",
    description:
      "Heavy-duty cast inline filter housings engineered to capture particulates and condensate.",
    bullets: [
      "Differential pressure gauge included",
      "Brass bottom drain outlet",
      "Serviceable element design",
    ],
    image: "/images/air-filters/inline-air-filter.jpeg",
    imageAlt: "Inline compressed air filter housing",
    href: "/products/inline-compressed-air-filter/",
    fit: "contain" as const,
  },
  {
    id: "receivers",
    group: "Air Treatment" as const,
    title: "Vertical Air Receiver Tanks",
    description:
      "Vertical pressure vessels designed to stabilize system pressure and handle peak plant air demand.",
    bullets: [
      "Space-saving vertical footprint",
      "Sturdy welded support legs",
      "Front inspection handhole port",
    ],
    image: "/images/receiver-tanks/vertical-air-receiver-tank.jpeg",
    imageAlt: "Vertical industrial air receiver tank",
    href: "/products/vertical-air-receiver-tank/",
    fit: "contain" as const,
  },
];

const HOTSPOTS = [
  {
    id: "separator",
    x: "35%",
    y: "50%",
    side: "right" as const,
    title: "Oil Separator Tank",
    text: "Separates compressed air and lubricant inside a heavy-duty vertical vessel to help protect downstream lines.",
  },
  {
    id: "filter",
    x: "56%",
    y: "17%",
    side: "left" as const,
    title: "Spin-On Oil Filter",
    text: "Easily accessible spin-on filtration simplifies scheduled preventive maintenance and protects moving components.",
  },
  {
    id: "intake",
    x: "58%",
    y: "42%",
    side: "left" as const,
    title: "Air Intake Filter Housing",
    text: "Filters ambient dust and particles before air enters the compression chamber for longer component life.",
  },
  {
    id: "valve",
    x: "66%",
    y: "66%",
    side: "left" as const,
    title: "Control & Air-End Piping",
    text: "Precision control tubing and discharge piping backed by 24/7 inspection and service support in Chennai.",
  },
];

const SYSTEM_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Reliable Air Availability",
    text: "Matched compressor and receiver sizing helps keep pressure steady across demanding shifts.",
  },
  {
    icon: Wind,
    title: "Clean, Dry Air",
    text: "Pairing refrigerated air dryers with inline filters protects pneumatic tools and actuators.",
  },
  {
    icon: Zap,
    title: "Stable System Performance",
    text: "Balanced piping, storage, and treatment help reduce unnecessary cycling and downtime.",
  },
  {
    icon: Gauge,
    title: "Efficient Operation",
    text: "Right-sizing fixed or variable-speed solutions around actual factory demand improves everyday reliability.",
  },
  {
    icon: CheckCircle2,
    title: "On-Site Inspection",
    text: "Verified nameplate checks, air-end inspection, and careful commissioning support.",
  },
  {
    icon: Headphones,
    title: "Support Within Reach",
    text: "24/7 piston and screw compressor service support directly from Vanagaram, Chennai.",
  },
];

export function ProductsPageExperience() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [rangeFilter, setRangeFilter] = useState<RangeFilter>("All Products");
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0].id);

  const slide = SPOTLIGHT_SLIDES[slideIdx];
  const filteredRange =
    rangeFilter === "All Products"
      ? RANGE_ITEMS
      : RANGE_ITEMS.filter((item) => item.group === rangeFilter);
  const currentHotspot =
    HOTSPOTS.find((h) => h.id === activeHotspot) ?? HOTSPOTS[0];

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + SPOTLIGHT_SLIDES.length) % SPOTLIGHT_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((i) => (i + 1) % SPOTLIGHT_SLIDES.length);

  return (
    <>
      {/* 1. Full-Bleed Industrial Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#293746] bg-[#0B0F14]">
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[min(78svh,640px)]">
          <Image
            src="/images/hero/complete-system-installation.jpeg"
            alt="Complete industrial air compressor installation with screw compressor, receiver tank, and air dryer"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/95 via-[#0B0F14]/65 to-[#0B0F14]/25" />
          <div className="container-wide relative flex min-h-[420px] flex-col justify-center py-14 sm:min-h-[500px] lg:min-h-[min(78svh,640px)]">
            <h1 className="max-w-2xl font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl">
              Choose The Right System
              <br />
              For Your Factory
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
              Reliable compressed air starts with a complete system built around
              your real operating demand.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BrochureDownloadModal
                brochureTitle="RDR Air Solutions Product Catalog"
                buttonLabel="Download Catalog"
                variant="white"
              />
              <a
                href="#rdr-range"
                className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#111820] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
              >
                Explore Full Range
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Statement + Seamless Full-Width 3-Tile Studio Strip */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-20">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold uppercase leading-tight tracking-wide text-[#F5F7FA] sm:text-3xl">
              Built For Real Work.
              <br />
              Built For Those Who Keep Going.
            </h2>
            <p className="mt-2 text-sm text-[#A7B3C2]">
              A complete compressed air range designed around real factory needs.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3">
          {[
            {
              src: "/images/screw-compressors/sl-7-tank-mounted.jpeg",
              alt: "SL 7 tank-mounted screw compressor with dryer",
            },
            {
              src: "/images/screw-compressors/sl-22-base-mounted.jpeg",
              alt: "SL 22 base-mounted rotary screw compressor",
            },
            {
              src: "/images/air-dryers/refrigerated-air-dryer.jpeg",
              alt: "Industrial refrigerated air dryer",
            },
          ].map((tile) => (
            <div
              key={tile.src}
              className="relative aspect-[4/3] overflow-hidden p-4"
              style={{ background: CONCRETE_BG }}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-contain object-bottom p-3 mix-blend-multiply"
              />
            </div>
          ))}
        </div>

        <div className="container-wide">
          <p className="mt-10 max-w-4xl text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
            Every manufacturing operation has its own air demand, duty cycle,
            and working conditions. RDR Air Solutions supports fixed-speed and
            variable-speed rotary screw compressors, reciprocating piston
            compressors, refrigerated air dryers, downstream inline filters, and
            vertical air receivers — backed by 24/7 piston and screw compressor
            service support in Vanagaram, Chennai.
          </p>
        </div>
      </section>

      {/* 3. Interactive 50/50 Product Spotlight Carousel */}
      <section className="border-b border-[#293746] bg-[#141416]">
        <div className="grid min-h-[380px] lg:min-h-[440px] lg:grid-cols-2">
          <div className="flex flex-col justify-between px-6 py-12 sm:px-10 lg:pl-[max(3rem,calc((100vw-1320px)/2+2rem))] lg:pr-12">
            <div className="my-auto max-w-md">
              <h2 className="font-display text-2xl font-bold leading-snug text-[#F5F7FA] sm:text-3xl">
                {slide.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A7B3C2]">
                {slide.description}
              </p>
              <Link
                href={slide.href}
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#F28C28] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
              >
                Explore These Systems
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {SPOTLIGHT_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`View spotlight ${idx + 1}: ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx
                        ? "w-6 bg-[#F28C28]"
                        : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous spotlight"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-white/5 text-white hover:border-[#F28C28]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next spotlight"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F28C28] text-[#0B0F14] hover:bg-[#FFA448]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>

          <div
            className="relative min-h-[280px] overflow-hidden p-6 sm:min-h-[360px] lg:min-h-full"
            style={{ background: CONCRETE_BG }}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain object-center p-6 mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 4. Crisp White "The RDR Range" Filterable Grid */}
      <section id="rdr-range" className="bg-white py-16 text-[#141416] sm:py-20">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#141416]">
                The RDR Range
              </h2>
              <p className="mt-1.5 text-sm text-[#52525B]">
                Experience dependable air, engineered for real industrial work.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All Products", "Air Compressors", "Air Treatment"] as const).map(
                (tab) => {
                  const active = rangeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRangeFilter(tab)}
                      className={`rounded-sm border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-[#141416] bg-[#141416] text-white"
                          : "border-[#D4D4D8] bg-white text-[#141416] hover:border-[#F28C28]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRange.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-sm border border-[#E4E4E7] bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div
                  className="relative aspect-square w-full overflow-hidden p-4"
                  style={{ background: CONCRETE_BG }}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      item.fit === "contain"
                        ? "object-contain object-center p-3 mix-blend-multiply"
                        : "object-cover"
                    }
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-[#141416]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                    {item.description}
                  </p>
                  <ul className="mt-3 flex-1 space-y-1 text-xs text-[#3F3F46]">
                    {item.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-sm bg-[#F28C28] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#D97616]"
                  >
                    Know More
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Full-Width "The RDR Subsystem & Features" Interactive Showcase */}
      <section className="bg-black pt-16 sm:pt-24">
        <div className="container-wide pb-12 text-center sm:pb-16">
          <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            The RDR Subsystem &amp; Features
          </h2>
        </div>

        <div
          className="w-full border-y border-[#293746] py-10 sm:py-14 lg:py-16"
          style={{ background: CONCRETE_BG }}
        >
          <div className="container-wide grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left — Complete Uncropped Internal Assembly with Pulsing Hotspots */}
            <div className="mx-auto w-full max-w-[460px] lg:col-span-6 lg:max-w-[520px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border-2 border-black/30 bg-[#0B0F14] shadow-2xl">
                <Image
                  src="/images/spare-parts-support/internal-separator-assembly.jpeg"
                  alt="Internal oil separator tank, spin-on filter, and intake housing assembly"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />

                {HOTSPOTS.map((spot, idx) => {
                  const active = spot.id === activeHotspot;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot.id)}
                      onMouseEnter={() => setActiveHotspot(spot.id)}
                      aria-label={`Inspect ${idx + 1}: ${spot.title}`}
                      aria-pressed={active}
                      style={{ left: spot.x, top: spot.y }}
                      className="absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] sm:h-10 sm:w-10"
                    >
                      <span
                        aria-hidden
                        className={`absolute h-6 w-6 rounded-full bg-[#F28C28] opacity-75 ${
                          active ? "animate-ping" : ""
                        }`}
                      />
                      <span
                        aria-hidden
                        className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[11px] font-extrabold text-white shadow-md transition-transform ${
                          active
                            ? "scale-110 bg-[#F28C28]"
                            : "bg-[#111820]/90 hover:scale-110 hover:bg-[#F28C28]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right — Synchronized Interactive Component Cards */}
            <div className="space-y-3.5 lg:col-span-6">
              {HOTSPOTS.map((spot, idx) => {
                const active = spot.id === activeHotspot;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot.id)}
                    onMouseEnter={() => setActiveHotspot(spot.id)}
                    className={`flex w-full items-start gap-4 rounded-lg border p-4 text-left transition-all duration-300 sm:p-5 ${
                      active
                        ? "border-[#F28C28] bg-[#0B0F14] shadow-xl shadow-black/40"
                        : "border-black/25 bg-[#0B0F14]/80 hover:border-[#F28C28]/60 hover:bg-[#0B0F14]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                        active
                          ? "bg-[#F28C28] text-white"
                          : "border border-white/25 bg-[#1C2733] text-[#F5F7FA]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-sm font-bold uppercase tracking-[0.06em] transition-colors sm:text-base ${
                          active ? "text-[#F28C28]" : "text-white"
                        }`}
                      >
                        {spot.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                        {spot.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. "Built To Work As One" 6-Benefit Dark Section */}
      <section className="border-t border-[#293746] bg-[#0B0F14] py-16 sm:py-20">
        <div className="container-wide">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-[#F5F7FA]">
                Built To Work As One
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B3C2]">
                Every compressor, receiver tank, air dryer, and inline filter
                works together to keep industrial production moving with steady,
                clean compressed air.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SYSTEM_BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="space-y-2.5">
                <Icon className="h-6 w-6 text-[#F28C28]" aria-hidden />
                <h3 className="text-base font-bold text-[#F5F7FA]">{title}</h3>
                <p className="text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. "Get In Touch" Enquiry Form Section */}
      <section className="border-t border-[#293746] bg-[#111820] py-16 sm:py-20">
        <div className="container-wide max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-[#F5F7FA]">
              Get In Touch
            </h2>
            <p className="mt-2 text-sm text-[#A7B3C2]">
              Tell us what you need — we&apos;ll help you via WhatsApp right away.
            </p>
          </div>

          <EnquiryForm idPrefix="products-page" />

          <div className="mt-10 text-center">
            <p className="text-sm font-semibold text-[#F5F7FA]">
              Prefer to talk directly?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#F28C28]/15 text-[#F28C28]">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                {businessConfig.phone}
              </a>
              <a
                href={`mailto:${businessConfig.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#F28C28]/15 text-[#F28C28]">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="break-all">{businessConfig.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
