import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import {
  Factory,
  Handshake,
  Headset,
  Cog,
  Gauge,
} from "lucide-react";

const points = [
  {
    icon: Factory,
    title: "Industrial Expertise",
    description:
      "We work daily with factories, workshops and process plants, and understand what reliable compressed air means for production.",
  },
  {
    icon: Handshake,
    title: "Service-Focused Approach",
    description:
      "We recommend what your application actually needs — no overselling, no unnecessary add-ons.",
  },
  {
    icon: Headset,
    title: "Responsive Customer Support",
    description:
      "Direct access to our team by phone, WhatsApp or email, with practical answers when you need them.",
  },
  {
    icon: Cog,
    title: "Equipment & Spares",
    description:
      "From complete compressor systems to the smallest seal or filter, we keep the equipment side covered.",
  },
  {
    icon: Gauge,
    title: "Practical Business Focus",
    description:
      "Our advice is grounded in real operating conditions, energy costs and uptime targets — not brochures.",
  },
];

export function TrustSection() {
  return (
    <section className="bg-lightbg py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Our Approach"
            title="A Partner, Not Just a Supplier"
            description="RDR Air Solutions is built around long-term support for the businesses that depend on compressed air."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.slice(0, 3).map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6">
                <point.icon className="h-7 w-7 text-brand" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-heading">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted2">
                  {point.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-6 grid max-w-4xl gap-6 sm:grid-cols-2">
          {points.slice(3).map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6">
                <point.icon className="h-7 w-7 text-brand" aria-hidden />
                <h3 className="mt-4 text-lg font-bold text-heading">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted2">
                  {point.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
