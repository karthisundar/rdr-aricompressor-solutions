import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export function HomeCtaSection() {
  return (
    <section className="border-b border-[#293746] bg-[#151E28] py-16 sm:py-20">
      <div className="container-wide flex flex-col items-center justify-between gap-8 rounded-2xl border border-[#F28C28]/40 bg-[#1C2733] p-8 text-center shadow-xl sm:p-12 lg:flex-row lg:text-left">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
            Get Started
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Looking for the Right Air Compressor Solution?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A7B3C2]">
            Connect with RDR Air Solutions to discuss your industrial compressor
            requirements, spare parts, and 24/7 service needs.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448]"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={whatsappUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
