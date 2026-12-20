import { getBrochuresForProduct } from "@/data/brochures";
import { BrochureDownloadCard } from "@/components/products/BrochureDownloadCard";

interface ProductBrochureDownloadProps {
  productSlug: string;
  category?: string;
}

/**
 * Renders verified Google Drive brochure download card(s) ONLY when an active
 * brochure with a real file ID/URL is configured in data/brochures.ts.
 */
export function ProductBrochureDownload({
  productSlug,
  category,
}: ProductBrochureDownloadProps) {
  const matches = getBrochuresForProduct(productSlug, category);

  if (matches.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
        Technical Brochure &amp; Downloads
      </h2>
      <div className="mt-3 grid gap-4">
        {matches.map((brochure) => (
          <BrochureDownloadCard
            key={brochure.id}
            brochure={brochure}
            buttonLabel="Download Technical Datasheet"
          />
        ))}
      </div>
    </div>
  );
}
