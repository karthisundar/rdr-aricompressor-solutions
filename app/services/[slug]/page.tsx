import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { services } from "@/data/services";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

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

      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
              Service Details
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              {service.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2] sm:text-lg">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-20">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Practical Support for Piston &amp; Screw Compressors
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2]">
              Our service team works on rotary screw and reciprocating piston
              compressors with a clear focus on safety, accurate fault
              diagnosis, and minimizing production downtime across Chennai and
              nearby industrial areas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl(whatsappMessages.service(service.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Request on WhatsApp
              </a>
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {businessConfig.phone}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#293746] bg-[#151E28] p-6 sm:p-8 lg:col-span-5">
            <h3 className="text-lg font-bold text-[#F5F7FA]">What&apos;s Included</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Assessment by experienced technicians",
                "Clear recommendations before work begins",
                "Quality replacement filters, valves, and consumables",
                "Follow-up guidance for preventive maintenance",
                "24/7 piston and screw compressor service support",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#F5F7FA]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#A7B3C2]">
              Exact scope depends on your compressor model and site requirement
              — contact us for details.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#111820] py-14 sm:py-20">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-extrabold text-[#F5F7FA] sm:text-3xl">
            Related Services
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}/`}
                className="group flex h-full flex-col rounded-xl border border-[#293746] bg-[#151E28] p-6 transition-colors hover:border-[#F28C28]/60"
              >
                <rel.icon className="h-8 w-8 text-[#F28C28]" aria-hidden />
                <h3 className="mt-4 text-base font-bold text-[#F5F7FA] group-hover:text-[#F28C28]">
                  {rel.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-[#A7B3C2]">{rel.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28]">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
