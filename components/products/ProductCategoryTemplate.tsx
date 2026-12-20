import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { BrochureDownloadModal } from "@/components/products/BrochureDownloadModal";
import { products, type Product, type ProductSpecification } from "@/data/products";
import { getBrochuresForCategory, getResolvedBrochureUrls } from "@/data/brochures";
import { businessConfig } from "@/config/business";
import type { FaqItem } from "@/data/faq";

const CONCRETE_BG =
  "linear-gradient(128deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0.05) 65%, rgba(0,0,0,0.22) 100%), radial-gradient(circle at 75% 15%, #9ca0a4 0%, #6b6f73 50%, #4b4e52 100%)";

export interface CategoryBenefit {
  title: string;
  description: string;
  icon: "shield" | "wrench" | "gauge" | "zap";
}

export interface CategoryApplication {
  title: string;
  description: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface CrossSellBanner {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface SpecTableData {
  headers: string[];
  rows: string[][];
}

export interface ProductCategoryPageData {
  slug: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageFit?: "contain" | "cover";
  heroStats?: HeroStat[];
  highlights: string[];
  introTitle: string;
  introParagraphs: string[];
  introPoints: string[];
  benefits: CategoryBenefit[];
  specifications?: ProductSpecification[];
  specTable?: SpecTableData;
  specificationsNote?: string;
  applications: CategoryApplication[];
  modelSlugs: string[];
  supportingSlugs: string[];
  brochureCategory: string;
  faqs: FaqItem[];
  crossSell?: CrossSellBanner;
}

export function ProductCategoryTemplate({
  data,
}: {
  data: ProductCategoryPageData;
}) {
  const supporting = data.supportingSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const brochures = getBrochuresForCategory(data.brochureCategory);
  const firstBrochure = brochures[0];
  const firstBrochureUrl = firstBrochure
    ? getResolvedBrochureUrls(firstBrochure).downloadUrl
    : "";
  const isContain = data.heroImageFit === "contain";

  return (
    <>
      {/* 1. Reference-Matched 50/50 Split Hero */}
      <section className="overflow-hidden border-b border-[#293746] bg-[#0B0F14]">
        <div className="grid min-h-[420px] sm:min-h-[470px] lg:min-h-[520px] lg:grid-cols-2">
          <div className="flex flex-col justify-center bg-[#0B0F14] px-6 py-12 sm:px-10 lg:pl-[max(3rem,calc((100vw-1320px)/2+2rem))] lg:pr-12">
            <h1 className="font-display text-3xl font-bold uppercase leading-[1.12] tracking-wide text-[#F5F7FA] sm:text-4xl xl:text-[46px]">
              {data.title}
            </h1>
            <p className="mt-3 text-base font-medium text-[#E5E7EB]">
              {data.subtitle}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
              {data.description}
            </p>

            {data.heroStats && data.heroStats.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
                {data.heroStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-base font-bold text-[#F5F7FA] sm:text-lg">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A7B3C2]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            className="relative flex min-h-[280px] items-center justify-center overflow-hidden p-6 sm:min-h-[360px] lg:min-h-full"
            style={{ background: CONCRETE_BG }}
          >
            <div className="relative h-[86%] min-h-[240px] w-[90%] max-w-[560px]">
              <Image
                src={data.heroImage}
                alt={data.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 50vw"
                className={
                  isContain
                    ? "object-contain mix-blend-multiply drop-shadow-2xl"
                    : "rounded-md object-cover shadow-2xl"
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark "Engineered for Reliable Air" Concise Bullet List */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-16">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              {data.introTitle}
            </h2>
            <ul className="mt-6 space-y-3 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
              {data.benefits.map((b) => (
                <li key={b.title} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28C28]"
                  />
                  <span>
                    <strong className="text-[#F5F7FA]">{b.title}</strong> —{" "}
                    {b.description}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Dark "Technical Specifications" Table with Orange Header */}
      <section className="border-b border-[#293746] bg-[#0B0F14] py-14 sm:py-20">
        <div className="container-wide">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                Technical Specifications
              </h2>
              <p className="mt-1.5 text-xs text-[#A7B3C2] sm:text-sm">
                Choose the configuration that fits your work and usage.
              </p>
            </div>

            {data.specTable && data.specTable.rows.length > 0 ? (
              <div className="mx-auto mt-8 overflow-x-auto rounded-sm border border-[#293746]">
                <table className="w-full min-w-[780px] text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[#F28C28] text-white">
                      {data.specTable.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="whitespace-nowrap px-4 py-3 font-bold"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#293746]">
                    {data.specTable.rows.map((row) => (
                      <tr
                        key={row[0]}
                        className="bg-[#111418] odd:bg-[#0D1014] transition-colors hover:bg-[#1C2733]"
                      >
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th
                              key={ci}
                              scope="row"
                              className="whitespace-nowrap px-4 py-3 font-bold text-[#F5F7FA]"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={ci}
                              className="whitespace-nowrap px-4 py-3 text-[#C5CED9]"
                            >
                              {cell}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : data.specifications && data.specifications.length > 0 ? (
              <div className="mx-auto mt-8 max-w-4xl overflow-x-auto rounded-sm border border-[#293746]">
                <table className="w-full min-w-[320px] text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#F28C28] text-[#0B0F14]">
                      <th scope="col" className="px-5 py-3 font-bold uppercase tracking-wider">
                        Parameter
                      </th>
                      <th scope="col" className="px-5 py-3 font-bold uppercase tracking-wider">
                        Verified Specification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#293746]">
                    {data.specifications.map((spec) => (
                      <tr
                        key={spec.label}
                        className="bg-[#151E28] odd:bg-[#111820]"
                      >
                        <th
                          scope="row"
                          className="w-1/2 px-5 py-3 font-semibold text-[#F5F7FA]"
                        >
                          {spec.label}
                        </th>
                        <td className="px-5 py-3 text-[#A7B3C2]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mx-auto mt-8 max-w-3xl rounded-sm border border-[#293746] bg-[#151E28] px-6 py-8 text-center text-sm text-[#A7B3C2]">
                {data.specificationsNote ??
                  "Contact RDR Air Solutions with your required pressure and airflow rating for verified model specifications."}
              </div>
            )}

            <p className="mt-5 text-center text-[11px] text-[#A7B3C2]/80">
              Due to continuous improvements, the specifications are subject to change without prior notice.
            </p>

            <div className="mt-6 flex justify-center">
              <BrochureDownloadModal
                brochureTitle={`${data.title} Brochure`}
                downloadUrl={firstBrochureUrl || undefined}
                buttonLabel="Download Brochure"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Crisp White "Complete Your Compressed Air System" 3-Column Band */}
      {supporting.length > 0 && (
        <section className="bg-white py-16 text-[#141416] sm:py-20">
          <div className="container-wide">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="font-display text-2xl font-bold text-[#141416] sm:text-3xl">
                Complete Your Compressed Air System
              </h2>
              <p className="mt-2 text-xs text-[#52525B] sm:text-sm">
                Add the right air treatment and storage solutions to help
                protect performance across your system.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {supporting.map((item) => (
                <article
                  key={item.id}
                  className="flex h-full flex-col overflow-hidden rounded-sm border border-[#E4E4E7] bg-white shadow-sm"
                >
                  <div
                    className="relative aspect-[4/3] w-full p-4"
                    style={{ background: CONCRETE_BG }}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-contain object-bottom p-3 mix-blend-multiply"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold text-[#141416]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#52525B]">
                      {item.shortDescription}
                    </p>
                    <Link
                      href={`/products/${item.slug}/`}
                      className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-sm bg-[#F28C28] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#D97616]"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Dark "Frequently Asked Questions" */}
      <section className="border-t border-[#293746] bg-[#0B0F14] py-16 sm:py-20">
        <div className="container-wide max-w-3xl">
          <h2 className="text-center font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={data.faqs} />
          </div>
        </div>
      </section>

      {/* 6. Dark "Get In Touch" Enquiry Form */}
      <section className="border-t border-[#293746] bg-[#0B0F14] py-16 sm:py-20">
        <div className="container-wide max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              Get In Touch
            </h2>
            <p className="mt-1.5 text-sm text-[#A7B3C2]">
              Select what you need — we&apos;ll help you via WhatsApp.
            </p>
          </div>

          <EnquiryForm idPrefix={`cat-${data.slug}`} />

          <div className="mt-10 text-center">
            <p className="text-sm font-semibold text-[#F5F7FA]">
              Prefer to talk directly?
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              <a
                href={businessConfig.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#F28C28]/15 text-[#F28C28]">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                {businessConfig.phone}
              </a>
              <a
                href={`mailto:${businessConfig.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F7FA] hover:text-[#F28C28]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#F28C28]/15 text-[#F28C28]">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="break-all">{businessConfig.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Full-Width Concrete Cross-Sell Banner */}
      {data.crossSell && (
        <section
          className="relative overflow-hidden border-t border-[#293746]"
          style={{ background: CONCRETE_BG }}
        >
          <div className="container-wide grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold leading-snug text-white drop-shadow sm:text-3xl">
                {data.crossSell.title}
              </h2>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-white/90 drop-shadow sm:text-sm">
                {data.crossSell.description}
              </p>
              <Link
                href={data.crossSell.ctaHref}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-bold text-[#141416] transition-colors hover:bg-[#F28C28] hover:text-[#0B0F14]"
              >
                {data.crossSell.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[440px] lg:col-span-6 lg:mr-0">
              <Image
                src={data.crossSell.image}
                alt={data.crossSell.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-contain object-bottom mix-blend-multiply drop-shadow-2xl"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
