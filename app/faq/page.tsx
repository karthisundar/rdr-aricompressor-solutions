import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = buildMetadata({
  path: "/faq/",
  title: "Frequently Asked Questions | RDR Air Solutions Chennai",
  description:
    "Answers to common questions about piston and screw air compressors, 24/7 service support, spare parts, and quotation requests from RDR Air Solutions.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "FAQ", href: "/faq/" },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-faq" data={breadcrumbSchema(crumbs)} />
      <JsonLd id="schema-faq" data={faqSchema(faqItems)} />

      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
              Help &amp; Guidance
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2]">
              Quick answers about our industrial air compressors, 24/7 piston
              and screw compressor servicing, spare parts, and WhatsApp enquiry
              process.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F14] py-12 sm:py-16 lg:py-20">
        <div className="container-wide max-w-4xl">
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
