import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { sparePartCategories } from "@/data/spareParts";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  path: "/spare-parts/",
  title: "Compressor Spare Parts & Service Kits | RDR Air Solutions Chennai",
  description:
    "Air filters, oil filters, separator elements, service kits, valves, drains, and piston & screw compressor spare parts in Vanagaram, Chennai.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Spare Parts", href: "/spare-parts/" },
];

export default function SparePartsPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-parts" data={breadcrumbSchema(crumbs)} />

      <section className="border-b border-[#293746] bg-[#111820] py-12 sm:py-16">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F28C28]">
              Spare Parts &amp; Consumables
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
              Reliable Compressor Spare Parts Support
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2] sm:text-lg">
              Find the compressor filters, separators, valves, service kits, and
              accessories needed to keep your piston and screw compressors
              operating reliably.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0B0F14] py-12 sm:py-16 lg:py-20">
        <div className="container-wide grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sparePartCategories.map((cat) => {
            const isContain = cat.imageFit === "contain";
            return (
              <article
                key={cat.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-md transition-colors hover:border-[#F28C28]/60"
              >
                <div
                  className={`relative aspect-[4/3] border-b border-[#293746] ${
                    isContain ? "bg-[#F5F7FA] p-3" : "bg-[#111820]"
                  }`}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={cat.image}
                      alt={cat.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={isContain ? "object-contain" : "object-cover"}
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-bold text-[#F5F7FA]">{cat.name}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                    {cat.description}
                  </p>
                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#293746] pt-3 text-xs text-[#F5F7FA]">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F28C28]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl(whatsappMessages.spareParts(cat.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#22C55E] px-4 py-2.5 text-xs font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
