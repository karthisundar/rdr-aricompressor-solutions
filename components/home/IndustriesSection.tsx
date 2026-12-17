import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for the Industries That Keep Moving"
            description="From growing workshops to established manufacturing facilities, dependable compressed air keeps work moving every day."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {industries.slice(0, 8).map((industry, i) => (
            <Reveal key={industry.slug} delay={(i % 4) * 0.06}>
              <Link
                href={`/industries/#${industry.slug}`}
                className="group relative block aspect-square overflow-hidden rounded-lg sm:aspect-[4/3]"
              >
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {industry.name}
                  </h3>
                  <p className="mt-1 hidden text-xs leading-snug text-white/75 sm:block">
                    {industry.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-sm text-muted2">
            Don&apos;t see your industry? Compressed air powers more
            applications than we can list.
          </p>
        </div>
      </div>
    </section>
  );
}
