import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Target,
  Compass,
  ShieldCheck,
  Repeat,
  BadgeCheck,
  SlidersHorizontal,
  Handshake,
  MapPin,
  Clock,
  Wrench,
} from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  path: "/about/",
  title: "About RDR Air Solutions | Industrial Air Compressors & 24/7 Service",
  description:
    "Learn about RDR Air Solutions in Vanagaram, Chennai — our vision, mission, core values, industrial air compressor solutions, and 24/7 piston and screw compressor service support.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
];

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Dependable",
    description:
      "We focus on practical equipment recommendations and consistent service support so your compressed air stays ready for real industrial work.",
  },
  {
    icon: Repeat,
    title: "Resilient",
    description:
      "When breakdowns happen, our 24/7 piston and screw compressor service mindset helps your plant get back to work quickly.",
  },
  {
    icon: BadgeCheck,
    title: "Authentic",
    description:
      "Clear communication, honest technical advice, and verified specifications — no unnecessary complexity or exaggerated promises.",
  },
  {
    icon: SlidersHorizontal,
    title: "Simple",
    description:
      "From selecting the right compressor to ordering spare parts or requesting service via WhatsApp, we keep every step straightforward.",
  },
  {
    icon: Handshake,
    title: "Responsible",
    description:
      "We stand behind every installation and maintenance visit with a focus on safety, reliability, and long-term customer relationships.",
  },
];

const equipmentCapabilities = [
  "Rotary screw air compressors (tank-mounted & base-mounted)",
  "Reciprocating piston air compressors",
  "Refrigerated compressed air dryers",
  "Inline compressed air filters",
  "Vertical air receiver tanks",
];

const serviceCapabilities = [
  "24/7 piston and screw compressor service support",
  "Compressor installation and commissioning",
  "Preventive maintenance and routine servicing",
  "Fault diagnosis and breakdown repair",
  "Spare parts, filters, separators, and service kits",
];

