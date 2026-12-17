import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { CtaBanner } from "@/components/common/CtaBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { industries } from "@/data/industries";

export const metadata: Metadata = buildMetadata({
  path: "/industries/",
  title: "Industries We Serve | Compressed Air Applications | RDR Air Solutions",
  description:
    "RDR Air Solutions serves manufacturing, engineering, automotive, fabrication, food processing, textile, plastics and packaging industries across Chennai and Tamil Nadu.",
  keywords: [
    "industrial compressed air applications",
    "compressor for manufacturing Chennai",
    "compressor for textile industry",
    "compressor for food processing",
    "compressor for plastics packaging",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Industries We Serve", href: "/industries/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/10039994/pexels-photo-10039994.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function IndustriesPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-industries" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Industries We Serve"
        description="Compressed air is the fourth utility — and nearly every industry depends on it. Here's where we help."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Heavy machinery inside an industrial factory"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Sector Experience"
              title="Supporting Industries Across Chennai & Tamil Nadu"
              description="From small workshops to large plants, we bring the same practical approach: understand the process, then deliver air systems and support that keep it running."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <Reveal key={industry.slug} delay={(i % 3) * 0.06} className="h-full">
                <article
                  id={industry.slug}
                  className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold text-heading">{industry.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted2">
                      {industry.description}
                    </p>
                    <Link
                      href="/contact/"
                      className="mt-4 text-sm font-semibold text-brand hover:underline"
                    >
                      Discuss your requirement
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Whatever Your Industry, We Keep Your Air Flowing."
        description="Tell us about your process and air demand — we'll recommend the right solution."
        primaryLabel="Request a Quote"
        secondaryLabel="Call Our Experts"
      />
    </>
  );
}
