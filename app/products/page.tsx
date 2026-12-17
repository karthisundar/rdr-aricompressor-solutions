import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { ImageCard } from "@/components/common/ImageCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { Reveal } from "@/components/common/Reveal";
import { JsonLd } from "@/components/common/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { products } from "@/data/products";

export const metadata: Metadata = buildMetadata({
  path: "/products/",
  title: "Air Compressor Products & Equipment | RDR Air Solutions",
  description:
    "Explore industrial air compressors, screw and reciprocating compressors, air treatment equipment, receivers, filters and accessories from RDR Air Solutions in Chennai.",
  keywords: [
    "air compressor products Chennai",
    "screw air compressor supplier",
    "reciprocating air compressor",
    "air receiver tanks Chennai",
    "compressed air treatment equipment",
  ],
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products/" },
];

const HERO_IMAGE =
  "https://images.pexels.com/photos/34221997/pexels-photo-34221997.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function ProductsPage() {
  return (
    <>
      <JsonLd id="schema-breadcrumb-products" data={breadcrumbSchema(crumbs)} />
      <PageHero
        title="Our Products"
        description="Compressors, air treatment equipment and system accessories specified for industrial duty."
        crumbs={crumbs}
        image={HERO_IMAGE}
        imageAlt="Modern industrial compressor equipment in a manufacturing facility"
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <SectionHeading
              eyebrow="Product Range"
              title="Equipment for Every Compressed Air Need"
              description="From single compressors to complete air systems, our range covers the equipment side of industrial compressed air. Product details are indicative — contact us with your actual requirement and we will specify the right unit."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <ImageCard
                key={product.slug}
                title={product.name}
                description={product.description}
                image={product.image}
                imageAlt={product.imageAlt}
                href={`/products/${product.slug}/`}
                priority={i < 3}
              />
            ))}
          </div>
          <div className="mt-12 rounded-lg border border-border bg-secondary p-6 text-center sm:p-8">
            <h2 className="text-xl font-bold text-heading sm:text-2xl">
              Not sure which product fits your application?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted2 sm:text-base">
              Tell us about your process, duty cycle and air demand. Our team
              will recommend the most practical and economical setup.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact/" size="lg">
                Request a Quote
              </ButtonLink>
              <ButtonLink href="/services/" variant="outline" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need Help Selecting the Right Compressor?"
        description="Share your air demand and application — we'll recommend equipment that fits."
        primaryLabel="Request a Quote"
        secondaryLabel="Call Our Experts"
      />
    </>
  );
}
