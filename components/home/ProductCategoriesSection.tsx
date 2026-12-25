import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Layers } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { productCategories } from "@/data/products";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

export function ProductCategoriesSection() {
  return (
    <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Product Categories"
          title="Explore Our Air Compressor Solutions"
          description="Industrial compressors, pipeline systems, air treatment equipment, spare parts, pneumatic accessories, and hydraulic hoses supported by RDR Air Solutions."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productCategories.map((cat) => {
            const href =
              cat.href ??
              `/products/?category=${encodeURIComponent(cat.name)}`;
            const isContain = cat.imageFit === "contain";

            return (
              <article
                key={cat.slug}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28C28]/60"
              >
                <Link
                  href={href}
                  className={`relative block aspect-[4/3] w-full overflow-hidden border-b border-[#293746] ${
                    cat.image
                      ? isContain
                        ? "bg-[#F5F7FA] p-3"
                        : "bg-[#111820]"
                      : "bg-[#111820]"
                  }`}
                >
                  {cat.image ? (
                    <div className="relative h-full w-full">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className={`transition-transform duration-300 group-hover:scale-[1.04] ${
                          isContain ? "object-contain" : "object-cover"
                        }`}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#F28C28]/35 bg-[#F28C28]/10 text-[#F28C28]">
                        <Layers className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7B3C2]">
                        Enquire for Details
                      </span>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold leading-snug text-[#F5F7FA] group-hover:text-[#F28C28]">
                    <Link href={href}>{cat.name}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                    {cat.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-col gap-2 border-t border-[#293746] pt-3.5 sm:flex-row">
                    <Link
                      href={href}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-[#1C2733] px-3 py-2 text-xs font-bold text-[#F5F7FA] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
                    >
                      View
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    <a
                      href={whatsappUrl(whatsappMessages.product(cat.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/15 px-3 py-2 text-xs font-bold text-[#22C55E] transition-colors hover:bg-[#22C55E] hover:text-[#0B0F14]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
