import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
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
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  path: "/contact/",
  title: "Contact RDR Air Solutions | Air Compressor Support in Chennai",
  description:
    "Contact RDR Air Solutions in Vanagaram, Chennai for air compressor sales, service, rental and spare parts. Phone, email, WhatsApp and enquiry form.",
  keywords: [
    "contact RDR Air Solutions",
    "air compressor contact Chennai",
    "compressor company Vanagaram",
    "air compressor enquiry Chennai",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact Us", href: "/contact/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/37668423/pexels-photo-37668423.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function ContactPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-contact" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Contact Us"
        description="Talk to our team about compressor sales, service, rental or spare parts — we're ready to help."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Engineer examining heavy machinery at an industrial site"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              Contact Details
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Reach RDR Air Solutions
            </h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">Office Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted2">
                    {businessConfig.address.street},
                    <br />
                    {businessConfig.address.city} – {businessConfig.address.postalCode},
                    <br />
                    {businessConfig.address.state}, {businessConfig.address.country}
                  </p>
                  <a
                    href={businessConfig.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden />
                    Get Directions
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">Phone</h3>
                  <a
                    href={businessConfig.phoneHref}
                    className="mt-1 block text-sm font-semibold text-brand hover:underline"
                  >
                    {businessConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">Email</h3>
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="mt-1 block text-sm font-semibold text-brand hover:underline"
                  >
                    {businessConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-heading">WhatsApp</h3>
                  <a
                    href={whatsappUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-semibold text-brand hover:underline"
                  >
                    Chat with our team
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 rounded-lg border border-border bg-secondary p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-heading">
                <User className="h-4 w-4 text-brand" aria-hidden />
                Contact Persons
              </h3>
              <ul className="mt-3 space-y-2.5">
                {businessConfig.contactPersons.map((person) => (
                  <li key={person.name} className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-ink">{person.name}</span>
                    <a
                      href={person.phoneHref}
                      className="font-semibold text-brand hover:underline"
                    >
                      {person.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              Send Us Your Enquiry
            </h2>
            <p className="mt-2 text-sm text-muted2">
              Fill in the form and we&apos;ll open WhatsApp with your message
              prefilled.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-lightbg pb-16 sm:pb-24">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Find Us"
            title="Our Location in Chennai"
            description="Mettukuppam, Vanagaram — well connected to the city's industrial corridors."
          />
          <div className="mt-10 overflow-hidden rounded-lg border border-border shadow-sm">
            <iframe
              title="RDR Air Solutions location - Mettukuppam, Vanagaram, Chennai"
              src={businessConfig.mapsEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
