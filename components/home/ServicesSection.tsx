import Link from "next/link";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

export function ServicesSection() {
  return (
    <section className="bg-lightbg py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="Support for the Life of Your Compressor"
            description="Installation, servicing, maintenance, rental and spare parts — delivered by technicians who know compressed air."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.06} className="h-full">
              <Link
                href={`/services/${service.slug}/`}
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand text-white">
                  <service.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-heading group-hover:text-brand">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted2">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Service Details
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/services/" variant="outline" size="lg">
            Explore Our Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
