import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { CtaBanner } from "@/components/common/CtaBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { Filter, Cog, Wrench, PackageCheck } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  path: "/spare-parts/",
  title: "Air Compressor Spare Parts & Support | RDR Air Solutions",
  description:
    "Air compressor spare parts in Chennai — filters, separators, oils, valves, kits and wear parts supplied quickly by RDR Air Solutions for all major compressor types.",
  keywords: [
    "air compressor spare parts Chennai",
    "compressor filters",
    "compressor oil separator",
    "compressor valve parts",
    "compressor service kit",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Spare Parts", href: "/spare-parts/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/9242911/pexels-photo-9242911.jpeg?auto=compress&cs=tinysrgb&w=1600";

const partCategories = [
  {
    icon: Filter,
    title: "Filters & Separators",
    description:
      "Air, oil and line filters, oil separators and elements to keep compressed air clean and equipment protected.",
  },
  {
    icon: Cog,
    title: "Valves & Controls",
    description:
      "Intake valves, minimum pressure valves, solenoid valves, sensors and control components.",
  },
  {
    icon: Wrench,
    title: "Service & Wear Kits",
    description:
      "Scheduled service kits, gaskets, seals, bearings and overhaul kits matched to your compressor model.",
  },
  {
    icon: PackageCheck,
    title: "Oils & Consumables",
    description:
      "Compressor oils, lubricants and consumables suitable for the operating conditions and duty of your machine.",
  },
];

export default function SparePartsPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-spare-parts" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Spare Parts & Support"
        description="The right parts, supplied quickly — so a small component never becomes a big problem."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Technician repairing machinery with precision tools"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Spare Parts"
              title="Parts Support for All Major Compressor Types"
              description="A stalled compressor is usually waiting on one part. We stock and source filters, separators, oils, valves, kits and wear components for screw and reciprocating compressors — and we help you identify exactly what you need."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {partCategories.map((part, i) => (
              <Reveal key={part.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                    <part.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-heading">{part.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted2">
                      {part.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lightbg py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="Getting the Right Part, Fast"
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <Reveal delay={0.1}>
              <ol className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Share your compressor details",
                    description:
                      "Make, model, serial number or a photo of the part plate — whatever you have.",
                  },
                  {
                    step: "2",
                    title: "We identify the part",
                    description:
                      "Our team matches the correct part or a compatible alternative for your machine.",
                  },
                  {
                    step: "3",
                    title: "Quote and supply",
                    description:
                      "You get a clear quote with availability, and we supply the part as quickly as possible.",
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-lg border border-border bg-card p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-heading">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted2">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact/" size="lg">
                Parts Enquiry
              </ButtonLink>
              <ButtonLink href="/services/" variant="outline" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Can't Find the Part You Need?"
        description="Send us your compressor make and model — we'll identify and source the right part."
        primaryLabel="Parts Enquiry"
        secondaryLabel="Call Our Team"
      />
    </>
  );
}
