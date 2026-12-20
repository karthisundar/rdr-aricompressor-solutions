import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";

export function FeaturedProductsSection() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Featured Equipment"
            title="Featured Compressor Solutions"
            description="Selected industrial air compressors and downstream air treatment units available with full technical and service support."
          />
          <Link
            href="/products/"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#F28C28] px-5 py-2.5 text-sm font-bold text-[#F28C28] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
          >
            View All Products
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
