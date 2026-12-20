import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  path: "/terms-and-conditions/",
  title: "Terms and Conditions | RDR Air Solutions",
  description:
    "Terms and conditions governing use of the RDR Air Solutions website, product information, and WhatsApp enquiry process.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Terms & Conditions", href: "/terms-and-conditions/" },
];

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-[#A7B3C2]">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <section className="bg-[#0B0F14] py-12 sm:py-16">
        <div className="container-wide max-w-3xl space-y-8 text-sm leading-relaxed text-[#A7B3C2] sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">1. Website Usage</h2>
            <p className="mt-2">
              This website is provided by {businessConfig.name} for general
              informational purposes regarding our industrial air compressor
              solutions, maintenance services, and spare parts support. By
              accessing this website, you agree to use it lawfully and in
              accordance with these terms.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">
              2. Product Information &amp; Specifications
            </h2>
            <p className="mt-2">
              Product photographs, descriptions, and specifications displayed on
              this site are provided for reference. Actual product
              configurations, ratings, and availability may vary by model and
              application. Please confirm exact technical specifications with
              our team before placing any order.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">
              3. Enquiries &amp; Quotations
            </h2>
            <p className="mt-2">
              All enquiry forms and buttons on this website redirect to WhatsApp
              with a prefilled message. Submitting an enquiry form does not
              create a binding order, quotation, or service contract.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">
              4. Service Enquiry Limitations
            </h2>
            <p className="mt-2">
              Service availability, technician dispatch times, and spare parts
              compatibility depend on location, equipment condition, and part
              availability.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">5. External Links</h2>
            <p className="mt-2">
              This website includes links to external services such as WhatsApp
              and Google Maps. {businessConfig.name} is not responsible for the
              content or privacy practices of external platforms.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F5F7FA]">
              6. Intellectual Property &amp; Liability
            </h2>
            <p className="mt-2">
              All brand names, logos, and original content on this website are
              owned by or used with permission of {businessConfig.name}.
            </p>
          </div>
          <div className="rounded-xl border border-[#293746] bg-[#151E28] p-5 text-sm">
            <strong className="text-[#F5F7FA]">Contact:</strong>{" "}
            {businessConfig.name}, {businessConfig.address.shortLocation}. Phone:{" "}
            {businessConfig.phoneNumbers.map((p) => p.label).join(" / ")}.
          </div>
        </div>
      </section>
    </>
  );
}
