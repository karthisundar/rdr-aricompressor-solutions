import type { Metadata } from "next";
import { ProductsPageExperience } from "@/components/products/ProductsPageExperience";
import { BrochureDownloadCard } from "@/components/products/BrochureDownloadCard";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { getActiveBrochures } from "@/data/brochures";

export const metadata: Metadata = buildMetadata({
  path: "/products/",
  title: "Industrial Air Compressor Products | RDR Air Solutions Chennai",
  description:
    "Explore fixed-speed and variable-speed rotary screw air compressors, refrigerated air dryers, inline filters, and vertical air receiver tanks from RDR Air Solutions in Chennai.",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products/" },
];

export default function ProductsPage() {
  const activeBrochures = getActiveBrochures();

  return (
    <>
      <JsonLd id="schema-breadcrumb-products" data={breadcrumbSchema(crumbs)} />
      <ProductsPageExperience />
      {activeBrochures.length > 0 && (
        <section className="border-t border-[#293746] bg-[#0B0F14] py-14">
          <div className="container-wide">
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA]">
              Product Brochures &amp; Technical Datasheets
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {activeBrochures.map((brochure) => (
                <BrochureDownloadCard key={brochure.id} brochure={brochure} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