const fieldGallery = [
  {
    src: "/images/screw-compressors/sl-30-site-front.jpeg",
    alt: "SL 30 screw air compressor installed on concrete plinth at a client facility",
    caption: "On-Site Compressor Installation",
  },
  {
    src: "/images/spare-parts-support/compressor-drive-motor.jpeg",
    alt: "Electric drive motor and intake filter frame inside an industrial compressor",
    caption: "Drive Motor & Component Inspection",
  },
  {
    src: "/images/spare-parts/internal-separator-assembly.jpeg",
    alt: "Internal oil separator tank and spin-on filter assembly inside a screw compressor",
    caption: "Separator & Filtration Servicing",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-about" data={breadcrumbSchema(crumbs)} />

      {/* 1. Reference-Matched Minimal 50/50 Split About Hero */}
      <section className="overflow-hidden border-b border-[#293746] bg-[#18181A]">
        <div className="grid min-h-[420px] sm:min-h-[480px] lg:min-h-[560px] lg:grid-cols-2">
          {/* Left Panel — Clean Matte Charcoal with Large Lower-Aligned Heading */}
          <div className="flex flex-col justify-end bg-[#18181A] px-6 py-14 sm:px-10 sm:py-16 lg:pb-20 lg:pl-[max(3rem,calc((100vw-1320px)/2+2rem))] lg:pr-12">
            <h1 className="font-display text-3xl font-medium uppercase leading-[1.15] tracking-[0.06em] text-[#F5F7FA] sm:text-5xl xl:text-[54px]">
              Built For The
              <br />
              Unstoppable
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
              RDR Air Solutions — dependable air compressor solutions and 24/7
              service support for real industrial work in Chennai.
            </p>
          </div>

          {/* Right Panel — Textured Industrial Concrete Backdrop + Compressor */}
          <div
            className="relative flex min-h-[300px] items-end justify-center overflow-hidden sm:min-h-[380px] lg:min-h-full"
            style={{
              background:
                "linear-gradient(128deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.16) 44%, rgba(255,255,255,0.04) 64%, rgba(0,0,0,0.22) 100%), radial-gradient(circle at 75% 15%, #9ca0a4 0%, #6b6f73 48%, #4b4e52 100%)",
            }}
          >
            {/* Subtle diagonal light beam matching studio concrete look */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-12 h-[140%] w-48 rotate-[28deg] bg-gradient-to-r from-transparent via-white/15 to-transparent blur-md"
            />
            <div className="relative h-[86%] min-h-[260px] w-[88%] max-w-[620px] sm:min-h-[320px]">
              <Image
                src="/images/screw-compressors/sl-7-tank-mounted.jpeg"
                alt="RDR Air Solutions tank-mounted rotary screw air compressor"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 50vw"
                className="object-contain object-bottom mix-blend-multiply drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are / Our Approach */}
      <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20 lg:py-24">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <ScrollReveal className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
              Who We Are
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
              Practical Compressed Air Support for Real Industrial Work
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
              For factories and workshops that depend on compressed air every
              shift, reliability is not just a product feature — it is a daily
              operational necessity. RDR Air Solutions works directly with
              industrial teams to supply, install, maintain, and repair air
              compressor systems matched to real operating demands.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
              Rather than offering a one-size-fits-all pitch, we start by
              understanding your application, duty cycle, and air quality needs.
              Whether you are setting up a new compressor room, maintaining an
              existing piston or screw compressor, or sourcing urgent spare
              parts, our team focuses on fast, dependable execution.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#F28C28]/40 bg-[#F28C28]/10 px-4 py-2 text-xs font-bold text-[#F28C28]">
              <Clock className="h-4 w-4 shrink-0" aria-hidden />
              <span>{businessConfig.serviceBadge}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80} className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] p-4 shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F5F7FA] p-3">
                <Image
                  src="/images/screw-compressors/sl-22-base-mounted.jpeg"
                  alt="Industrial base-mounted rotary screw air compressor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs font-medium text-[#A7B3C2]">
                Industrial rotary screw &amp; piston compressor solutions
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Vision & Mission */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20">
        <div className="container-wide grid gap-6 md:grid-cols-2">
          <ScrollReveal>
            <div className="flex h-full flex-col rounded-xl border border-[#293746] border-t-4 border-t-[#F28C28] bg-[#151E28] p-6 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#F28C28]/35 bg-[#F28C28]/15 text-[#F28C28]">
                <Compass className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-[#F5F7FA]">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
                To be a trusted compressed air partner for growing workshops and
                manufacturing businesses across Chennai and Tamil Nadu — known
                for dependable equipment support, honest guidance, and
                responsive service.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="flex h-full flex-col rounded-xl border border-[#293746] border-t-4 border-t-[#3C82C5] bg-[#151E28] p-6 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#3C82C5]/35 bg-[#3C82C5]/15 text-[#3C82C5]">
                <Target className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-[#F5F7FA]">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
                To keep our customers&apos; industries running smoothly through
                dependable piston and screw compressor solutions, preventive
                maintenance, quality spare parts, and round-the-clock service
                support.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Core Values (5 pillars matching reference storytelling) */}
      <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20 lg:py-24">
        <div className="container-wide">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
                Our Values
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
                What Guides How We Work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
                The principles behind every product recommendation, service
                visit, and customer conversation.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((val, i) => {
              const Icon = val.icon;
              return (
                <ScrollReveal key={val.title} delayMs={i * 55}>
                  <div className="flex h-full flex-col rounded-xl border border-[#293746] bg-[#151E28] p-5 transition-colors hover:border-[#F28C28]/60">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F28C28]/30 bg-[#F28C28]/10 text-[#F28C28]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#F5F7FA]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                      {val.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Solutions & Service Capabilities */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20">
        <div className="container-wide grid gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="h-full rounded-xl border border-[#293746] bg-[#151E28] p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3C82C5]">
                Equipment
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F7FA]">
                Our Compressor Solutions
              </h2>
              <ul className="mt-5 space-y-3">
                {equipmentCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5F7FA]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3C82C5]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/products/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#F28C28] hover:underline"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div className="h-full rounded-xl border border-[#293746] bg-[#151E28] p-6 sm:p-8">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
                <Wrench className="h-3.5 w-3.5" aria-hidden />
                Support
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F7FA]">
                Our Service Capabilities
              </h2>
              <ul className="mt-5 space-y-3">
                {serviceCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5F7FA]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/services/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#F28C28] hover:underline"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Real Field Work Visual Storytelling */}
      <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20">
        <div className="container-wide">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
                In The Field
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
                Real Installations &amp; Service Work
              </h2>
              <p className="mt-3 text-sm text-[#A7B3C2] sm:text-base">
                Actual compressor installations, airend inspections, and
                internal servicing supported by our team.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fieldGallery.map((item, i) => (
              <ScrollReveal key={item.src} delayMs={i * 70}>
                <figure className="overflow-hidden rounded-xl border border-[#293746] bg-[#151E28]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[#293746] px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#F5F7FA]">
                    {item.caption}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Serving Areas */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-16">
        <div className="container-wide text-center">
          <ScrollReveal>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#3C82C5]">
              <MapPin className="h-4 w-4" aria-hidden />
              Service Coverage
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F5F7FA] sm:text-3xl">
              Serving {businessConfig.address.shortLocation} &amp; Industrial Corridors
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {businessConfig.servingAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#293746] bg-[#151E28] px-4 py-1.5 text-xs font-semibold text-[#F5F7FA]"
                >
                  {area}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Final About CTA */}
      <section className="bg-[#151E28] py-16 sm:py-20">
        <div className="container-wide flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#F28C28]/40 bg-[#1C2733] p-8 text-center sm:p-12 lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-[#F5F7FA] sm:text-3xl">
              Let&apos;s Discuss Your Compressed Air Requirement
            </h2>
            <p className="mt-2 text-sm text-[#A7B3C2] sm:text-base">
              Connect with RDR Air Solutions for compressor recommendations,
              spare parts availability, or 24/7 service support.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={whatsappUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
