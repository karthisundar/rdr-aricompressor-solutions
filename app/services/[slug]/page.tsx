import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/common/Button";
import { CtaBanner } from "@/components/common/CtaBanner";
import { Reveal } from "@/components/common/Reveal";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { services } from "@/data/services";
import { CheckCircle2, Phone } from "lucide-react";
import { businessConfig } from "@/config/business";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return buildMetadata({
    path: `/services/${service.slug}/`,
    title: `${service.name} in Chennai | RDR Air Solutions`,
    description: service.description,
    keywords: [
      service.name.toLowerCase(),
      "air compressor service Chennai",
      "compressed air support Tamil Nadu",
    ],
  });
}

export default function ServiceDetailPage({ params }: { params: Params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: service.name, href: `/services/${service.slug}/` },
  ];

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd id={`schema-breadcrumb-${service.slug}`} data={breadcrumbSchema(crumbs)} />
      <JsonLd
        id={`schema-service-${service.slug}`}
        data={serviceSchema({
          name: service.name,
          description: service.description,
          path: `/services/${service.slug}/`,
        })}
      />
      <PageHero
        title={service.name}
        description={service.description}
        crumbs={crumbs}
        image="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Service engineer working on industrial equipment"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              Our Services
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              {service.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted2">
              {service.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted2">
              Our service team works with all major compressor types and
              brands. Every visit is carried out with a focus on safety,
              correct procedures and getting your equipment back to dependable
              operation as quickly as possible.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact/" size="lg">
                Request This Service
              </ButtonLink>
              <ButtonLink href={businessConfig.phoneHref} variant="outline" size="lg" external icon={<Phone className="h-5 w-5" aria-hidden />}>
                Call Our Experts
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-secondary p-6 sm:p-8">
              <h3 className="text-lg font-bold text-heading">What&apos;s Included</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Assessment by experienced technicians",
                  "Transparent recommendations and pricing",
                  "Genuine or high-quality compatible parts",
                  "Follow-up support after the work is done",
                  "Service records for your maintenance history",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted2">
                Exact scope depends on your equipment and requirement — contact
                us for a specific quote.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-lightbg py-16">
        <div className="container-wide">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">
            Related Services
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {related.map((rel) => (
              <Reveal key={rel.slug} className="h-full">
                <a
                  href={`/services/${rel.slug}/`}
                  className="flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md"
                >
                  <rel.icon className="h-8 w-8 text-brand" aria-hidden />
                  <h3 className="mt-4 text-base font-bold text-heading">{rel.name}</h3>
                  <p className="mt-2 text-sm text-muted2">{rel.description}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
