import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import {
  ShieldCheck,
  Headset,
  Truck,
  Package,
  type LucideIcon,
} from "lucide-react";

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const benefits: Benefit[] = [
  {
    icon: ShieldCheck,
    title: "Reliable Equipment Solutions",
    description:
      "Compressors and air systems specified to match your duty, demand and operating conditions.",
  },
  {
    icon: Headset,
    title: "Professional Technical Support",
    description:
      "Knowledgeable engineers and technicians who understand compressed air and respond when needed.",
  },
  {
    icon: Truck,
    title: "Flexible Rental Options",
    description:
      "Short-term and long-term compressor rentals to cover projects, peaks and unplanned downtime.",
  },
  {
    icon: Package,
    title: "Complete Spare Parts Support",
    description:
      "Filters, oils, separators, kits and critical spares supplied quickly to keep you running.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-lightbg py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose RDR Air Solutions?"
            description="A single, dependable partner for everything your compressed air system needs."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand/10 text-brand">
                  <benefit.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-heading">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted2">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
