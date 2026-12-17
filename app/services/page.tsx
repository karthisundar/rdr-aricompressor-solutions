import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { CtaBanner } from "@/components/common/CtaBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { services } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  path: "/services/",
  title: "Air Compressor Service & Maintenance in Chennai | RDR Air Solutions",
  description:
    "Professional air compressor installation, servicing, preventive maintenance, repair, rental and spare parts support in Chennai from RDR Air Solutions.",
  keywords: [
    "air compressor service Chennai",
    "compressor maintenance Chennai",
    "compressor repair Chennai",
    "preventive maintenance compressor",
    "compressor installation Chennai",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function ServicesPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-services" data={breadcrumbSchema(crumbs)} />
      {services.slice(0, 6).map((service, i) => (
        <JsonLd
          key={service.slug}
          id={`schema-service-${i}`}
          data={serviceSchema({
            name: service.name,
            description: service.description,
            path: `/services/${service.slug}/`,
          })}
        />
      ))}
      <PageHero
        title="Our Services"
        description="Professional support for every stage of your compressor's working life."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Engineer performing maintenance on industrial equipment"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Service Overview"
              title="Keeping Your Compressed Air Dependable"
              description="A compressor is only as good as the support behind it. Our service team handles installation, scheduled servicing, emergency repairs and everything in between."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand text-white">
                    <service.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-heading">{service.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted2">
                    {service.description}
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
              eyebrow="Service & Maintenance"
              title="Preventive Maintenance That Pays for Itself"
              description="Unplanned compressor downtime is one of the most expensive failures in a plant. Planned maintenance catches problems early and keeps energy costs under control."
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <Reveal delay={0.1}>
              <ul className="space-y-4">
                {[
                  {
                    title: "Scheduled service visits",
                    description:
                      "Routine servicing at intervals matched to your operating hours and conditions.",
                  },
                  {
                    title: "Wear-part replacement",
                    description:
                      "Filters, oils and separators replaced before they cost you performance.",
                  },
                  {
                    title: "Performance checks",
                    description:
                      "Pressure, temperature and leak checks to keep the system efficient.",
                  },
                  {
                    title: "Priority breakdown response",
                    description:
                      "When something does go wrong, our team responds to get you running again.",
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 rounded-lg border border-border bg-card p-5"
                  >
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand">
                      ✓
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-heading">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted2">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact/" size="lg">
                Request Service Support
              </ButtonLink>
              <ButtonLink href="/compressor-rental/" variant="outline" size="lg">
                Compressor Rental
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
