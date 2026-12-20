import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="border-b border-[#293746] bg-[#111820] py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Compressed Air Solutions for Diverse Industries"
          description="From growing workshops to established manufacturing facilities, dependable compressed air keeps operations moving every day."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {industries.slice(0, 8).map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/#${industry.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-[#293746] bg-[#151E28] transition-colors hover:border-[#F28C28]/60"
            >
              <Image
                src={industry.image}
                alt={industry.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0B0F14]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-base font-bold text-[#F5F7FA] group-hover:text-[#F28C28]">
                  {industry.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#A7B3C2]">
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-[#A7B3C2]">
            Need compressed air support for another industrial application?{" "}
            <Link href="/contact/" className="font-semibold text-[#F28C28] hover:underline">
              Contact our team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
