import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const tabs = [
  "Product Enquiry",
  "Service & Maintenance",
  "Rental Enquiry",
  "Spare Parts",
  "General Enquiry",
];

export function EnquirySection() {
  return (
    <section id="enquiry" className="bg-background py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Request a Quote or Ask a Question"
            description="Select what you need and tell us about your requirement. Our team will get back to you quickly."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="mb-6 flex flex-wrap justify-center gap-2">
              {tabs.map((tab) => (
                <span
                  key={tab}
                  className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand"
                >
                  {tab}
                </span>
              ))}
            </div>
            <p className="mb-6 text-center text-sm text-muted2">
              Choose your enquiry type inside the form — the right fields will
              appear automatically.
            </p>
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
