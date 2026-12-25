import Image from "next/image";
import Link from "next/link";
import { Wrench, Clock, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const serviceList = [
  "Piston Compressor Service",
  "Screw Compressor Service",
  "Preventive Maintenance",
  "Breakdown Assistance",
  "Compressor Repair",
  "Spare Parts Support",
];

export function ServiceSupportSection() {
  return (
    <section className="border-b border-[#293746] bg-[#111820] py-16 text-[#F5F7FA] sm:py-20 lg:py-24">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/40 bg-[#F28C28]/15 px-4 py-1.5 text-xs font-bold text-[#F28C28]">
            <Clock className="h-4 w-4" aria-hidden />
            24/7 Piston and Screw Compressor Service Support
          </div>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Reliable Compressor Service and Maintenance
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#A7B3C2]">
            Unexpected compressor downtime stops production. Our service team in
            Vanagaram, Chennai supports both piston and screw air compressors
            with routine preventive checks, fault diagnostics, timely repairs,
            and urgent breakdown response.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {serviceList.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-lg border border-[#293746] bg-[#151E28] px-4 py-3 text-sm font-medium text-[#F5F7FA]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#F28C28]"
                  aria-hidden
                />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(
                whatsappMessages.service("24/7 Breakdown / Maintenance Support")
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Request Service on WhatsApp
            </a>
            <Link
              href="/services/"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#293746] bg-[#1C2733] px-6 py-3 text-sm font-bold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[#293746] shadow-lg">
            <Image
              src="/images/spare-parts-support/internal-separator-assembly.jpeg"
              alt="Internal oil separator tank and filter assembly inside an industrial screw compressor"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-xl border border-[#293746] shadow-lg">
            <Image
              src="/images/services/compressor-drive-motor.jpeg"
              alt="Electric drive motor inside industrial air compressor enclosure"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-[#293746] bg-[#0B0F14]/90 p-3 text-xs backdrop-blur-sm">
              <span className="flex items-center gap-1.5 font-bold text-[#F28C28]">
                <Wrench className="h-3.5 w-3.5" aria-hidden />
                On-Site Diagnostics
              </span>
              <span className="mt-0.5 block text-[#A7B3C2]">
                Serving Chennai &amp; industrial belts
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
