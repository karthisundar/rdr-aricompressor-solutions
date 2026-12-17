import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/common/Button";
import { CtaBanner } from "@/components/common/CtaBanner";
import { Reveal } from "@/components/common/Reveal";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { products } from "@/data/products";
import { CheckCircle2, ArrowRight } from "lucide-react";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return buildMetadata({
    path: `/products/${product.slug}/`,
    title: `${product.name} | RDR Air Solutions`,
    description: product.description,
    keywords: [product.name.toLowerCase(), "air compressor Chennai", "industrial compressor supplier"],
  });
}

const crumbs = (name: string, slug: string) => [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products/" },
  { name, href: `/products/${slug}/` },
];

export default function ProductDetailPage({ params }: { params: Params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        id="schema-breadcrumb-product"
        data={breadcrumbSchema(crumbs(product.name, product.slug))}
      />
      <PageHero
        title={product.name}
        description={product.description}
        crumbs={crumbs(product.name, product.slug)}
        image={product.image}
        imageAlt={product.imageAlt}
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              Product Category
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted2">
              {product.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted2">
              Our team helps you select the right configuration for your
              application, taking into account air demand, duty cycle,
              pressure, energy efficiency and available space. We also handle
              installation, commissioning and ongoing support, so the equipment
              keeps performing long after delivery.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Application-based equipment selection",
                "Installation and commissioning support",
                "Genuine spare parts and consumables",
                "Servicing and preventive maintenance",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-base text-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-md border border-border bg-secondary p-4 text-sm text-muted2">
              Note: Product categories, models and specifications shown are
              indicative and editable placeholders. Contact us for current
              availability and technical details.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact/" size="lg">
                Request a Quote
              </ButtonLink>
              <ButtonLink href="/services/" variant="outline" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-lightbg py-16 sm:py-24">
        <div className="container-wide">
          <h2 className="text-center text-2xl font-bold text-heading sm:text-3xl">
            Other Product Categories
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/products/${other.slug}/`}
                className="group rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-heading group-hover:text-brand">
                  {other.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted2">
                  {other.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
