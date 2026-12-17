import Image from "next/image";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { CheckCircle2 } from "lucide-react";

const INTRO_IMAGE =
  "https://images.pexels.com/photos/31352672/pexels-photo-31352672.jpeg?auto=compress&cs=tinysrgb&w=1200";

const points = [
  "Complete compressed air solutions under one roof",
  "Sales, service, maintenance, rental and spare parts",
  "Support for industrial and commercial customers",
];

export function AboutSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
              <Image
                src={INTRO_IMAGE}
                alt="Row of industrial screw air compressors installed on a factory floor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-lg bg-brand px-6 py-5 text-white shadow-xl sm:block lg:-right-6">
              <p className="font-display text-2xl font-bold">Chennai</p>
              <p className="text-sm text-white/80">Based. Tamil Nadu Served.</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            Who We Are
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Your Trusted Partner in Industrial Compressed Air
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted2 sm:text-lg">
            RDR Air Solutions is a professional company specialising in complete
            compressed air solutions for industrial and commercial needs. From
            selecting the right compressor to installing, servicing and
            supporting it through its working life, our team focuses on keeping
            your production moving.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-ink">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/about/" variant="primary" size="lg">
              About Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
