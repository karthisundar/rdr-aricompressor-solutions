import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { productCategories } from "@/data/products";

export function ProductCategoriesSection() {
  return (
    <section className="border-b border-[#293746] bg-[#0B0F14] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Product Categories"
          title="Explore Our Air Compressor Solutions"
          description="From rotary screw and piston compressors to air dryers, inline filters, vertical receiver tanks, and replacement spare parts."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productCategories.map((cat) => {
            const href =
              cat.slug === "spare-parts"
                ? "/spare-parts/"
                : `/products/?category=${encodeURIComponent(cat.name)}`;
            const isContain = cat.imageFit === "contain";

            return (
              <Link
                key={cat.slug}
                href={href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28C28]/60"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#293746] ${
                    isContain ? "bg-[#F5F7FA] p-3" : "bg-[#111820]"
                  }`}
                >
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
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#F28C28]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                    {cat.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28]">
                    View Products
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
