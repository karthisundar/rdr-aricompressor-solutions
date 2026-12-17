import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { ImageCard } from "@/components/common/ImageCard";
import { products } from "@/data/products";

export function ProductsSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Our Products"
            title="Compressed Air Equipment for Every Duty"
            description="A practical range of compressors and air treatment equipment, specified and supported by our team."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product, i) => (
            <ImageCard
              key={product.slug}
              title={product.name}
              description={product.description}
              image={product.image}
              imageAlt={product.imageAlt}
              href={`/products/${product.slug}/`}
              priority={i === 0}
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/products/" variant="outline" size="lg">
            View All Products
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
