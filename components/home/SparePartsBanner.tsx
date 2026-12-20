import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

const partsTags = [
  "Piston Compressor Parts",
  "Screw Compressor Parts",
  "Air Filters",
  "Oil Filters",
  "Separator Elements",
  "Service Kits",
  "Valves & Drains",
  "Accessories",
];

export function SparePartsBanner() {
  return (
    <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20 lg:py-24">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/images/spare-parts/internal-separator-assembly.jpeg"
              alt="Internal oil separator tank, spin-on oil filter, and piping inside an industrial screw compressor"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3C82C5]">
            Spare Parts &amp; Consumables
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
            Reliable Compressor Spare Parts Support
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B3C2]">
            Find the compressor parts and maintenance support you need to keep
            your equipment operating reliably. Share your compressor model or
            part details with our team for fast availability checks.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {partsTags.map((tag) => (
              <Link
                key={tag}
                href="/spare-parts/"
                className="rounded-full border border-[#293746] bg-[#151E28] px-3.5 py-1.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28]"
              >
                {tag}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(whatsappMessages.spareParts())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Enquire Spare Parts
            </a>
            <Link
              href="/spare-parts/"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#F28C28] px-6 py-3 text-sm font-bold text-[#F28C28] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
            >
              Browse Spare Parts
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
