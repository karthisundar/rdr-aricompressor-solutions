import {
  ShieldCheck,
  Headphones,
  ClipboardCheck,
  Package,
  Handshake,
  Clock,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Reliable Industrial Solutions",
    description:
      "Application-matched rotary screw and piston compressor solutions designed for consistent everyday industrial performance.",
  },
  {
    icon: Headphones,
    title: "Professional Technical Support",
    description:
      "Practical guidance on sizing, air treatment, piping layout, and troubleshooting from an experienced local team.",
  },
  {
    icon: ClipboardCheck,
    title: "Compressor Maintenance",
    description:
      "Planned preventive maintenance checks that help spot wear early, improve reliability, and extend equipment service life.",
  },
  {
    icon: Package,
    title: "Genuine Spare Parts",
    description:
      "Air filters, oil filters, separator elements, valves, and service kits matched to keep your compressors running efficiently.",
  },
  {
    icon: Handshake,
    title: "Responsive Service Support",
    description:
      "Direct communication via phone or WhatsApp with clear recommendations and dependable follow-through.",
  },
  {
    icon: Clock,
    title: "24/7 Service Support",
    description:
      "Round-the-clock support for piston and screw compressor breakdowns and urgent industrial maintenance requirements.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our Commitment"
          title="Why Choose RDR Air Solutions?"
          description="Practical expertise, responsive local support, and a complete focus on keeping your compressed air systems running reliably."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-[#293746] bg-[#151E28] p-6 shadow-md transition-colors hover:border-[#F28C28]/50"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#F28C28]/30 bg-[#F28C28]/10 text-[#F28C28]">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#F5F7FA]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B3C2]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
