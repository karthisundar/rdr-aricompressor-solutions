import Image from "next/image";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { businessConfig } from "@/config/business";
import { Phone, ArrowRight } from "lucide-react";

const HERO_IMAGE =
  "https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&w=1920";

export function Hero() {
  return (
    <section className="relative bg-navy">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Industrial air compressor installation with tanks and pipework inside a manufacturing plant"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
      </div>

      <div className="container-wide relative flex min-h-[560px] items-center py-20 sm:min-h-[640px] lg:min-h-[720px]">
        <div className="max-w-2xl">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              Industrial Compressed Air Specialists
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Reliable Compressed Air Solutions. Built Around Your Business.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              From compressor sales and installation to maintenance, rentals and
              spare parts, RDR Air Solutions helps industrial businesses keep
              their operations running with dependable compressed air support.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href="/products/"
                variant="white"
                size="lg"
                icon={<ArrowRight className="h-5 w-5" aria-hidden />}
              >
                Explore Our Solutions
              </ButtonLink>
              <ButtonLink
                href="/contact/"
                variant="ghost"
                size="lg"
              >
                Request a Quote
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <a
              href={businessConfig.phoneHref}
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              <span>
                <span className="block text-xs font-normal text-white/70">Talk to our experts</span>
                {businessConfig.phone}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
