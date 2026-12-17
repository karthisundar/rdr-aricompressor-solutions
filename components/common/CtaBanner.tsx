import { SectionHeading } from "../common/SectionHeading";
import { ButtonLink } from "../common/Button";
import { Reveal } from "../common/Reveal";
import { businessConfig } from "@/config/business";
import { Phone, ArrowRight } from "lucide-react";

type Props = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBanner({
  title = "Keep Your Compressed Air Systems Running Reliably.",
  description = "Talk to our team about compressor maintenance, servicing, repair, rentals and spare parts support.",
  primaryLabel = "Request Service Support",
  primaryHref = "/contact/",
  secondaryLabel = "Call Our Team",
  secondaryHref = businessConfig.phoneHref,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-wide relative">
        <Reveal>
          <SectionHeading
            dark
            align="center"
            title={title}
            description={description}
          />
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={primaryHref}
              variant="white"
              size="lg"
              icon={<ArrowRight className="h-5 w-5" aria-hidden />}
            >
              {primaryLabel}
            </ButtonLink>
            <ButtonLink
              href={secondaryHref}
              variant="ghost"
              size="lg"
              external
              icon={<Phone className="h-5 w-5" aria-hidden />}
            >
              {secondaryLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
