import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const isContain = product.imageFit === "contain";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28C28]/60">
      <Link
        href={`/products/${product.slug}/`}
        className={`relative block aspect-[4/3] w-full overflow-hidden border-b border-[#293746] ${
          isContain ? "bg-[#F5F7FA] p-4" : "bg-[#111820]"
        }`}
      >
        <div className="relative h-full w-full">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`transition-transform duration-300 group-hover:scale-[1.03] ${
              isContain ? "object-contain" : "object-cover"
            }`}
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="inline-block w-fit rounded-full border border-[#3C82C5]/40 bg-[#3C82C5]/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5A9BD8]">
          {product.category}
        </span>

        <h3 className="mt-3 text-lg font-bold leading-snug text-[#F5F7FA] group-hover:text-[#F28C28]">
          <Link href={`/products/${product.slug}/`}>{product.name}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#A7B3C2]">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-col gap-2.5 border-t border-[#293746] pt-4 sm:flex-row">
          <Link
            href={`/products/${product.slug}/`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#1C2733] px-4 py-2.5 text-xs font-bold text-[#F5F7FA] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <a
            href={whatsappUrl(
              whatsappMessages.product(product.name, product.category, product.slug)
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/15 px-4 py-2.5 text-xs font-bold text-[#22C55E] transition-colors hover:bg-[#22C55E] hover:text-[#0B0F14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
