import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { CtaBanner } from "@/components/common/CtaBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { Clock, CalendarRange, Factory, ShieldCheck } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  path: "/compressor-rental/",
  title: "Air Compressor Rental Services in Chennai | RDR Air Solutions",
  description:
    "Short-term and long-term air compressor rental for industries in Chennai. Backup air during breakdowns, projects and peak demand from RDR Air Solutions.",
  keywords: [
    "air compressor rental Chennai",
    "compressor hire Tamil Nadu",
    "industrial compressor rental",
    "temporary compressed air",
    "standby compressor rental",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Compressor Rental", href: "/compressor-rental/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/2760286/pexels-photo-2760286.jpeg?auto=compress&cs=tinysrgb&w=1600";

const rentalOptions = [
  {
    icon: Clock,
    title: "Short-Term Rental",
    description:
      "Cover for breakdowns, emergency standby, seasonal peaks or short-duration projects that need extra air.",
  },
  {
    icon: CalendarRange,
    title: "Long-Term Rental",
    description:
      "Extended rental arrangements for ongoing projects, plant expansion phases or as an alternative to ownership.",
  },
];

const applications = [
  {
    icon: Factory,
    title: "Production Continuity",
    description:
      "Keep production lines running while your primary compressor is serviced or overhauled.",
  },
  {
    icon: ShieldCheck,
    title: "Backup & Standby",
    description:
      "Protect critical processes with standby air capacity during maintenance windows.",
  },
];

export default function CompressorRentalPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-rental" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Compressor Rental Services"
        description="Flexible compressed air rental to keep your operations moving through breakdowns, peaks and projects."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Industrial air receiver tanks and compressor equipment"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Rental Options"
              title="Air When You Need It, For As Long As You Need It"
              description="Renting a compressor from RDR Air Solutions gives you dependable compressed air without the capital cost — with installation support and service backup included."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {rentalOptions.map((option, i) => (
              <Reveal key={option.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-border bg-card p-8 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand/10 text-brand">
                    <option.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-heading">{option.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted2">
                    {option.description}
                  </p>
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
              eyebrow="Applications"
              title="Common Rental Scenarios"
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {applications.map((app, i) => (
              <Reveal key={app.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-lg border border-border bg-card p-6">
                  <app.icon className="mt-0.5 h-7 w-7 shrink-0 text-brand" aria-hidden />
                  <div>
                    <h3 className="text-base font-bold text-heading">{app.title}</h3>
                    <p className="mt-1 text-sm text-muted2">{app.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-10 rounded-lg border border-border bg-card p-6 sm:p-8">
              <h3 className="text-lg font-bold text-heading">
                Availability, Pricing &amp; Conditions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted2">
                Rental availability, duration options, pricing and conditions
                depend on your requirement and equipment position at the time
                of enquiry. This section is an editable placeholder — contact
                our team directly with your air demand, pressure and duration
                for a specific rental proposal.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact/" size="lg">
                  Rental Enquiry
                </ButtonLink>
                <ButtonLink href="/services/" variant="outline" size="lg">
                  Explore Our Services
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Need Compressed Air at Short Notice?"
        description="Tell us your air demand, pressure and duration — we'll respond with a practical rental option."
        primaryLabel="Rental Enquiry"
        secondaryLabel="Call Our Team"
      />
    </>
  );
}
