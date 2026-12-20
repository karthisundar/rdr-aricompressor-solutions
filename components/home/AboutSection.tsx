import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Industrial screw & reciprocating piston air compressor solutions",
  "Turnkey installation with air dryers, inline filters & receiver tanks",
  "24/7 piston and screw compressor breakdown & repair support",
  "Genuine spare parts, service kits, and preventive maintenance",
];

export function AboutSection() {
  return (
    <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20 lg:py-24">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/hero/complete-system-installation.jpeg"
                alt="Complete industrial air compressor installation including screw compressor, vertical air receiver tank, and air dryer"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="border-t border-[#293746] bg-[#1C2733] px-5 py-3.5 text-xs font-medium text-[#A7B3C2] sm:text-sm">
              Real on-site industrial installation: Screw Compressor + Vertical
              Air Receiver + Air Dryer
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
            About RDR Air Solutions
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Your Trusted Partner in Industrial Air Compressor Solutions
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A7B3C2]">
            Based in Vanagaram, Chennai, RDR Air Solutions supports factories,
            workshops, and industrial facilities with dependable compressed air
            equipment, installation, routine maintenance, and rapid repair
            services. Our practical, customer-first approach ensures you get the
            right equipment and responsive support to minimize costly downtime.
          </p>

          <ul className="mt-6 space-y-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm font-medium text-[#F5F7FA] sm:text-[15px]"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F28C28]"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/about/"
              className="inline-flex items-center gap-2 rounded-md border border-[#293746] bg-[#1C2733] px-6 py-3 text-sm font-bold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:bg-[#F28C28] hover:text-[#0B0F14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            >
              Learn More About Us
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
