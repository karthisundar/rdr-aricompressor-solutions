import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { CtaBanner } from "@/components/common/CtaBanner";
import { Reveal } from "@/components/common/Reveal";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  path: "/about/",
  title: "About RDR Air Solutions | Industrial Compressed Air Experts",
  description:
    "Learn about RDR Air Solutions — a Chennai-based company providing complete industrial compressed air solutions including compressor sales, service, maintenance, rental and spare parts.",
  keywords: [
    "RDR Air Solutions",
    "about air compressor company Chennai",
    "compressed air company Tamil Nadu",
    "industrial compressor supplier Chennai",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about/" },
];

const IMAGE =
  "https://images.pexels.com/photos/18920790/pexels-photo-18920790.jpeg?auto=compress&cs=tinysrgb&w=1200";

const focusAreas = [
  {
    title: "Compressed Air Solutions",
    description:
      "Complete systems for industrial and commercial needs, from a single compressor to a plant-wide air network.",
  },
  {
    title: "Industrial Service Expertise",
    description:
      "Our team works with compressors every day — installation, troubleshooting, servicing and overhauls.",
  },
  {
    title: "Customer Support Approach",
    description:
      "Direct, practical support by phone, WhatsApp or on site. We aim to respond quickly and solve the actual problem.",
  },
  {
    title: "Long-Term Partnerships",
    description:
      "We prefer to keep customers for years, not transactions, through honest advice and dependable follow-through.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="schema-breadcrumb-about"
        data={breadcrumbSchema(crumbs)}
      />
      <PageHero
        title="About RDR Air Solutions"
        description="A Chennai-based industrial team dedicated to keeping compressed air dependable, efficient and available."
        crumbs={crumbs}
        image={IMAGE}
        imageAlt="Interior of a busy industrial manufacturing facility"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              Who We Are
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Complete Compressed Air Support, From One Team
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted2">
              RDR Air Solutions is a professional company specialising in
              complete compressed air solutions for industrial and commercial
              needs. Based in Vanagaram, Chennai, we serve factories,
              engineering workshops, processing plants and commercial
              facilities across Tamil Nadu.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted2">
              Our approach is simple: understand the application first, then
              recommend equipment, service and support that genuinely fits it.
              Whether you need a new compressor, an urgent repair, a rental
              unit during a breakdown or a spare part urgently, our team is set
              up to respond practically and quickly.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Air compressor sales and specification",
                "Professional installation and commissioning",
                "Servicing, maintenance and repairs",
                "Flexible compressor rental options",
                "Spare parts and consumables support",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-base text-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/products/" size="lg">
                Explore Our Products
              </ButtonLink>
              <ButtonLink href="/contact/" variant="outline" size="lg">
                Contact Our Team
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
              <Image
                src="https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Industrial air compressor installation with tanks and pipework"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-lightbg py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Our Focus"
              title="What We Stand For"
              description="The principles that shape how we work with every customer."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {focusAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-lg border border-border bg-card p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-heading">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted2">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Discuss Your Compressed Air Requirement."
        description="From a single spare part to a complete system, our team is ready to help."
        primaryLabel="Request a Quote"
        secondaryLabel="Call Our Experts"
      />
    </>
  );
}
