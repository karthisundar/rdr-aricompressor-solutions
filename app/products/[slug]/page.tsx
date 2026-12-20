import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductBrochureDownload } from "@/components/products/ProductBrochureDownload";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, productSchema } from "@/lib/structured-data";
import { products } from "@/data/products";
import { businessConfig } from "@/config/business";
import { whatsappUrl, whatsappMessages } from "@/lib/whatsapp";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return buildMetadata({
    path: `/products/${product.slug}/`,
    title: `${product.name} | RDR Air Solutions Chennai`,
    description: product.shortDescription,
  });
}

export default function ProductDetailPage({ params }: { params: Params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products/" },
    { name: product.name, href: `/products/${product.slug}/` },
  ];

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.imageAlt }];

  const related = (product.relatedProducts ?? [])
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const fallbackRelated =
    related.length > 0
      ? related
      : products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <JsonLd id="schema-breadcrumb-product" data={breadcrumbSchema(crumbs)} />
      <JsonLd
        id="schema-product"
        data={productSchema({
          name: product.name,
          description: product.shortDescription,
          image: product.image,
          slug: product.slug,
          category: product.category,
        })}
      />

      <div className="border-b border-[#293746] bg-[#111820] py-4">
        <div className="container-wide flex flex-wrap items-center justify-between gap-2">
          <Breadcrumbs items={crumbs} />
          <Link
            href="/products/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to All Products
          </Link>
        </div>
      </div>

      <section className="bg-[#0B0F14] py-12 sm:py-16 lg:py-20">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ProductGallery images={galleryImages} imageFit={product.imageFit} />
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-[#3C82C5]/40 bg-[#3C82C5]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#5A9BD8]">
              {product.category}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B3C2]">
              {product.description}
            </p>

            {/* Technical Specifications */}
            <div className="mt-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
                Technical Specifications
              </h2>
              {product.specifications && product.specifications.length > 0 ? (
                <div className="mt-3 overflow-x-auto rounded-xl border border-[#293746]">
                  <table className="w-full min-w-[260px] text-sm">
                    <tbody className="divide-y divide-[#293746]">
                      {product.specifications.map((spec) => (
                        <tr
                          key={spec.label}
                          className="bg-[#151E28] odd:bg-[#111820]"
                        >
                          <th
                            scope="row"
                            className="w-1/2 px-4 py-3 text-left font-semibold text-[#F5F7FA]"
                          >
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 font-medium text-[#A7B3C2]">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="mt-3 rounded-lg border border-[#293746] bg-[#151E28] px-4 py-3.5 text-sm text-[#A7B3C2]">
                  Contact our team for product specifications and configuration
                  details.
                </p>
              )}
            </div>

            {/* Key Features */}
            {product.features && product.features.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
                  Key Features
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {product.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-[#F5F7FA]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]"
                        aria-hidden
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {product.benefits && product.benefits.length > 0 && (
                <div className="rounded-xl border border-[#293746] bg-[#151E28] p-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#3C82C5]">
                    Benefits
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                    {product.benefits.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              )}
              {product.applications && product.applications.length > 0 && (
                <div className="rounded-xl border border-[#293746] bg-[#151E28] p-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#3C82C5]">
                    Typical Applications
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
                    {product.applications.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Brochure Download (renders only when a real Google Drive PDF is active) */}
            <ProductBrochureDownload
              productSlug={product.slug}
              category={product.category}
            />

            <div className="mt-8 flex flex-col gap-3 border-t border-[#293746] pt-6 sm:flex-row">
              <a
                href={whatsappUrl(
                  whatsappMessages.product(
                    product.name,
                    product.category,
                    product.slug
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-[#0B0F14] transition-colors hover:bg-[#16A34A] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Enquire on WhatsApp
              </a>
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#F28C28] bg-[#151E28] px-6 py-3.5 text-sm font-bold text-[#F28C28] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {businessConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#293746] bg-[#111820] py-16 sm:py-20">
        <div className="container-wide">
          <h2 className="font-display text-2xl font-extrabold text-[#F5F7FA] sm:text-3xl">
            Related Products
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>

      <HomeCtaSection />
    </>
  );
}
