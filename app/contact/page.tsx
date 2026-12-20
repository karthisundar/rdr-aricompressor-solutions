import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/common/SectionHeading";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
  User,
  Clock,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  path: "/contact/",
  title: "Contact RDR Air Solutions | 24/7 Air Compressor Support in Chennai",
  description:
    "Contact RDR Air Solutions in Vanagaram, Chennai for industrial air compressors, 24/7 piston and screw compressor service, maintenance, and spare parts.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact Us", href: "/contact/" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-contact" data={breadcrumbSchema(crumbs)} />

      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
              Contact Us
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              Reach RDR Air Solutions
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2] sm:text-lg">
              Talk to our Vanagaram, Chennai team about industrial air
              compressors, spare parts, and 24/7 piston and screw compressor
              service support.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#293746] bg-[#0B0F14] py-12 sm:py-16 lg:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#F28C28]/40 bg-[#F28C28]/10 px-3.5 py-2 text-xs font-bold text-[#F28C28]">
              <Clock className="h-4 w-4 shrink-0" aria-hidden />
              <span>{businessConfig.serviceBadge}</span>
            </div>

            <div className="space-y-5 rounded-xl border border-[#293746] bg-[#151E28] p-5 sm:p-6">
              <div className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3C82C5]/30 bg-[#3C82C5]/15 text-[#3C82C5]">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#F5F7FA]">
                    Office Address
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#A7B3C2]">
                    {businessConfig.address.street},{" "}
                    {businessConfig.address.city} –{" "}
                    {businessConfig.address.postalCode},{" "}
                    {businessConfig.address.state},{" "}
                    {businessConfig.address.country}
                  </p>
                  <a
                    href={businessConfig.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#F28C28] hover:underline"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-3.5 border-t border-[#293746] pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F28C28]/30 bg-[#F28C28]/15 text-[#F28C28]">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#F5F7FA]">
                    Phone Numbers
                  </h2>
                  <ul className="mt-1.5 space-y-1.5 text-sm">
                    {businessConfig.phoneNumbers.map((p) => (
                      <li key={p.label}>
                        <a
                          href={p.href}
                          className="font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
                        >
                          {p.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-3.5 border-t border-[#293746] pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3C82C5]/30 bg-[#3C82C5]/15 text-[#3C82C5]">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#F5F7FA]">Email</h2>
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#F28C28] hover:underline"
                  >
                    {businessConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3.5 border-t border-[#293746] pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/15 text-[#22C55E]">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#F5F7FA]">WhatsApp</h2>
                  <a
                    href={whatsappUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-bold text-[#22C55E] hover:underline"
                  >
                    Chat with our team on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#293746] bg-[#151E28] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold text-[#F5F7FA]">
                <User className="h-4 w-4 text-[#F28C28]" aria-hidden />
                Contact Persons
              </h2>
              <ul className="mt-3 space-y-2.5">
                {businessConfig.contactPersons.map((person) => (
                  <li
                    key={person.name}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm"
                  >
                    <span className="font-medium text-[#A7B3C2]">
                      {person.name}
                    </span>
                    <a
                      href={person.phoneHref}
                      className="whitespace-nowrap font-semibold text-[#F28C28] hover:underline"
                    >
                      {person.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm idPrefix="contact-page" />
          </div>
        </div>
      </section>

      <section className="bg-[#111820] py-14 sm:py-20">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Find Us"
            title="Our Location in Chennai"
            description="Mettukuppam, Vanagaram — well connected to Chennai's industrial corridors."
          />
          <div className="mt-10 overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-xl">
            <iframe
              title="RDR Air Solutions location - Mettukuppam, Vanagaram, Chennai"
              src={businessConfig.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[320px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
