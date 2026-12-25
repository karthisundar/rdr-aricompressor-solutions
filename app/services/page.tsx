import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, Phone, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { services } from "@/data/services";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  path: "/services/",
  title: "24/7 Air Compressor Service & Maintenance in Chennai | RDR Air Solutions",
  description:
    "24/7 piston and screw air compressor service, installation, preventive maintenance, repair, rental and spare parts support in Vanagaram, Chennai.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services/" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-services" data={breadcrumbSchema(crumbs)} />
      {services.map((service, i) => (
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

      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/40 bg-[#F28C28]/15 px-3.5 py-1 text-xs font-bold text-[#F28C28]">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {businessConfig.serviceBadge}
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              Compressor Services &amp; Maintenance
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2] sm:text-lg">
              Professional support across installation, scheduled servicing,
              preventive maintenance, fault repair, and spare parts supply in
              Chennai and nearby industrial belts.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call for Service
              </a>
              <a
                href={whatsappUrl(
                  whatsappMessages.service("24/7 Piston & Screw Compressor Support")
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp Service Team
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Service Offerings"
            title="Keeping Your Compressed Air Dependable"
            description="Practical servicing and maintenance for industrial rotary screw and piston air compressors."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="group flex h-full flex-col rounded-xl border border-[#293746] bg-[#151E28] p-6 shadow-md transition-colors hover:border-[#F28C28]/60"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#F28C28]/35 bg-[#F28C28]/15 text-[#F28C28]">
                  <service.icon className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-bold text-[#F5F7FA] group-hover:text-[#F28C28]">
                  {service.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A7B3C2]">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28]">
                  View Service Details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Real Inspection Photos + Preventive Maintenance + Service Request Form */}
      <section className="bg-[#111820] py-14 sm:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3C82C5]">
                Field Support
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F5F7FA] sm:text-3xl">
                Preventive Care &amp; Rapid Breakdown Response
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
                Planned maintenance catches wear early and keeps compressed air
                pressure dependable across shifts.
              </p>
            </div>

            <ul className="space-y-3">
              {[
                "Scheduled service visits matched to operating hours",
                "Air filter, oil filter, and separator element replacement",
                "Pressure, temperature, and air-leak checks",
                "Priority breakdown assistance for piston and screw units",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-[#293746] bg-[#151E28] p-4 text-sm text-[#F5F7FA]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#293746]">
                <Image
                  src="/images/spare-parts-support/internal-separator-assembly.jpeg"
                  alt="Internal oil separator tank and filter inspection"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#293746]">
                <Image
                  src="/images/services/compressor-drive-motor.jpeg"
                  alt="Compressor electric drive motor inspection"
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ServiceRequestForm />
          </div>
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
